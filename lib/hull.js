// Hulls and what hangs under them: the skin with its paint and stripes, the transom, keels, boards and rudders.

import { V, THREE, tiller, clamp, mix, range, spline } from './parts.js';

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

/** Keel, or centreboard, and rudder. */
export function appendages(K, L, C, D) {
  const k = D.keel, le = k.le ?? k.centre + k.chord * 0.55, root = Math.min(-0.02, L.keelLine(k.centre) + 0.06), tip = -D.draft, sweep = k.sweep ?? 0.25 * (D.draft + root), F = k.rows;
  if (F) foil(K, C.bottom, F.map(([y, s, c, th]) => [y, s, c, th ?? 0.09]));
  else if (k.type === 'swing') K.as('keel', () => { foil(K, C.bottom, [[root + 0.02, le, k.chord * 1.05, 0.09], [mix(root, tip, 0.6), le - sweep * 0.6, k.chord * 0.95, 0.09], [tip, le - sweep, k.chord * 0.72, 0.09]]); }, { root });
  else if (k.kind === 'board') { const top = k.top ?? L.sheer(k.centre) + 0.12; K.as('board0', () => foil(K, C.foil, [[top, le, k.chord, 0.055], [root, le, k.chord, 0.07], [mix(root, tip, 0.7), le - sweep * 0.4, k.chord * 0.95, 0.09], [tip, le - sweep, k.chord * 0.6, 0.09]]), { at: [0, k.deckY ?? L.sheer(k.centre), k.centre], top, tip }); }
  else {
    foil(K, C.bottom, [[root + 0.05, le + 0.08, (k.root ?? k.chord * 1.2) + 0.12, 0.13], [root - 0.1, le, k.root ?? k.chord * 1.2, 0.11], [mix(root, tip, 0.55), mix(le, le - sweep, 0.55), mix(k.root ?? k.chord * 1.2, k.tip ?? k.chord * 0.8, 0.55), 0.11], [tip, le - sweep, k.tip ?? k.chord * 0.8, k.fat ?? 0.13]]);
    const s = le - sweep, c = k.tip ?? k.chord * 0.8; if (k.bulb) bulb(K, C.bottom, tip + k.bulb[1] * 0.7, s - c * 0.5 - k.bulb[0] * 0.55, s - c * 0.5 + k.bulb[0] * 0.45, k.bulb[1]);
    if (k.wing) for (const sd of [-1, 1]) K.grid([[0, 0], [0.5, -0.03], [1, -0.06]].map(([f, d]) => [0.95, 0.5, 0.05].map((x, i) => V(sd * f * k.wing, tip + 0.05 + d + (i === 1 ? 0.025 : 0), s - c * (0.1 + 0.8 * (1 - x)) - f * 0.12))), C.bottom), K.grid([[0, 0], [0.5, -0.03], [1, -0.06]].map(([f, d]) => [0.95, 0.5, 0.05].map((x, i) => V(sd * f * k.wing, tip + 0.03 + d - (i === 1 ? 0.025 : 0), s - c * (0.1 + 0.8 * (1 - x)) - f * 0.12))), C.bottom);
  }
  const r = D.rudder, blades = r.twin ? [-r.twin.x, r.twin.x] : [0], sr = r.s, hung = r.hung, headY = r.head ?? (D.cockpit ? D.cockpit.sole + 0.1 : 0.4);
  const blade = (t) => {
    const yT = hung ? r.top ?? 0.35 : Math.min(-0.01, L.keelLine(Math.max(0.05, sr)) + 0.03), cant = t ? Math.sign(t) * Math.tan((r.twin.cant * Math.PI) / 180) : 0;
    if (r.rows) return foil(K, C.bottom, r.rows);
    foil(K, hung ? C.foil : C.bottom, [[yT, sr + r.chord * 0.35, r.chord * (hung ? 0.92 : 1.12), 0.1], [mix(yT, -r.draft, 0.5), sr + r.chord * 0.36, r.chord * 1.02, 0.1], [-r.draft, sr + r.chord * 0.22, r.chord * 0.62, 0.1]], { t, cant });
  };
  K.as(D.wheels ? 'blade' : 'rudder', () => {
    blades.forEach(blade); const q = D.tiller;
    if (q) { if (hung) { K.box(-0.022, 0.022, sr - 0.02, sr + 0.1, D.dinghy ? 0.06 : -0.02, headY, q.wood === false ? C.black : C.wood); for (const y of [0.1, Math.min(headY - 0.1, L.sheer(0) - 0.12)]) K.box(-0.03, 0.03, sr + 0.08, -0.0 + Math.max(0.01, L.lean(0, 0.8)), y - 0.02, y + 0.02, C.steel); } else K.rod([0, L.keelLine(Math.max(0.1, sr)), sr], [0, q.y - 0.06, sr], 0.024, C.steel, { seg: 10 }); tiller(K, C, [q.y - 0.05, sr], [q.y + (q.rise ?? 0.08), sr + q.length], q.wood !== false); }
  }, { at: [0, headY, sr] });
}
