// Pieces every boat uses: hull skins, foils, winches, cleats, blocks, spars, stowed sails.
// Boat coordinates [t, y, s]: starboard, up, forward of the stern (metres).

import * as THREE from 'three';
import { clamp, mix, range, spline } from './shape.js';

export { THREE, clamp, mix, range, spline };
export const V = (t, y, s) => new THREE.Vector3(t, y, -s);
export const UP = { face: [0, 1, 0] }, WALK = { walk: true, face: [0, 1, 0] };
const TWO = THREE.DoubleSide;

/** A plain painted material. */
export const paint = (name, color, roughness = 0.35, o = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness, side: TWO, ...o }), { name });

/** The boat's own colours, over the shared materials M. */
export function colours(D, M) {
  const c = D.colours || {}, id = D.id;
  return {
    ...M,
    hull: c.hull == null ? M.gel2 : paint(`${id}-hull`, c.hull, 0.28), stripe: paint(`${id}-stripe`, c.stripe ?? 0x23406b), boot: paint(`${id}-boot`, c.boot ?? c.stripe ?? 0x23406b),
    bottom: paint(`${id}-bottom`, c.bottom ?? 0x1d2a3a, 0.75), deck: paint(`${id}-deck`, c.deck ?? 0xf0eee6, 0.45), grip: paint(`${id}-nonskid`, c.grip ?? 0xdedbd0, 0.95),
    cover: paint(`${id}-cover`, c.cover ?? 0x27456e, 0.95), cushion: paint(`${id}-cushion`, c.cushion ?? 0x6d7f93, 1), foil: paint(`${id}-foil`, c.foil ?? c.bottom ?? 0x1d2a3a, 0.5), wood: M.oak2, spar: c.spar == null ? M.alu : paint(`${id}-spar`, c.spar, 0.3), sheet: M.rope, red: paint(`${id}-line`, 0xb23a32, 0.9),
  };
}

// -------------------------------------------------------------------- hull

/** A loft of the hull between two heights lo(s) and hi(s), both sides; leaning with the transom. */
export function skin(K, L, mat, st, lo, hi, n) {
  const at = (sd, s, y) => V(sd * L.hb(s, y), y, L.lean(s, L.frac(s, y)));
  const rows = st.map((s) => { const a = Math.max(L.keelLine(s), lo(s)), b = Math.max(a, hi(s)); return [s, range(0, 1, 1 / n).map((f) => a + (b - a) * f ** (lo(s) < -5 ? 1.6 : 1))]; });
  if (lo(st[0]) < -5) K.grid(rows.map(([s, ys]) => [...ys.slice().reverse().map((y) => at(-1, s, y)), ...ys.slice(1).map((y) => at(1, s, y))]), mat, { flip: false });
  else { K.grid(rows.map(([s, ys]) => ys.slice().reverse().map((y) => at(-1, s, y))), mat, { flip: false }); K.grid(rows.map(([s, ys]) => ys.map((y) => at(1, s, y))), mat, { flip: false }); }
}

export const stations = (L, step = 0.18) => [...range(0, L.loa * 0.8, step), ...range(L.loa * 0.8, L.loa - 0.02, step * 0.45).slice(1)];

/** Bottom paint, boot stripe, topsides, a sheer stripe, and the transom. notch: [half-width, height] cut out of its middle, down to that height. */
export function hullSkin(K, L, C, { stripe = [0.16, 0.1], notch = null, boot = 0.05, water = 0.04 } = {}) {
  const st = stations(L), top = (s) => L.sheer(s);
  skin(K, L, C.bottom, st, () => -9, () => water, 11);
  skin(K, L, C.boot, st, () => water, () => water + boot, 1);
  if (stripe) {
    skin(K, L, C.hull, st, () => water + boot, (s) => top(s) - stripe[0], 6);
    skin(K, L, C.stripe, st, (s) => top(s) - stripe[0], (s) => top(s) - stripe[0] + stripe[1], 1);
    skin(K, L, C.hull, st, (s) => top(s) - stripe[0] + stripe[1], top, 1);
  } else skin(K, L, C.hull, st, () => water + boot, top, 7);
  const y0 = L.keelLine(0), y1 = L.sheer(0), at = (y) => L.lean(0, L.frac(0, y)), rows = (a, b) => range(a, b, (b - a) / 10);
  const strip = (a, b, from, to, mat) => K.band(rows(a, b).map((y) => [from(y), y, at(y)]), rows(a, b).map((y) => [to(y), y, at(y)]), mat, { face: [0, 0, 1] });
  const wide = (y) => L.hb(0, y), low = notch ? Math.max(y0 + 0.02, notch[1]) : y1, split = Math.min(low, Math.max(y0 + 0.001, water));
  if (split > y0 + 0.01) strip(y0, split, (y) => -wide(y), wide, C.bottom);
  strip(split, low, (y) => -wide(y), wide, C.hull);
  if (notch) for (const sd of [-1, 1]) strip(low, y1, (y) => sd * Math.min(notch[0], wide(y) - 0.01), (y) => sd * wide(y), C.hull);
  if (L.D.bowWidth) { const s = L.loa - 0.021, a = L.keelLine(s) + 0.004, b = L.sheer(s); K.band(rows(a, b).map((y) => [-L.hb(s, y), y, s]), rows(a, b).map((y) => [L.hb(s, y), y, s]), C.hull); }      // a pram's bow transom
  else K.rod([0, L.keelLine(L.loa - 0.03), L.loa - 0.03], [0, L.sheer(L.loa), L.loa - 0.015], 0.02, C.hull);
}

const NACA = [0, 0.02, 0.07, 0.15, 0.28, 0.42, 0.6, 0.8, 1], thick = (x, th) => 5 * th * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4) + 0.001;

/** A symmetrical foil through rows of [y, leading edge s, chord, thickness / chord], top first. at: its middle's distance off the centreline; cant in radians. */
export function foil(K, mat, rows, { t = 0, cant = 0 } = {}) {
  const ring = ([y, le, c, th = 0.1]) => { const p = (x, sd) => V(t + sd * thick(x, th) * c + cant * (rows[0][0] - y), y, le - x * c); const a = NACA.map((x) => p(x, 1)), b = NACA.slice(1, -1).reverse().map((x) => p(x, -1)); return [...a, ...b, a[0]]; };
  const P = rows.map(ring); K.grid(P, mat, { flip: false });
  for (const r of [P[0], P.at(-1)]) { const c = r[0].clone().add(r[8]).multiplyScalar(0.5); K.grid([r, r.map(() => c)], mat); }
}

/** A torpedo of lead on the bottom of a keel. */
export function bulb(K, mat, y, s0, s1, r, flat = 0.75) {
  const n = 12, rows = range(0, 1, 1 / n).map((f) => { const q = r * Math.max(0.02, (4 * f * (1 - f)) ** 0.5 * (1.12 - 0.35 * Math.abs(f - 0.42) * 2)); return range(0, 1, 1 / 14).map((g) => { const a = g * Math.PI * 2; return V(q * Math.cos(a), y + q * flat * Math.sin(a), mix(s1, s0, f)); }); });
  K.grid(rows, mat, { flip: true });
}

// -------------------------------------------------------------------- fittings

export function winch(K, C, t, y, s, r = 0.05) {
  K.rod([t, y, s], [t, y + r * 0.7, s], r * 1.15, C.steel, { seg: 14, r2: r * 0.85 }); K.rod([t, y + r * 0.7, s], [t, y + r * 1.7, s], r * 0.78, C.steel, { seg: 14 }); K.rod([t, y + r * 1.7, s], [t, y + r * 2.1, s], r, C.steel, { seg: 14 });
}
export function cleat(K, C, t, y, s, len = 0.16, across = false) {
  const e = (d, h) => (across ? [t + d, y + h, s] : [t, y + h, s + d]);
  for (const d of [-0.2, 0.2]) K.rod(e(d * len, 0), e(d * len, 0.025), 0.009, C.steel, { seg: 6 });
  K.rod(e(-len / 2, 0.03), e(len / 2, 0.03), 0.008, C.steel, { seg: 6 });
}
export const block = (K, C, p, r = 0.03) => { K.rod([p[0] - 0.012, p[1], p[2]], [p[0] + 0.012, p[1], p[2]], r, C.black, { seg: 12 }); K.rod([p[0] - 0.016, p[1], p[2]], [p[0] + 0.016, p[1], p[2]], r * 0.35, C.steel, { seg: 8 }); };
export const wire = (K, C, a, b, r = 0.003) => K.rod(a, b, r, C.steel, { seg: 5 });

/** A tapered or straight oval spar between two points. ta, tb: half-widths across at each end; deep: how much deeper it is fore and aft. */
export function spar(K, mat, a, b, ta, tb = ta, deep = 1.4, n = 14) {
  const A = V(...a), B = V(...b), dir = B.clone().sub(A).normalize(), side = Math.abs(dir.x) > 0.8 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0), other = new THREE.Vector3().crossVectors(dir, side).normalize();
  const ring = (P, r) => range(0, 1, 1 / n).map((f) => { const q = f * Math.PI * 2; return P.clone().addScaledVector(side, r * Math.cos(q)).addScaledVector(other, r * deep * Math.sin(q)); });
  const p = [ring(A, ta), ring(A.clone().lerp(B, 0.6), mix(ta, tb, 0.3)), ring(B, tb)], solid = mat.side === TWO ? mat : mat;
  K.grid(p, solid, { flip: false });
  for (const [r, c, f] of [[p[0], A, false], [p[2], B, true]]) K.grid([r, r.map(() => c)], solid, { flip: f });
}

/** Tube along a list of points. */
export function tube(K, mat, pts, r, seg = 7, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), closed, 'centripetal');
  K.add(new THREE.TubeGeometry(c, Math.max(6, pts.length * 5), r, seg, closed), mat);
}

/** Outboard motor on a bracket: her propeller end is up out of the water. */
export function outboard(K, C, t, y, s) {
  K.rbox(t - 0.13, t + 0.13, s - 0.36, s - 0.06, y + 0.18, y + 0.52, C.black, 0.07); K.rbox(t - 0.07, t + 0.07, s - 0.28, s - 0.12, y - 0.42, y + 0.2, C.black, 0.04);
  K.box(t - 0.09, t + 0.09, s - 0.1, s, y - 0.12, y + 0.14, C.alu); K.box(t - 0.035, t + 0.035, s - 0.3, s - 0.13, y - 0.62, y - 0.4, C.black); K.rod([t, y - 0.5, s - 0.36], [t, y - 0.5, s - 0.1], 0.05, C.black, { seg: 10 });
  K.rod([t, y + 0.3, s - 0.06], [t, y + 0.34, s + 0.3], 0.018, C.black);
}

/** Rudder's tiller with its extension. from: at the rudder head [y, s]; to: forward end [y, s]. */
export function tiller(K, C, from, to, wood = true) {
  spar(K, wood ? C.wood : C.alu, [0, from[0], from[1]], [0, to[0], to[1]], 0.022, 0.014, 1.3, 10);
  K.rod([0, to[0] + 0.02, to[1] + 0.08], [0, to[0] + 0.03, to[1] - 0.0], 0.008, C.steel, { seg: 6 });
  K.rod([0.02, to[0] + 0.03, to[1] + 0.05], [0.03, to[0] * 0.9 + from[0] * 0.1 + 0.03, mix(to[1], from[1], 0.75)], 0.008, C.black, { seg: 8 });
}
