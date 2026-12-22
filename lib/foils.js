// Keels, boards and rudders, and the lofting they and the hull's skin share.
//
// Keys of boat.js read here, all optional. Sizes and positions that the physics takes (keel.centre, keel.chord, draft,
// rudder.s, rudder.chord, rudder.draft) are not shapes: they stay as published.
//   keel.rows      the outline, top first, as [y, leading edge s, chord, thickness / chord]; a curve is drawn through them.
//                  Without it: keel.root and keel.tip (chords), keel.sweep (how far aft the tip's leading edge is), keel.le.
//   keel.thick, keel.fat   thickness / chord at the root (0.11) and at the foot (0.13).
//   keel.fillet    radius of the fairing into the hull (3.5% of the root chord). keel.foot: radius of the rounded foot.
//   keel.bulb      [length, radius, how far forward of the foot's middle its middle is (default a little aft), flatness].
//   keel.wing      span of each wing of a wing keel. keel.type 'swing': a cast iron plate, the piece `keel`.
//   keel.shape     of a board (keel.kind 'board', the piece `board0`): 'dagger' (default) or 'plate' (galvanised steel).
//   keel.pivots    true for a centreboard that swings in its case and has no handle on top. keel.cap: false for no handle.
//   rudder.hung    on the transom, on pintles. rudder.kick: a blade that lifts in an aluminium head (default on a dinghy,
//                  a trimaran, and a boat whose keel lifts). rudder.top: where its blade's top is. rudder.head: its head's height.
//   rudder.rows    the blade's outline, as keel.rows. rudder.skeg: true for a skeg ahead of it. rudder.twin: { x, cant }.
//   rudder.pair    { x, cant, chord, draft }: two rudders drawn, as rudder.twin, on a boat whose sailing specification has one (her polars were made so).
//   rudder.stock   radius of the rudder stock (0.024).
//   rudder.drawS   where the rudder is drawn, if not at rudder.s where the physics has it (a boat whose rudder.s is known to be wrong
//                  and whose polars are not to be made again).   tiller.head: height of the rudder's head, where the tiller begins (tiller.y).
//   rudder.draw    false: no rudder is drawn here (her detail.js builds her own, as the Diam 24's pair on the floats).
//   colours.foil   the colour of boards and of a lifting rudder; a fixed rudder is the topsides' colour above the water.

import { V, THREE, tiller, clamp, mix, range, spline } from './parts.js';

/**
 * A surface through a grid of points P[i][j] in one or several paints: paint(i, j) is the material of a quad (or nothing), and the
 * shading runs smoothly across the paints, and across points that are in the same place when o.weld is set.
 */
export function loft(K, P, paint, o = {}) {
  const ni = P.length, nj = P[0].length, N = P.map((r) => r.map(() => new THREE.Vector3())), u = new THREE.Vector3(), v = new THREE.Vector3(), tris = [];
  const tri = (m, a, b, c) => { const n = new THREE.Vector3().crossVectors(u.subVectors(P[b[0]][b[1]], P[a[0]][a[1]]), v.subVectors(P[c[0]][c[1]], P[a[0]][a[1]])); if (n.lengthSq() < 1e-18) return; for (const q of [a, b, c]) N[q[0]][q[1]].add(n); tris.push([m, a, b, c, n]); };
  for (let i = 0; i < ni - 1; i++) for (let j = 0; j < nj - 1; j++) {
    const m = typeof paint === 'function' ? paint(i, j) : paint; if (!m) continue;
    const a = [i, j], b = [i + 1, j], c = [i + 1, j + 1], d = [i, j + 1]; if (o.flip) { tri(m, a, c, b); tri(m, a, d, c); } else { tri(m, a, b, c); tri(m, a, c, d); }
  }
  if (o.weld) { const at = new Map(); for (let i = 0; i < ni; i++) for (let j = 0; j < nj; j++) { const p = P[i][j], k = `${Math.round(p.x * 2e4)},${Math.round(p.y * 2e4)},${Math.round(p.z * 2e4)}`, n = at.get(k); if (n) { n.add(N[i][j]); N[i][j] = n; } else at.set(k, N[i][j]); } }
  const bins = new Map();
  const hard = o.crease ? Math.cos((o.crease * Math.PI) / 180) : -2;      // o.crease, degrees: a face turned further than that from a corner's mean keeps its own normal there (a hard chine)
  for (const [m, a, b2, c, fn] of tris) { let b = bins.get(m); if (!b) bins.set(m, (b = [[], []])); if (hard > -2) fn.normalize(); for (const [i, j] of [a, b2, c]) { const p = P[i][j], n = u.copy(N[i][j]).normalize(); if (fn.dot(n) < hard) n.copy(fn); b[0].push(p.x, p.y, p.z); b[1].push(n.x, n.y, n.z); } }
  for (const [m, [pos, nor]] of bins) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); K.add(g, m); }
}

/** A flat plate with eased edges: its outline as [s, y] points, between t0 and t1. */
export function plate(K, mat, outline, t0, t1, bevel = 0) {
  const b = Math.min(bevel, (t1 - t0) / 2 - 1e-4), g = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([s, y]) => new THREE.Vector2(s, y))), { depth: t1 - t0 - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 4 });
  return K.add(g.rotateY(Math.PI / 2).translate(t0 + b, 0, 0), mat);
}

/** The height of the hull's skin at s, t off the centreline. */
export function hullAt(L, s, t) { let a = L.keelLine(s), b = L.sheer(s); if (t <= 0) return a; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (L.hb(s, m) < t) a = m; else b = m; } return b; }

const NACA = [0, 0.02, 0.07, 0.15, 0.28, 0.42, 0.6, 0.8, 1], FINE = [0, 0.006, 0.022, 0.05, 0.095, 0.16, 0.25, 0.36, 0.48, 0.6, 0.72, 0.83, 0.92, 1];
const thick = (x) => 10 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);      // half thickness along the chord, as a share of the greatest
const ring = (le, te, h, at, X = FINE) => [...X.map((x) => at(mix(le, te, x), h * thick(x))), ...X.slice(1, -1).reverse().map((x) => at(mix(le, te, x), -h * thick(x))), at(le, 0)];

/** A symmetrical foil through rows of [y, leading edge s, chord, thickness / chord], top first, straight between them. t: its middle's distance off the centreline; cant in radians. */
export function foil(K, mat, rows, { t = 0, cant = 0 } = {}) {
  const P = rows.map(([y, le, c, th = 0.1]) => ring(le, le - c, th * c * 0.5, (s, d) => V(t + d + Math.sign(d || 1) * 0.001 + cant * (rows[0][0] - y), y, s), NACA)); loft(K, P, mat, { weld: true });
  for (const r of [P[0], P.at(-1)]) { const c = r[0].clone().add(r[8]).multiplyScalar(0.5); K.grid([r, r.map(() => c)], mat); }
}

/**
 * A foil with a curve through its rows when there are more than two. o.hull: s -> the height of the hull over it, which its top then
 * follows, faired in with a radius o.fillet. o.foot: the radius its foot is rounded to. o.paint: y -> material, where it is in two
 * paints. o.t, o.cant as foil().
 */
export function blade(K, mat, rows, o = {}) {
  const f = (i) => spline(rows.map((r) => [-r[0], r[i] ?? 0.1])), le = f(1), ch = f(2), th = f(3), y0 = rows[0][0], yN = rows.at(-1)[0], mid = rows[0][1] - rows[0][2] / 2;
  const yT = o.hull ? o.hull(mid) : y0, span = yT - yN, r = o.hull ? o.fillet ?? 0 : 0, foot = Math.min(o.foot ?? 0, span * 0.3), n = o.n ?? Math.max(3, (rows.length - 1) * 3), R = [];      // rows as [depth below the top, thickness added]
  if (o.hull) R.push([-(o.into ?? 0.05), r * 1.25]);
  if (r) for (const [q, e] of [[0, 1], [0.15, 0.47], [0.4, 0.2], [0.7, 0.05]]) R.push([q * r, e * r]);
  for (let i = r ? 0 : o.hull ? 0 : 0; i <= n; i++) R.push([mix(r, span - foot, i / n), 0]);
  if (foot) for (const q of [40, 70, 87]) { const a = (q * Math.PI) / 180; R.push([span - foot * (1 - Math.sin(a)), -foot * (1 - Math.cos(a))]); }
  const P = R.map(([d, e]) => { const yR = yT - d, a = le(-yR), c = ch(-yR), k = clamp(1 - d / span, 0, 1.3); return ring(a + e, a - c - e, Math.max(0.0008, (th(-yR) * c) / 2 + e), (s, dd) => { const y = o.hull ? yR + (o.hull(s) - yT) * k : yR; return V((o.t ?? 0) + dd + (o.cant ?? 0) * (y0 - y), y, s); }); });
  loft(K, P, o.paint ? (i) => o.paint(yT - (R[i][0] + R[i + 1][0]) / 2) : mat, { weld: true });
  if (!o.hull && o.cap !== false) { const c = P[0][0].clone().add(P[0][FINE.length - 1]).multiplyScalar(0.5); K.grid([P[0], P[0].map(() => c)], o.paint ? o.paint(y0) : mat); }
}

/** A torpedo of lead on the bottom of a keel. */
export function bulb(K, mat, y, s0, s1, r, flat = 0.75, t = 0, n = 14, m = 14) {
  const rows = range(0, 1, 1 / n).map((f) => { const q = r * Math.max(0.015, (4 * f * (1 - f)) ** 0.5 * (1.12 - 0.35 * Math.abs(f - 0.42) * 2)); return range(0, 1, 1 / m).map((g) => { const a = g * Math.PI * 2; return V(t + q * Math.cos(a), y + q * flat * Math.sin(a), mix(s1, s0, f)); }); });
  loft(K, rows, mat, { weld: true, flip: true });
}

/** Keel, swing keel or board. */
export function keel(K, L, C, D) {
  const k = D.keel, le = k.le ?? k.centre + k.chord * 0.55, root = Math.min(-0.02, L.keelLine(k.centre) + 0.06), tip = -D.draft, sweep = k.sweep ?? 0.25 * (D.draft + root), c = k.chord;
  if (k.type === 'swing') {      // cast iron, hung from a pin at its head; drawn down
    const a = le + 0.02, b = le - sweep, w = k.tip ?? c * 0.74, y = root + 0.025, o = [[a, y], [a + 0.03, y - 0.1], [b + 0.05, tip + 0.16], [b, tip + 0.05], [b - 0.07, tip], [b - w + 0.08, tip], [b - w, tip + 0.07], [b - w - 0.01, tip + 0.2], [a - 1.12 * c, y - 0.22], [a - 1.1 * c, y - 0.05], [a - 1.04 * c, y]];
    return K.as('keel', () => plate(K, C.bottom, o, -(k.half ?? 0.03), k.half ?? 0.03, 0.014), { root });
  }
  if (k.kind === 'board') {
    const top = k.top ?? L.sheer(k.centre) + 0.12, at = [0, k.deckY ?? L.sheer(k.centre), k.centre], flat = k.shape === 'plate', te = le - c;
    return K.as('board0', () => {
      if (flat) plate(K, C.foil, [[le, top], [le, tip + 0.08], [le - 0.03, tip + 0.02], [le - 0.1, tip], [te + 0.14, tip], [te + 0.04, tip + 0.05], [te, tip + 0.16], [te, top]], -0.008, 0.008, 0.004);
      else blade(K, C.foil, [[top, le, c, 0.062], [mix(top, tip, 0.35), le - sweep * 0.2, c, 0.075], [mix(root, tip, 0.72), le - sweep * 0.6, c * 0.97, 0.085], [mix(root, tip, 0.93), le - sweep * 0.9, c * 0.82, 0.09], [tip, le - sweep - c * 0.08, c * 0.6, 0.09]], { foot: c * 0.02, n: 10 });
      if (k.cap ?? !k.pivots) {      // what stops her going through the case, and a loop to lift her by
        const h = flat ? 0.012 : c * 0.028; K.box(-h - 0.012, h + 0.012, te - 0.012, le + 0.012, top - 0.03, top + 0.004, flat ? C.foil : C.black);
        const m = (le + te) / 2, w = Math.min(0.09, c * 0.3); K.add(new THREE.TorusGeometry(w, 0.005, 5, 12, Math.PI).rotateY(Math.PI / 2).translate(0, top, -m), C.sheet);
      }
    }, { at, top, tip });
  }
  const rc = k.root ?? c * 1.2, tc = k.tip ?? c * 0.8, B = k.bulb, rows = (k.rows || [[root, le, rc, k.thick ?? (B ? 0.1 : 0.11)], [tip, le - sweep, tc, k.fat ?? (B ? 0.11 : 0.13)]]).map(([y, s, w, th]) => [y, s, w, th ?? 0.09]);
  const [, s1, c1, t1] = rows.at(-1), m = s1 - c1 / 2;
  blade(K, C.bottom, rows, { hull: L.keelLine, fillet: k.fillet ?? clamp(0.035 * rows[0][2], 0.02, 0.07), foot: k.foot ?? (B ? 0 : t1 * c1 * 0.42), n: k.rows ? rows.length * 2 : 4 });
  if (B) { const [len, r, fwd = -0.05 * len, flat = 0.75] = B; bulb(K, C.bottom, tip + r * flat * 0.95, m + fwd - len / 2, m + fwd + len / 2, r, flat); }
  if (k.wing) for (const sd of [-1, 1]) { const h = t1 * c1 * 0.36, W = [0, 0.3, 0.6, 0.85, 0.96, 1].map((q) => [q * k.wing, s1 - c1 * (0.06 + 0.62 * q ** 1.1), s1 - c1 * (0.98 - 0.06 * q * q), Math.max(0.0015, h * (1 - q) ** 0.8)]); loft(K, W.map(([t, a, b, e]) => ring(a, b, e, (s, d) => V(sd * t, tip + h + d - t * 0.06, s))), C.bottom, { weld: true, flip: sd > 0 }); }
}

/** Rudder, or two, with what holds them and the tiller's head. Fixed pieces (gudgeons, a skeg) stay with the hull. */
export function rudders(K, L, C, D) {
  if (D.rudder.draw === false) return;
  const r = D.rudder.pair ? { ...D.rudder, ...D.rudder.pair, twin: D.rudder.pair } : D.rudder, q = D.tiller, sr = r.drawS ?? r.s, hung = r.hung, c = r.chord, wl = D.waterline ?? 0.04, headY = r.head ?? (D.cockpit ? D.cockpit.sole + 0.1 : 0.4), steel = C.steel;
  const kick = r.kick ?? (!!hung && (!!D.dinghy || !!D.amas || D.keel.kind === 'board' || D.keel.type === 'swing')), own = D.colours?.foil != null || kick, up = own ? C.foil : D.colours?.hull == null ? C.hull : C.deck, down = own ? C.foil : C.bottom;
  const le0 = sr + c * 0.35, ax = hung ? Math.min(le0 + 0.025, -0.03) : sr, le = hung ? ax - 0.025 : le0, trans = (y) => L.lean(0, L.frac(0, y)), small = c < 0.3 ? 0.7 : 1;
  const h = (kick ? 0.045 : 0.06) * c * (hung ? 0.62 : 1), y1 = Math.min(headY - (kick ? 0.04 : 0.12), L.sheer(0) - 0.07 * small), yp = hung ? [Math.max(L.keelLine(0) + 0.05, Math.min(wl + 0.1, y1 - 0.12)), y1] : [];
  const side = (t) => {
    const cant = t ? Math.sign(t) * Math.tan((r.twin.cant * Math.PI) / 180) : 0, under = (s) => (t ? hullAt(L, Math.max(0.05, s), Math.abs(t)) : L.keelLine(Math.max(0.05, s))) - 0.012;
    if (r.rows) return blade(K, C.bottom, r.rows, { n: r.rows.length * 2, foot: 0.01 });
    if (!hung) return blade(K, C.bottom, [[0, le, c * (r.skeg ? 0.9 : 1.12), 0.11], [-r.draft * 0.5, le + (r.skeg ? 0 : 0.01 * c), c * (r.skeg ? 0.94 : 1.03), 0.11], [-r.draft * 0.86, le - c * (r.skeg ? 0 : 0.05), c * 0.84, 0.11], [-r.draft, le - c * (r.skeg ? 0.03 : 0.14), c * 0.56, 0.11]], { hull: under, into: -0.001, t, cant, foot: c * 0.025, n: 8 });
    if (kick) return blade(K, C.foil, [[r.top ?? 0.3, le - 0.02, c * 0.8, 0.09], [wl, le - 0.02, c * 0.92, 0.09], [-r.draft * 0.55, le - 0.02, c, 0.09], [-r.draft * 0.88, le - 0.02 - c * 0.04, c * 0.85, 0.09], [-r.draft, le - 0.02 - c * 0.12, c * 0.56, 0.09]], { foot: c * 0.02, n: 8 });
    blade(K, up, [[headY, le, c * 0.62, 0.115], [wl + 0.14, le, c * 0.62, 0.115], [-r.draft * 0.16, le, c * 1.02, 0.1], [-r.draft * 0.6, le - c * 0.01, c * 1.02, 0.1], [-r.draft * 0.9, le - c * 0.05, c * 0.85, 0.1], [-r.draft, le - c * 0.13, c * 0.58, 0.1]], { foot: c * 0.025, n: 12, paint: own ? null : (y) => (y > wl ? up : down) });
  };
  if (r.skeg) blade(K, C.bottom, [[0, le + c * 0.5, c * 0.5, 0.2], [-r.draft * 0.72, le + c * 0.2, c * 0.2, 0.3]], { hull: L.keelLine, fillet: 0.03, foot: 0.01, n: 3 });
  for (const y of yp) { const s = trans(y); K.box(-0.045 * small, 0.045 * small, s - 0.004, s + 0.004, y - 0.05 * small, y - 0.004, steel); K.box(-0.013, 0.013, ax - 0.014, s, y - 0.036 * small, y - 0.02 * small, steel); }      // gudgeons
  K.as(D.wheels ? 'blade' : 'rudder', () => {
    (r.twin ? [-r.twin.x, r.twin.x] : [0]).forEach(side);
    for (const y of yp) { for (const sd of [-1, 1]) K.box(sd * h, sd * (h + 0.004), ax - 0.14 * small, ax + 0.004, y - 0.016 * small, y + 0.016 * small, steel); K.box(-h, h, ax - 0.006, ax + 0.008, y - 0.016 * small, y + 0.016 * small, steel); K.rod([0, y - 0.05 * small, ax], [0, y + 0.02, ax], 0.006, steel, { seg: 6 }); }      // pintles
    if (kick) {      // two cheeks of aluminium plate that the blade lifts between, on a bolt
      const y0 = Math.max(wl + 0.05, (r.top ?? 0.3) - 0.16), yt = (q ? q.y - 0.05 : headY) + 0.035, w = Math.max(0.13, c * 0.62), o = [[ax + 0.012, yt], [ax + 0.012, y0 + 0.02], [ax - 0.01, y0], [ax - w * 0.7, y0], [ax - w, y0 + (yt - y0) * 0.25], [ax - w, y0 + (yt - y0) * 0.55], [ax - w * 0.55, yt]];
      for (const sd of [-1, 1]) plate(K, C.alu, o, sd * (h + 0.002) - 0.002, sd * (h + 0.002) + 0.002);
      K.rod([-h - 0.008, y0 + 0.06, ax - c * 0.38], [h + 0.008, y0 + 0.06, ax - c * 0.38], 0.008, steel, { seg: 8 }); K.rod([-h - 0.006, yt - 0.03, ax - c * 0.3], [h + 0.006, yt - 0.03, ax - c * 0.3], 0.005, steel, { seg: 6 });
      K.rod([h * 0.4, (r.top ?? 0.3) - 0.03, ax - c * 0.72], [h * 0.4, yt - 0.02, ax - c * 0.5], 0.003, C.sheet, { seg: 5 });      // the line that holds the blade down
    } else if (hung && q) for (const sd of [-1, 1]) K.box(sd * (h + 0.001), sd * (h + 0.005), ax - c * 0.5, ax + 0.05, q.y - 0.085, q.y - 0.015, steel);      // straps that take the tiller
    if (q) {
      if (!hung) { const y = L.keelLine(Math.max(0.1, sr)); const hy = q.head ?? q.y; K.rod([0, y - 0.02, sr], [0, hy - 0.05, sr], r.stock ?? 0.024, steel, { seg: 10 }); K.rod([0, hy - 0.09, sr], [0, hy - 0.015, sr], (r.stock ?? 0.024) + 0.012, steel, { seg: 10 }); for (const sd of [-1, 1]) K.box(sd * 0.022, sd * 0.027, sr - 0.03, sr + 0.16, hy - 0.075, hy - 0.02, steel); }
      tiller(K, C, [(q.head ?? q.y) - 0.05, hung ? ax - c * 0.25 : sr], [q.y + (q.rise ?? 0.08), ax + q.length], q.wood !== false);      // the simulator takes its length from the pivot
    } else if (!hung && !r.rows) for (const t of r.twin ? [-r.twin.x, r.twin.x] : [0]) K.rod([t, (t ? hullAt(L, sr, Math.abs(t)) : L.keelLine(sr)) + 0.03, sr], [t, (t ? hullAt(L, sr, Math.abs(t)) : L.keelLine(sr)) - 0.05, sr], r.stock ?? 0.03, steel, { seg: 10 });
  }, { at: [0, headY, ax] });
}
