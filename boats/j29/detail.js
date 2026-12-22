// J/29: what only she has. Published (see boat.js): the sheet winches forward of the traveller, two compasses in the coachroof's bulkhead.
// Estimated: the moulded coamings the winches stand on, the blocks on the rail, every size and place here.

import { THREE, block, padeye, mix } from '../../lib/parts.js';

export function extra(K, C, { D, L, G, S }) {
  const c = D.cockpit, dy = (s, t) => L.deckY(s, t), [wt, wy, ws] = S.sheeting.genoa.stbd[0], [, , ts] = S.fit.traveller, top = wy - 0.058;
  for (const sd of [-1, 1]) {
    // a coaming each side from the cabin aft to the traveller, the winch on its after end and a pocket for the handle in its face
    K.rbox(sd * (wt - 0.16), sd * (wt + 0.13), ts + 0.13, c.fwd + 0.02, dy(ws, wt) - 0.03, top, C.deck, 0.035, { walk: true });
    K.box(sd * (wt - 0.164), sd * (wt - 0.158), ws + 0.3, ws + 0.62, top - 0.075, top - 0.02, C.black);
    // the spinnaker sheet's block on the quarter, the guy's and the twing's on the rail amidships
    for (const s of [0.4, c.fwd - 0.2, c.fwd + 1.1]) { const u = sd * (L.De(s) - 0.12); padeye(K, C, u, dy(s, Math.abs(u)) + 0.002, s); block(K, C, [u, dy(s, Math.abs(u)) + 0.055, s], 0.03); }
  }
  // the second compass, to starboard of the hatch
  const ct = G.door + 0.16, yc = mix(dy(c.fwd, ct), G.roofY(c.fwd, ct), 0.55); K.rod([ct, yc, c.fwd], [ct, yc, c.fwd - 0.013], 0.062, C.black, { seg: 14 }); K.add(new THREE.SphereGeometry(0.05, 12, 8).scale(1, 1, 0.55).translate(ct, yc, -(c.fwd - 0.013)), C.darkGlass);
}
