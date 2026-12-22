// What only a Club FJ has, over what lib/ builds for every dinghy.
// From the builder's parts guides for the collegiate and club boats: scuppers in the transom shut by tennis balls on shock cord, the
// cord made fast to a horn cleat; a rubber bumper on the stem. The guides also give what boat.js asks lib/ for: the mast on a step
// by the centreboard case, the mainsheet's block on a spring, the jib's ratchet blocks on cars on tracks, no mainsheet bridle.
// Estimated: that there are two scuppers, where they and the cleat are, the balls being outside the transom, and every size.

import { THREE, paint, cleat } from '../../lib/parts.js';

export function extra(K, C, { L, G }) {
  const Q = G.tub, fl = Q.fl, y = fl + 0.062, ball = paint('fj-ball', 0xc9da3c, 0.95), cs = 0.5;
  for (const sd of [-1, 1]) {
    const t = sd * 0.27;
    K.rod([t, y, Q.a + 0.004], [t, y, -0.005], 0.037, C.black, { seg: 14 });
    K.add(new THREE.SphereGeometry(0.033, 12, 8).translate(t, y, 0.03), ball);
    K.pipe([[t, y, Q.a], [t * 0.5, fl + 0.02, Q.a + 0.12], [0.01 * sd, fl + 0.03, cs - 0.05]], 0.003, C.black, { seg: 5 });
  }
  cleat(K, C, 0, fl, cs, 0.09);
  // the bumper round the stem, over the rubber rail
  const n = L.loa, s1 = n - 0.14, yr = (s) => L.sheer(s) - 0.026, w = L.De(s1) - 0.004;
  K.pipe([[-w, yr(s1), s1], [-w * 0.55, yr(n - 0.06), n - 0.06], [0, yr(n), n + 0.008], [w * 0.55, yr(n - 0.06), n - 0.06], [w, yr(s1), s1]], 0.021, C.black, { seg: 8 });
}
