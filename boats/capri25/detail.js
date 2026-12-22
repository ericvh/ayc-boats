// Capri 25: what only she has. Published (see boat.js): the icebox under the companionway step, teak boarding plates on the side decks,
// a spinnaker for racing. Estimated: every size and place here.

import { block, padeye, rrect, slab } from '../../lib/parts.js';

export function extra(K, C, { D, L, S }) {
  const c = D.cockpit, dy = (s, t) => L.deckY(s, t);
  for (const sd of [-1, 1]) {
    // a teak plate on each side deck abreast of the cockpit, to step aboard on
    const s = c.fwd - 0.75, t = L.De(s) - 0.19; slab(K, C.teak, [sd * t, dy(s, t - 0.07) + 0.002, s], rrect(0.15, 0.42, 0.02), -0.01, 0.009);
    // the spinnaker sheet's block on the quarter and the twing's amidships
    for (const q of [S.sheeting.symmetric.car[2], c.fwd + 0.7]) { const u = sd * (L.De(q) - 0.12); padeye(K, C, u, dy(q, Math.abs(u)) + 0.002, q); block(K, C, [u, dy(q, Math.abs(u)) + 0.05, q], 0.026); }
  }
  // below: the icebox under the step at the foot of the companionway
  K.below(() => { const a = c.fwd + 0.34, y = D.cabin.sole; K.rbox(-0.21, 0.21, a, a + 0.5, y, y + 0.3, C.liner, 0.03); K.rbox(-0.215, 0.215, a - 0.005, a + 0.505, y + 0.3, y + 0.34, C.liner2, 0.015, { walk: true }); K.box(-0.07, 0.07, a - 0.012, a, y + 0.2, y + 0.24, C.steel); });
}
