// The Diam 24's own pieces: a rudder on each float and the bar that joins their tillers, with its two long extensions;
// the mainsheet's rail on the rear beam; hiking straps on the trampolines.
import { blade } from '../../lib/foils.js';
import { block, range } from '../../lib/parts.js';

export function extra(K, C, { D, L, S }) {
  const A = D.amas, x = A.x, bs = Math.min(...A.beams), bf = Math.max(...A.beams), sp = A.s0 - 0.035, len = bs - A.beamR - 0.12 - sp, by = A.deck + 0.15, c = 0.24, dr = 0.72, sb = sp + len, h = by + 0.035;
  for (const [i, sd] of [-1, 1].entries()) {
    const t = sd * x;
    for (const g of [0.22, A.deck - 0.09]) K.box(t - 0.014, t + 0.014, sp - 0.012, A.s0 + 0.004, g - 0.006, g + 0.006, C.steel);
    K.as(`rudder${i}`, () => {
      blade(K, C.foil, [[by - 0.03, sp - 0.02, c * 0.8, 0.09], [0.05, sp - 0.02, c, 0.09], [-dr * 0.6, sp - 0.03, c * 0.95, 0.09], [-dr * 0.9, sp - 0.02 - c * 0.1, c * 0.75, 0.09], [-dr, sp - 0.02 - c * 0.22, c * 0.5, 0.09]], { t, foot: 0.005, n: 8 });
      for (const o of [-1, 1]) K.box(t + o * 0.017 - 0.002, t + o * 0.017 + 0.002, sp - c * 0.72, sp + 0.014, A.deck - 0.12, by + 0.03, C.alu);      // the casting the blade lifts in
      K.rod([t, 0.18, sp], [t, A.deck - 0.03, sp], 0.005, C.steel, { seg: 6 }); K.rod([t - 0.022, 0.25, sp - c * 0.45], [t + 0.022, 0.25, sp - c * 0.45], 0.008, C.steel, { seg: 6 });
      K.rod([t, by, sp - c * 0.6], [t, by, sb], 0.014, C.black, { seg: 8 }); K.box(t - 0.018, t + 0.018, sb - 0.03, sb + 0.02, by - 0.016, by + 0.016, C.black);
    }, { at: [t, 0.2, sp] });
  }
  K.as('tillerbar', () => {
    K.rod([-x - 0.03, h, sb], [x + 0.03, h, sb], 0.013, C.black, { seg: 8 });
    for (const sd of [-1, 1]) {
      K.rod([sd * x, by, sb], [sd * x, h + 0.016, sb], 0.007, C.steel, { seg: 6 });
      const a = [sd, h + 0.035, sb], b = [sd * 1.45, A.netY + 0.1, sb + 1.78], u = (f) => a.map((v, j) => v + (b[j] - v) * f);
      K.rod([sd, h, sb], a, 0.011, C.black, { seg: 6 }); K.rod(a, u(0.8), 0.0095, C.black, { seg: 6 }); K.rod(u(0.8), b, 0.014, C.cover, { seg: 7 });
    }
  }, { at: [0, by, sp], length: len });
  // the traveller's rail across the rear beam, its car and the sheet's lower block
  const W = S.sheeting.main, ty = W.ends[0][1] - 0.075, th = W.track + 0.08;
  K.box(-th, th, bs - 0.016, bs + 0.016, ty - 0.014, ty + 0.006, C.black);
  for (const t of range(-th, th, 0.3)) K.box(t - 0.02, t + 0.02, bs - 0.022, bs + 0.022, ty - 0.07, ty - 0.014, C.alu);
  for (const sd of [-1, 1]) K.box(sd * th, sd * (th - 0.03), bs - 0.025, bs + 0.025, ty - 0.014, ty + 0.03, C.alu);
  K.as('car_main', () => { K.box(-0.06, 0.06, bs - 0.027, bs + 0.027, ty + 0.006, ty + 0.03, C.alu); block(K, C, [0, ty + 0.062, bs], 0.034); });
  // hiking straps sewn to each trampoline, and the block for the gennaker's sheet on each float
  for (const sd of [-1, 1]) {
    for (const [t, a, b] of [[x - 0.62, bs + 0.3, bs + 1.45], [x - 0.62, bf - 1.2, bf - 0.3], [x - 1.3, bs + 0.3, bf - 0.3]]) { const ss = range(a, b, 0.25), y = (s) => A.netY + 0.012 + 0.045 * Math.sin(((s - a) / (b - a)) * Math.PI); K.band(ss.map((s) => [sd * (t - 0.024), y(s), s]), ss.map((s) => [sd * (t + 0.024), y(s), s]), C.red, { face: [0, 1, 0] }); }
    const q = S.sheeting.spinnaker.car; K.rod([sd * q[0], A.deck + 0.02, q[2]], [sd * q[0], q[1] - 0.03, q[2]], 0.004, C.steel, { seg: 5 }); block(K, C, [sd * q[0], q[1], q[2]], 0.03, 's');
  }
}
