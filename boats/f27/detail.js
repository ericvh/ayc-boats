// The F-27's own pieces: the after cabin behind her cockpit, with its hatch and the two windows in the transom.
import { farrier } from '../../lib/farrier.js';
import { V, fillet, loft, hatch, mix, range } from '../../lib/parts.js';

export function extra(K, C, ctx) {
  const { D, L } = ctx, a = 0.4, b = D.cockpit.aft, rr = 0.3;
  farrier(K, C, ctx, { table: 1 });
  // the after cabin's top: a low crowned trunk from the cockpit's after bulkhead to the traveller, rounded down to the deck aft
  const w = (s) => mix(0.5, 0.665, (s - a) / (b - a)), h = (s) => 0.17 * (s > a + rr ? 1 : Math.sqrt(1 - ((a + rr - s) / rr) ** 2)), y0 = (s) => L.deckY(s, w(s)) - 0.012;
  const sec = (s) => { const W = w(s), H = h(s), y = y0(s), cr = 0.045 * (H / 0.17); return fillet([[-W, y], [-W + 0.035, y + H, 0.05], [-W * 0.5, y + H + cr * 0.75], [0, y + H + cr], [W * 0.5, y + H + cr * 0.75], [W - 0.035, y + H, 0.05], [W, y]]); };
  const ss = [a, a + 0.02, a + 0.07, a + 0.15, a + 0.24, ...range(a + rr, b, 0.2)];
  loft(K, C.deck, ss.map((s) => sec(s).map(([t, y]) => [t, y, s])), { walk: true });
  K.sheet(b + 0.001, sec(b), C.deck);
  const top = y0(0.78) + 0.17 + 0.045; hatch(K, C, [0, top - 0.012, 0.78], 0.5, 0.44, 0, { frame: C.black });
  for (const sd of [-1, 1]) { const t = sd * 0.5; K.grid(range(a + rr + 0.02, b - 0.06, 0.16).map((s) => [0.3, 0.42, 0.54].map((f) => { const W = w(s) * f * 1.6 * sd; return V(W, y0(s) + 0.17 + 0.045 * (1 - 0.62 * (W / w(s)) ** 2) + 0.004, s); })), C.grip, { walk: true, face: [0, 1, 0] }); }
  // her two windows in the transom
  const tr = (y) => L.lean(0, L.frac(0, y)) - 0.004;
  for (const sd of [-1, 1]) for (const [d, m] of [[0.014, C.black], [0, C.darkGlass]]) K.quad([[sd * (0.1 - d), 0.57 - d, tr(0.57) - (d ? 0 : 0.002)], [sd * (0.31 + d), 0.57 - d, tr(0.57) - (d ? 0 : 0.002)], [sd * (0.31 + d), 0.69 + d, tr(0.69) - (d ? 0 : 0.002)], [sd * (0.1 - d), 0.69 + d, tr(0.69) - (d ? 0 : 0.002)]], m, { face: [0, 0, 1] });
}
