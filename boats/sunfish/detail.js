// What only a Sunfish has, over what lib/ builds for every dinghy.
// From the builder's rigging guide: a line from the daggerboard's handle to the eye strap of the mainsheet's block, which is on the
// deck between the board's well and the cockpit; a shock cord from the board round the mast and through the bow handle; a drain
// plug in the deck. Estimated: which side the plug is on, and where the lines lie.

export function extra(K, C, { D, L, G, R, S }) {
  const Q = G.tub, [s0, s1] = Q.slot, top = (D.keel.top ?? 0.5) - 0.03, m = R.mast, e = S.sheeting.main.ends[0], dk = (t, s, h = 0.004) => [t, Q.deck(s, t) + h, s], bow = L.loa - 0.3;
  K.pipe([[0, top, s0 + 0.05], [0.012, top - 0.06, s0 - 0.01], dk(0.02, e[2] + 0.01, 0.012)], 0.0028, C.sheet, { seg: 5 });      // the retaining line
  K.pipe([[0, top, s1 - 0.05], dk(0.03, s1 + 0.12), dk(0.045, m - 0.02, 0.02), dk(0.02, m + 0.06, 0.02), dk(0, bow - 0.02, 0.03)], 0.003, C.black, { seg: 5 });      // the shock cord
  { const [t, y, s] = dk(0.4, Q.f + 0.3, 0); K.rod([t, y - 0.002, s], [t, y + 0.006, s], 0.02, C.black, { seg: 10 }); K.rod([t, y + 0.006, s], [t, y + 0.012, s], 0.008, C.black, { seg: 6 }); }      // the drain plug
}
