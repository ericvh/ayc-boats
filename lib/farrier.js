// What Ian Farrier's folding trimarans (the Corsairs) share beyond what trimaran.js and deck.js build: called from their detail.js.
//
// farrier(K, C, ctx, o) adds, each unless its option is false:
//   o.treads   nonskid moulded into the tops of the folding beams, and the cap over each beam's bolt at its inboard end.
//   o.board    the collar the daggerboard comes up through in the cabin top, the board's lines (red to raise, blue to lower) and their cleats.
//   o.table    -1 or 1: a table hung on that side of the daggerboard's case below. Default none.
//   o.sheets   a block on its eye on each float's stern, where her sheeting leads the light sails' sheets.

import { V, block, mix, range } from './parts.js';

export function farrier(K, C, { D, L, G, S }, o = {}) {
  const B = D.amas, r = B.beamR ?? 0.09, arch = B.arch ?? 0.12, k = D.keel, le = k.le ?? k.centre + k.chord * 0.55, te = le - k.chord, m = (le + te) / 2;
  // the beam's upper face, as trimaran.js lofts it: f from the hull (0) to the float (1), a across the beam
  const q = (f) => r * mix(1.15, 0.85, f), on = (sd, s, f, a, lift = 0) => { const c = Math.min(1, Math.abs(a) / 1.5) ** (1 / 0.6); return V(sd * mix(L.De(s) - 0.12, B.x + 0.05, f), mix(L.sheer(s) - 0.05, B.deck - 0.02, f ** 1.4) + arch * Math.sin(f * Math.PI) + 0.75 * q(f) * Math.sqrt(1 - c * c) ** 0.6 + lift, s + a * q(f)); };
  if (o.treads !== false) for (const sd of [-1, 1]) for (const s of B.beams) {
    K.grid(range(0.2, 0.86, 0.06).map((f) => [-0.95, -0.5, 0, 0.5, 0.95].map((a) => on(sd, s, f, a, 0.004))), C.grip, { walk: true, face: [0, 1, 0] });
    const p = on(sd, s, 0.1, 0, 0.002); K.rod([p.x, p.y - 0.01, -p.z], [p.x, p.y + 0.012, -p.z], 0.035, C.black, { seg: 12 });
  }
  const kite = o.sheets === false ? null : Object.values(S.sheeting || {}).find((v) => v.car?.[0] > B.x - B.half - 0.1)?.car;
  if (kite) for (const sd of [-1, 1]) { K.rod([sd * kite[0], B.deck + 0.02, kite[2]], [sd * kite[0], B.deck + 0.045, kite[2]], 0.03, C.steel, { seg: 8 }); K.rod([sd * kite[0], B.deck + 0.04, kite[2]], [sd * kite[0], kite[1] - 0.03, kite[2]], 0.005, C.steel, { seg: 5 }); block(K, C, [sd * kite[0], kite[1], kite[2]], 0.032, 's'); }
  if (G.T && k.kind === 'board') {
    const y = Math.max(G.roofY(te, 0), G.roofY(le, 0)), w = k.chord * 0.035 + 0.012;
    if (o.board !== false) {
      for (const sd of [-1, 1]) K.box(sd * w, sd * (w + 0.022), te - 0.035, le + 0.035, y - 0.05, y + 0.03, C.deck);
      for (const [a, b] of [[te - 0.035, te - 0.012], [le + 0.012, le + 0.035]]) K.box(-w, w, a, b, y - 0.05, y + 0.03, C.deck);
      const top = k.top ?? y + 0.08, s1 = te - 0.3, ys = G.roofY(s1, 0.09);
      for (const [sd, mat] of [[-1, C.red], [1, C.cover]]) { K.pipe([[sd * 0.01, top - 0.01, te + 0.04], [sd * 0.05, y + 0.03, te - 0.05], [sd * 0.09, ys + 0.03, s1]], 0.004, mat, { seg: 5 }); K.box(sd * 0.09 - 0.016, sd * 0.09 + 0.016, s1 - 0.03, s1 + 0.03, ys - 0.004, ys + 0.022, C.black); }
    }
    if (D.cabin.type !== 'cuddy') K.below(() => { const y1 = Math.min(G.roofY(te, 0), G.roofY(le, 0)) - 0.03; K.box(-0.045, 0.045, te - 0.04, le + 0.05, D.cabin.sole, y1, C.liner2); K.box(-0.055, 0.055, te - 0.05, le + 0.06, y1 - 0.03, y1, C.liner2); });      // her case below, where cabin.js builds one only in a cuddy
    if (o.table) K.below(() => { const sd = o.table, h = D.cabin.sole + (D.cabin.seat ?? 0.42) + 0.27; K.box(sd * 0.05, sd * 0.5, te + 0.02, le - 0.02, h - 0.018, h, C.wood); K.rod([sd * 0.47, h - 0.02, m], [sd * 0.06, h - 0.3, m], 0.009, C.steel, { seg: 6 }); for (const s of [te + 0.08, le - 0.08]) K.box(sd * 0.045, sd * 0.07, s - 0.03, s + 0.03, h - 0.03, h - 0.018, C.steel); });
  }
}
