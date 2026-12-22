// The floats, crossbeams and nets of a trimaran.
//
// Keys of `amas` in boat.js that shape what is seen (x, half, s0, s1, aft, deck and keelLine are what she floats on: leave them):
//   beams     s of the after and the forward beam.          netY    height of the nets.
//   beam      'fold' (a moulded beam that hinges on the main hull's deck, held by a pair of struts beneath: the Farrier and Corsair boats)
//             or 'tube' (a round spar in a socket at each end). Default 'fold' for a boat with a cabin, else 'tube'.
//   beamR     half the depth of a moulded beam at mid-span, or a tube's radius, m. Default 0.09.     arch   how far the beam arches up, m. Default 0.12.
//   colour    the beams' colour. Default the deck's for a moulded beam, carbon black for a tube.
//   stays     true: a stay from low on the main hull to the outer end of each tube beam. Default false.
//   cant      how far the floats lean in, m a metre of height. Default 0.08.     nose   radius of a float's stem, m. Default 0.035.
//   round     true: small floats of round section without a deck edge (the Weta). Default false.
//   stripe    a band along each float's outer side, [from, to] as shares of her depth; false for none. Default [0.74, 0.86].
//   hatch     s of a hatch in each float's deck; false for none. Default ahead of the forward beam.     ports   s of inspection ports. Default one abaft the after beam.
//   net       'tramp' for woven cloth in place of open netting. Default netting.     netColour   the cloth's colour.
//   bowNet    s on the main hull where a triangular net ahead of the forward beam ends. Default none.
//   sternRake how far forward a float's transom leans at the deck, m (the Corsairs' floats). Default 0.
// A shroud's chainplate is put on each float at rig.chainAt.

import { V, THREE, paint, cleat, mix, range, spline } from './parts.js';
import { fan, loft, oval, pad, hoop, lace, port, tang, hatch, weave } from './multi.js';

const pw = (x, e) => Math.sign(x) * Math.abs(x) ** e, BOX = range(0, 13 / 14, 1 / 14).map((f) => [1.5 * pw(Math.cos(f * 2 * Math.PI), 0.6), 0.75 * pw(Math.sin(f * 2 * Math.PI), 0.6)]);

export function floats(K, L, C, D) {
  const B = D.amas, A = L.H.amas, cant = B.cant ?? 0.08, w = spline(A.half), k = spline(A.keelLine), s0 = A.half[0][0], s1 = A.half.at(-1)[0], nose = B.nose ?? 0.035, crown = 0.035, rk = B.sternRake ?? 0;
  const kind = B.beam ?? (D.trunk ? 'fold' : 'tube'), tube = kind === 'tube', r = B.beamR ?? 0.09, arch = B.arch ?? 0.12, bm = B.colour == null && !tube ? C.deck : paint(`${D.id}-beam`, B.colour ?? 0x1d1f22, 0.35);
  const wf = (s) => (s >= s1 ? 0 : s > s1 - nose ? nose * Math.sqrt(1 - ((s - s1 + nose) / nose) ** 2) : Math.max(w(s), nose)), form = (v) => (B.round ? 2 * Math.sqrt(v * (1 - v)) : Math.sqrt(1 - (1 - v) ** 3) * (v > 0.88 ? 1 - 0.07 * ((v - 0.88) / 0.12) ** 2 : 1));
  const ss = [...range(s0, s1 - nose, (s1 - s0) / 30), s1 - nose * 0.55, s1 - nose * 0.15, s1], vs = B.round ? [0.86, 0.72, 0.55, 0.4, 0.26, 0.14, 0.05, 0] : [1, 0.95, 0.85, 0.66, 0.46, 0.3, 0.17, 0.08, 0.03, 0];
  const net = B.net === 'tramp' ? weave(`${D.id}-net`, B.netColour ?? 0x34373c) : C.net, [bA, bB] = [Math.min(...B.beams), Math.max(...B.beams)], ny = B.netY;
  for (const sd of [-1, 1]) {
    // the float: skin, transom, deck with its non-skid, stripe, hatch and ports
    const at = (s, v, side) => { const y0 = k(Math.min(s, s1)), y = y0 + Math.max(0.05, A.deck - y0) * v; return V(sd * (A.x + cant * (y - A.deck)) + side * wf(s) * form(v), y, s === s0 ? s + rk * v : s); }, P = ss.map((s) => [...vs.map((v) => at(s, v, -1)), ...vs.slice(0, -1).reverse().map((v) => at(s, v, 1))]);
    const dk = (s, f, dy = 0) => V(sd * A.x + f * wf(s) * 0.93, A.deck + crown * (1 - f * f) + dy, s === s0 ? s + rk : s), fo = (s) => A.x - wf(s) * 0.93;
    K.grid(P, C.hull, { flip: false }); fan(K, C.hull, B.round ? [...P[0], at(s0, 0.95, 1), at(s0, 1, 0), at(s0, 0.95, -1)] : P[0], new THREE.Vector3(0, 0, 1)); K.rod([sd * A.x, k(s0) + 0.06, s0 + 0.004], [sd * A.x, k(s0) + 0.06, s0 - 0.012], 0.014, C.black, { seg: 8 });
    if (B.round) K.grid(ss.map((s) => [at(s, 0.86, -1), at(s, 0.95, -1), at(s, 1, 0), at(s, 0.95, 1), at(s, 0.86, 1)]), C.hull, { walk: true, face: [0, 1, 0] });
    else {
      K.grid(ss.map((s) => [-1, -0.6, -0.2, 0.2, 0.6, 1].map((f) => dk(s, f))), C.deck, { walk: true, face: [0, 1, 0] });
      for (const [a, b] of [[s0 + 0.35, bA - 0.3 - r], [bA + 0.3 + r, bB - 0.3 - r], [bB + 0.3 + r, mix(bB, s1, 0.55)]]) if (b - a > 0.3) K.grid(range(a, b, 0.25).map((s) => [-0.72, -0.25, 0.25, 0.72].map((f) => dk(s, f, 0.003))), C.grip, { walk: true, face: [0, 1, 0] });
      const st = B.stripe === undefined ? [0.74, 0.86] : B.stripe; if (st) { const q = ss.slice(0, -3), e = (s, v) => { const p = at(s, v, sd); return [p.x + sd * 0.003, p.y, s]; }; K.band(q.map((s) => e(s, st[0])), q.map((s) => e(s, st[1])), C.stripe); }
      const h = B.hatch === undefined ? bB + r + 0.75 : B.hatch; if (h && wf(h) > 0.16) { const p = dk(h, 0, 0.002); hatch(K, C, [p.x, p.y, h], Math.min(0.3, wf(h) * 1.1), 0.4); }
    }
    if (!B.round) { const a = dk(s0 + 0.3, 0), b = dk(s1 - 0.45, 0); cleat(K, C, a.x, a.y, s0 + 0.3, 0.14); hoop(K, C.steel, [b.x, b.y + 0.012, s1 - 0.45], 0.018, 0.004, [1, 0, 0], 8, 4); }      // a mooring cleat aft and an eye forward
    for (const s of B.ports ?? (B.round ? [] : [bA - r - 0.55])) { const p = dk(s, 0, 0.004); port(K, C, [p.x, p.y, s]); }
    const c = D.rig?.chainAt; if (c) { const p = dk(c[2], (c[0] - A.x) / (wf(c[2]) * 0.93)); tang(K, C, [sd * c[0], p.y, c[2]], Math.max(0.05, c[1] - p.y + 0.02)); }

    // crossbeams, from the main hull's side to the float's deck
    const hy = (s) => L.sheer(s) - 0.05, path = (s, f) => [mix(L.De(s) - 0.12, A.x + 0.05, f), mix(hy(s), A.deck - 0.02, f ** 1.4) + arch * Math.sin(f * Math.PI)], q = (f) => (tube ? r : r * mix(1.15, 0.85, f)), fs = range(0, 1, 0.1), sec = tube ? oval(r, r, 12) : BOX.map(([a, b]) => [a * r, b * r]);
    const run = (s, a, b, mat, k = 1, o) => { const g = range(a, b, Math.min(0.1, (b - a) / 2)); loft(K, mat, g.map((f) => { const [t, y] = path(s, f); return [sd * t, y, s]; }), sec, [0, 0, 1], [0, 1, 0], { k: g.map((f) => (k * q(f)) / r), ...o }); };
    for (const s of B.beams) {
      run(s, 0, 1, bm, 1, { cap: tube });
      if (tube) {
        run(s, 0.02, 0.1, C.deck, 1.22); if (B.round) pad(K, C.hull, sd * A.x - 0.11, sd * A.x + 0.11, s - r * 1.7, s + r * 1.7, A.deck - 0.05, A.deck + r * 1.25, r * 0.7); else run(s, 0.9, 0.985, C.deck, 1.22); run(s, 0.1, 0.112, C.steel, 1.26, { cap: false }); run(s, 0.888, 0.9, C.steel, 1.26, { cap: false });
        if (B.stays) { const [t, y] = path(s, 0.86), a = [sd * (L.hb(s, 0.12) - 0.01), 0.12, s]; K.rod(a, [sd * t, y - r, s], 0.006, C.steel, { seg: 6 }); K.box(a[0] - 0.012, a[0] + 0.012, s - 0.02, s + 0.02, 0.09, 0.15, C.steel); }
      } else {
        const [t0, y0] = path(s, 0.05), [t1, y1] = path(s, 0.36), yl = L.sheer(s) * 0.36;
        for (const o of [-1, 1]) {
          K.rod([sd * t0, y0 + q(0.05) * 0.7, s + o * r], [sd * t0, y0 + q(0.05) * 0.75 + 0.012, s + o * r], 0.021, C.steel, { seg: 8 }); K.rod([sd * t0, y0 + q(0.05) * 0.75 + 0.012, s + o * r], [sd * t0, y0 + q(0.05) * 0.75 + 0.024, s + o * r], 0.012, C.steel, { seg: 6 });
          const s2 = s + o * r * 1.35, a = [sd * (L.hb(s2, yl) - 0.012), yl, s2], b = [sd * t1, y1 - q(0.36) * 0.72, s2]; K.rod(a, b, 0.019, C.alu, { seg: 8 });
          K.box(a[0] - 0.02, a[0] + 0.02, s2 - 0.03, s2 + 0.03, yl - 0.04, yl + 0.04, C.steel); K.box(b[0] - 0.025, b[0] + 0.025, s2 - 0.024, s2 + 0.024, b[1] - 0.02, b[1] + 0.03, C.steel);
          K.box(sd * (L.De(s) - 0.03), sd * (L.De(s) + 0.012), s + o * r * 1.52, s + o * r * 1.52 + o * 0.012, hy(s) - 0.02, hy(s) + r * 0.9, C.steel);                                    // the hinge's cheek at the deck edge
        }
        K.rod([sd * t1, y1 - q(0.36) * 0.72, s - r * 1.5], [sd * t1, y1 - q(0.36) * 0.72, s + r * 1.5], 0.009, C.steel, { seg: 6 });
      }
    }

    // the net between the beams: a rope round its edge, laced to the hull, the float and the two beams
    const d = (tube ? r : r * 1.5) + 0.07, hi = (s) => Math.min(L.De(s), L.hb(s, Math.min(ny, L.sheer(s) - 0.02))), inn = (s) => hi(s) + 0.07, out = (s) => fo(s) - 0.07, n0 = bA + d, n1 = bB - d, pitch = (n1 - n0) / Math.round((n1 - n0) / 0.17);
    const np = (s, f) => [sd * mix(inn(s), out(s), f), ny - 0.05 * Math.sin(f * Math.PI), s], rows = range(n0, n1, 0.3), cols = range(0, 1, 0.25), rope = (pts) => K.pipe(pts, 0.007, C.sheet, { seg: 5 });
    K.grid(rows.map((s) => cols.map((f) => V(...np(s, f)))), net, { walk: true, face: [0, 1, 0] });
    for (const f of [0, 1]) { rope(rows.map((s) => np(s, f))); const e = range(n0, n1 - pitch, pitch); lace(K, C.sheet, e.map((s) => np(s, f)), e.map((s) => (f ? [sd * fo(s + pitch / 2), A.deck + 0.012, s + pitch / 2] : [sd * hi(s + pitch / 2), ny + 0.03, s + pitch / 2])), 0.003); }
    for (const [s, sb, o] of [[n0, bA, 1], [n1, bB, -1]]) {
      rope(cols.map((f) => np(s, f))); const e = range(0.03, 0.94, 0.06);
      lace(K, C.sheet, e.map((f) => np(s, f)), e.map((f) => { const t = mix(inn(s), out(s), f + 0.03), g = (t - L.De(sb) + 0.12) / (A.x + 0.17 - L.De(sb)), [, y] = path(sb, g); return [sd * t, y - q(g) * (tube ? 0.5 : 0.35), sb + o * q(g) * (tube ? 0.86 : 1.42)]; }), 0.003);
    }
    if (B.bowNet) { // a triangle ahead of the forward beam, its outer edge a rope from the beam's end to the hull
      const a = bB + d, b = B.bowNet, o = (s) => mix(out(a) - 0.1, hi(b) + 0.05, (s - a) / (b - a)), p = (s, f) => [sd * mix(hi(s) + 0.05, Math.max(hi(s) + 0.05, o(s)), f), ny + 0.02 * ((s - a) / (b - a)) - 0.03 * Math.sin(f * Math.PI), s], g = range(a, b, 0.3);
      K.grid(g.map((s) => cols.map((f) => V(...p(s, f)))), net, { walk: true, face: [0, 1, 0] }); rope(g.map((s) => p(s, 1))); rope(cols.map((f) => p(a, f))); const e = range(a, b - 0.2, 0.2); lace(K, C.sheet, e.map((s) => p(s, 0)), e.map((s) => [sd * (hi(s + 0.1) - 0.02), ny + 0.05, s + 0.1]), 0.003);
    }
  }
}
