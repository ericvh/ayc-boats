// What only a Club 420 has, over what lib/ builds for every dinghy.
// From the builder's parts guide: the spinnaker halyard's cleat is on the traveller bar, a clam cleat and the vang's lead block are
// on the centreboard case, and a hook by each shroud takes the spinnaker's guy. The guide also gives what boat.js asks lib/ for:
// the bar with the mainsheet's block on a spring, the bridle at the stern, fairleads and cam cleats for the jib, the mast in a gate.
// Estimated: where on the bar, the case and the rail these pieces are, and every size.

export function extra(K, C, { L, G, R }) {
  const Q = G.tub, T = Q.thwart, B = Q.box;
  const m = R.mast, fl = Q.fl;
  if (T && B) { const [s0, s1, y] = T, h = B[2], t = 0.09; K.box(t - 0.03, t + 0.03, s0 - 0.002, s1 + 0.002, y, y + 0.014, C.alu); K.pipe([[0.045, fl + 0.1, m - 0.07], [0.05, h + 0.012, B[1] - 0.04], [0.05, h + 0.012, B[0] + 0.03], [t, y + 0.02, s1 + 0.01], [t + 0.01, y + 0.016, s0 - 0.03], [t + 0.08, fl + 0.01, s0 - 0.14]], 0.0028, C.stripe, { seg: 5 }); }      // the spinnaker halyard along the case to its cleat
  if (B) { const [a, , h] = B, s = a + 0.1; K.box(-0.03, -0.012, s - 0.03, s + 0.03, h, h + 0.014, C.alu); K.rod([-0.021, h + 0.02, s + 0.11], [-0.021, h + 0.02, s + 0.13], 0.014, C.black, { seg: 8 }); K.pipe([[-0.04, fl + 0.12, m - 0.07], [-0.048, h + 0.014, B[1] - 0.04], [-0.03, h + 0.02, s + 0.13], [-0.021, h + 0.016, s - 0.03], [-0.1, fl + 0.01, a - 0.05]], 0.0028, C.sheet, { seg: 5 }); }      // the vang's tail through its lead block to the clam cleat
  const cs = R.mast - (R.sweep ?? 0.12) - 0.1, w = L.De(cs) - 0.04, y = L.deckY(cs, w);
  for (const sd of [-1, 1]) K.pipe([[sd * w, y - 0.004, cs], [sd * w, y + 0.03, cs], [sd * (w + 0.014), y + 0.034, cs - 0.022], [sd * (w + 0.014), y + 0.016, cs - 0.03]], 0.0032, C.steel, { seg: 5 });      // the guy hooks
}
