// Pearson Ensign: what only she has. Published (see boat.js): wooden coamings, seats and cockpit sole, two fixed oval ports, cam cleats
// on the coachroof, a lazarette abaft the tiller. Estimated: the coamings' curve round the after end, every size and place here.

import { cam, rrect, slab, mix, range } from '../../lib/parts.js';

export function extra(K, C, { D, L, G }) {
  const c = D.cockpit, dy = (s, t) => L.deckY(s, t), [ca, cb, ch] = G.co(c.aft + 0.01);
  // the coaming carried round the after end of the cockpit in a curve: a board on edge, a little lower in the middle
  const arc = range(0, Math.PI, Math.PI / 14).map((q) => [(ca + cb) / 2 * Math.cos(q), c.aft - 0.27 * Math.sin(q), ch - 0.05 * Math.sin(q)]), w = (cb - ca) / 2;
  for (const [k, f] of [[1 + w / 0.7, 1], [1 - w / 0.7, -1]]) K.band(arc.map(([t, s]) => [t * k, dy(s, t) - 0.015, c.aft + (s - c.aft) * k]), arc.map(([t, s, y]) => [t * k, y, c.aft + (s - c.aft) * k]), C.teak, { face: [0, 0, f] });
  K.band(arc.map(([t, s, y]) => [t * (1 + w / 0.7), y, c.aft + (s - c.aft) * (1 + w / 0.7)]), arc.map(([t, s, y]) => [t * (1 - w / 0.7), y, c.aft + (s - c.aft) * (1 - w / 0.7)]), C.teak, { face: [0, 1, 0] });
  // floorboards: slats along the sole, on two bearers
  const n = 9, sw = (2 * G.wf(2) - 0.05) / n; for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * sw; K.box(t - sw / 2 + 0.006, t + sw / 2 - 0.006, c.aft + 0.04, c.fwd - 0.04, c.sole + 0.008, c.sole + 0.024, C.teak, { walk: true }); }
  for (const s of [c.aft + 0.5, c.fwd - 0.5]) K.box(-n * sw / 2, n * sw / 2, s - 0.02, s + 0.02, c.sole, c.sole + 0.008, C.teak);
  // the two oval ports: the square openings the builder cuts are filled in round an oval, and a bright frame laid on it
  const [w0, w1, v0, v1] = D.trunk.windows[0], ms = (w0 + w1) / 2, mv = (v0 + v1) / 2, hs = (w1 - w0) / 2, hv = (v1 - v0) / 2, hgt = Math.hypot(G.half(ms) - G.top(ms), G.edge(ms) - G.base(ms) + 0.01);
  const at = (sd, s, v, d) => [sd * (mix(G.half(s), G.top(s), v) + d), mix(G.base(s) - 0.01, G.edge(s), v), s], ex = 1 + 0.02 / hs, ev = 1 + 0.016 / (hv * hgt), cor = Math.atan2(ev, ex);
  const qs = [...new Set([...range(0, 2 * Math.PI, Math.PI / 14), cor, Math.PI - cor, Math.PI + cor, 2 * Math.PI - cor])].sort((a, b) => a - b);
  for (const sd of [-1, 1]) {
    const pt = (q, k, d) => at(sd, ms + hs * Math.cos(q) * k, mv + hv * Math.sin(q) * k, d), edge = (q) => Math.min(ex / Math.abs(Math.cos(q) || 1e-9), ev / Math.abs(Math.sin(q) || 1e-9));
    K.band(qs.map((q) => pt(q, 0.86, 0.011)), qs.map((q) => pt(q, edge(q), 0.011)), C.deck, { face: [sd, 0, 0] });
    K.band(qs.map((q) => pt(q, 0.82, 0.014)), qs.map((q) => pt(q, 1, 0.014)), C.steel, { face: [sd, 0, 0] });
    // cam cleats on the coachroof beside the hatch, for the lines led aft
    for (const [i, t0] of [G.door + 0.14, G.door + 0.21].entries()) cam(K, C, sd * t0, G.roofY(c.fwd + 0.12 + i * 0.04, t0) + 0.002, c.fwd + 0.12 + i * 0.04);
  }
  // the lazarette's lid in the after deck
  const ls = 0.36, ly = dy(ls, 0) + 0.002; slab(K, C.black, [0, ly, ls], rrect(0.4, 0.3, 0.036), -0.03, 0.002); slab(K, C.deck, [0, ly, ls], rrect(0.386, 0.286, 0.03), -0.03, 0.008); slab(K, C.grip, [0, ly, ls], rrect(0.33, 0.23, 0.03), 0.008, 0.0105);
  K.box(-0.014, 0.014, ls + 0.14, ls + 0.17, ly, ly + 0.016, C.steel);
}
