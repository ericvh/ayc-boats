// Beneteau Oceanis 40.1: what only she has. The moulded bowsprit that her light-weather sails tack to, beside the bow roller, on its bobstay.
// The builder gives her length over it (12.87 m against 11.99 m for the hull); its section and where the bobstay lands are estimates.

import { beam } from '../../lib/parts.js';

export function extra(K, C, { D, L }) {
  const n = L.loa, y = L.sheer(n) - 0.015, t = 0.045, tip = [t, y + 0.03, D.loa + 0.86];
  beam(K, C.deck, [t, y, n - 0.55], [t, y + 0.012, n + 0.2], 0.15, 0.1);
  beam(K, C.deck, [t, y + 0.012, n + 0.2], tip, 0.11, 0.075);
  K.rbox(t - 0.045, t + 0.045, tip[2] - 0.05, tip[2] + 0.012, tip[1] - 0.045, tip[1] + 0.05, C.steel, 0.012);
  K.rod([t, tip[1] + 0.05, tip[2] - 0.02], [t, tip[1] + 0.085, tip[2] - 0.02], 0.014, C.steel, { seg: 6 });
  K.rod([t, tip[1] - 0.04, tip[2] - 0.03], [0, 0.42, n - 0.1], 0.005, C.steel, { seg: 5 });
}
