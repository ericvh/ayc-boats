// What is below on the keelboats and the cabin trimarans, and the outline that keeps the sea out of the cabin.
//
// The layout comes from `cabin` in boat.js (defaults.js fills in what a boat leaves out). Stations are metres forward of the stern.
//   type       'cuddy' (berths each side and a V-berth), 'weekend' or 'cruiser' (galley, saloon, main bulkhead, head, forward cabin)
//   style      'trad' (a moulded pan with teak doors, bulkheads and trim), 'modern' (veneered joinery, flat doors), 'sport' (a bare moulded liner).
//              Default: sport for sport sections and trimarans, modern for a wide hull over 9.4 m, else trad
//   wood       colour of the veneer, a hex number. Default teak (trad), the shared light oak (modern)
//   floor      [plank colour, seam colour] of the sole. Default teak and holly (trad), a dark laminate (modern); a sport boat's is moulded
//   sole, seat, headroom, aisle   heights of the sole (from the waterline) and of the seats (above it), headroom, half the aisle's width
//   galley     'port' or 'starboard': its side. In a cuddy: the side of a small galley unit, or none (default)
//   galleyU    { aft, t, arm, armT }: a galley shaped like a U: its after counter runs back under the cockpit seat to the station `aft`, the cooker's front is `t` off
//              the centreline, and an arm `arm` wide with the sink in it comes in to `armT` at the forward end (galleyTo). None.
//   galleyLine true (with head 'aft'): the galley runs along the saloon forward of the head, on the head's side (the side opposite `galley`), from galleyTo to the main
//              bulkhead; the other side is seats from the companionway forward. Default false.
//   saloonT    how far to starboard of the middle the `saloon` place stands (0): clear of a post or a mast ahead of it.
//   galleyTo   where the galley block ends and the saloon begins.   main, fore, vee, end: main bulkhead, the next one forward, start of the V-berth, forward end
//   saloon     'settees' (default), 'dinette' (facing seats and a table to one side) or 'u' (a dinette whose seat runs round outboard)
//   dinette    its side. Default opposite the galley
//   table      'leaf' (drop-leaf table on the centreline; default for a cruiser), 'fold' (stowed on the main bulkhead; default for a weekender), false
//   head       'fore' (between the main bulkhead and the next; default with `fore`), 'aft' (by the companionway, opposite the galley),
//              'across' (the whole width between main and fore: the toilet on the galley's side, a vanity on the other), 'vee' (a portable one under the V-berth's insert; default in a cuddy over 6 m), false
//   head2      true: a second head in the forward cabin (with head 'aft')
//   nav        a chart table with switch panel, radio and plotter. Default true from 8.1 m.   navSide: its side when the head is aft
//   navAt      { from, to, t }: where the chart table stands and how far off the centreline its front is, at the head of a quarter berth. By size.
//   quarterT   how far off the centreline the quarter berth's inner edge is. Default: the aisle.
//   quarter    a quarter berth under the cockpit. Default: beside the chart table, on a weekender without one, and in a sport boat
//   aft        number of after cabins under the cockpit, 0 to 2. Default 0.   aftSide: the side of a single one (default opposite the galley)
//   oven       a cooker with an oven instead of two burners on the counter. Default: a cruiser's galley of 1.25 m or more
//   door       [t0, t1]: the doorway in the main bulkhead, where it is not in the middle; a stowed table then hangs on the wider side of it, and a
//              mast that stands over the bulkhead has its post at the doorway's edge.
//   foreArch   half the width of the opening in the next bulkhead (0.27), with head 'across'; between it and the berth (vee) stand two low lockers.
//   arch       half the width of the opening in the main bulkhead (0.27, a doorway): more leaves only partial bulkheads.
//   post       false for no compression post under a deck-stepped mast.   engine: false for an open ladder, true for an engine box (default: an inboard)
//   cots       pipe cots over the berths.   bare: no cushions.   curtains: default true for trad.   bags: sail bags on the berths (default sport)
//   fabric     'plaid', 'tweed' or 'plain' upholstery in the boat's cushion colour. Default plaid (trad), tweed (modern); a sport boat's is plain
//   from       where a cuddy's berths begin.   veeUp: how much higher the V-berth is than the seats (default 0.12; 0 in a cuddy)

import { V, UP, WALK, THREE, clamp, mix, range } from './parts.js';
import { tex, veneer, planks, rng, shade } from 'boats/materials.js';
import { joinery } from './joinery.js';
import { galley, galleyU, headAcross, chart, headRoom, potty, bag, cooler, bedding, blanket, extinguisher } from './galley.js';

const MADE = new Map(), hex = (n) => `#${n.toString(16).padStart(6, '0')}`, made = (k, fn) => MADE.get(k) || MADE.set(k, fn()).get(k);
const mat = (name, p) => Object.assign(new THREE.MeshStandardMaterial({ ...p, shadowSide: THREE.DoubleSide }), { name });
const veneerOf = (c) => made(`v${c}`, () => mat(`joinery-${c.toString(16)}`, { map: tex(512, 1.4, 1.4, veneer(512, hex(c), 11)), roughness: 0.5, side: THREE.DoubleSide }));
const planksOf = (c, seam, px) => made(`p${c}${seam}`, () => mat(`cabin-sole-${c.toString(16)}`, { map: tex(512, 0.6, 2.2, planks(512, 6, hex(c), hex(seam), px, 23, 0.1)), roughness: 0.7, side: THREE.DoubleSide }));
/** Upholstery: a weave, and on an older boat a plaid in lighter and darker shades of her colour. */
const cloth = (c, kind) => made(`f${kind}${c}`, () => mat(`upholstery-${c.toString(16)}`, { map: tex(256, 0.44, 0.44, (g, n) => {
  const r = rng(7), h = hex(c); g.fillStyle = h; g.fillRect(0, 0, n, n);
  if (kind === 'plaid') for (const [p, w, f] of [[0.06, 0.1, 0.74], [0.27, 0.035, 1.28], [0.4, 0.17, 0.86], [0.68, 0.05, 0.66], [0.82, 0.03, 1.32]]) { g.globalAlpha = 0.5; g.fillStyle = shade(h, f); g.fillRect(p * n, 0, w * n, n); g.fillRect(0, p * n, n, w * n); }
  g.globalAlpha = 1; for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.04 + r() * 0.07})`; g.fillRect(r() * n, r() * n, 2, 1); }
}), roughness: 1, side: THREE.DoubleSide }));

export function buildCabin(K, L, C, D, G, R) {
  const { c, T, half, base, edge, top, roofY, hatch } = G, B = D.cabin, sole = B.sole, a = c.fwd + 0.02, end = B.end ?? L.b - 0.35;
  const low = (s) => Math.max(sole, L.keelLine(s) + 0.05), wall = (s) => L.sheer(s) - 0.045, lin = (s, y) => L.lin(s, y), y0 = (s) => Math.min(low(s), wall(s) - 0.1);
  const ceil = (s, t) => (s < T.fwd - 0.02 && Math.abs(t) < half(s) - 0.02 ? Math.min(roofY(s, clamp(t, -top(s), top(s))) - 0.035, mix(base(s), edge(s), clamp((half(s) - Math.abs(t)) / Math.max(0.01, half(s) - top(s)), 0, 1))) : L.deckY(s, t) - 0.045);
  const profile = (s, bottom = low(s)) => { const r = range(bottom, wall(s), 0.09).map((y) => [lin(s, y), y]), h = Math.min(half(s) - 0.03, lin(s, wall(s))); const t = s < T.fwd - 0.03 ? [[h, wall(s)], ...[1, 0.75, 0.5, 0.25, 0].map((f) => [f * (top(s) - 0.03), ceil(s, f * (top(s) - 0.03))])] : [0.66, 0.33, 0].map((f) => [f * lin(s, wall(s)), ceil(s, f * lin(s, wall(s)))]); return [...r, ...t]; };
  const ring = (s, bottom) => { const p = profile(s, bottom); return [...p, ...p.slice(0, -1).reverse().map(([t, y]) => [-t, y])]; };
  const clip = (P, axis, at, keep) => { const o = []; P.forEach((p, i) => { const n = P[(i + 1) % P.length], ip = (p[axis] - at) * keep >= 0, iN = (n[axis] - at) * keep >= 0; if (ip) o.push(p); if (ip !== iN) { const f = (at - p[axis]) / (n[axis] - p[axis]); o.push([mix(p[0], n[0], f), mix(p[1], n[1], f)]); } }); return o; };

  const st = B.style ?? 'trad', sport = st === 'sport', modern = st === 'modern', cuddy = B.type === 'cuddy', inboard = B.engine ?? !!(D.engine && !D.outboard);
  const wood = sport ? C.liner2 : B.wood != null ? veneerOf(B.wood) : modern ? C.oak2 : veneerOf(0x9c6842), fl = B.floor ?? (modern ? [0x6b5744, 0x40342a, 2] : [0x94603a, 0xe6d6ad, 5]);
  const X = { K, L, C, D, G, R, B, st, sport, modern, cuddy, sole, seat: sole + (B.seat ?? 0.4), a, end, low, wall, lin, ceil, ring, clip, wood, trim: wood, front: modern ? wood : C.liner2, soleM: sport ? C.grip : planksOf(...fl), cush: sport || B.fabric === 'plain' ? C.cushion : cloth(D.colours?.cushion ?? 0x6d7f93, B.fabric ?? (modern ? 'tweed' : 'plaid')) };
  Object.assign(X, joinery(X));

  // ---- liner, deckhead, sole, the forward end
  const ls = range(a, end, 0.16);
  for (const sd of [-1, 1]) K.grid(ls.map((s) => range(0, 1, 0.1).map((f) => { const y = mix(y0(s), wall(s), f); return V(sd * lin(s, y), y, s); })), C.liner2);
  const us = range(a, T.fwd, 0.18); for (const sd of [-1, 1]) K.band(us.map((s) => [sd * (half(s) - 0.03), wall(s), s]), us.map((s) => [sd * Math.max(half(s) - 0.02, lin(s, wall(s))), wall(s), s]), C.liner2); for (const sd of [-1, 1]) K.band(us.map((s) => [sd * (half(s) - 0.03), wall(s), s]), us.map((s) => [sd * (half(s) - 0.03), base(s), s]), C.liner2);
  K.grid(range(T.fwd, end, 0.16).map((s) => range(-1, 1, 0.2).map((f) => { const t = f * lin(s, wall(s)); return V(t, L.deckY(s, t) - 0.05, s); })), C.liner2);
  const head = (s0, s1, cut) => { const sp = T.step, e = sp ? sp[0] + (sp[2] ?? 0.08) : 0, ss = sp ? [...range(s0, sp[0], 0.18), ...range(e, s1, 0.18)] : range(s0, s1, 0.18); for (const sd of [-1, 1]) K.grid(ss.map((s) => range(0, 1, 0.25).map((f) => { const t = sd * mix(cut, top(s) - 0.03, f); return V(t, roofY(s, t) - 0.035, s); })), C.liner2); };
  head(a, hatch, G.door); head(hatch, T.fwd, 0);
  const fs = range(a, end, 0.18).filter((s) => L.keelLine(s) + 0.05 < sole + 0.12); K.band(fs.map((s) => [-lin(s, Math.max(sole, low(s))), Math.max(sole, low(s)), s]), fs.map((s) => [lin(s, Math.max(sole, low(s))), Math.max(sole, low(s)), s]), X.soleM, WALK);
  for (const sd of [-1, 1]) K.band(fs.map((s) => [sd * (lin(s, low(s)) - 0.002), low(s), s]), fs.map((s) => [sd * (lin(s, low(s) + 0.2) - 0.006), low(s) + 0.2, s]), X.soleM, { face: [-sd, 0, 0] });      // the sole turns up a little at its edges, where the bilge does
  K.sheet(end, ring(end), C.liner2);

  // ---- under the cockpit: quarter berths and after cabins
  const cu1 = (s) => Math.min(c.flush ? 9 : c.seat - 0.05, wall(s)), cu0 = c.sole - 0.05, wi = c.well + 0.045;
  const aftEnd = (yb, tIn, len) => { let s = a - 0.4; while (s - 0.1 > Math.max(c.aft + 0.2, a - len, T.openUnder ? G.sa + 0.03 : 0) && L.keelLine(s - 0.1) + 0.06 < yb && lin(s - 0.1, yb) > Math.max(tIn, 0) + 0.42) s -= 0.1; return s; };
  /** The space under the cockpit on side sd, lined, from s0 to the after bulkhead, with a berth flat at yb from tIn (towards sd) out to the hull. */
  const under = (sd, s0, tIn, yb, n, th = 0.1) => {
    const ss = range(s0, a + 0.004, 0.2), deep = tIn < wi - 0.02, sec = (s) => { const h = cu1(s), p = [0, 0.15, 0.3, 0.5, 0.75, 1].map((f) => [lin(s, mix(yb, h, f)), mix(yb, h, f)]); p.push([Math.max(tIn, wi), h]); if (deep) p.push([wi, cu0], [tIn, cu0]); p.push([tIn, yb]); return p; };
    K.grid(ss.map((s) => sec(s).map(([t, y]) => V(sd * t, y, s))), C.liner2); K.sheet(s0, sec(s0).map(([t, y]) => [sd * t, y]), C.liner2);
    K.band(ss.map((s) => [sd * tIn, yb, s]), ss.map((s) => [sd * (lin(s, yb) - 0.01), yb, s]), X.front, UP);
    if (th) X.cushions(sd, s0 + 0.015, a - 0.01, () => tIn, (s, y) => lin(s, y) - 0.012, yb, th, n);
  };
  const gs = B.galley === 'starboard' ? 1 : -1, nAft = cuddy ? 0 : B.aft ?? 0, as = B.aftSide === 'starboard' ? 1 : B.aftSide === 'port' ? -1 : -gs, has = (sd) => nAft > 1 || (nAft === 1 && sd === as);
  const steps = Math.max(2, Math.round((G.sill - sole) / 0.26)), run = 0.19, foot = a + (steps - 1) * run + 0.02, ab = Math.max(a + 0.75, foot - 0.04), pw = 0.33;
  const nav = !cuddy && (B.nav ?? D.loa > 8.1), qSide = (sd) => !has(sd) && (B.quarter ?? (cuddy ? sport && !D.amas : sd === -gs && B.head !== 'aft')) && c.fwd - c.aft > 1.4;
  const open = [[-G.door - 0.04, G.door + 0.04, null, G.sill, false]], qb = {}, yq = X.seat, tq = B.quarterT ?? Math.max(B.aisle ?? 0.3, wi + 0.02), ya = sole + 0.4;
  for (const sd of [-1, 1]) {
    if (has(sd)) { // an after cabin: a double berth under the cockpit, a place to stand beside the steps, a locker, a port in the well's side
      const tIn = nAft > 1 ? 0.015 : -wi, s0 = aftEnd(ya, tIn, 2.1); under(sd, s0, tIn, ya, 1, 0.12);
      open.push(sd > 0 ? [pw, 9, cu1(a), ya, false] : [-9, -pw, cu1(a), ya, false]);
      X.wallT(sd * pw, a, ab, { face: sd }); X.bulk(ab, { keep: sd > 0 ? [pw, 9] : [-9, -pw], doors: [sd > 0 ? [pw + 0.05, pw + 0.57] : [-pw - 0.57, -pw - 0.05]] });
      X.door('t', sd * (pw + 0.008), sd, ab - 0.56, ab - 0.04, low(ab) + 0.08, sole + 1.82, { handle: -1, plain: modern });
      X.bench(sd, a + 0.03, ab - 0.03, (s) => lin(s, sole + 0.62) - 0.3, sole + 0.62, { front: wood, top: wood, walk: false });
      bedding(X, sd * (lin(a - 0.3, ya + 0.3) - 0.42), ya + 0.12, a - 0.28, 1, 0.26); if (nAft === 1) bedding(X, sd * 0.25, ya + 0.12, a - 0.28, 1, 0.26);
      if (!c.flush) { const s = a - 0.7, y = mix(c.sole, c.seat, 0.5) - 0.02; X.slab('t', sd * wi, sd, s - 0.2, s + 0.2, y - 0.08, y + 0.08, 0, 0.012, C.steel); X.slab('t', sd * wi, sd, s - 0.18, s + 0.18, y - 0.06, y + 0.06, 0.012, 0.014, C.darkGlass); }
      X.lamp(sd * (pw + 0.35), mix(a, ab, 0.5)); X.spot('s', s0 + 0.002, 1, sd * (lin(s0, ya + 0.5) - 0.2), ya + 0.5);
    } else if (B.galleyU && sd === gs) { const y = sole + 0.9, t = wi + 0.005; under(sd, B.galleyU.aft, t, y - 0.035, 1, 0); open.push(sd > 0 ? [t, 9, cu1(a), y, false] : [-9, -t, cu1(a), y, false]);
    } else if (qSide(sd)) { const s0 = aftEnd(yq, tq, 1.5); if (a - s0 > 0.7) { qb[sd] = s0; under(sd, s0, tq, yq, 1, sport ? 0.06 : 0.1); open.push(sd > 0 ? [tq, 9, cu1(a), yq, false] : [-9, -tq, cu1(a), yq, false]); if (B.bags ?? sport) bag(X, sd * (tq + 0.24), yq + 0.07, a - 0.5, 0.75, 0.13, sd > 0 ? C.sail : C.cover); } }
  }
  X.bulk(a + 0.004, { doors: open, mat: sport ? C.liner2 : wood });

  // ---- the ladder: treads on an engine box, or between two strings, or a cooler for a step
  const rise = (G.sill - sole) / steps, tw = Math.min(0.25, G.door - 0.02), step = (i) => [sole + i * rise, a + (steps - i) * run];
  for (let i = sport && !inboard ? 2 : 1; i < steps; i++) {
    const [y, s] = step(i); K.box(-tw, tw, s - run - 0.02, s + 0.015, y - 0.03, y, sport ? C.counter : wood, { walk: true });
    for (const d of [0.05, 0.11]) K.box(-tw + 0.03, tw - 0.03, s - d - 0.012, s - d + 0.012, y, y + 0.003, C.black);
    if (inboard) { K.quad([[-tw, y - rise, s], [tw, y - rise, s], [tw, y - 0.03, s], [-tw, y - 0.03, s]], wood); for (const sd of [-1, 1]) K.quad([[sd * tw, sole, a], [sd * tw, sole, s], [sd * tw, y - 0.03, s], [sd * tw, y - 0.03, a]], wood); }
  }
  if (inboard) { const [y, s] = step(1); for (const d of [0.05, 0.085, 0.12]) K.box(-0.1, 0.1, s, s + 0.004, y - d - 0.012, y - d, C.black); X.knob('s', s, 1, tw - 0.05, y - 0.08, 0.014, 0, 0.012, C.steel); }
  else if (sport) cooler(X, -0.27, 0.27, a + (steps - 2) * run + 0.02, a + (steps - 2) * run + 0.42, sole, sole + rise);
  else for (const sd of [-1, 1]) K.quad([[sd * (tw + 0.008), G.sill - 0.02, a + 0.01], [sd * (tw + 0.008), sole, a + steps * run], [sd * (tw + 0.008), sole, a + steps * run - 0.13], [sd * (tw + 0.008), G.sill - 0.02 - (0.13 * rise) / run, a + 0.01]], wood);
  if (!cuddy) for (const sd of [-1, 1]) { const t = sd * (G.door + 0.1), y = Math.min(G.sill + 0.75, ceil(a + 0.06, t) - 0.08); X.tube([[t, G.sill + 0.1, a + 0.012], [t, G.sill + 0.12, a + 0.06], [t, y - 0.02, a + 0.06], [t, y, a + 0.012]], 0.012, sport || modern ? C.steel : wood, 6); }

  const U = { under, aftEnd, has, ab, foot, gs, nav, qb, tq, wi, inboard, steps, run, rise };
  const out = cuddy ? small(X, U) : big(X, U);
  details(X, U, out);
  return out;
}

/** The V-berth from s to the bow at height y: a flat, cushions in two halves and an insert (or a portable toilet where the insert goes), shelves and ceiling. */
function vberth(X, v, y, o = {}) {
  const { K, C, B, lin, low, end, wall } = X, th = X.sport ? 0.06 : 0.1, w = (x, h = y) => Math.max(0.03, lin(x, h) - 0.012), n = 0.28, vi = v + 0.5, fy = Math.max(low(v), X.rise(v, n + 0.02), X.rise(vi, n + 0.02)) + 0.004, notch = o.potty && w(v) > 0.55 && end - v > 1.2 && y - fy > 0.2, q = range(notch ? vi : v, end - 0.02, 0.16);
  K.band(q.map((x) => [-w(x), y, x]), q.map((x) => [w(x), y, x]), X.front, UP);
  const hullAt = range(low(v), y, 0.08), side = [...hullAt.slice().reverse().map((h) => [-lin(v, h) + 0.012, h]), ...hullAt.map((h) => [lin(v, h) - 0.012, h])];
  if (notch) { // the insert is out: the toilet stands in the gap
    for (const sd of [-1, 1]) { const p = range(v, vi, 0.17); K.band(p.map((x) => [sd * n, y, x]), p.map((x) => [sd * w(x), y, x]), X.front, UP); K.quad([[sd * n, fy, v], [sd * n, fy, vi], [sd * n, y, vi], [sd * n, y, v]], X.front); }
    K.quad([[-n, fy, vi], [n, fy, vi], [n, y, vi], [-n, y, vi]], X.front); K.quad([[-n, fy, v], [n, fy, v], [n, fy, vi], [-n, fy, vi]], X.front, UP);
    K.sheet(v, [[-w(v), y], ...side, [w(v), y], [n, y], [n, fy], [-n, fy], [-n, y]], X.front); potty(X, 0, fy, v + 0.26);
  } else { K.sheet(v, [[-w(v), y], ...side, [w(v), y]], X.front); if (!X.sport && w(v) > 0.45 && y - low(v) > 0.3) X.door('s', v, -1, -0.2, 0.2, Math.max(low(v), X.rise(v, 0.22)) + 0.06, y - 0.05); }
  if (!B.bare) {
    const ins = w(v) > 0.55 && end - v > 1.2;
    for (const sd of [-1, 1]) { if (ins) X.cushions(sd, v + 0.008, vi, () => n, (s, h) => w(s, h) + 0.012, y, th, 1); X.cushions(sd, ins ? vi : v + 0.008, end - 0.03, () => 0.004, (s, h) => w(s, h) + 0.012, y, th, 1); }
    if (ins && !notch) { X.soft(-n + 0.008, n - 0.008, v + 0.012, vi - 0.008, y, y + th, X.cush, 0.02); if (!X.sport) K.pipe([[-n + 0.02, y + th - 0.004, v + 0.02], [n - 0.02, y + th - 0.004, v + 0.02]], 0.0045, C.stripe, { seg: 4, open: true }); }
  }
  const m = mix(v, end, 0.4), ys = y + th + 0.3;
  if (!X.sport && wall(m) - ys > 0.16 && end - v > 1) { for (const sd of [-1, 1]) { X.shelf(sd, v + 0.06, end - 0.25, ys, (s) => lin(s, ys) - 0.15); X.strips(sd, v + 0.08, end - 0.3, y + th + 0.04, ys - 0.04); X.strips(sd, v + 0.08, end - 0.3, ys + 0.06, (s) => wall(s) - 0.03); } }
  else if (!X.sport) for (const sd of [-1, 1]) X.strips(sd, v + 0.08, end - 0.3, y + th + 0.04, (s) => wall(s) - 0.03);
  if (!B.bare && !X.sport) { { const f = end - v > 2.2 ? 0.42 : 0.62; bedding(X, 0, y + th, mix(v, end, f), 2, Math.min(0.19, w(mix(v, end, f)) / 2 - 0.05)); } if (end - v > 1.6 && w(v + 1.1) > 0.5) blanket(X, -Math.min(0.3, w(v + 1.1) - 0.24), y + th, v + 0.95, C.stripe); }
  // the chain locker's door in the forward bulkhead
  if (!X.sport && lin(end, y + 0.3) > 0.22) X.door('s', end, -1, -0.13, 0.13, y + th + 0.06, Math.min(y + th + 0.4, wall(end) - 0.08), { plain: true });
}

/** A settee: a locker under it, cushions, back cushions on a panel, a shelf behind them with a fiddle, lockers above where there is height. */
function settee(X, sd, s0, s1, u, o = {}) {
  const { K, lin, wall, seat } = X, th = 0.1, bh = 0.36, y = seat, ys = y + th + bh + 0.015, be = X.bench(sd, s0, s1, u, y, { doors: true, cushion: th, n: o.n }); if (!be) return;
  const bd = (s) => Math.max(be.uu(s) + 0.3, Math.min(lin(s, y + th) - 0.02, be.uu(s) + 0.66)), m = (s0 + s1) / 2, room = lin(m, ys) - bd(m), ss = range(s0, s1, 0.2);
  X.backs(sd, s0 + 0.01, s1 - 0.01, bd, y + th, bh, o.n);
  if (room > 0.13) {
    K.band(ss.map((s) => [sd * bd(s), y + th, s]), ss.map((s) => [sd * bd(s), ys, s]), X.front, { face: [-sd, 0, 0] }); X.shelf(sd, s0, s1, ys, bd);
    if (wall(m) - ys > 0.3 && room > 0.2 && s1 - s0 > 0.8) { const cols = [X.C.red, X.C.linen, X.C.cover, X.C.stripe, X.C.black, X.C.linen]; let b = s1 - 0.42; cols.forEach((c, i) => { const w = 0.024 + (i % 3) * 0.008; K.box(sd * (bd(s1 - 0.3) + 0.03), sd * (bd(s1 - 0.3) + 0.15 + (i % 2) * 0.015), b, b + w, ys, ys + 0.19 + ((i * 7) % 3) * 0.015, c); b += w + 0.002; }); }
    if (wall(m) - ys > 0.55 && room > 0.34) X.uppers(sd, s0 + 0.02, s1 - 0.02, ys + 0.26); else X.strips(sd, s0 + 0.05, s1 - 0.05, ys + 0.06, (s) => wall(s) - 0.03);
  } else X.strips(sd, s0 + 0.05, s1 - 0.05, ys + 0.03, (s) => wall(s) - 0.03);
}
/** A dinette on side sd from s0 to s1: seats facing each other across a table on a pedestal; with wrap, the seat runs round outboard. */
function dinette(X, sd, s0, s1, u, wrap) {
  const { K, lin, seat, wall } = X, th = 0.1, bh = 0.36, d = Math.min(wrap ? 0.45 : 0.5, (s1 - s0) * (wrap ? 0.27 : 0.3)), y = seat, m = (s0 + s1) / 2, to = (s, h) => lin(s, h) - 0.03;
  for (const [p, q, e] of [[s0, s0 + d, 1], [s1 - d, s1, -1]]) { X.bench(sd, p, q, u, y, { doors: { w: 9 }, cushion: th, n: 1 }); const s = e > 0 ? p : q; if (e > 0) X.part(s + 0.004, sd > 0 ? u : -9, sd > 0 ? 9 : -u, -9, y + th + bh + 0.04, X.wood); X.backT(s + e * 0.006, e, sd * (u + 0.02), sd * to(s, y + th + 0.05), y + th, bh); }
  const uo = (s) => lin(s, y) - (wrap ? 0.5 : 0.16);
  if (wrap) { X.bench(sd, s0 + d, s1 - d, uo, y, { cushion: th, ends: [] }); X.backs(sd, s0 + d + 0.01, s1 - d - 0.01, (s) => lin(s, y + th + 0.05) - 0.02, y + th, bh); }
  X.pedestal(sd * (u + (wrap ? 0.0 : 0.03)), sd * (uo(m) - (wrap ? 0.1 : 0)), s0 + d + 0.09, s1 - d - 0.09, X.sole + 0.72, Math.max(X.low(m), X.rise(m, (u + uo(m)) / 2 + 0.13)));
  const ys = y + th + bh + 0.03; if (wall(m) - ys > 0.2) { X.shelf(sd, s0 + 0.02, s1 - 0.02, ys, (s) => lin(s, ys) - 0.14); X.strips(sd, s0 + 0.05, s1 - 0.05, ys + 0.06, (s) => wall(s) - 0.03); }
  if (!wrap) X.strips(sd, s0 + d + 0.03, s1 - d - 0.03, y + 0.06, ys - 0.04);
}
/** A locker from a fore-and-aft panel at tw out to the hull, between two bulkheads: a tall louvred door over two drawers. */
function hanging(X, sd, s0, s1, tw) {
  const { sole, low } = X, m = (s0 + s1) / 2, w = Math.min(0.24, (s1 - s0) / 2 - 0.07), y0 = Math.max(X.rise(m - w, tw + 0.03), X.rise(m + w, tw + 0.03)) + 0.07;
  X.wallT(sd * tw, s0, s1);
  X.door('t', sd * tw, -sd, m - w, m + w, y0 + 0.4, Math.min(sole + 1.72, X.ceil(m, sd * tw) - 0.1), { louvre: true }); X.fronts('t', sd * tw, -sd, m - w - 0.02, m + w + 0.02, y0, y0 + 0.36, { w: 9, drawers: [0], rows: 2 });
}

/** A weekender or a cruiser: galley and chart table or head by the companionway, the saloon, the main bulkhead, the head or lockers, the forward cabin. */
function big(X, U) {
  const { K, C, D, R, B, sole, seat, a, lin, low, ceil, wall } = X, W = X.wood, { gs, has, ab } = U, os = -gs, u = B.aisle ?? 0.36, main = B.main, g1 = B.galleyTo, from = (sd) => (has(sd) ? ab : a) + 0.02;
  const cy = sole + 0.9 < ceil(g1, 0.6) - 0.5 ? sole + 0.9 : seat + 0.34, ua = (sd, y, d = 0.62) => { const m = mix(from(sd), g1, 0.5); return Math.max(u + 0.02, has(sd) ? 0.92 : 0, Math.min(lin(m, y) - d, lin(g1, y) - 0.4, lin(m, sole + 0.14))); };
  const line = B.head === 'aft' && B.galleyLine;      // the galley along the saloon forward of the head, the other side all seats
  if (B.galleyU) galleyU(X, gs, g1, sole + 0.9, { ...B.galleyU, tIn: U.wi + 0.005 }); else if (line) galley(X, os, g1 + 0.02, main - 0.04, Math.max(u + 0.02, lin(mix(g1, main, 0.5), cy) - 0.62), cy); else galley(X, gs, from(gs), g1, ua(gs, cy), cy);
  const start = { [gs]: line ? from(gs) : g1 + 0.02, [os]: line ? main : g1 + 0.02 }, o0 = from(os), headAft = B.head === 'aft';
  let navAt = null;
  if (headAft) { const tw = ua(os, sole + 1, 0.95); X.bulk(g1, { keep: os > 0 ? [tw, 9] : [-9, -tw] }); if (!has(os)) X.part(a + 0.02, os > 0 ? tw : -9, os > 0 ? 9 : -tw, -9, 9); headRoom(X, os, o0, g1, tw); }
  else if (U.nav) { const q = U.qb[os] != null, at = B.navAt, n0 = at ? at.from : q ? o0 + 0.5 : o0, n1 = at ? at.to : q ? g1 : Math.min(g1, o0 + 0.95), un = at?.t ?? ua(os, sole + 0.76); if (q) X.bench(os, o0, n0, at ? U.tq : Math.max(u, U.tq), seat, { cushion: 0.1, n: 1, ends: [n0] }); chart(X, os, n0 + 0.02, n1, un); navAt = [os, n0, n1, un, q ? 0 : 1]; start[os] = n1 + 0.02; }
  else if (U.qb[os] != null || (B.saloon ?? 'settees') !== 'settees' && B.dinette !== (gs > 0 ? 'starboard' : 'port')) start[os] = o0;
  else { X.bench(os, o0, g1, ua(os, cy), cy - 0.03, { front: X.st === 'trad' ? X.front : W, top: C.counter, walk: false, doors: { w: 0.45 } }); X.shelf(os, o0 + 0.02, g1 - 0.02, cy + 0.3 < wall(g1) - 0.1 ? cy + 0.3 : cy + 0.12, (s) => lin(s, cy + 0.3) - 0.14); }
  // the saloon
  const sal = B.saloon ?? 'settees', ds = B.dinette === 'starboard' ? 1 : B.dinette === 'port' ? -1 : os, ns = B.navSide === 'starboard' ? 1 : B.navSide === 'port' ? -1 : sal !== 'settees' && ds === os ? gs : os;
  if (headAft && U.nav) { const un = Math.max(u, lin(g1 + 0.3, sole + 0.76) - 0.62); chart(X, ns, start[ns], start[ns] + 0.62, un); navAt = [ns, start[ns], start[ns] + 0.62, un, 1]; start[ns] += 0.64; }
  for (const sd of [-1, 1]) if (sal !== 'settees' && sd === ds) dinette(X, sd, start[sd], main - 0.02, u, sal === 'u'); else if (!(line && sd === os)) settee(X, sd, start[sd], main - 0.02, u);
  const tb = B.table ?? (B.type === 'cruiser' ? 'leaf' : 'fold'), mast = R.mast, post = !R.keelStepped && B.post !== false && mast > g1 + 0.3 && mast < main - 0.14;
  if (sal === 'settees' && tb === 'leaf') { const m0 = Math.min(start[-1], start[1]) + 0.3, m1 = main - 0.32; if (m1 - m0 > 0.5) X.table(line ? gs * 0.2 : 0, m0, m1, { legs: post ? [m0 + 0.09] : undefined }); }
  if (sal === 'settees' && tb === 'fold') { const y0 = seat + 0.16, dr = B.door, ts = dr ? (dr[0] + dr[1] > 0 ? -1 : 1) : os, t0 = dr ? ts * (Math.max(0, -ts * (ts > 0 ? -dr[1] : dr[0])) + 0.07) : os * 0.32, t1 = ts * Math.min(0.9, lin(main, y0) - 0.12), y1 = Math.min(y0 + 0.72, ceil(main - 0.05, t1) - 0.08), s = main - 0.004; X.slab('s', s, -1, t0, t1, y0, y1, 0, 0.022, W); for (const [p, q, r, e] of [[t0, t1, y1 - 0.02, y1], [t0, t0 + ts * 0.02, y0, y1], [t1 - ts * 0.02, t1, y0, y1]]) X.slab('s', s, -1, p, q, r, e, 0.022, 0.045, W); X.slab('s', s, -1, (t0 + t1) / 2 - 0.03, (t0 + t1) / 2 + 0.03, y0 + 0.04, y1 - 0.05, 0.022, 0.05, W); X.slab('s', s, -1, t0, t1, y0 - 0.02, y0, 0, 0.03, C.steel); X.knob('s', s, -1, (t0 + t1) / 2, y1 + 0.02, 0.012, 0, 0.03, C.steel); }
  if (post) { const y1 = ceil(mast, 0); if (X.modern) K.rod([0, low(mast), mast], [0, y1, mast], 0.03, C.steel, { seg: 10 }); else K.box(-0.036, 0.036, mast - 0.036, mast + 0.036, low(mast), y1, W); K.box(-0.07, 0.07, mast - 0.07, mast + 0.07, y1 - 0.02, y1, X.modern ? C.steel : W); }
  X.bulk(main, { doors: [B.door ?? [-(B.arch ?? 0.27), B.arch ?? 0.27]] });
  if (B.door && Math.abs(mast - main) < 0.2) { const t = Math.abs(B.door[0]) < Math.abs(B.door[1]) ? B.door[0] - 0.035 : B.door[1] + 0.035, y1 = ceil(main, 0); K.box(t - 0.04, t + 0.04, main - 0.05, main + 0.05, low(main), y1, W); }
  for (const sd of [-1, 1]) if (!(sal !== 'settees' && sd === ds) && main - start[sd] > 0.7) X.soft(sd * (u + 0.1), sd * (u + 0.46), main - 0.17, main - 0.04, seat + 0.1, seat + 0.42, sd > 0 ? C.stripe : C.linen, 0.05, 2);
  for (const s of range(U.foot + 0.35, main - 0.25, 0.85)) if (low(s + 0.12) < sole + 0.005 && lin(s, sole) > 0.2) { const w = Math.min(u, 0.3, lin(s, sole) - 0.02); K.box(-w, w, s - 0.003, s + 0.003, sole, sole + 0.002, C.black); K.rod([w * 0.4, sole, s + 0.1], [w * 0.4, sole + 0.003, s + 0.1], 0.02, C.steel, { seg: 8 }); }
  X.lamp(gs * 0.45, mix(from(gs), g1, 0.5)); if (line) X.lamp(os * 0.6, mix(g1, main, 0.5));
  if (X.st === 'trad') for (const [t, m] of [[gs * 0.5, C.counter], [gs * 0.66, C.black]]) { X.knob('s', main - 0.004, -1, t, sole + 1.38, 0.062, 0, 0.022, C.steel, 14); X.knob('s', main - 0.004, -1, t, sole + 1.38, 0.05, 0.022, 0.024, m, 14); }
  X.spot('s', main - 0.004, -1, B.door ? -gs * (Math.max(-gs * B.door[0], -gs * B.door[1]) + 0.2) : -gs * 0.5, Math.min(sole + 1.45, ceil(main - 0.05, 0.5) - 0.12)); for (const sd of [-1, 1]) X.lamp(sd * 0.36, mix(g1, main, 0.5));
  // forward of the main bulkhead
  const fore = B.fore, head = B.head ?? (fore ? 'fore' : 'vee'); let v = B.vee ?? main + 0.6;
  if (fore && head === 'fore') { X.bulk(fore, { doors: [[-0.27, 0.27]] }); headRoom(X, os, main, fore, 0.28); hanging(X, gs, main, fore, 0.28); v = fore + 0.02; }
  else if (fore && head === 'across') { // the head from side to side; then two low lockers with a counter each, a folding door, and the berth
    const w = B.foreArch ?? 0.27, ly = sole + 0.92; X.bulk(fore, { doors: [[-w, w, null]] }); headAcross(X, gs, main, fore);
    if (v - fore > 0.15) for (const sd of [-1, 1]) { X.bench(sd, fore + 0.01, v - 0.01, w, ly, { front: W, top: C.counter, walk: false, ends: [v - 0.01] }); X.door('t', sd * w, -sd, fore + 0.04, v - 0.04, X.rise(fore + 0.1, w) + 0.1, ly - 0.05, { louvre: true }); X.shelf(sd, fore + 0.02, v - 0.02, ly + 0.012, w + 0.01, { fiddle: 0.03 }); }
    const y1 = ceil(fore, w) - 0.04, y0 = low(fore) + 0.09, f = range(0, 0.13, 0.013).map((d, i) => [-w + 0.02 + d, fore + 0.025 + (i % 2) * 0.05]); K.pipe([[-w, y1, fore + 0.05], [w, y1, fore + 0.05]], 0.008, C.steel, { seg: 5 }); for (const e of [-1, 1]) K.band(f.map(([t, s]) => [t, y0, s + e * 0.001]), f.map(([t, s]) => [t, y1 - 0.01, s + e * 0.001]), C.linen, { face: [0.05, 0, e] }); }
  else if (fore) { if (B.head2) headRoom(X, os, main, fore, Math.max(0.3, lin(mix(main, fore, 0.5), sole + 0.9) - 0.9)); else hanging(X, os, main, fore, Math.max(0.34, lin(fore, sole + 0.9) - 0.55)); hanging(X, gs, main, fore, Math.max(0.34, lin(fore, sole + 0.9) - 0.55)); v = fore; X.lamp(0, mix(main, fore, 0.5)); }
  vberth(X, v, seat + (B.veeUp ?? 0.12), { potty: head === 'vee' });
  { const f = X.G.T.fwd, s = mix(v, Math.min(f, X.end), 0.35); X.lamp(0, s > f - 0.45 ? Math.min(X.end - 0.3, f + 0.2) : s); }
  return { a, end: X.end, seat, saloon: mix(line ? g1 : Math.max(start[-1], start[1]), main, 0.2), galley: line ? mix(g1, main, 0.5) : mix(from(gs), g1, 0.6), vee: v, main, navAt, headAt: headAft ? [os, mix(o0, g1, 0.75)] : fore && head === 'fore' ? [os, mix(main, fore, 0.5)] : head === 'across' ? [gs, mix(main, fore, 0.5)] : null, aft: [-1, 1].filter(has), ab };
}

/** A cuddy: a berth along each side, the V-berth, and what her kind of boat carries. */
function small(X, U) {
  const { K, C, D, R, B, sole, seat, a, end, lin, low, ceil, wall, sport } = X, u = B.aisle ?? 0.24, vee = B.vee, th = B.bare ? 0 : sport ? 0.06 : 0.08, f0 = B.from ?? a + 0.25;
  const gal = B.galley === 'port' ? -1 : B.galley === 'starboard' ? 1 : 0, din = B.saloon === 'dinette' ? (B.dinette === 'starboard' ? 1 : -1) : 0, k = D.keel || {};
  for (const sd of [-1, 1]) {
    let p = U.qb[sd] != null ? a + 0.02 : f0; const ys = seat + th + 0.36;
    if (gal === sd) { const cy = Math.min(seat + 0.36, wall(a + 0.3) - 0.2); galley(X, sd, a + 0.03, a + 0.72, Math.max(u, lin(a + 0.4, cy) - 0.5), cy); p = a + 0.74; }
    if (din === sd && vee - p > 1.3) dinette(X, sd, p, vee, u, false);
    else {
      X.bench(sd, p, vee, u, seat, { cushion: th, doors: !sport, ends: U.qb[sd] != null ? [vee] : undefined });
      if (!sport && wall(mix(p, vee, 0.5)) - ys > 0.14) { X.shelf(sd, p + 0.05, vee - 0.03, ys, (s) => lin(s, ys) - 0.13); X.strips(sd, p + 0.06, vee - 0.05, seat + th + 0.05, ys - 0.04); } else X.strips(sd, p + 0.06, vee - 0.05, seat + th + 0.05, (s) => wall(s) - 0.03);
      if (B.cots) { const y = seat + th + 0.34, s0 = p + 0.15, s1 = Math.min(vee - 0.1, s0 + 1.95), ti = (s) => lin(s, y) - 0.62, to = (s) => lin(s, y) - 0.05, ss = range(s0, s1, 0.3); K.pipe(ss.map((s) => [sd * ti(s), y, s]), 0.016, C.alu, { seg: 6 }); K.band(ss.map((s) => [sd * ti(s), y - 0.01, s]), ss.map((s) => [sd * to(s), y + 0.05, s]), C.canvas, UP); for (const s of [s0, s1]) K.rod([sd * ti(s), y, s], [sd * (ti(s) + 0.12), ceil(s, sd * (ti(s) + 0.12)), s], 0.004, C.rope, { seg: 4 }); }
    }
  }
  if (!R.keelStepped && B.post !== false && R.mast > a + 0.3 && R.mast < end - 0.3) { const m = R.mast, y0 = m > vee ? seat : low(m); K.rod([0, y0, m], [0, ceil(m, 0), m], sport ? 0.022 : 0.03, sport ? C.alu : X.wood, { seg: 8 }); K.box(-0.06, 0.06, m - 0.06, m + 0.06, ceil(m, 0) - 0.015, ceil(m, 0), sport ? C.alu : X.wood); }
  vberth(X, vee, seat + (B.veeUp ?? 0), { potty: (B.head ?? (D.loa > 6 ? 'vee' : false)) === 'vee' });
  // the case of a daggerboard or a swing keel, and the winch that raises the keel
  const le = k.le ?? (k.centre ?? 0) + (k.chord ?? 0) * 0.55, te = le - (k.chord ?? 0);
  if (k.kind === 'board' && te > a && le < end) { const y1 = Math.min(ceil((le + te) / 2, 0), Math.max(k.top ?? 9, k.deckY ?? 9) + 0.03); K.box(-0.045, 0.045, te - 0.04, le + 0.05, low(te), y1, C.liner2); K.box(-0.055, 0.055, te - 0.05, le + 0.06, y1 - 0.03, y1, sport ? C.liner2 : X.wood); }
  if (k.type === 'swing' || k.kind === 'swing') { const s1 = Math.min(le + 0.08, vee - 0.02), s0 = Math.max(a + 0.25, te - 0.25); K.box(-0.05, 0.05, s0, s1, low(s0), low(s0) + 0.14, C.liner2, { walk: true }); const y = sole + U.rise * (U.steps - 1) - 0.14, s = a + 0.09; K.rod([-0.07, y, s], [0.07, y, s], 0.035, C.steel, { seg: 10 }); K.rod([0.07, y, s], [0.1, y, s], 0.06, C.steel, { seg: 10 }); K.pipe([[0.1, y, s], [0.13, y, s], [0.13, y - 0.11, s + 0.03], [0.17, y - 0.11, s + 0.03]], 0.007, C.steel, { seg: 5 }); K.rod([0, y - 0.03, s], [0, low(s0) + 0.14, s0 + 0.05], 0.003, C.steel, { seg: 4 }); }
  if (sport) { // what a racing boat has below: keel bolts and the mast's step, sails in their bags, a bucket
    const s0 = Math.max(a + 0.45, te + 0.1), s1 = Math.min(vee - 0.08, le - 0.1);
    if (!k.kind && s1 - s0 > 0.3) { K.box(-0.06, 0.06, s0, s1, low(s0), low(s0) + 0.01, C.steel); for (const s of range(s0 + 0.07, s1 - 0.07, 0.17)) for (const t of [-0.03, 0.03]) { K.rod([t, low(s0) + 0.01, s], [t, low(s0) + 0.026, s], 0.015, C.steel, { seg: 6 }); K.rod([t, low(s0) + 0.026, s], [t, low(s0) + 0.045, s], 0.007, C.steel, { seg: 5 }); } }
    if (R.keelStepped) { const m = R.mast, y = m > vee ? seat : low(m); K.box(-0.1, 0.1, m - 0.14, m + 0.14, y, y + 0.03, C.alu); }
    for (const sd of [-1, 1]) { const t0 = X.G.door + 0.09, y = Math.min(X.G.sill + 0.25, ceil(a + 0.1, t0 + 0.1) - 0.12), t1 = Math.min(t0 + 0.3, X.G.half(a + 0.1) - 0.08, lin(a + 0.1, y - 0.26) - 0.04); if (t1 - t0 > 0.14 && ceil(a + 0.1, t1) > y + 0.03) { X.soft(sd * t0, sd * t1, a + 0.012, a + 0.09, y - 0.26, y, C.cover, 0.03); K.box(sd * t0, sd * t1, a + 0.01, a + 0.094, y - 0.005, y + 0.012, C.black); } }
    const lj = Math.min(u + 0.34, lin(vee - 0.1, seat + th) - 0.05); if (!B.bare && lj - u > 0.2) for (let i = 0; i < 3; i++) X.soft(u + 0.06, lj, vee - 0.48, vee - 0.1, seat + th + i * 0.075, seat + th + i * 0.075 + 0.075, C.red, 0.03);
    if (B.bags ?? true) { { const m = mix(f0, vee, 0.55), r = Math.min(0.14, (lin(m + 0.4, seat + th) - u) / 2 - 0.03); if (r > 0.07) bag(X, -(u + r + 0.03), seat + th, m, Math.min(1.1, (vee - f0) * 0.6), r, C.sail); } bag(X, 0.12, seat + (B.veeUp ?? 0) + th, mix(vee, end, 0.45), 0.5, 0.16, C.red, true); }
  } else if (!B.bare) bedding(X, u + 0.22, seat + th, vee - 0.3, 1, 0.16);
  X.lamp(0, mix(a, X.G.T.fwd, 0.55));
  if (gal === 0) extinguisher(X, 's', a + 0.008, 1, (X.G.door + 0.22) * (din || 1), Math.max(seat + th + 0.1, X.G.sill - 0.2));
  return { a, end, seat, saloon: mix(a, vee, 0.45), vee, aft: [] };
}

/** What every cabin has on its deckhead and sides: battens, lights, grab rails, curtains, the forehatch from below, the mast where it comes through. */
function details(X, U, out) {
  const { K, C, D, G, R, B, a, end, ceil, sport, modern, cuddy, st } = X, { T, top, half, base, edge, roofY } = G, W = X.wood, f1 = Math.min(T.fwd - 0.25, end), len = f1 - a;
  // battens across the deckhead, and a grab rail along each side of it
  if (st === 'trad' && !cuddy) for (const s of range(a + 0.7, f1 - 0.3, 0.75)) { if (Math.abs(s - G.hatch) < 0.12 || s < G.hatch) continue; K.band(range(-1, 1, 0.2).map((f) => [f * (top(s) - 0.05), roofY(s, f * (top(s) - 0.05)) - 0.042, s - 0.022]), range(-1, 1, 0.2).map((f) => [f * (top(s) - 0.05), roofY(s, f * (top(s) - 0.05)) - 0.042, s + 0.022]), W, { face: [0, -1, 0] }); }
  if (len > 1.6 && !cuddy) for (const sd of [-1, 1]) { const f = (s) => sd * Math.max(G.door + 0.12, top(s) - 0.14), pts = range(a + 0.35, Math.min(f1, out.main ?? f1) - 0.25, 0.42), y = (s) => roofY(s, f(s)) - 0.035; K.pipe(pts.map((s) => [f(s), y(s) - 0.05, s]), 0.012, sport || modern ? C.steel : W, { seg: 6 }); for (const s of pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1)) K.rod([f(s), y(s), s], [f(s), y(s) - 0.05, s], 0.009, sport || modern ? C.steel : W, { seg: 5 }); }
  // curtains gathered at the ends of the windows, on a rail
  const at = (sd, s, v, d) => [sd * (mix(half(s), top(s), v) - d), mix(base(s) - 0.01, edge(s), v), s];
  if (B.curtains ?? st === 'trad') for (const w of T.windows || []) { const [w0, w1, v0 = 0.3, v1 = 0.78] = w; if (w1 < a + 0.1 || w0 > end) continue; for (const sd of [-1, 1]) { K.pipe([at(sd, w0 - 0.04, v1 + 0.1, 0.05), at(sd, w1 + 0.04, v1 + 0.1, 0.05)], 0.004, C.steel, { seg: 4 }); for (const [p, e] of [[w0 - 0.03, 1], [w1 + 0.03, -1]]) { const ss = range(0, 0.15, 0.015).map((d, i) => [p + e * d, 0.05 + (i % 2) * 0.022]); K.band(ss.map(([s, d]) => at(sd, s, v1 + 0.1, d)), ss.map(([s, d]) => at(sd, s, v0 - 0.08, d + 0.004)), X.cush, { face: [-sd, 0, 0] }); } const P = [at(sd, w0, v0, 0.036), at(sd, w1, v0, 0.036), at(sd, w1, v1, 0.036), at(sd, w0, v1, 0.036)]; K.pipe([...P, P[0]], 0.011, W, { seg: 4 }); } }
  // the forehatch from below: its frame, and the sky in it
  const hs = D.foreHatch ?? T.fwd + 0.55;
  if (D.foreHatch !== false && hs > a + 0.5 && hs < end - 0.05 && X.L.De(hs) > 0.5) { const y = ceil(hs, 0) - 0.006, r = 0.23; for (const [p, q, e, f] of [[-r, r, -r, -r + 0.03], [-r, r, r - 0.03, r], [-r, -r + 0.03, -r, r], [r - 0.03, r, -r, r]]) K.box(p, q, hs + e, hs + f, y - 0.03, y, sport ? C.counter : W); K.quad([[-r, y - 0.004, hs - r], [r, y - 0.004, hs - r], [r, y - 0.004, hs + r], [-r, y - 0.004, hs + r]], C.mirror, { face: [0, -1, 0] }); for (const t of [-0.1, 0.1]) K.box(t - 0.012, t + 0.012, hs - r + 0.03, hs - r + 0.09, y - 0.035, y - 0.012, C.black); }
  // a keel-stepped mast: its collar at the deckhead and its step
  if (R.keelStepped && R.mast > a && R.mast < end) { const m = R.mast, y = ceil(m, 0), r = (D.loa > 9.4 ? 0.075 : D.loa > 7 ? 0.055 : 0.04) * 1.45 + 0.014; K.rod([0, y - 0.04, m], [0, y - 0.012, m], r, sport ? C.alu : C.counter, { seg: 12, r2: r + 0.012 }); }
}

/** Where to stand below: makeBoat's places put right for the layout, and the after cabins and the chart table added. */
export function cabinPlaces(P, D, G) {
  const B = D.cabin, c = D.cockpit, k = D.keel || {}; if (!B || !G.T) return P;
  if (B.type === 'cuddy') { const p = P.find((q) => q.id === 'saloon'), te = (k.le ?? k.centre + k.chord * 0.55) - k.chord; if (p && k.kind === 'board' && p.s > te - 0.3 && p.s < te + k.chord + 0.2) p.s = +Math.max(c.fwd + 0.3, te - 0.4).toFixed(2); return P; }
  const y = B.sole + 0.02, gs = B.galley === 'starboard' ? 1 : -1, a = c.fwd + 0.02, n = B.aft ?? 0, as = B.aftSide === 'starboard' ? 1 : B.aftSide === 'port' ? -1 : -gs, has = (sd) => n > 1 || (n === 1 && sd === as);
  const steps = Math.max(2, Math.round((G.sill - B.sole) / 0.26)), foot = a + (steps - 1) * 0.19 + 0.02, ab = Math.max(a + 0.75, foot - 0.04), g1 = B.galleyTo, r2 = (x) => +x.toFixed(2);
  const set = (id, o) => { const p = P.find((q) => q.id === id); if (p) Object.assign(p, o); return p; }, at = P.findIndex((p) => p.id === 'vberth'), more = [];
  set('companionway', { s: r2(foot + 0.12) }); set('galley', B.head === 'aft' && B.galleyLine ? { s: r2(mix(g1, B.main, 0.5)), t: -0.1 * gs, heading: -gs * 90 } : { s: r2(mix((has(gs) ? ab : a), g1, 0.6)), t: 0.1 * gs, heading: gs * 90 });
  set('saloon', { s: r2(Math.max(g1 + 0.1, foot + 0.3)), ...(B.saloonT ? { t: B.saloonT } : {}) });
  if (B.head === 'aft') { const o = P.find((p) => p.id === 'head'), h = { id: 'head', label: 'Head', t: -gs * 0.3, s: r2(g1 - 0.31), y: r2(y), heading: -gs * 95 }; if (o) Object.assign(o, h); else more.push(h); if (B.head2) more.push({ id: 'head2', label: 'Forward head', t: 0, s: r2(mix(B.main, B.fore, 0.6)), y: r2(y), heading: -gs * 100 }); }
  for (const sd of [-1, 1]) if (has(sd)) more.push({ id: n > 1 ? (sd < 0 ? 'portaft' : 'stbdaft') : 'aftcabin', label: n > 1 ? `${sd < 0 ? 'Port' : 'Starboard'} after cabin` : 'After cabin', t: r2(sd * 0.62), s: r2(ab - 0.3), y: r2(y), heading: 180 });
  P.splice(at < 0 ? P.length : at + 1, 0, ...more);
  return P;
}

/** Waterplane just inside the hull over the cabin, so that the sea is not drawn inside. */
export function dryOutline(L, G, end) {
  const ss = range(G.c.open ? Math.max(L.a, 0.3) : Math.max(L.a + 0.05, 0.2), Math.min(L.b - 0.15, end + 0.1), 0.3), h = ss.map((s) => [Math.max(0.01, L.hb(s, 0.0) - 0.025), s]);
  return [...h, ...h.slice().reverse().map(([t, s]) => [-t, s])];
}
