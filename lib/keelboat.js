// Decks, cockpit, cabin trunk, interior and fittings of the keelboats (and of the trimarans with a cabin).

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
export function fittings(K, L, C, D, G, R, S) {
  const { c, T } = G, fit = S.fit, e = (s) => L.De(s) - 0.07, big = D.loa > 9.4;
  if (D.lifelines !== false) {
    const h = big ? 0.6 : 0.52, a = L.aft + 0.06, b = L.loa - 0.42, st = range(a, b, big ? 1.9 : 1.65);
    for (const sd of [-1, 1]) {
      const p = st.map((s) => [sd * e(s), L.sheer(s), s]);
      p.forEach(([t, y, s], i) => K.rod([t, y, s], [t, y + h, s], i && i < p.length - 1 ? 0.0115 : 0.0125, C.steel));
      for (const d of big ? [h * 0.5, h] : [h]) K.pipe(p.map(([t, y, s]) => [t, y + d - 0.01, s]), 0.0035, C.steel, { seg: 5 });
      // pushpit corner, pulpit
      if (D.pushpit !== false) { const y = L.sheer(a) + h; tube(K, C.steel, [[sd * e(a + 0.75), y, a + 0.75], [sd * e(a + 0.2), y, a + 0.2], [sd * (e(a) - 0.08), y, a], [sd * (c.open ? c.well + 0.05 : 0), y, a]], 0.0125); }
      if (c.open && D.pushpit !== false) K.rod([sd * (c.well + 0.05), L.sheer(a), a], [sd * (c.well + 0.05), L.sheer(a) + h, a], 0.0125, C.steel);
    }
    const y = L.sheer(b) + h, m = L.loa - 0.02; tube(K, C.steel, [[-e(b - 0.5), y - 0.01, b - 0.5], [-e(b), y, b], [-0.1, y + 0.03, m], [0.1, y + 0.03, m], [e(b), y, b], [e(b - 0.5), y - 0.01, b - 0.5]], 0.0125); for (const sd of [-1, 1]) K.rod([sd * 0.1, L.sheer(m) + 0.0, m - 0.06], [sd * 0.1, y + 0.03, m], 0.0125, C.steel);
  }
  // sheet winches where the sails' sheets end, and their cars
  const seen = new Set();
  for (const q of Object.values(S.sheeting || {})) if (q.stbd?.length) { const [t, y, s] = q.stbd.at(-1), k = `${t}${s}`; if (seen.has(k)) continue; seen.add(k); for (const sd of [-1, 1]) { const floor = c.flush || c.coaming < y - 0.13 ? L.deckY(s, t) : c.coaming - 0.01; if (y - floor > 0.12) K.rod([sd * t, floor - 0.02, s], [sd * t, y - 0.1, s], 0.07, C.deck, { seg: 14 }); if (!D.dinghy) winch(K, C, sd * t, Math.max(floor, y - 0.1), s, big ? 0.062 : 0.048); cleat(K, C, sd * t, floor, s - 0.28, 0.17); } }
  for (const h of S.headsails) if (h.kind === 'jib' || h.kind === 'genoa') { const [t, , s] = S.sheeting[h.id]?.car || []; if (t) for (const sd of [-1, 1]) { const f = (d) => [sd * t, L.deckY(s + d, t) + 0.014, s + d]; K.rod(f(-0.5), f(0.5), 0.012, C.alu, { seg: 6 }); } }
  if (!D.dinghy) {
  // mooring cleats, chocks, foredeck hatch
  for (const sd of [-1, 1]) cleat(K, C, sd * (e(L.aft + 0.3) - 0.04), L.deckY(L.aft + 0.3, e(L.aft + 0.3)) + 0.004, L.aft + 0.3, 0.16);
  cleat(K, C, 0, L.deckY(L.loa - 0.75, 0) + 0.004, L.loa - 0.75, 0.2);
  }
  if (D.foreHatch !== false && T) { const s = D.foreHatch ?? T.fwd + 0.55, on = s < T.fwd, y = on ? G.roofY(s, 0) : L.deckY(s, 0); if (L.De(s) > 0.5) { K.rbox(-0.25, 0.25, s - 0.25, s + 0.25, y - 0.02, y + 0.035, C.deck, 0.02); K.rbox(-0.21, 0.21, s - 0.21, s + 0.21, y + 0.02, y + 0.043, C.darkGlass, 0.015); } }
  // mainsheet: a traveller across the boat, or a bridle's eye
  const [tt, ty, ts] = fit.traveller, half = fit.track + 0.08;
  if (fit.track > 0.05) { K.box(-half, half, ts - 0.018, ts + 0.018, ty - 0.03, ty - 0.005, C.black); for (const sd of [-1, 1]) K.box(sd * half, sd * (half - 0.03), ts - 0.03, ts + 0.03, Math.min(ty - 0.03, D.fit?.barFoot ?? ty - 0.1), ty, C.steel); if (D.fit?.bar) K.box(-half, half, ts - 0.05, ts + 0.05, D.fit.bar, ty - 0.03, C.deck); }
  else for (const q of D.sheetEnds || [fit.traveller]) { block(K, C, [q[0], q[1] - 0.02, q[2]], 0.03); }
  // steering
  if (D.wheels) for (const [i, t] of (D.wheels.length ? D.wheels : [0]).entries()) {
    const W = D.wheel, at = [t, W.y, W.s];
    K.rbox(t - 0.09, t + 0.09, W.s + 0.06, W.s + 0.3, c.sole, W.y + 0.12, C.deck, 0.05); K.rbox(t - 0.13, t + 0.13, W.s + 0.05, W.s + 0.27, W.y + 0.1, W.y + 0.22, C.deck, 0.03); K.rod([t, W.y, W.s + 0.08], [t, W.y, W.s - 0.02], 0.03, C.steel, { seg: 10 });
    K.quad([[t - 0.1, W.y + 0.2, W.s + 0.06], [t + 0.1, W.y + 0.2, W.s + 0.06], [t + 0.1, W.y + 0.32, W.s + 0.14], [t - 0.1, W.y + 0.32, W.s + 0.14]], C.black, { screen: i ? 'wind' : 'chart', face: [0, 0.5, 1] });
    K.as(i ? 'wheel2' : 'wheel', () => { K.add(new THREE.TorusGeometry(W.r, 0.014, 8, 40).translate(...V(...at).toArray()), C.steel); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; K.rod(at, [t + W.r * Math.sin(a), W.y + W.r * Math.cos(a), W.s], 0.007, C.steel, { seg: 6 }); } K.rod([t, W.y, W.s - 0.03], [t, W.y, W.s + 0.03], 0.045, C.steel, { seg: 12 }); }, { at, r: W.r, tilt: 0 });
  }
  if (D.arch) { const A = D.arch, t = G.ch(A.s) + 0.12, y0 = Math.min(c.coaming, L.deckY(A.s, t)), legs = [[-t, y0, A.s - 0.25], [-t * 0.96, A.y * 0.75 + y0 * 0.25, A.s - 0.06], [-t * 0.8, A.y - 0.06, A.s], [0, A.y, A.s], [t * 0.8, A.y - 0.06, A.s], [t * 0.96, A.y * 0.75 + y0 * 0.25, A.s - 0.06], [t, y0, A.s - 0.25]]; tube(K, C.deck, legs, 0.055, 10); tube(K, C.deck, legs.map(([a, b, d]) => [a, b, d + 0.09]), 0.055, 10); }
  for (const s of D.thwarts || []) { const w = L.De(s) - 0.05; K.rbox(-w, w, s - 0.11, s + 0.11, D.thwartY - 0.03, D.thwartY, C.deck, 0.012, { walk: true }); }
  if (D.straps) for (const sd of D.straps.length ? D.straps : [-0.16, 0.16]) { const [a, b] = [c.aft + 0.12, c.fwd - 0.15]; tube(K, C.black, [[sd, c.sole + 0.02, a], [sd, c.sole + 0.1, a + 0.15], [sd, c.sole + 0.1, b - 0.15], [sd, c.sole + 0.02, b]], 0.014, 5); }
  if (D.keel.box) { const [a, b, h] = D.keel.box; K.rbox(-0.045, 0.045, a, b, c.sole - 0.01, h, C.deck, 0.015); }
  if (D.outboard) { const s = L.aft > 0.1 && !D.outboard.s ? 0 : D.outboard.s ?? 0; outboard(K, C, D.outboard.t ?? -0.5, D.outboard.y ?? 0.42, s); }
}

// -------------------------------------------------------------------------- down below

export function buildCabin(K, L, C, D, G, R) {
  const { c, T, half, base, edge, top, roofY, hatch } = G, B = D.cabin, sole = B.sole, a = c.fwd + 0.02, end = B.end ?? L.b - 0.35;
  const low = (s) => Math.max(sole, L.keelLine(s) + 0.05), wall = (s) => L.sheer(s) - 0.045, lin = (s, y) => L.lin(s, y), y0 = (s) => Math.min(low(s), wall(s) - 0.1);
  const ceil = (s, t) => (s < T.fwd - 0.02 && Math.abs(t) < half(s) - 0.02 ? Math.min(roofY(s, clamp(t, -top(s), top(s))) - 0.035, mix(base(s), edge(s), clamp((half(s) - Math.abs(t)) / Math.max(0.01, half(s) - top(s)), 0, 1))) : L.deckY(s, t) - 0.045);
  const profile = (s, bottom = low(s)) => { const r = range(bottom, wall(s), 0.09).map((y) => [lin(s, y), y]), h = Math.min(half(s) - 0.03, lin(s, wall(s))); const t = s < T.fwd - 0.03 ? [[h, wall(s)], ...[1, 0.75, 0.5, 0.25, 0].map((f) => [f * (top(s) - 0.03), ceil(s, f * (top(s) - 0.03))])] : [0.66, 0.33, 0].map((f) => [f * lin(s, wall(s)), ceil(s, f * lin(s, wall(s)))]); return [...r, ...t]; };
  const ring = (s, bottom) => { const p = profile(s, bottom); return [...p, ...p.slice(0, -1).reverse().map(([t, y]) => [-t, y])]; };

  // ---- liner, deckhead, sole
  const ls = range(a, end, 0.16);
  for (const sd of [-1, 1]) K.grid(ls.map((s) => range(0, 1, 0.1).map((f) => { const y = mix(y0(s), wall(s), f); return V(sd * lin(s, y), y, s); })), C.liner2);
  const us = range(a, T.fwd, 0.18); for (const sd of [-1, 1]) K.band(us.map((s) => [sd * (half(s) - 0.03), wall(s), s]), us.map((s) => [sd * Math.max(half(s) - 0.02, lin(s, wall(s))), wall(s), s]), C.liner2); for (const sd of [-1, 1]) K.band(us.map((s) => [sd * (half(s) - 0.03), wall(s), s]), us.map((s) => [sd * (half(s) - 0.03), base(s), s]), C.liner2);
  K.grid(range(T.fwd, end, 0.16).map((s) => range(-1, 1, 0.2).map((f) => { const t = f * lin(s, wall(s)); return V(t, L.deckY(s, t) - 0.05, s); })), C.liner2);
  const head = (s0, s1, cut) => { for (const sd of [-1, 1]) K.grid(range(s0, s1, 0.18).map((s) => range(0, 1, 0.25).map((f) => { const t = sd * mix(cut, top(s) - 0.03, f); return V(t, roofY(s, t) - 0.035, s); })), C.liner2); };
  head(a, hatch, G.door); head(hatch, T.fwd, 0);
  const fs = range(a, end, 0.18).filter((s) => L.keelLine(s) + 0.05 < sole + 0.12); K.band(fs.map((s) => [-lin(s, Math.max(sole, low(s))), Math.max(sole, low(s)), s]), fs.map((s) => [lin(s, Math.max(sole, low(s))), Math.max(sole, low(s)), s]), C.sole, WALK);

  { const p = ring(end); K.sheet(end, p, C.liner2); }

  // ---- pieces shaped to the hull
  const bench = (sd, s0, s1, u, y1, front, cushion, thick = 0.1) => {
    if (s1 - s0 < 0.1) return; const q = range(s0, s1, 0.2), uu = (s) => Math.min(typeof u === 'function' ? u(s) : u, lin(s, y1) - 0.05), out = (s, y) => Math.max(uu(s) + 0.03, lin(s, y) - 0.012);
    K.band(q.map((s) => [sd * uu(s), low(s), s]), q.map((s) => [sd * uu(s), y1, s]), front, { face: [-sd, 0, 0] }); K.band(q.map((s) => [sd * uu(s), y1, s]), q.map((s) => [sd * out(s, y1), y1, s]), front, WALK);
    for (const s of [s0, s1]) K.sheet(s, [[uu(s), low(s)], ...range(low(s), y1, 0.1).map((y) => [out(s, y), y]), [uu(s), y1]].map(([t, y]) => [sd * t, y]), front);
    if (cushion) { const y2 = y1 + thick, s2 = q.map((s) => clamp(s, s0 + 0.015, s1 - 0.015)); K.band(s2.map((s) => [sd * (uu(s) + 0.005), y1, s]), s2.map((s) => [sd * (uu(s) + 0.005), y2 - 0.015, s]), cushion, { face: [-sd, 0, 0] }); K.grid(s2.map((s) => [[uu(s) + 0.005, y2 - 0.015], [uu(s) + 0.03, y2], [out(s, y2), y2]].map(([t, y]) => V(sd * t, y, s))), cushion, WALK); for (const s of [s2[0], s2.at(-1)]) K.sheet(s, [[uu(s) + 0.005, y1], [out(s, y1), y1], [out(s, y2), y2], [uu(s) + 0.03, y2], [uu(s) + 0.005, y2 - 0.015]].map(([t, y]) => [sd * t, y]), cushion); }
  };
  const back = (sd, s0, s1, y1, cushion, h = 0.36) => { const q = range(s0 + 0.02, s1 - 0.02, 0.2), f = (s, y, d) => sd * Math.max(0.05, lin(s, y) - d); K.grid(q.map((s) => [[0.16, y1], [0.13, y1 + h - 0.03], [0.09, y1 + h], [0.0, y1 + h]].map(([d, y]) => V(f(s, y, d), y, s))), cushion); };
  const clip = (P, axis, at, keep) => { const o = []; P.forEach((p, i) => { const n = P[(i + 1) % P.length], ip = (p[axis] - at) * keep >= 0, iN = (n[axis] - at) * keep >= 0; if (ip) o.push(p); if (ip !== iN) { const f = (at - p[axis]) / (n[axis] - p[axis]); o.push([mix(p[0], n[0], f), mix(p[1], n[1], f)]); } }); return o; };
  const bulkhead = (s, w0, w1, mat = C.wood) => { const P = ring(s); for (const [at, k] of [[w1, 1], [w0, -1]]) { const q = clip(P, 0, at, k); if (q.length > 2) for (const d of [-0.012, 0.012]) K.sheet(s + d, q, mat); } const topY = Math.min(ceil(s, w0), ceil(s, w1), ceil(s, (w0 + w1) / 2)) - 0.12, up = clip(clip(clip(P, 0, w0, 1), 0, w1, -1), 1, Math.min(topY, sole + 1.83), 1); if (up.length > 2) K.sheet(s, up, mat); for (const t of [w0, w1]) K.box(t - 0.015, t + 0.015, s - 0.022, s + 0.022, low(s), Math.min(topY, sole + 1.83), C.oak); };
  const lamp = (t, s) => { const y = ceil(s, t); K.rod([t, y - 0.03, s], [t, y - 0.002, s], 0.055, C.lamp, { seg: 14 }); };
  const partition = (u, s0, s1) => { const m = (s0 + s1) / 2, d = Math.min(0.27, (s1 - s0) / 2 - 0.08); panel(u, s0, m - d); panel(u, m + d, s1); K.band([m - d, m + d].map((s) => [u, Math.min(sole + 1.78, ceil(s, u) - 0.1), s]), [m - d, m + d].map((s) => [u, ceil(s, u), s]), C.wood); };
  const panel = (u, s0, s1) => K.band(range(s0, s1, 0.2).map((s) => [u, low(s), s]), range(s0, s1, 0.2).map((s) => [u, ceil(s, u), s]), C.wood);

  // ---- after end: a bulkhead under the cockpit, and the steps
  const af = clip(ring(a + 0.004), 1, Math.min(c.fwd ? G.sill : 1, wall(a)), -1); if (af.length > 2) K.sheet(a + 0.004, af, C.wood);
  const steps = Math.max(1, Math.round((G.sill - sole) / 0.27)); for (let i = 1; i < steps; i++) { const y = mix(sole, G.sill, i / steps), s = a + (steps - i) * 0.17; K.box(-0.24, 0.24, s - 0.17, s, y - 0.03, y, C.oak, { walk: true }); K.box(-0.22, 0.22, s - 0.02, s - 0.005, mix(sole, G.sill, (i - 1) / steps), y - 0.03, C.oak); }
  const s1 = a + Math.max(0.35, (steps - 1) * 0.17 + 0.12), seat = sole + (B.seat ?? 0.4), out = { a, end, seat };
  const vfrom = (s, y) => { // V-berth from a bulkhead to the bow
    const q = range(s, end - 0.02, 0.16), w = (x) => Math.max(0.03, lin(x, y) - 0.012), w2 = (x) => Math.max(0.03, lin(x, y + 0.1) - 0.012);
    K.band(q.map((x) => [-w(x), y, x]), q.map((x) => [w(x), y, x]), C.oak, UP); K.band(q.map((x) => [-w2(x) + 0.01, y + 0.1, x]), q.map((x) => [w2(x) - 0.01, y + 0.1, x]), C.cushion, WALK);
    K.sheet(s, [[-w(s), y], ...range(low(s), y, 0.08).reverse().map((h) => [-lin(s, h) + 0.012, h]), ...range(low(s), y, 0.08).map((h) => [lin(s, h) - 0.012, h]), [w(s), y]], C.oak2); K.quad([[-w(s), y, s], [w(s), y, s], [w2(s) - 0.01, y + 0.1, s], [-w2(s) + 0.01, y + 0.1, s]], C.cushion);
  };
  if (B.type === 'cuddy') {
    const u = B.aisle ?? 0.24; for (const sd of [-1, 1]) bench(sd, B.from ?? a + 0.25, B.vee, u, seat, C.liner2, C.cushion, 0.08);
    vfrom(B.vee, seat); lamp(0, mix(a, T.fwd, 0.6)); return { ...out, saloon: mix(a, B.vee, 0.45) };
  }
  const main = B.main, gal = B.galley ?? 'port', gs = gal === 'port' ? -1 : 1, g1 = B.galleyTo ?? s1 + 0.75, u = B.aisle ?? 0.36;
  // galley on one side of the steps, chart table or locker on the other
  const cy = sole + 0.88 < ceil(g1, 0.6) - 0.35 ? sole + 0.88 : seat + 0.3;
  bench(gs, a + 0.02, g1, u + 0.02, cy, C.oak2); { const q = range(a + 0.02, g1, 0.2); K.band(q.map((s) => [gs * (u - 0.0), cy + 0.012, s]), q.map((s) => [gs * (lin(s, cy + 0.01) - 0.01), cy + 0.012, s]), C.counter, UP); K.pipe([[gs * u, cy + 0.03, a + 0.03], [gs * u, cy + 0.03, g1], [gs * (lin(g1, cy) - 0.03), cy + 0.03, g1]], 0.013, C.oak, { seg: 6 }); }
  const gm = mix(u, lin(g1, cy), 0.5); K.box(gs * (gm - 0.16), gs * (gm + 0.16), g1 - 0.42, g1 - 0.1, cy + 0.0125, cy + 0.018, C.steel); K.box(gs * (gm - 0.12), gs * (gm + 0.12), g1 - 0.38, g1 - 0.14, cy + 0.0185, cy + 0.02, C.black); tube(K, C.steel, [[gs * (gm + 0.18), cy, g1 - 0.26], [gs * (gm + 0.18), cy + 0.17, g1 - 0.26], [gs * (gm + 0.06), cy + 0.17, g1 - 0.26]], 0.01);
  const sm = mix(a, g1 - 0.45, 0.5); if (g1 - a > 0.95) { K.box(gs * (gm - 0.2), gs * (gm + 0.2), sm - 0.17, sm + 0.17, cy + 0.0125, cy + 0.05, C.appliance); for (const d of [-0.09, 0.09]) K.rod([gs * (gm + d), cy + 0.05, sm], [gs * (gm + d), cy + 0.055, sm], 0.065, C.steel, { seg: 16 }); }
  const n1 = B.navTo ?? g1; if (B.nav !== false) {
    const ny = Math.min(cy, sole + 0.74); bench(-gs, a + 0.02, n1, u + 0.02, ny, C.oak2); const s = a + 0.03, t = mix(u, lin(a + 0.1, ny + 0.25), 0.55), yy = ny + 0.1; K.quad([[-gs * (t - 0.15), yy, s], [-gs * (t + 0.15), yy, s], [-gs * (t + 0.15), yy + 0.19, s], [-gs * (t - 0.15), yy + 0.19, s]], C.black, { screen: 'chart', face: [0, 0, -1] });
  }
  // settees, backs, a table
  const se = [gs, -gs].map((sd) => [sd, (sd === gs ? g1 : B.nav === false ? s1 : n1) + 0.02, main - 0.02]);
  for (const [sd, p, q] of se) { bench(sd, p, q, u, seat, C.oak2, C.cushion); back(sd, p, q, seat + 0.1, C.cushion); }
  if (B.table !== false) { const m0 = mix(Math.max(se[0][1], se[1][1]), main, 0.2), m1 = main - 0.18, ty = seat + 0.32, w = B.tableHalf ?? 0.24; K.rbox(-w, w, m0, m1, ty, ty + 0.03, C.oak, 0.012); K.rod([0, sole, mix(m0, m1, 0.75)], [0, ty, mix(m0, m1, 0.75)], 0.035, C.steel, { seg: 12 }); }
  bulkhead(main, -0.27, 0.27); lamp(-0.35, mix(g1, main, 0.5)); lamp(0.35, mix(g1, main, 0.5));
  let v = B.vee ?? main + 0.6;
  if (B.fore) { // head to one side between two bulkheads, a hanging locker to the other
    const hs = -gs; bulkhead(B.fore, -0.27, 0.27); partition(hs * 0.28, main, B.fore); partition(-hs * 0.28, main, B.fore); toilet(hs, mix(main, B.fore, 0.5)); v = B.fore + 0.02;
  } else toilet(-gs, main + 0.3);
  function toilet(sd, s) { const t = sd * Math.min(0.55, lin(s, sole + 0.2) - 0.24), y = low(s); K.rbox(t - 0.16, t + 0.16, s - 0.19, s + 0.19, y, y + 0.3, C.ceramic, 0.07); K.rod([t, y + 0.3, s], [t, y + 0.335, s], 0.165, C.ceramic, { seg: 18 }); }
  vfrom(v, seat + (B.veeUp ?? 0.12)); lamp(0, mix(v, T.fwd, 0.4));
  return { ...out, saloon: mix(Math.max(se[0][1], se[1][1]), main, 0.1), galley: mix(a, g1, 0.8), vee: v, main };
}

/** Waterplane just inside the hull over the cabin, so that the sea is not drawn inside. */
export function dryOutline(L, G, end) {
  const ss = range(G.c.open ? Math.max(L.a, 0.3) : Math.max(L.a + 0.05, 0.2), Math.min(L.b - 0.15, end + 0.1), 0.3), h = ss.map((s) => [Math.max(0.01, L.hb(s, 0.0) - 0.025), s]);
  return [...h, ...h.slice().reverse().map(([t, s]) => [-t, s])];
}
