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
