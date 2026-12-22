// J/24: what only she has. Published (see boat.js): the traveller bar across the middle of the cockpit, a fixed outboard bracket on the
// transom, the icebox that is the companionway step, a bar on the keel bolts to lift her by. Estimated: every size and place here.

import { THREE, beam, block, cam, padeye, rrect, slab, tube, mix } from '../../lib/parts.js';

export function extra(K, C, { D, L, G, S }) {
  const c = D.cockpit, dy = (s, t) => L.deckY(s, t), ry = (s, t) => G.roofY(s, t), [, ty, ts] = S.fit.traveller, tr = (y) => L.lean(0, L.frac(0, y));
  const lid = (t, s, w, l, y) => { slab(K, C.black, [t, y, s], rrect(w + 0.014, l + 0.014, 0.036), -0.03, 0.002); slab(K, C.deck, [t, y, s], rrect(w, l, 0.03), -0.03, 0.008); slab(K, C.grip, [t, y, s], rrect(w - 0.06, l - 0.06, 0.03), 0.008, 0.0105); };
  // the mainsheet's swivel cleat on a bracket ahead of the bar, and a foot chock either side of the well for the helmsman
  const y0 = ty - 0.045; K.box(-0.045, 0.045, ts + 0.05, ts + 0.15, y0 - 0.012, y0, C.alu); K.rod([0, y0, ts + 0.11], [0, y0 + 0.03, ts + 0.11], 0.022, C.black, { seg: 10 });
  beam(K, C.alu, [0, y0 + 0.03, ts + 0.1], [0, y0 + 0.075, ts + 0.19], 0.036, 0.008); cam(K, C, 0, y0 + 0.07, ts + 0.185); block(K, C, [0, y0 + 0.065, ts + 0.11], 0.026);
  for (const sd of [-1, 1]) {
    const t = sd * (c.well + 0.07); slab(K, C.deck, [t, dy(ts - 0.3, t), ts - 0.3], [[-0.03, -0.16], [0.03, -0.16], [0.03, 0.16], [-0.03, 0.16]], -0.01, 0.035);
    // lids of the cockpit lockers in the deck either side of the well, abaft the traveller, each with its hasp
    const ls = mix(c.aft, ts, 0.5), lt = sd * (c.well + 0.36); lid(lt, ls, 0.4, 0.62, dy(ls, c.well + 0.16) + 0.002); K.box(lt - sd * 0.2 - 0.014, lt - sd * 0.2 + 0.014, ls - 0.02, ls + 0.02, dy(ls, c.well + 0.14), dy(ls, c.well + 0.14) + 0.018, C.steel);
    // on the roof by the hatch: cam cleats and bullseyes for the spinnaker halyard, the pole's lift and downhaul; a second compass to starboard
    for (const [i, t0] of [G.door + 0.16, G.door + 0.24].entries()) { const u = sd * t0, s = c.fwd + 0.16 + i * 0.05; cam(K, C, u, ry(s, t0) + 0.002, s); K.rod([u, ry(s + 0.14, t0), s + 0.14], [u, ry(s + 0.14, t0) + 0.016, s + 0.14], 0.012, C.black, { seg: 8 }); }
    // the spinnaker sheet's block on the quarter and the twing's amidships
    for (const s of [0.35, c.fwd + 0.75]) { const u = sd * (L.De(s) - 0.11); padeye(K, C, u, dy(s, Math.abs(u)) + 0.002, s); block(K, C, [u, dy(s, Math.abs(u)) + 0.05, s], 0.026); }
  }
  const ct = G.door + 0.14, yc = mix(dy(c.fwd, ct), ry(c.fwd, ct), 0.5); K.rod([ct, yc, c.fwd], [ct, yc, c.fwd - 0.013], 0.062, C.black, { seg: 14 }); K.add(new THREE.SphereGeometry(0.05, 12, 8).scale(1, 1, 0.55).translate(ct, yc, -(c.fwd - 0.013)), C.darkGlass);
  // the lazarette's lid in the after deck, where the fuel tank lives
  lid(0, c.aft - 0.25, 0.46, 0.3, dy(c.aft - 0.25, 0) + 0.002);
  // the outboard's bracket on the transom, to port; the motor itself is stowed below when she races
  const bt = -0.5, by = 0.52, bs = tr(by);
  for (const k of [-0.09, 0.09]) { K.box(bt + k - 0.004, bt + k + 0.004, bs - 0.006, bs + 0.02, by - 0.16, by + 0.12, C.alu); tube(K, C.alu, [[bt + k, by + 0.1, bs], [bt + k, by + 0.12, bs - 0.14], [bt + k, by + 0.06, bs - 0.19]], 0.011, 6); K.rod([bt + k, by - 0.14, bs], [bt + k, by - 0.02, bs - 0.17], 0.009, C.alu, { seg: 6 }); }
  K.rbox(bt - 0.13, bt + 0.13, bs - 0.225, bs - 0.175, by - 0.12, by + 0.14, C.black, 0.012);
  // below: the icebox under the hatch that is the step down, and the lifting bar across the keel bolts with its eye
  K.below(() => {
    const B = D.cabin, a = c.fwd + 0.06, y = B.sole;
    K.rbox(-0.2, 0.2, a, a + 0.62, y, y + 0.34, C.liner, 0.03); K.rbox(-0.205, 0.205, a - 0.005, a + 0.625, y + 0.34, y + 0.39, C.red, 0.02, { walk: true }); for (const s of [a + 0.03, a + 0.59]) K.box(-0.08, 0.08, s - 0.012, s + 0.012, y + 0.25, y + 0.3, C.liner2);
    const ks = D.keel.centre + 0.08; K.box(-0.05, 0.05, ks - 0.2, ks + 0.2, y + 0.002, y + 0.03, C.steel); K.add(new THREE.TorusGeometry(0.03, 0.007, 6, 12).rotateY(Math.PI / 2).translate(0, y + 0.058, -ks), C.steel);
  });
}
