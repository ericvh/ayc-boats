// The Corsair 31's own pieces: the boarding step on her transom, to starboard of the rudder, with its ladder folded up.
import { farrier } from '../../lib/farrier.js';
import { tube, slab, rrect } from '../../lib/parts.js';

export function extra(K, C, ctx) {
  const { L } = ctx, tr = (y) => L.lean(0, L.frac(0, y)), y = 0.3, t0 = 0.17, t1 = 0.6, m = (t0 + t1) / 2, s = tr(y);
  farrier(K, C, ctx);
  slab(K, C.deck, [m, y, s - 0.11], rrect(t1 - t0, 0.3, 0.05), -0.035, 0, 0, { walk: true }); slab(K, C.grip, [m, y, s - 0.12], rrect(t1 - t0 - 0.07, 0.2, 0.03), 0, 0.003);
  for (const t of [t0 + 0.05, t1 - 0.05]) K.quad([[t, y - 0.035, s - 0.24], [t, y - 0.035, s + 0.01], [t, y - 0.2, tr(y - 0.2) + 0.005], [t, y - 0.06, s - 0.2]], C.deck);
  for (const d of [-0.12, 0.12]) tube(K, C.steel, [[m + d, y + 0.01, s - 0.2], [m + d, y + 0.5, s - 0.16], [m + d * 0.9, y + 0.54, tr(y + 0.54) - 0.03]], 0.011, 6);
  for (const h of [0.14, 0.34]) K.box(m - 0.12, m + 0.12, s - 0.215, s - 0.165, y + h, y + h + 0.016, C.steel);
}
