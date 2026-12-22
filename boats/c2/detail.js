// Her own pieces: what a C2 carries that the other beach cats here do not.

import { blk, cam, pad } from '../../lib/multi.js';

export function extra(K, C, { D, A, G }) {
  const { half, y, rb, deck, tin, ty, s0, mid } = G, bt = y + rb, f = A.front, kc = D.keel.centre, k = G.W.jib?.track;
  // the cord that joins the two boards' heads across the trampoline, to pull either up from the windward side
  K.pipe([[-half, deck(kc) + 0.1, kc], [-tin - 0.02, ty(tin) + 0.012, kc - 0.05], [0, ty(0) + 0.012, kc - 0.12], [tin + 0.02, ty(tin) + 0.012, kc - 0.05], [half, deck(kc) + 0.1, kc]], 0.003, C.red, { seg: 4 });
  // the spinnaker sheet's turning blocks at the ends of the front beam, and pockets in the after corners of the trampoline for the sheets' tails
  for (const sd of [-1, 1]) {
    const t = sd * (tin - 0.06), a = Math.min(sd * (tin - 0.42), t), b = Math.max(sd * (tin - 0.42), t), h = ty(tin - 0.24);
    blk(K, C, [t, bt + 0.03, f - 0.02], 0.024, [0, 0, 1]); K.rod([t, bt, f - 0.02], [t, bt + 0.012, f - 0.02], 0.006, C.steel, { seg: 5 });
    pad(K, C.tramp, a, b, s0 + 0.08, s0 + 0.42, h, h + 0.03, 0.012); K.box(a + 0.01, b - 0.01, s0 + 0.4, s0 + 0.412, h + 0.026, h + 0.034, C.cover);
  }
  // the jib's sheet: a cheek block on the pole and a cleat by the mast (the sheet itself, from the car, is there while the jib is furled); the red line that sets how far the car may run
  if (k) {
    const p = [0.03, y + 0.03, f + 0.75], c = [0.1, bt - 0.002, f - 0.03]; blk(K, C, p, 0.02, [0, 1, 0]); cam(K, C, c);
    K.as('jibStow', () => { K.rod([0, k.y + 0.02, k.s], p, 0.0035, C.sheet, { seg: 4 }); K.rod(p, [c[0], c[1] + 0.03, c[2]], 0.0035, C.sheet, { seg: 4 }); });
    K.rod([k.half, k.y, k.s + k.bow * k.half ** 2], [0.24, bt + 0.02, f], 0.0025, C.red, { seg: 4 }); cam(K, C, [0.24, bt - 0.002, f], true);
  }
  // the righting line stowed under the trampoline, from the striker's post aft
  K.pipe([[0.06, y - rb - 0.1, f], [0.1, ty(0.1) - 0.03, f - 0.5], [0.1, ty(0.1) - 0.03, mid], [0.3, ty(0.3) - 0.03, s0 + 0.3]], 0.006, C.sheet, { seg: 5 });
}
