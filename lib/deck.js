// Decks, cockpits and cabin trunks of the keelboats (and of the trimarans and dinghies with a cockpit).

import { V, UP, WALK, THREE, winch, cleat, block, wire, spar, tube, tiller, outboard, clamp, mix, range, spline } from './parts.js';

/** The shapes the deck and the cabin are built to. */
export function layout(D, L) {
  const c = D.cockpit, T = D.trunk, ch = (s) => Math.min(c.half, L.De(s) - (c.rim ?? 0.12));
  if (!T) return { c, ch, inner: ch, fwd: c.fwd };
  const half = spline([[c.fwd, T.half], [mix(c.fwd, T.fwd, 0.45), T.half * (T.belly ?? 1)], [T.fwd, T.halfFwd ?? T.half * 0.55]]), rake = T.rake ?? 0.35, k = T.fwd - rake;
  const rise = (s) => (s <= k ? mix(T.aftH, T.fwdH ?? T.aftH * 0.75, ((s - c.fwd) / (k - c.fwd)) ** 1.3) : mix(T.fwdH ?? T.aftH * 0.75, 0.015, (s - k) / rake));
  const base = (s) => L.deckY(s, half(s)), edge = (s) => base(s) + rise(s), top = (s) => half(s) - (T.lean ?? 0.22) * rise(s), crown = T.crown ?? 0.09;
  const roofY = (s, t) => edge(s) + crown * clamp(rise(s) / 0.15, 0, 1) * (1 - Math.min(1, (t / top(s)) ** 2));
  return { c, T, ch, half, rise, base, edge, top, roofY, k, hatch: c.fwd + (T.hatch ?? 0.62), door: T.door ?? 0.29, sill: T.sill ?? (c.flush ? c.sole + 0.25 : c.seat - 0.08), fwd: T.fwd, inner: (s) => (s < c.fwd ? (c.flush ? c.well : ch(s)) : half(s)) };
}

export function buildDeck(K, L, C, D, G) {
  const { c, T, ch } = G, edge = (s) => L.De(s) - 0.015, y = (s, t) => L.deckY(s, t);
  const across = (a, b) => { if (b - a > 0.02) K.grid(range(a, b, 0.22).map((s) => range(-1, 1, 0.125).map((f) => V(f * edge(s), y(s, f * edge(s)), s))), C.grip, WALK); };
  const beside = (a, b, inner) => { for (const sd of [-1, 1]) K.grid(range(a, b, 0.2).map((s) => range(0, 1, 0.34).map((f) => { const t = mix(Math.min(inner(s), edge(s) - 0.03), edge(s), f); return V(sd * t, y(s, t), s); })), C.grip, WALK); };
  const open = c.open, from = open ? L.aft : c.aft, inn = c.flush ? () => c.well : ch;
  if (!open) across(L.aft + 0.005, c.aft);
  beside(from, c.fwd, inn);
  if (T) { beside(c.fwd, T.fwd, G.half); across(T.fwd, L.loa - 0.1); } else across(c.fwd, L.loa - (D.bowWidth ? 0.03 : 0.1));

  // ---- cockpit
  const ss = range(from, c.fwd, 0.25), seatT = (s) => ch(s);
  K.band(ss.map((s) => [-Math.min(c.well, seatT(s) - 0.02), c.sole, s]), ss.map((s) => [Math.min(c.well, seatT(s) - 0.02), c.sole, s]), C.grip, WALK);
  for (const sd of [-1, 1]) {
    const w = (s) => Math.min(c.well, ch(s) - 0.02), hy = c.flush ? (s) => y(s, w(s)) : () => c.seat;
    K.band(ss.map((s) => [sd * w(s), c.sole, s]), ss.map((s) => [sd * w(s), hy(s), s]), C.deck, { face: [-sd, 0, 0] });
    if (c.flush) continue;
    K.band(ss.map((s) => [sd * w(s), c.seat, s]), ss.map((s) => [sd * ch(s), c.seat, s]), c.teak ? C.teak : C.grip, WALK);
    K.band(ss.map((s) => [sd * ch(s), c.seat, s]), ss.map((s) => [sd * (ch(s) + 0.04), c.coaming, s]), C.deck, { face: [-sd, 0, 0] });
    if (c.coaming > y(mix(from, c.fwd, 0.5), c.half) + 0.03) {
      K.band(ss.map((s) => [sd * (ch(s) + 0.04), c.coaming, s]), ss.map((s) => [sd * (ch(s) + 0.13), c.coaming - 0.005, s]), c.wood ? C.teak : C.deck, WALK);
      K.band(ss.map((s) => [sd * (ch(s) + 0.13), c.coaming - 0.005, s]), ss.map((s) => { const t = Math.min(ch(s) + 0.19, edge(s)); return [sd * t, y(s, t) - 0.01, s]; }), C.deck, { face: [sd, 0, 0] });
    }
    for (const s of [from + 0.02, c.fwd - 0.02]) if (!T || s < c.fwd - 0.1) K.quad([[sd * (ch(s) + 0.04), y(s, ch(s)) - 0.05, s], [sd * (ch(s) + 0.13), y(s, ch(s)) - 0.05, s], [sd * (ch(s) + 0.13), c.coaming, s], [sd * (ch(s) + 0.04), c.coaming, s]], C.deck);
  }
  if (!open) { const w = c.flush ? Math.min(c.well, ch(c.aft) - 0.02) : ch(c.aft); K.sheet(c.aft, [[-w, c.sole], [w, c.sole], [w, y(c.aft, w)], ...range(-1, 1, 0.25).reverse().map((f) => [f * w, y(c.aft, f * w)]), [-w, y(c.aft, w)]], C.deck); }
  if (!T) { const w = c.flush ? Math.min(c.well, ch(c.fwd) - 0.02) : ch(c.fwd); K.sheet(c.fwd, [[-w, c.sole], [w, c.sole], ...range(-1, 1, 0.25).reverse().map((f) => [f * w, y(c.fwd, f * w)])], C.deck); }
  if (T) trunk(K, L, C, D, G);
  // toe rail
  const rs = range(L.aft + 0.05, L.loa - 0.12, 0.22), rail = D.toeRail ?? 'wood';
  if (rail !== 'none') for (const sd of [-1, 1]) for (const [a, b, f] of [[0.005, 0.005, sd], [0.03, 0.03, -sd]]) K.band(rs.map((s) => [sd * (L.De(s) - a), L.sheer(s) - (f === sd ? 0.02 : 0), s]), rs.map((s) => [sd * (L.De(s) - b), L.sheer(s) + (rail === 'low' ? 0.02 : 0.04), s]), rail === 'wood' ? C.teak : rail === 'alu' ? C.alu : C.deck, { face: [f, 0, 0] });
  if (rail !== 'none') for (const sd of [-1, 1]) { const h = rail === 'low' ? 0.02 : 0.04; K.band(rs.map((s) => [sd * (L.De(s) - 0.005), L.sheer(s) + h, s]), rs.map((s) => [sd * (L.De(s) - 0.03), L.sheer(s) + h, s]), rail === 'wood' ? C.teak : rail === 'alu' ? C.alu : C.deck, UP); }
}

function trunk(K, L, C, D, G) {
  const { c, T, half, base, edge, top, roofY, hatch, door, sill, ch } = G, wins = (T.windows || []).map((w) => [w[0], w[1], w[2] ?? 0.3, w[3] ?? 0.78]);
  const cuts = [...new Set([...range(c.fwd, T.fwd, 0.2), ...wins.flatMap((w) => [w[0], w[1]]), hatch, G.k])].sort((a, b) => a - b).filter((s, i, a) => !i || s - a[i - 1] > 1e-4);
  const at = (sd, s, v, d = 0) => [sd * (mix(half(s), top(s), v) - d), mix(base(s) - 0.01, edge(s), v), s];
  const wall = (mat, glass, d, facing, lift = 0) => { for (const sd of [-1, 1]) for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]], m = (a + b) / 2, w = wins.find((q) => m > q[0] && m < q[1]), q = (v0, v1, mt, dd = d) => K.quad([at(sd, a, v0, dd), at(sd, b, v0, dd), at(sd, b, v1, dd), at(sd, a, v1, dd)], mt, { face: [sd * facing, 0, 0] });
    if (!w) q(lift, 1, mat); else { q(lift, w[2], mat); q(w[3], 1, mat); if (glass) K.window(() => q(w[2], w[3], glass, d + 0.004)); }
  } };
  wall(C.deck, C.glass, 0, 1);
  K.below(() => wall(C.liner2, null, 0.03, -1));
  for (const sd of [-1, 1]) for (const w of wins) { const P = [at(sd, w[0], w[2], -0.004), at(sd, w[1], w[2], -0.004), at(sd, w[1], w[3], -0.004), at(sd, w[0], w[3], -0.004)]; K.pipe([...P, P[0]], 0.008, T.frames === 'wood' ? C.teak : T.frames === 'alu' ? C.alu : C.black, { seg: 5 }); }
  const roof = (s0, s1, cut) => { for (const sd of cut ? [-1, 1] : [0]) K.grid(range(s0, s1, 0.18).map((s) => (sd ? range(0, 1, 0.25).map((f) => { const t = sd * mix(cut, top(s), f); return V(t, roofY(s, t), s); }) : range(-1, 1, 0.125).map((f) => V(f * top(s), roofY(s, f * top(s)), s)))), C.grip, WALK); };
  roof(c.fwd, hatch, door); roof(hatch, T.fwd);
  K.quad([[-door, roofY(hatch, door), hatch], [door, roofY(hatch, door), hatch], [door, roofY(hatch, door) - 0.05, hatch], [-door, roofY(hatch, door) - 0.05, hatch]], C.deck);
  for (const sd of [-1, 1]) K.band(range(c.fwd, hatch, 0.2).map((s) => [sd * door, roofY(s, door), s]), range(c.fwd, hatch, 0.2).map((s) => [sd * door, roofY(s, door) - 0.05, s]), C.deck);
  // after bulkhead, one half to each side of the companionway, and the bridge under its sill
  const w = c.flush ? Math.max(c.well, half(c.fwd)) : ch(c.fwd) + 0.04, d = L.deckY(c.fwd, w), h = half(c.fwd), e = edge(c.fwd), foot = c.sole;
  for (const sd of [-1, 1]) K.sheet(c.fwd, [[door, foot], [w, foot], [w, Math.max(d, c.flush ? 0 : c.coaming)], [Math.max(h, Math.min(w, h)), d], [top(c.fwd), e], ...[0.8, 0.6].map((f) => f * top(c.fwd)).filter((t) => t > door + 0.02).map((t) => [t, roofY(c.fwd, t)]), [door, roofY(c.fwd, door)]].map(([t, y]) => [sd * t, y]), D.wood ? C.wood : C.deck);
  K.quad([[-door, foot, c.fwd], [door, foot, c.fwd], [door, sill, c.fwd], [-door, sill, c.fwd]], C.deck); K.box(-door - 0.03, door + 0.03, c.fwd - 0.03, c.fwd + 0.05, sill - 0.02, sill + 0.01, C.teak);
  for (const sd of [-1, 1]) K.box(sd * door, sd * (door + 0.035), c.fwd - 0.02, c.fwd + 0.015, sill, roofY(c.fwd, door) - 0.01, C.teak);
  // the sliding hatch, pushed forward on its runners
  const len = hatch - c.fwd + 0.05, slab = (s0, s1, y0 = roofY(Math.max(s0, c.fwd), 0)) => K.rbox(-door - 0.05, door + 0.05, s0, s1, y0 + 0.012, Math.max(y0, roofY(s1, 0)) + 0.055, C.deck, 0.02);
  for (const sd of [-1, 1]) K.box(sd * (door + 0.05), sd * (door + 0.08), c.fwd, Math.min(T.fwd - 0.3, hatch + len), Math.min(roofY(c.fwd, door), roofY(Math.min(T.fwd - 0.3, hatch + len), door)) - 0.02, roofY(c.fwd, door) + 0.03, C.teak);
  K.ajar(() => slab(hatch, hatch + len * 0.95));
  K.shut(() => { slab(c.fwd - 0.03, hatch + 0.02); K.box(-door, door, c.fwd - 0.012, c.fwd + 0.012, sill, roofY(c.fwd, 0), C.wood); }, [0, sill, c.fwd]);
  // grab rails, a forehatch, a mast pad's worth of organisers
  const g0 = mix(c.fwd, T.fwd, 0.3), g1 = Math.min(G.k - 0.1, mix(c.fwd, T.fwd, 0.78));
  if (T.fwd - c.fwd > 1.6) for (const sd of [-1, 1]) { const f = (s) => sd * Math.max(door + 0.16, top(s) - 0.1), pts = range(g0, g1, 0.35); K.pipe(pts.map((s) => [f(s), roofY(s, f(s)) + 0.055, s]), 0.012, T.frames === 'alu' ? C.steel : C.teak, { seg: 7 }); for (const s of pts) K.rod([f(s), roofY(s, f(s)), s], [f(s), roofY(s, f(s)) + 0.055, s], 0.011, C.teak, { seg: 6 }); }
}

/** Pulpit, pushpit, stanchions, winches, cleats, hatch, traveller, steering. */
