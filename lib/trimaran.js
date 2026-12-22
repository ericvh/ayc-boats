// The floats, crossbeams and nets of a trimaran.

import { V, THREE, clamp, mix, range, spline } from './parts.js';

/** One float: her sections are those the physics floats her on (hydro.js, floats). */
export function floatHull(K, C, A, sd, mats) {
  const w = spline(A.half), k = spline(A.keelLine), ss = range(A.half[0][0], A.half.at(-1)[0], 0.22), cant = A.cant ?? 0;
  const at = (s, v, side) => { const y0 = k(s), h = Math.max(0.05, A.deck - y0), y = y0 + h * v; return V(sd * (A.x + cant * (y - A.deck)) + side * w(s) * Math.sqrt(1 - (1 - v) ** 3), y, s); };
  const vs = [1, 0.85, 0.65, 0.45, 0.3, 0.17, 0.08, 0.03, 0];
  K.grid(ss.map((s) => [...vs.map((v) => at(s, v, -1)), ...vs.slice(0, -1).reverse().map((v) => at(s, v, 1))]), mats[0], { flip: false });
  K.grid(ss.map((s) => range(-1, 1, 0.25).map((f) => { const p = at(s, 1, f); p.y += 0.035 * (1 - f * f); return p; })), mats[1], { walk: true, face: [0, 1, 0] });
  const e = vs.map((v) => at(ss[0], v, -1)), f = vs.map((v) => at(ss[0], v, 1)); K.grid(e.map((p, i) => [p, f[i]]), mats[0], { face: [0, 0, 1] });
}

export function floats(K, L, C, D) {
  const A = { ...L.H.amas, cant: D.amas.cant ?? 0.08 }, B = D.amas, hy = (s) => L.sheer(s) - 0.05;
  for (const sd of [-1, 1]) {
    floatHull(K, C, A, sd, [C.hull, C.grip]);
    for (const s of B.beams) { // crossbeams: arched, from the hull's side to the top of the float
      const r = B.beamR ?? 0.09, y0 = hy(s), y1 = A.deck - 0.02, u0 = L.De(s) - 0.12, u1 = A.x + 0.05;
      const rows = range(0, 1, 0.1).map((f) => { const t = mix(u0, u1, f), y = mix(y0, y1, f ** 1.4) + (B.arch ?? 0.12) * Math.sin(f * Math.PI), q = r * mix(1.15, 0.85, f); return range(0, 1, 1 / 12).map((g) => { const a = g * Math.PI * 2; return V(sd * t, y + q * 0.75 * Math.sin(a), s + q * 1.5 * Math.cos(a)); }); });
      K.grid(rows, C.beam ?? C.deck);
    }
    // the net, laced to the hull, the float and the two beams
    const [s0, s1] = [Math.min(...B.beams), Math.max(...B.beams)], q = range(s0 + 0.12, s1 - 0.12, 0.35), inn = (s) => L.De(s) - 0.02, out = A.x - 0.1;
    K.grid(q.map((s) => range(0, 1, 0.25).map((f) => V(sd * mix(inn(s), out, f), B.netY - 0.05 * Math.sin(f * Math.PI), s))), C.net, { walk: true, face: [0, 1, 0] });
    if (B.wingNet) K.grid(range(B.wingNet[0], s0 - 0.12, 0.35).map((s) => range(0, 1, 0.25).map((f) => V(sd * mix(inn(s), out, f), B.netY - 0.05 * Math.sin(f * Math.PI), s))), C.net, { walk: true, face: [0, 1, 0] });
    if (B.stays) for (const s of B.beams) K.rod([sd * (L.hb(s, 0.12) - 0.01), 0.12, s], [sd * (A.x - 0.12), A.deck - 0.1, s], 0.006, C.steel, { seg: 6 });
  }
}
