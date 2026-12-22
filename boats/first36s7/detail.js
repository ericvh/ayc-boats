// Beneteau First 36s7: what only she has. The dark window band of the Firsts of her time runs along each side of the low
// coachroof (the windows in boat.js) and wraps round its front: this is the part across the front. Its size is an estimate.

import { V } from '../../lib/parts.js';

export function extra(K, C, { G }) {
  const a = G.k + 0.03, b = G.k + 0.3, ss = [], n = 8;
  for (let i = 0; i <= 6; i++) ss.push(a + ((b - a) * i) / 6);
  const w = (s) => G.top(s) - 0.05;
  K.window(() => K.grid(ss.map((s) => Array.from({ length: n + 1 }, (_, j) => { const t = w(s) * (-1 + (2 * j) / n); return V(t, G.roofY(s, Math.abs(t)) + 0.005, s); })), C.darkGlass, { face: [0, 1, 0] }));
  // the dark surround that joins it to the side windows
  for (const sd of [-1, 1]) K.grid([a - 0.07, a + 0.01].map((s) => [0.985, 0.8].map((f) => V(sd * w(s) * f, G.roofY(s, w(s) * f) + 0.004, s))), C.black, { face: [0, 1, 0] });
}
