// Catalina 22: what only she has. Her seat lockers are on the port side alone (the galley and a berth are under the starboard
// seat): the big one, and the fuel locker at its after end with its vent, next to the outboard.

import { slab, rrect } from '../../lib/parts.js';

export function extra(K, C, { D, G }) {
  const c = D.cockpit, y = c.seat;
  for (const [a, b, fuel] of [[0.4, 0.82, true], [0.98, 1.86]]) {
    const t0 = c.well + 0.05, t1 = G.ch((a + b) / 2) - 0.045, w = t1 - t0, l = b - a, m = (a + b) / 2, at = [-(t0 + t1) / 2, y, m];
    slab(K, C.black, at, rrect(w + 0.014, l + 0.014, 0.036), 0.003, 0.0045); slab(K, C.deck, at, rrect(w, l, 0.03), 0.003, 0.01); slab(K, C.grip, at, rrect(w - 0.06, l - 0.06, 0.03), 0.01, 0.0125);
    for (const f of [0.25, 0.75]) K.box(-t1 - 0.022, -t1 + 0.012, a + l * f - 0.025, a + l * f + 0.025, y + 0.004, y + 0.014, C.steel);      // hinges outboard
    K.box(-t0 + 0.02, -t0 + 0.05, m - 0.016, m + 0.016, y - 0.05, y + 0.012, C.steel);                                                  // the hasp, down the well's side
    if (fuel) { const s = a - 0.07, t = -G.co(s)[0] + 0.004; K.rod([t, y + 0.12, s], [t + 0.012, y + 0.12, s], 0.022, C.steel, { seg: 10 }); K.rod([t + 0.012, y + 0.12, s], [t + 0.014, y + 0.12, s], 0.014, C.black, { seg: 8 }); }      // the locker's vent in the coaming
  }
}
