// What is below on the keelboats: berths, galley, head, bulkheads, and the outline that keeps the sea out of the cabin.

import { V, UP, WALK, THREE, winch, cleat, block, wire, spar, tube, tiller, outboard, clamp, mix, range, spline } from './parts.js';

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
