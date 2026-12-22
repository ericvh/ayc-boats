// J/22: what only she has. Published (see boat.js): the traveller across the middle of the cockpit, a lifting eye for the crane, a small
// outboard. Estimated: the mainsheet's pedestal on the sole, the bracket and its side, every size and place here.

import { THREE, beam, block, cam, padeye, tube, turned } from '../../lib/parts.js';

export function extra(K, C, { D, L, G, S }) {
  const c = D.cockpit, dy = (s, t) => L.deckY(s, t), ry = (s, t) => G.roofY(s, t), [, , ts] = S.fit.traveller, tr = (y) => L.lean(0, L.frac(0, y));
  // the mainsheet's pedestal on the sole ahead of the traveller: a tapered post, a swivelling arm with its ratchet block and cam
  const ps = ts + 0.34, py = c.sole + 0.34; turned(K, C.deck, [0, c.sole, ps], [[0.075, 0], [0.07, 0.02], [0.04, 0.3], [0.04, 0.34], [0.002, 0.34]], 12); K.rod([0, py, ps], [0, py + 0.02, ps], 0.03, C.black, { seg: 10 });
  beam(K, C.alu, [0, py + 0.02, ps - 0.01], [0, py + 0.07, ps + 0.1], 0.036, 0.008); cam(K, C, 0, py + 0.068, ps + 0.095); block(K, C, [0, py + 0.07, ps], 0.03);
  for (const sd of [-1, 1]) {
    // on the roof by the hatch: cam cleats and bullseyes for the spinnaker halyard and the pole's lift and downhaul
    for (const [i, t0] of [G.door + 0.14, G.door + 0.21].entries()) { const u = sd * t0, s = c.fwd + 0.5 + i * 0.05; cam(K, C, u, ry(s, t0) + 0.002, s); K.rod([u, ry(s + 0.14, t0), s + 0.14], [u, ry(s + 0.14, t0) + 0.016, s + 0.14], 0.012, C.black, { seg: 8 }); }
    // the spinnaker sheet's block on the quarter and the twing's amidships; a hiking strap along each side of the well
    for (const s of [0.35, c.fwd + 0.6]) { const u = sd * (L.De(s) - 0.1); padeye(K, C, u, dy(s, Math.abs(u)) + 0.002, s); block(K, C, [u, dy(s, Math.abs(u)) + 0.05, s], 0.024); }
  }
  // the outboard's bracket on the transom, to starboard
  const bt = 0.46, by = 0.46, bs = tr(by);
  for (const k of [-0.08, 0.08]) { K.box(bt + k - 0.004, bt + k + 0.004, bs - 0.006, bs + 0.02, by - 0.15, by + 0.11, C.alu); tube(K, C.alu, [[bt + k, by + 0.09, bs], [bt + k, by + 0.11, bs - 0.13], [bt + k, by + 0.05, bs - 0.18]], 0.01, 6); K.rod([bt + k, by - 0.13, bs], [bt + k, by - 0.02, bs - 0.16], 0.008, C.alu, { seg: 6 }); }
  K.rbox(bt - 0.115, bt + 0.115, bs - 0.21, bs - 0.165, by - 0.11, by + 0.13, C.black, 0.012);
  // below: the lifting eye on the keel bolts under the hatch, and the strop she is lifted by coiled beside it
  K.below(() => {
    const y = D.cabin.sole, ks = Math.min(D.keel.centre, c.fwd + 0.75); K.box(-0.05, 0.05, ks - 0.16, ks + 0.16, y + 0.002, y + 0.028, C.steel);
    K.rod([0, y + 0.028, ks], [0, y + 0.09, ks], 0.012, C.steel, { seg: 8 }); K.add(new THREE.TorusGeometry(0.035, 0.008, 6, 12).rotateY(Math.PI / 2).translate(0, y + 0.12, -ks), C.steel);
  });
}
