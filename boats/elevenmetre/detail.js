// 11:Metre: what only she has. Published in her class rules (see boat.js): the cockpit console with the mainsheet's cleat on a riser and
// the runners' winch, and the jib's track traveller on the foredeck. Estimated: their shapes, sizes and places.

import { beam, block, cam, padeye, winch, range, mix } from '../../lib/parts.js';

export function extra(K, C, { D, L, G, R, S }) {
  const c = D.cockpit, dy = (s, t) => L.deckY(s, t), [, , ts] = S.fit.traveller, T = S.sheeting.jib.track;
  // the console on the sole ahead of the traveller: the riser with the mainsheet's ratchet block and cam on its after end, the winch for
  // the runners on top, cam cleats down each side for the backstay, the traveller and the fine tune
  const a = ts + 0.3, b = a + 0.78, y = c.sole + 0.34;
  K.rbox(-0.15, 0.15, a, b, c.sole - 0.02, y, C.deck, 0.05); winch(K, C, 0, y, b - 0.2, 0.04);
  K.box(-0.05, 0.05, a - 0.02, a + 0.14, y, y + 0.012, C.alu); beam(K, C.alu, [0, y + 0.012, a + 0.1], [0, y + 0.1, a - 0.04], 0.05, 0.01); cam(K, C, 0, y + 0.1, a - 0.03); block(K, C, [0, y + 0.075, a + 0.12], 0.034);
  for (const sd of [-1, 1]) for (const s of [a + 0.26, a + 0.36]) { K.box(sd * 0.15, sd * 0.158, s - 0.03, s + 0.03, y - 0.1, y - 0.06, C.black); K.rod([sd * 0.158, y - 0.08, s - 0.012], [sd * 0.176, y - 0.08, s - 0.012], 0.009, C.black, { seg: 7 }); K.rod([sd * 0.158, y - 0.08, s + 0.012], [sd * 0.176, y - 0.08, s + 0.012], 0.009, C.black, { seg: 7 }); }
  // the jib's track across the foredeck ahead of the mast, bowed, on a moulded beam; its car slides (car_self)
  const at = (t) => T.s + T.bow * t * t, ty = T.y - 0.055, tt = range(-T.half - 0.08, T.half + 0.08, 0.17);
  for (let i = 1; i < tt.length; i++) { const p = [tt[i - 1], ty, at(tt[i - 1])], q = [tt[i], ty, at(tt[i])]; const y0 = Math.min(ty - 0.03, G.surf(p[2], p[0]), G.surf(q[2], q[0])) - 0.02; beam(K, C.black, p, q, 0.03, 0.018); beam(K, C.deck, [p[0], y0, p[2]], [q[0], y0, q[2]], 0.09, ty - y0); }
  for (const sd of [-1, 1]) { const t = sd * (T.half + 0.08); K.box(t - 0.02, t + 0.02, at(t) - 0.025, at(t) + 0.025, ty, ty + 0.03, C.alu); }
  K.as('car_self', () => { K.box(-0.06, 0.06, T.s - 0.028, T.s + 0.028, ty + 0.018, ty + 0.038, C.alu); block(K, C, [0, ty + 0.075, T.s], 0.03); }, { at: [0, T.y, T.s] });
  for (const sd of [-1, 1]) {
    // a checkstay from the mast half way up to the runner, which the builder has already led to the quarter
    const ra = [sd * L.De(L.aft + 0.7) * 0.8, L.sheer(L.aft + 0.7) + 0.03, L.aft + 0.7], rb = [0, R.hounds - 0.06, R.at(R.hounds)], j = ra.map((v, i) => mix(v, rb[i], 0.42)), my = mix(R.neck, R.hounds, 0.52);
    K.rod([sd * 0.03, my, R.at(my) - 0.07], j, 0.0022, C.steel, { seg: 4 });
    // the jib sheet's lead aft over the cabin house to its cleat, and the spinnaker's blocks on the quarter and amidships
    const u = sd * 0.3, s0 = c.fwd + 0.25; cam(K, C, u, G.roofY(s0, 0.3) + 0.002, s0); K.rod([u, G.roofY(s0 + 0.2, 0.3), s0 + 0.2], [u, G.roofY(s0 + 0.2, 0.3) + 0.016, s0 + 0.2], 0.012, C.black, { seg: 8 });
    for (const s of [S.sheeting.symmetric.car[2], c.fwd - 0.4]) { const v = sd * (L.De(s) - 0.1); padeye(K, C, v, dy(s, Math.abs(v)) + 0.002, s); block(K, C, [v, dy(s, Math.abs(v)) + 0.055, s], 0.03); }
  }
}
