// Beneteau Oceanis 38: what only she has below. The fixed saloon table before the port settee, built round the mast's post,
// and the two stools that are bolted to the sole at its ends (Yachting Monthly's test describes both; sizes and places are estimates).

export function extra(K, C, { D, L, R }) {
  const B = D.cabin, y = B.sole + 0.72, m = R.mast, a = m - 0.62, b = m + 0.62, t0 = -0.4, t1 = 0.07;
  K.below(() => {
    K.rbox(t0, t1, a, b, y - 0.035, y, C.wood, 0.04);
    for (const s of [a + 0.25, b - 0.25]) K.rbox(-0.22, -0.1, s - 0.05, s + 0.05, B.sole, y - 0.035, C.deck, 0.02);
    for (const s of [a - 0.42, b + 0.08]) { const w = Math.min(0.36, L.lin(s + 0.34, B.sole + 0.01) - 0.04); K.rbox(-w, -0.02, s, s + 0.34, B.sole + 0.005, B.sole + 0.36, C.wood, 0.03); K.rbox(-w + 0.005, -0.025, s + 0.005, s + 0.335, B.sole + 0.36, B.sole + 0.44, C.cushion, 0.03, { walk: false }); }
  });
}
