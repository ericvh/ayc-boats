// What only a Laser has, over what lib/ builds for every dinghy.
// From the builder's rigging manual and the ILCA class rules: the mast is in two halves with a plastic collar where they meet; the
// sail has a sleeve for a luff and stays on the mast (put away it is rolled round the mast and tied); the sheet goes from the
// boom's end down to the traveller's block, back up and along the boom; the outhaul is cleated in a clam cleat on top of the boom;
// the rudder's downhaul is made fast to a cleat on the tiller; a rubber brake stands at the forward end of the board's slot.
// Estimated: where on the boom and the tiller these pieces are, and every size.

import { THREE } from '../../lib/parts.js';
import { rolled, blk } from '../../lib/rigparts.js';

export function extra(K, C, { D, G, R, S }) {
  const M = S.main, at = R.at, nk = R.neck, top = R.top + 0.12, piv = M.neck[1], yb = (s) => M.neck[0] + ((M.clew[0] - M.neck[0]) * (piv - s)) / (piv - M.clew[1]), bd = 0.028, aft = R.clewS - 0.12;
  const hoop = (y, r, mat) => K.add(new THREE.TorusGeometry(r, 0.006, 5, 12).rotateX(Math.PI / 2).translate(0, y, -at(y)), mat);
  const yj = G.foot + (top - G.foot) * 0.47; K.rod([0, yj - 0.006, at(yj)], [0, yj + 0.024, at(yj + 0.024)], 0.0335, C.black, { seg: 12 });      // the collar of the top half
  // the sheet's after block on the boom's end, and the sheet under the boom between its two blocks
  const eb = [0, yb(aft + 0.06) - bd - 0.04, aft + 0.06], fb = piv - (piv - M.clew[1]) * (S.sheeting?.main?.block ?? 0.52), mid = (aft + 0.06 + fb) / 2;
  K.as('boom', () => {
    blk(K, C, eb, 0.02, 't', 1); K.rod([0, eb[1] + 0.012, eb[2]], [0, yb(mid) - bd - 0.012, mid], 0.0034, C.sheet, { seg: 5 }); K.rod([0, yb(mid) - bd - 0.012, mid], [0, yb(fb) - bd - 0.03, fb + 0.02], 0.0034, C.sheet, { seg: 5 });
    K.box(-0.012, 0.012, mid - 0.02, mid + 0.02, yb(mid) - bd - 0.016, yb(mid) - bd, C.black);                                             // the strap that carries it amidships
    const cs = piv - 1.05; K.box(-0.009, 0.009, cs - 0.035, cs + 0.035, yb(cs) + bd - 0.001, yb(cs) + bd + 0.013, C.alu); K.rod([0, yb(aft) + bd + 0.008, aft + 0.03], [0, yb(cs) + bd + 0.014, cs], 0.0026, C.red, { seg: 4 });      // the outhaul in its clam cleat
    const vs = piv - 0.62; K.box(-0.01, 0.01, vs - 0.045, vs + 0.045, yb(vs) - bd - 0.006, yb(vs) - bd + 0.001, C.steel);                    // the slot the vang's key hooks into
  });
  // put away: the sail rolled round the mast and tied, and the sheet down from the boom's end to the traveller
  K.as('mainStow', () => {
    rolled(K, C.sail, [0, nk + 0.16, at(nk + 0.16)], [0, top - 0.03, at(top - 0.03)], 0.085, 0.14, C.cover, 7);
    for (const y of [nk + 0.5, nk + 1.7]) hoop(y, 0.083 - (y - nk) * 0.012, C.stripe);
    const tr = G.tub.tr; if (tr) K.rod([0, eb[1] - 0.02, eb[2]], [0, D.tiller.y + 0.1, (tr.s ?? 0.07) + 0.005], 0.0034, C.sheet, { seg: 5 });
  });
  // the rudder's downhaul along the tiller to its cleat, and the plate the traveller rubs on
  K.as('rudder', () => {
    const q = D.tiller, r = D.rudder, y = (s) => q.y - 0.05 + (0.13 * (s + 0.085)) / (r.s + q.length + 0.085);
    K.rod([-0.016, y(-0.02) - 0.03, -0.02], [-0.017, y(0.4) + 0.004, 0.4], 0.0022, C.sheet, { seg: 4 }); K.box(-0.026, -0.014, 0.39, 0.45, y(0.42) - 0.004, y(0.42) + 0.012, C.black);
    K.box(-0.014, 0.014, 0.0, 0.16, y(0.08) + 0.014, y(0.08) + 0.019, C.steel);
  });
  { const [, s1] = G.tub.slot, yd = G.tub.deck(s1, 0); K.box(-0.022, 0.022, s1 + 0.004, s1 + 0.03, yd - 0.002, yd + 0.022, C.black); }      // the board's brake
}
