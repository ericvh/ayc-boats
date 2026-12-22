// Hunter 30: what only she has. The ninth of her opening ports, in the side of the cockpit well, for the quarter berth (its place is an estimate).

export function extra(K, C, { D, G }) {
  const c = D.cockpit, s = c.fwd - 0.75, w = G.wf(s), y = (c.sole + c.seat) / 2 + 0.03;
  K.rbox(-w - 0.002, -w + 0.012, s - 0.2, s + 0.2, y - 0.085, y + 0.085, C.steel, 0.03);
  K.rbox(-w + 0.008, -w + 0.015, s - 0.17, s + 0.17, y - 0.055, y + 0.055, C.darkGlass, 0.02);
  for (const d of [-0.09, 0.09]) K.rod([-w + 0.012, y - 0.07, s + d], [-w + 0.024, y - 0.07, s + d], 0.01, C.steel, { seg: 6 });
}
