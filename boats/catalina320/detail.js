// Catalina 320: what only she has. At her stern the helm seat that lifts out of the walk-through, and the bathing ladder folded up on
// the step; in the cockpit well the after cabin's ports. All are published (Practical Sailor); their sizes and places are estimated.

import { tube, beam } from '../../lib/parts.js';

export function extra(K, C, { D, L, G }) {
  // the after cabin's three opening ports in the sides of the cockpit well (their number is published, their places are not)
  for (const [sd, s] of [[1, D.cockpit.fwd - 0.62], [1, D.cockpit.fwd - 1.3], [-1, D.cockpit.fwd - 0.62]]) {
    const w = G.wf(s), y = (D.cockpit.sole + D.cockpit.seat) / 2 + 0.03;
    K.rbox(sd * (w + 0.002), sd * (w - 0.012), s - 0.19, s + 0.19, y - 0.08, y + 0.08, C.steel, 0.03);
    K.rbox(sd * (w - 0.008), sd * (w - 0.015), s - 0.16, s + 0.16, y - 0.05, y + 0.05, C.darkGlass, 0.02);
  }
  const c = D.cockpit, w = c.well - 0.014, a = c.seatAft + 0.004, b = a + 0.36;
  K.rbox(-w, w, a, b, c.seat - 0.06, c.seat + 0.012, C.deck, 0.022, { walk: true });
  K.rbox(-w + 0.05, w - 0.05, a + 0.04, b - 0.04, c.seat + 0.012, c.seat + 0.015, C.grip, 0.02);
  const s = L.lean(0, L.frac(0, c.sole)) + 0.07, y = c.sole, h = 0.78;
  tube(K, C.steel, [[-0.16, y, s], [-0.16, y + h, s + 0.03], [0.16, y + h, s + 0.03], [0.16, y, s]], 0.012, 6);
  for (const f of [0.2, 0.5, 0.8]) beam(K, C.teak, [-0.16, y + h * f, s + 0.03 * f], [0.16, y + h * f, s + 0.03 * f], 0.05, 0.016);
  for (const t of [-0.16, 0.16]) K.rod([t, y, s], [t, y + 0.012, s], 0.026, C.steel, { seg: 8 });
}
