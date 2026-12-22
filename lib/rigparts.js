// What a rig is put together from: sections drawn along a spar, turned pieces, ropes, rigging screws, blocks, tackles, coils.
// Points are boat coordinates [t, y, s]. Everything here faces outwards, so it shows in the one-sided shared materials.

import { V, THREE, mix, range } from './parts.js';

export const mixP = (a, b, f) => a.map((v, i) => mix(v, b[i], f));
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const toward = (a, b, d) => mixP(a, b, d / dist(a, b));
export const off = (p, t = 0, y = 0, s = 0) => [p[0] + t, p[1] + y, p[2] + s];
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);

/** The line from a to b and two directions square to it: e1 as near starboard as can be (up, for a line across the boat), e2 = u x e1: forward for a mast, up for a boom that runs aft. */
function frame(a, b, ref) {
  const u = V(...b).sub(V(...a)).normalize(), e1 = ref ? V(...ref) : (Math.abs(u.x) > 0.9 ? Y : X).clone(); e1.addScaledVector(u, -e1.dot(u)).normalize();
  return [u, e1, new THREE.Vector3().crossVectors(u, e1)];
}
const ring = (c, e1, e2, pts) => pts.map(([a, b]) => c.clone().addScaledVector(e1, a).addScaledVector(e2, b));
const circle = (n) => range(0, n, 1).map((j) => [Math.cos((j / n) * Math.PI * 2), Math.sin((j / n) * Math.PI * 2)]);
const lid = (K, mat, r, flip) => { const c = r.slice(0, -1).reduce((m, p) => m.add(p), new THREE.Vector3()).divideScalar(r.length - 1); K.grid([r, r.map(() => c)], mat, { flip }); };

/**
 * Outlines of spars, n points round, as [across, along]: `along` is forward on a mast and up on a boom.
 * round and oval: an ellipse. pear: a mast extrusion, narrower aft with a flat face for the luff groove. wing: a rotating mast.
 * box: a boom, flat-sided. foil: a spreader.
 */
export function section(kind, w, d = w, n = 16) {
  return circle(n).slice(0, -1).map(([c, s]) => {
    if (kind === 'pear') return [w * c * (s < 0 ? 1 - 0.3 * s * s : 1), d * (s < 0 ? Math.max(-1, 1.12 * s) : s)];
    if (kind === 'wing') return [w * c * (s < 0 ? 1 - 0.6 * s * s : 1), d * s];
    if (kind === 'box') return [w * Math.sign(c) * Math.abs(c) ** 0.45, d * Math.sign(s) * Math.abs(s) ** 0.55];
    return [w * c, d * s];
  });
}

/**
 * A section drawn along a straight spar. path: [[t, y, s, scale across = 1, scale along = the same], ...]; sec from section(), or any
 * outline that goes round from `across` towards `along`. ref: the direction [t, y, s] `across` is to lie nearest, if not starboard.
 */
export function loft(K, mat, path, sec, caps = true, ref = null) {
  const [, e1, e2] = frame(path[0], path.at(-1), ref), out = [...sec, sec[0]];
  const rings = path.map(([t, y, s, ka = 1, kb = ka]) => ring(V(t, y, s), e1, e2, out.map(([a, b]) => [a * ka, b * kb])));
  K.grid(rings, mat, { flip: true });
  if (caps) { lid(K, mat, rings[0], false); lid(K, mat, rings.at(-1), true); }
}

/** A piece turned on a lathe, standing at a along dir. prof: [[radius, distance along], ...]; an end that has a radius is closed. */
export function turned(K, mat, a, dir, prof, seg = 8) {
  const [u, e1, e2] = frame(a, off(a, ...dir)), A = V(...a), c = circle(seg), cap = (p) => (p[0] > 1e-3 ? [[0, p[1]]] : []);
  K.grid([...cap(prof[0]), ...prof, ...cap(prof.at(-1))].map(([r, h]) => ring(A.clone().addScaledVector(u, h), e1, e2, c.map(([x, y]) => [r * x, r * y]))), mat, { flip: true });
}

/** A rope, wire or bent tube through points, one ring a point. r: a radius, or a function of 0..1 along it. */
export function sweep(K, mat, pts, r = 0.004, seg = 5, closed = false) {
  const P = pts.map((p) => V(...p)), n = P.length, c = circle(seg), rr = typeof r === 'function' ? r : () => r; let e1 = null;
  const rings = P.map((p, i) => {
    const u = (closed ? P[(i + 1) % n].clone().sub(P[(i + n - 1) % n]) : P[Math.min(i + 1, n - 1)].clone().sub(P[Math.max(i - 1, 0)])).normalize();
    e1 = e1 ? e1.clone().addScaledVector(u, -e1.dot(u)).normalize() : frame([0, 0, 0], [u.x, u.y, -u.z])[1];
    const e2 = new THREE.Vector3().crossVectors(u, e1), q = rr(i / (n - 1)); return ring(p, e1, e2, c.map(([x, y]) => [q * x, q * y]));
  });
  if (closed) rings.push(rings[0]);
  K.grid(rings, mat, { flip: true });
}

/** A thin flat strip standing off a spar's face, such as a luff groove or a track: from a to b, half-width w across the boat, proud by h towards `out` (+1 forward, -1 aft). */
export const strip = (K, mat, a, b, w, h, out) => loft(K, mat, [off(a, 0, 0, out * h / 2), off(b, 0, 0, out * h / 2)], [[w, -h / 2], [w, h / 2], [-w, h / 2], [-w, -h / 2]]);

/** A rigging screw from a towards b: a toggle and its pin, the lower stud, the barrel, the upper stud and the wire's terminal. Returns where the wire begins. */
export function turnbuckle(K, C, a, b, L = 0.25, r = 0.008) {
  const d = b.map((v, i) => v - a[i]);
  turned(K, C.steel, a, d, [[r * 0.95, 0], [r * 0.95, 0.12 * L], [r * 0.5, 0.14 * L], [r * 0.5, 0.3 * L], [r * 1.15, 0.32 * L], [r * 1.25, 0.5 * L], [r * 1.15, 0.7 * L], [r * 0.5, 0.72 * L], [r * 0.5, 0.86 * L], [r * 0.72, 0.88 * L], [r * 0.72, 0.99 * L], [0.002, L]], 6);
  const p = toward(a, b, 0.05 * L); K.rod(off(p, -r * 1.5), off(p, r * 1.5), r * 0.45, C.steel, { seg: 5 });
  return toward(a, b, L);
}

/** A block: a sheave between black cheeks, its axle across the boat ('t') or along it ('s'), and its shackle above (up = 1) or below (-1). */
export function blk(K, C, p, r = 0.025, axis = 't', up = 1) {
  const h = Math.max(0.008, r * 0.36), e = (d) => (axis === 't' ? off(p, d) : off(p, 0, 0, d));
  K.rod(e(-h), e(h), r, C.black, { seg: 10 }); K.rod(e(-h * 1.3), e(h * 1.3), r * 0.36, C.steel, { seg: 6 });
  if (up) K.rod(off(p, 0, up * r * 0.85), off(p, 0, up * (r + 0.02)), 0.0045, C.steel, { seg: 5 });
}

/** The parts of a tackle: n ropes side by side from a to b, spread across the boat (axis 0) or along it (2). */
export const tackle = (K, mat, a, b, n, gap = 0.01, axis = 0, r = 0.003) => { for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * gap, f = (p) => p.map((v, k) => (k === axis ? v + o : v)); K.rod(f(a), f(b), r, mat, { seg: 5, open: true }); } };

/** A horn cleat on a spar's side at p: `out` and `along` are unit directions [t, y, s]. */
export function horn(K, mat, p, out, along, L = 0.13) {
  const at = (d, h) => p.map((v, i) => v + along[i] * d + out[i] * h);
  for (const d of [-0.16, 0.16]) K.rod(at(d * L, -0.003), at(d * L, 0.022), 0.006, mat, { seg: 5 });
  sweep(K, mat, [at(-L / 2, 0.03), at(-L / 4, 0.024), at(L / 4, 0.024), at(L / 2, 0.03)], (f) => 0.0045 + 0.004 * Math.sin(f * Math.PI), 5);
}

/** A halyard's tail coiled and hung at p on the side sd of a spar: loops hanging down by `drop`, a turn round their neck. */
export function coil(K, mat, p, sd = 1, drop = 0.3, r = 0.004) {
  for (let i = 0; i < 3; i++) { const w = 0.03 + 0.012 * i, l = drop * (1 - 0.1 * ((i * 2) % 3)); sweep(K, mat, range(0, 11, 1).map((k) => { const a = (k / 12) * Math.PI * 2, b = 0.5 - 0.5 * Math.cos(a); return off(p, sd * (0.012 + 0.006 * i + 0.01 * Math.sin(a / 2)), -l * b, w * Math.sin(a) * (0.35 + 0.65 * Math.sin(b * 2.4))); }), r, 4, true); }
  sweep(K, mat, range(0, 7, 1).map((k) => { const a = (k / 8) * Math.PI * 2; return off(p, sd * (0.018 + 0.02 * Math.cos(a)), -0.055, 0.032 * Math.sin(a)); }), r, 4, true);
}

/** A sail rolled up along a line: thin at the ends, fattest at `fat` of the way, with the edge of its cloth winding round it when a second material is given. */
export function rolled(K, mat, a, b, r, fat = 0.35, edge = null, turns = 0) {
  const L = dist(a, b), f = (u) => r * (u < fat ? mix(0.5, 1, Math.sin((u / fat) * Math.PI / 2)) : mix(1, 0.34, ((u - fat) / (1 - fat)) ** 1.3)), us = [0, 0.04, 0.12, fat * 0.6, fat, mix(fat, 1, 0.3), mix(fat, 1, 0.6), 0.9, 0.97, 1];
  turned(K, mat, a, b.map((v, i) => v - a[i]), us.map((u) => [f(u) * (u === 0 || u === 1 ? 0.3 : 1), u * L]), 10);
  if (edge && turns) { const [u, e1, e2] = frame(a, b), A = V(...a), n = Math.round(turns * 7); sweep(K, edge, range(0, n, 1).map((k) => { const q = mix(0.03, 0.97, k / n), w = (k / 7) * Math.PI * 2, p = A.clone().addScaledVector(u, q * L).addScaledVector(e1, (f(q) + 0.001) * Math.cos(w)).addScaledVector(e2, (f(q) + 0.001) * Math.sin(w)); return [p.x, p.y, -p.z]; }), 0.004, 3); }
}
