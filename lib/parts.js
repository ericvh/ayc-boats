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

// -------------------------------------------------------------------- shapes

/** Rounds the corners of an outline of [a, b, r]: r is how far from the corner the round begins (0 for a sharp one). Each rounded corner always gives the same number of points, a guard point either side of the round included, so the flats beside it shade flat. */
export function fillet(pts, n = 3) {
  const out = [];
  pts.forEach((p, i) => {
    const a = pts[i - 1], b = pts[i + 1];
    if (!p[2] || !a || !b) { out.push([p[0], p[1]]); return; }
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1e-6, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1e-6, d = Math.min(p[2], la * 0.45, lb * 0.45), on = (q, l, k) => [p[0] + ((q[0] - p[0]) * k) / l, p[1] + ((q[1] - p[1]) * k) / l], A = on(a, la, d), B = on(b, lb, d);
    out.push(on(a, la, Math.min(d * 1.7, la * 0.5)));
    for (let k = 0; k <= n; k++) { const f = k / n, g = 1 - f; out.push([g * g * A[0] + 2 * g * f * p[0] + f * f * B[0], g * g * A[1] + 2 * g * f * p[1] + f * f * B[1]]); }
    out.push(on(b, lb, Math.min(d * 1.7, lb * 0.5)));
  });
  return out;
}

/** A skin through rows of [t, y, s] points (every row the same length). Its flattest part is made to face up, which is what the Kit's walk mesh and one-sided materials want of a moulding seen from above; o.down turns it over. */
export function loft(K, mat, rows, o = {}) {
  const P = rows.map((r) => r.map((p) => V(...p))), n = new THREE.Vector3(), i = Math.max(0, (P.length >> 1) - 1); let best = -1, flip = false;
  for (let j = 0; j < P[0].length - 1; j++) { n.crossVectors(P[i + 1][j].clone().sub(P[i][j]), P[i + 1][j + 1].clone().sub(P[i][j])); const l = n.length(); if (l > 1e-9 && Math.abs(n.y / l) > best) { best = Math.abs(n.y / l); flip = n.y < 0; } }
  return K.grid(P, mat, { ...o, flip: o.down ? !flip : flip });
}

/** A turned piece about an upright axis at [t, y, s]: prof is [[radius, height], ...] from the bottom up. */
export const turned = (K, mat, at, prof, seg = 12) => K.add(new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(Math.max(r, 1e-4), h)), seg).translate(...V(...at).toArray()), mat);

/** A bar lying from a to b: w across, h up from that line. For tracks, rails, rungs and runners. */
export function beam(K, mat, a, b, w, h, o) {
  const A = V(...a), B = V(...b), g = new THREE.BoxGeometry(w, h, A.distanceTo(B)).translate(0, h / 2, 0);
  g.lookAt(B.clone().sub(A)); return K.add(g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2), mat, o);
}

/** Plan outline [[dt, ds], ...] of a rectangle w across and l long with rounded corners, about its middle. */
export const rrect = (w, l, r = 0.03, n = 3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([a, b], q) => Array.from({ length: n + 1 }, (_, k) => { const f = ((q + k / n) * Math.PI) / 2, e = Math.min(r, w / 2 - 1e-3, l / 2 - 1e-3); return [a * (w / 2 - e) + e * Math.cos(f), b * (l / 2 - e) + e * Math.sin(f)]; }));

/** A flat piece with the plan outline poly about [t, y, s], from y + y0 up to y + y1, tipped to a deck that rises `slope` (dy/ds) going forward. o.hole: an outline cut out of it. */
export function slab(K, mat, [t, y, s], poly, y0, y1, slope = 0, o = {}) {
  const P = (q) => q.map(([a, b]) => new THREE.Vector2(a, b)), sh = new THREE.Shape(P(poly)); if (o.hole) sh.holes.push(new THREE.Path(P(o.hole)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y0, 0);
  if (slope) g.rotateX(Math.atan(slope)); return K.add(g.translate(t, y, -s), mat, o);
}

// -------------------------------------------------------------------- fittings

/** A sheet winch on a level surface at [t, y, s], r the drum's radius. The bigger ones are self-tailing (o.tail says so either way); all have the handle's socket in the top. */
export function winch(K, C, t, y, s, r = 0.05, o = {}) {
  const m = o.mat || C.steel, h = r * 2.05, tail = o.tail ?? r > 0.055, seg = r > 0.045 ? 14 : 10, top = h + (tail ? r * 0.62 : r * 0.14);
  turned(K, m, [t, y, s], [[r * 1.24, 0], [r * 1.24, r * 0.2], [r * 1.02, r * 0.3], [r * 0.8, r * 0.8], [r * 0.78, r * 1.3], [r * 0.96, r * 1.9], [r * 1.03, h], ...(tail ? [[r * 0.62, h], [r * 0.62, h + r * 0.45], [r * 0.72, h + r * 0.5]] : []), [r * 0.72, top], [r * 0.3, top + r * 0.04]], seg);
  if (tail) { for (const k of [0.06, 0.3]) turned(K, C.black, [t, y + h + r * k, s], [[r * 0.6, 0], [r * 1.08, r * 0.02], [r * 1.08, r * 0.12], [r * 0.6, r * 0.14]], seg); K.box(t - r * 0.14, t + r * 0.14, s - r * 1.3, s - r * 0.5, y + h + r * 0.06, y + h + r * 0.5, m); }
  K.rod([t, y + top - r * 0.2, s], [t, y + top + r * 0.05, s], r * 0.3, C.black, { seg: 8 });
}
/** A horn cleat, len long, lying fore and aft (or across the boat). */
export function cleat(K, C, t, y, s, len = 0.16, across = false, mat = C.steel) {
  const e = (d, h) => (across ? [t + d, y + h, s] : [t, y + h, s + d]), r = len * 0.055;
  for (const d of [-0.17, 0.17]) K.rod(e(d * len, 0), e(d * len, len * 0.19), r * 1.35, mat, { seg: 6, r2: r });
  for (const k of [-1, 1]) K.rod(e(0, len * 0.2), e((k * len) / 2, len * 0.23), r * 1.3, mat, { seg: 6, r2: r * 0.55 });
}
/** A block at p, r its sheave's radius. ax: the way its pin lies, 't' (the usual), 's', or 'y' for one lying flat. */
export const block = (K, C, p, r = 0.03, ax = 't') => { const d = (k) => p.map((v, i) => v + (i === 'tys'.indexOf(ax) ? k : 0)); K.rod(d(-0.012), d(0.012), r, C.black, { seg: 12 }); K.rod(d(-0.016), d(0.016), r * 0.35, C.steel, { seg: 8 }); };
export const wire = (K, C, a, b, r = 0.003) => K.rod(a, b, r, C.steel, { seg: 5 });
/** A cam cleat on a level surface, the line running fore and aft (or across). */
export function cam(K, C, t, y, s, across = false) {
  const [a, b] = across ? [0.035, 0.022] : [0.022, 0.035]; K.box(t - a, t + a, s - b, s + b, y, y + 0.01, C.black);
  for (const k of [-1, 1]) K.rod(across ? [t, y + 0.01, s + k * 0.011] : [t + k * 0.011, y + 0.01, s], across ? [t, y + 0.03, s + k * 0.011] : [t + k * 0.011, y + 0.03, s], 0.0095, C.black, { seg: 8 });
}
/** A bank of n rope clutches side by side, the lines running fore and aft and the handles lying forward. */
export function clutches(K, C, t, y, s, n = 3, pitch = 0.042) {
  for (let i = 0; i < n; i++) { const u = t + (i - (n - 1) / 2) * pitch; K.box(u - pitch * 0.42, u + pitch * 0.42, s - 0.065, s + 0.065, y, y + 0.042, C.black); beam(K, C.alu, [u, y + 0.04, s - 0.05], [u, y + 0.056, s + 0.08], pitch * 0.5, 0.012); }
}
/** An eye on a plate, for a block or a tether. */
export function padeye(K, C, t, y, s, r = 0.018) { K.rod([t, y, s], [t, y + 0.004, s], r * 1.5, C.steel, { seg: 8 }); K.add(new THREE.TorusGeometry(r * 0.75, r * 0.2, 5, 8, Math.PI).translate(t, y + 0.004, -s), C.steel); }
/** A ventilator: a low mushroom, or (cowl: true) a cowl turned forward on a box. */
export function vent(K, C, t, y, s, cowl = false) {
  if (!cowl) return turned(K, C.steel, [t, y, s], [[0.055, 0], [0.055, 0.008], [0.03, 0.012], [0.03, 0.028], [0.062, 0.032], [0.058, 0.044], [0.025, 0.052], [0.002, 0.053]], 12);
  K.rbox(t - 0.09, t + 0.09, s - 0.12, s + 0.1, y - 0.01, y + 0.09, C.deck, 0.025); tube(K, C.deck, [[t, y + 0.08, s - 0.05], [t, y + 0.2, s - 0.05], [t, y + 0.26, s - 0.02], [t, y + 0.27, s + 0.04]], 0.04, 8); K.rod([t, y + 0.27, s + 0.03], [t, y + 0.272, s + 0.05], 0.045, C.red || C.black, { seg: 10, r2: 0.05 });
}
/** A deck plate (a filler's cap, an inspection port) of radius r. */
export function plate(K, C, t, y, s, r = 0.03, mat = C.steel) { turned(K, mat, [t, y, s], [[r, 0], [r, 0.004], [r * 0.7, 0.007], [0.002, 0.007]], 10); K.box(t - r * 0.5, t + r * 0.5, s - 0.003, s + 0.003, y + 0.007, y + 0.009, C.black); }
/** A deck hatch w across and l long on a deck rising `slope` going forward: frame, tinted lid, hinges forward and two handles. o.frame: its material. */
export function hatch(K, C, at, w = 0.5, l = 0.5, slope = 0, o = {}) {
  const fr = o.frame || C.alu, R = rrect(w, l, 0.05), bit = (dt, ds, a, b, y0, y1, m) => slab(K, m, at, [[dt - a, ds - b], [dt + a, ds - b], [dt + a, ds + b], [dt - a, ds + b]], y0, y1, slope);
  slab(K, fr, at, R, -0.012, 0.03, slope, { hole: rrect(w - 0.07, l - 0.07, 0.03) }); slab(K, fr, at, rrect(w - 0.012, l - 0.012, 0.045), 0.03, 0.044, slope, { hole: rrect(w - 0.1, l - 0.1, 0.03) }); slab(K, C.darkGlass, at, rrect(w - 0.06, l - 0.06, 0.03), 0.0, 0.04, slope);
  for (const k of [-1, 1]) { bit(k * w * 0.28, l / 2 - 0.004, 0.022, 0.016, 0.01, 0.05, fr); bit(k * w * 0.3, -l / 2 + 0.07, 0.03, 0.012, 0.04, 0.052, C.black); }
}
/** A coil of rope lying flat. */
export const coil = (K, mat, [t, y, s], r = 0.13) => { for (const k of [0, 1]) K.add(new THREE.TorusGeometry(r - k * 0.012, 0.011, 5, 16).rotateX(Math.PI / 2).translate(t + k * 0.01, y + 0.011 + k * 0.017, -s), mat); };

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

/** Outboard motor on its bracket: her propeller end is up out of the water. */
export function outboard(K, C, t, y, s) {
  K.box(t - 0.1, t + 0.1, s - 0.014, s + 0.004, y - 0.16, y + 0.12, C.alu); for (const k of [-0.07, 0.07]) beam(K, C.alu, [t + k, y - 0.1, s], [t + k, y + 0.05, s - 0.1], 0.012, 0.03); K.box(t - 0.1, t + 0.1, s - 0.13, s - 0.098, y - 0.02, y + 0.17, C.teak);
  K.rbox(t - 0.13, t + 0.13, s - 0.42, s - 0.13, y + 0.2, y + 0.52, C.black, 0.07); K.box(t - 0.132, t + 0.132, s - 0.422, s - 0.128, y + 0.2, y + 0.222, C.alu); K.box(t - 0.07, t + 0.07, s - 0.17, s - 0.13, y - 0.08, y + 0.21, C.black);
  K.rbox(t - 0.06, t + 0.06, s - 0.33, s - 0.17, y - 0.42, y + 0.22, C.black, 0.035); K.box(t - 0.09, t + 0.09, s - 0.44, s - 0.15, y - 0.436, y - 0.42, C.black); K.box(t - 0.006, t + 0.006, s - 0.32, s - 0.19, y - 0.66, y - 0.55, C.black);
  K.rod([t, y - 0.51, s - 0.4], [t, y - 0.51, s - 0.14], 0.047, C.black, { seg: 10, r2: 0.03 }); for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.4; beam(K, C.alu, [t, y - 0.51, s - 0.415], [t + 0.085 * Math.sin(a), y - 0.51 + 0.085 * Math.cos(a), s - 0.43], 0.055, 0.006); }
  K.rod([t, y + 0.3, s - 0.14], [t + 0.02, y + 0.35, s + 0.22], 0.016, C.black); K.rod([t + 0.02, y + 0.35, s + 0.22], [t + 0.026, y + 0.365, s + 0.34], 0.021, C.black);
}

/** Rudder's tiller with its extension. from: at the rudder head [y, s]; to: forward end [y, s]. */
export function tiller(K, C, from, to, wood = true) {
  spar(K, wood ? C.wood : C.alu, [0, from[0], from[1]], [0, to[0], to[1]], 0.022, 0.014, 1.3, 10);
  K.rod([0, to[0] + 0.02, to[1] + 0.08], [0, to[0] + 0.03, to[1] - 0.0], 0.008, C.steel, { seg: 6 });
  K.rod([0.02, to[0] + 0.03, to[1] + 0.05], [0.03, to[0] * 0.9 + from[0] * 0.1 + 0.03, mix(to[1], from[1], 0.75)], 0.008, C.black, { seg: 8 });
}
