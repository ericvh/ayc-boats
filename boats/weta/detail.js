// The Weta's own pieces: the gennaker's furler at the end of her prod with its endless line, and the retrieval line's ring.
import { range } from '../../lib/parts.js';

export function extra(K, C, { D, L }) {
  const e = [0, L.sheer(L.loa) + 0.06, D.loa + D.sprit - 0.04], y = e[1] + D.spritR;
  K.rod([0, y, e[2]], [0, y + 0.012, e[2]], 0.012, C.steel, { seg: 6 }); K.rod([0, y + 0.012, e[2]], [0, y + 0.04, e[2]], 0.036, C.black, { seg: 12 }); K.rod([0, y + 0.04, e[2]], [0, y + 0.075, e[2]], 0.009, C.steel, { seg: 6 });
  const ss = range(2.2, D.loa - 0.25, 0.4);      // the furling line, down the port side of the deck to a cleat by the cockpit
  K.pipe([...ss.map((s) => [-(L.De(s) - 0.06), L.deckY(s, L.De(s) - 0.06) + 0.012, s]), [-0.04, L.sheer(L.loa) + 0.09, D.loa - 0.05], [-0.03, y + 0.025, e[2]]], 0.003, C.red, { seg: 4 });
  K.box(-(L.De(2.2) - 0.06) - 0.012, -(L.De(2.2) - 0.06) + 0.012, 2.15, 2.21, L.deckY(2.2, L.De(2.2) - 0.06), L.deckY(2.2, L.De(2.2) - 0.06) + 0.02, C.black);
}
