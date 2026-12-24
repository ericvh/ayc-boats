// Islander Bahama 30: what only she has. From Practical Sailor's review and its photographs: the seat over the lazarette that closes the
// after end of her T-shaped cockpit, the companionway that narrows towards its sill, the half-round teak above the windows, the
// moulded channel the genoa's track lies in beside the cabin, the class's mark on her quarters. The sizes are estimates.

import { beam, rrect, slab, tube, mix, range } from '../../lib/parts.js';

export function extra(K, C, { D, L, G, S }) {
  const c = D.cockpit;
  // the lazarette's seat across the stern: its moulding, the hatch in it with hinges aft and a hasp, the lip that takes the sleeping board
  const a = c.aft + 0.004, b = 0.73, w = Math.min(G.ch(a), G.ch(b)) - 0.012;
  K.rbox(-w, w, a, b, c.sole, c.seat, C.deck, 0.028, { walk: true });
  const lid = [0, c.seat, a + 0.25];
  slab(K, C.black, lid, rrect(1.024, 0.394, 0.036), -0.004, 0.0015); slab(K, C.deck, lid, rrect(1.01, 0.38, 0.03), 0, 0.007); slab(K, C.grip, lid, rrect(0.95, 0.32, 0.03), 0.007, 0.0095);
  for (const t of [-0.38, 0.38]) K.box(t - 0.03, t + 0.03, a + 0.045, a + 0.075, c.seat + 0.001, c.seat + 0.013, C.steel);
  K.box(-0.018, 0.018, b - 0.05, b + 0.004, c.seat - 0.045, c.seat + 0.01, C.steel);
  for (const sd of [-1, 1]) K.box(sd * (w - 0.3), sd * (w - 0.02), b - 0.03, b - 0.012, c.seat - 0.002, c.seat + 0.014, C.deck);

  // the companionway: 66 cm wide under the hatch, 40 at the sill, with teak up the slope
  const s = c.fwd, top = Math.min(G.roofY(s, G.door), G.edge(s) + 0.06) - 0.06;
  for (const sd of [-1, 1]) {
    const lo = [sd * 0.2, G.sill], hi = [sd * G.door, top], o = [sd * G.door, G.sill];
    K.sheet(s - 0.004, [lo, o, hi], C.deck); K.sheet(s + 0.024, [lo, o, hi], C.teak);
    beam(K, C.teak, [lo[0], lo[1], s + 0.008], [hi[0], hi[1], s + 0.008], 0.05, 0.022);
  }

  // half-round teak along the cabin's sides, above the windows
  const at = (sd, q) => { const f = 0.8, y = mix(G.base(q), G.edge(q), f); return [sd * (mix(G.half(q), G.top(q), f) + 0.006), y, q]; };
  for (const sd of [-1, 1]) tube(K, C.teak, range(c.fwd + 0.03, G.k - 0.04, 0.3).map((q) => at(sd, q)), 0.013, 6);

  // the raised lips of the channel each genoa track lies in
  const [ct, , cs] = S.sheeting.genoa.car;
  for (const sd of [-1, 1]) for (const d of [-0.05, 0.05]) tube(K, C.deck, range(cs - 0.95, cs + 0.95, 0.2).map((q) => [sd * (ct + d), L.deckY(q, ct + d) + 0.004, q]), 0.011, 6);

  // "B|30" on each quarter, abaft the cove stripe: strokes laid on the topsides
  const h = 0.085, y0 = L.sheer(0.7) - 0.13 - h * 0.62;
  const strokes = [
    [[0, 0], [0, 1], [0.42, 0.97], [0.5, 0.76], [0.4, 0.55], [0, 0.52]], [[0.4, 0.55], [0.56, 0.3], [0.44, 0.03], [0, 0]],
    [[0.86, -0.25], [0.86, 1.25], [1.16, 1.25], [1.16, -0.25], [0.86, -0.25]], [[0.93, -0.05], [1.02, 0.6], [1.09, 1.1]],
    [[1.5, 0.95], [1.78, 1], [1.92, 0.78], [1.7, 0.54], [1.94, 0.28], [1.8, 0.02], [1.48, 0.05]],
    [[2.36, 1], [2.2, 0.75], [2.2, 0.25], [2.36, 0], [2.54, 0.25], [2.54, 0.75], [2.36, 1]],
  ];
  for (const sd of [-1, 1]) for (const p of strokes) tube(K, C.stripe, p.map(([x, y]) => { const q = 0.7 + sd * (x - 1.27) * h, v = y0 + y * h; return [sd * (L.hb(q, v) + 0.0015), v, q]; }), 0.0042, 5);
}
