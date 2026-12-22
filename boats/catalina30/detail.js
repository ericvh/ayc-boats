// Catalina 30: what only she has. The helmsman's seat across the after end of her T-shaped cockpit, the teak eyebrow
// along the cabin sides, the moulded boxes her two cowl vents stand on. All estimated from descriptions of the boat.

import { tube } from '../../lib/parts.js';

export function extra(K, C, { D, G }) {
  const c = D.cockpit, a = c.aft + 0.004, b = c.aft + 0.29, w = G.ch(b) - 0.012;
  // the helm seat: a moulded step across the well behind the wheel, nonskid on top
  K.rbox(-w, w, a, b, c.sole, c.seat, C.deck, 0.028, { walk: true });
  K.rbox(-w + 0.06, w - 0.06, a + 0.04, b - 0.04, c.seat, c.seat + 0.003, C.grip, 0.02);
  // the eyebrow: a strip of teak along each side of the cabin above the windows
  const at = (sd, s) => [sd * (G.half(s) + (G.top(s) - G.half(s)) * 0.87 + 0.006), G.base(s) + (G.edge(s) - G.base(s)) * 0.87, s];
  const ss = []; for (let s = c.fwd + 0.12; s < G.k - 0.25; s += 0.3) ss.push(s);
  for (const sd of [-1, 1]) tube(K, C.teak, ss.map((s) => at(sd, s)), 0.011, 5);
  // the boxes under the cowl vents at the after end of the cabin top
  for (const [t, s] of D.vents) { const y = G.roofY(s, Math.abs(t)); K.rbox(t - 0.1, t + 0.1, s - 0.13, s + 0.17, y - 0.02, y + 0.045, C.deck, 0.02); }
}
