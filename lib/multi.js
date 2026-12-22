// Small pieces the multihulls share: lofted sections, rings, lacing, tackles, deck ports, chainplates.
// Points are boat coordinates [t, y, s]; directions too.

import { tex } from 'boats/materials.js';
import { V, THREE, mix, range } from './parts.js';

const cen = (r) => r.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / r.length);

/** A flat cap: a fan from the middle of a ring of Vector3 that faces along dir (a Vector3 in world space). */
export function fan(K, mat, ring, dir) {
  const c = cen(ring), pos = [], n = ring.length, nm = new THREE.Vector3(), up = ring.reduce((q, p, i) => q.add(nm.crossVectors(p.clone().sub(c), ring[(i + 1) % n].clone().sub(c))), new THREE.Vector3()).dot(dir) > 0;      // the whole ring's turn: a ring with doubled points (hard corners) has no turn in its first two
  for (let i = 0; i < n; i++) { const a = ring[i], b = ring[(i + 1) % n]; for (const p of up ? [c, a, b] : [c, b, a]) pos.push(p.x, p.y, p.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return K.add(g, mat);
}

/**
 * A closed section [[a, b], ...] carried along the points pts: a lies along u and b along v (directions [t, y, s]).
 * o.k: the section's scale at each point; o.cap: false leaves the ends open; o.hard: sharp corners; o.walk.
 */
export function loft(K, mat, pts, sec, u, v, o = {}) {
  if (o.hard) sec = sec.flatMap((p) => [p, p]);
  const U = V(...u), W = V(...v), rows = pts.map((p, i) => { const P = V(...p), k = o.k?.[i] ?? 1; return sec.map(([a, b]) => P.clone().addScaledVector(U, a * k).addScaledVector(W, b * k)); });
  const mid = rows[rows.length >> 1], j = sec.length >> 1, out = mid[j].clone().sub(cen(mid));
  K.grid(rows.map((r) => [...r, r[0]]), mat, { face: out.toArray(), walk: o.walk });
  if (o.cap !== false) { const d = rows.at(-1)[0].clone().sub(rows[0][0]); fan(K, mat, rows[0], d.clone().negate()); fan(K, mat, rows.at(-1), d); }
}

/** Sections for loft: an ellipse, and a teardrop (round nose at +b, tail at -b) w wide and d deep over all. */
export const oval = (a, b, n = 12) => range(0, 1 - 1 / n, 1 / n).map((f) => [a * Math.cos(f * 2 * Math.PI), b * Math.sin(f * 2 * Math.PI)]);
const NACA = [0, 0.025, 0.08, 0.18, 0.32, 0.5, 0.7, 0.88, 1], th = (x) => 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
export const teardrop = (w, d, nose = 0.3) => [...NACA.map((x) => [w * th(x), d * (nose - x)]), ...NACA.slice(1, -1).reverse().map((x) => [-w * th(x), d * (nose - x)])];

/** A moulded block with its upright corners and top edge cut off by c: far fewer triangles than a rounded box. */
export function pad(K, mat, t0, t1, s0, s1, y0, y1, c = 0.012, o = {}) {
  const a = Math.abs(t1 - t0) / 2, b = Math.abs(s1 - s0) / 2, m = [(t0 + t1) / 2, 0, (s0 + s1) / 2], sec = [[a, b - c], [a - c, b], [c - a, b], [-a, b - c], [-a, c - b], [c - a, -b], [a - c, -b], [a, c - b]];
  loft(K, mat, [y0, y1 - c, y1].map((y) => [m[0], y, m[2]]), sec, [1, 0, 0], [0, 0, 1], { hard: true, ...o, k: [1, 1, 1 - c / Math.max(a, b)] });
}

/** A ring (shackle, grommet, coil of rope) about an axis. */
export function hoop(K, mat, p, R, r, axis = [0, 1, 0], seg = 12, sides = 5) {
  const g = new THREE.TorusGeometry(R, r, sides, seg); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), V(...axis).normalize())); g.translate(p[0], p[1], -p[2]); return K.add(g, mat);
}
export const ball = (K, mat, p, r, seg = 8) => K.add(new THREE.SphereGeometry(r, seg, Math.max(4, seg - 2)).translate(p[0], p[1], -p[2]), mat);

/** Lacing: a cord that goes from side to side between two rows of points. */
export function lace(K, mat, A, B, r = 0.003) {
  const n = Math.min(A.length, B.length); for (let i = 0; i < n; i++) { K.rod(A[i], B[i], r, mat, { seg: 4, open: true }); if (i + 1 < n) K.rod(B[i], A[i + 1], r, mat, { seg: 4, open: true }); }
}

/** A block with its cheeks and shackle: the sheaves turn about `axis`; n sheaves side by side. */
export function blk(K, C, p, r = 0.028, axis = [1, 0, 0], n = 1) {
  const a = V(...axis).normalize(), w = 0.011 * n + 0.004, e = (k) => [p[0] + a.x * k, p[1] + a.y * k, p[2] - a.z * k];
  K.rod(e(-w), e(w), r, C.black, { seg: 10 }); K.rod(e(-w - 0.003), e(w + 0.003), r * 0.4, C.steel, { seg: 6 });
}

/** The falls of a tackle between two blocks: n parts of rope, spread a little. */
export function falls(K, mat, a, b, n, spread = 0.012, r = 0.004) {
  for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * spread; K.rod([a[0] + o, a[1], a[2]], [b[0] + o * 0.8, b[1], b[2]], r, mat, { seg: 4, open: true }); }
}

/** A round inspection port in a deck: its rim, lid and the bar one turns it by. */
export function port(K, C, [t, y, s], r = 0.065) {
  K.rod([t, y - 0.004, s], [t, y + 0.008, s], r, C.black, { seg: 14 }); K.rod([t, y + 0.008, s], [t, y + 0.013, s], r * 0.8, C.black, { seg: 14, r2: r * 0.74 }); K.box(t - r * 0.5, t + r * 0.5, s - 0.007, s + 0.007, y + 0.012, y + 0.02, C.black);
}

/** A chainplate: a strap up from a deck edge with its pin and a bolt or two. */
export function tang(K, C, [t, y, s], h = 0.07, along = true) {
  const a = along ? [0.003, 0.016] : [0.016, 0.003]; K.box(t - a[0], t + a[0], s - a[1], s + a[1], y - 0.05, y + h, C.steel);
  const e = (k) => (along ? [t + k, y + h - 0.014, s] : [t, y + h - 0.014, s + k]); K.rod(e(-0.012), e(0.012), 0.005, C.steel, { seg: 6 });
}

/** A cam cleat on its wedge. */
export function cam(K, C, [t, y, s], across = false) {
  const b = across ? [0.03, 0.02] : [0.02, 0.03]; K.box(t - b[0], t + b[0], s - b[1], s + b[1], y, y + 0.012, C.black);
  for (const k of [-1, 1]) { const q = across ? [t, s + k * 0.011] : [t + k * 0.011, s]; K.rod([q[0], y + 0.012, q[1]], [q[0], y + 0.03, q[1]], 0.01, C.red ?? C.black, { seg: 6 }); }
  K.rod(across ? [t - 0.03, y + 0.034, s - 0.012] : [t - 0.012, y + 0.034, s - 0.03], across ? [t - 0.03, y + 0.034, s + 0.012] : [t + 0.012, y + 0.034, s - 0.03], 0.0025, C.steel, { seg: 4 });
}

/** A hatch in a deck: its dark frame, the lid, two hinges and a catch. [t, y, s] is its middle; w across, l along. */
export function hatch(K, C, [t, y, s], w = 0.3, l = 0.4) {
  K.box(t - w / 2 - 0.012, t + w / 2 + 0.012, s - l / 2 - 0.012, s + l / 2 + 0.012, y - 0.01, y + 0.008, C.black); pad(K, C.deck, t - w / 2, t + w / 2, s - l / 2, s + l / 2, y, y + 0.022, 0.012);
  for (const o of [-0.3, 0.3]) K.box(t + o * w - 0.018, t + o * w + 0.018, s + l / 2 - 0.012, s + l / 2 + 0.02, y + 0.018, y + 0.027, C.steel); K.box(t - 0.02, t + 0.02, s - l / 2 - 0.016, s - l / 2 + 0.014, y + 0.018, y + 0.028, C.steel);
}

/** A woven cloth for trampolines, in the given colour; mesh: an open weave one sees the water through from close by. */
export const weave = (name, color, mesh) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide, ...(mesh ? { alphaTest: 0.5 } : {}), map: tex(32, mesh ? 0.016 : 0.012, mesh ? 0.016 : 0.012, (g, n) => { g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); if (mesh) { g.fillStyle = '#b5b5b5'; g.fillRect(0, 0, n, n * 0.22); g.fillRect(0, 0, n * 0.22, n); g.clearRect(n * 0.56, n * 0.56, n * 0.32, n * 0.32); return; } g.fillStyle = '#8d8d8d'; g.fillRect(0, 0, n / 2, n / 2); g.fillRect(n / 2, n / 2, n / 2, n / 2); }) }), { name });
