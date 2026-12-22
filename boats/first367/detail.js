// Beneteau First 36.7: what only she has. Aft of the traveller the cockpit is open from side to side: the two removable lockers
// the helmsman sits on, slatted in teak, and the slot in the sole that the big wheel's rim runs in. Sizes are estimates.

export function extra(K, C, { D, G }) {
  const c = D.cockpit, W = D.wheel, a = c.aft + 0.12, b = c.seatAft - 0.2;
  for (const sd of [-1, 1]) {
    const o = (s) => G.ch(s) - 0.02, t1 = Math.min(o(a), o(b)), t0 = Math.max(W.r + 0.06, t1 - 0.4);
    K.rbox(sd * t0, sd * t1, a, b, c.sole, c.seat - 0.02, C.deck, 0.03, { walk: true });
    for (let t = t0 + 0.035; t < t1 - 0.03; t += 0.058) K.box(sd * t - 0.024, sd * t + 0.024, a + 0.03, b - 0.03, c.seat - 0.02, c.seat - 0.008, C.teak);
  }
  const w = Math.sqrt(W.r * W.r - (W.y - c.sole) ** 2) + 0.05;
  K.box(-w, w, W.s - 0.035, W.s + 0.035, c.sole + 0.001, c.sole + 0.004, C.black);
}
