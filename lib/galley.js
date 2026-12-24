// What the cabins are fitted out with: the galley, the chart table, the head, and the loose gear of a boat that is used.
// Each takes X (see cabin.js: the Kit, her lines and heights, her materials and the joinery bound to her) and a side sd (-1 port, 1 starboard).

import { V, UP, WALK, mix, range } from './parts.js';

const ringOf = (t, y, s, r, h, mat, K, seg = 12, r2 = r) => K.rod([t, y, s], [t, y + h, s], r, mat, { seg, r2 });

/** A two-burner top let into a counter at [t, s], w along her and d across; knobs on the front panel at u. */
function hob(X, sd, t, s, y, u, w = 0.44, d = 0.3, n = 2) {
  const { K, C } = X;
  K.box(t - d / 2, t + d / 2, s - w / 2, s + w / 2, y, y + 0.012, C.steel);
  for (const e of n > 1 ? [-1, 1] : [0]) { const q = s + e * w * 0.24; ringOf(t, y + 0.012, q, 0.058, 0.007, C.black, K); ringOf(t, y + 0.019, q, 0.024, 0.006, C.steel, K, 8); for (const k of [0, 1]) K.box(t - (k ? 0.075 : 0.004), t + (k ? 0.075 : 0.004), q - (k ? 0.004 : 0.075), q + (k ? 0.004 : 0.075), y + 0.019, y + 0.031, C.black); }
  if (u < 5) for (const e of [-1, 1]) X.knob('t', sd * u, -sd, s + e * 0.07, y - 0.07, 0.016, 0, 0.022, C.black, 10);
  K.pipe([[sd * (Math.abs(t) - d / 2), y + 0.05, s - w / 2], [sd * (Math.abs(t) - d / 2), y + 0.05, s + w / 2], [sd * (Math.abs(t) + d / 2), y + 0.05, s + w / 2], [sd * (Math.abs(t) + d / 2), y + 0.05, s - w / 2], [sd * (Math.abs(t) - d / 2), y + 0.05, s - w / 2]], 0.004, C.steel, { seg: 5 });
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.rod([sd * (Math.abs(t) + (a * d) / 2), y + 0.01, s + (b * w) / 2], [sd * (Math.abs(t) + (a * d) / 2), y + 0.05, s + (b * w) / 2], 0.004, C.steel, { seg: 5 });
}
/** A kettle. */
const kettle = (X, t, y, s) => { const { K, C } = X; K.rod([t, y, s], [t, y + 0.09, s], 0.075, C.steel, { seg: 12, r2: 0.05 }); ringOf(t, y + 0.09, s, 0.02, 0.015, C.black, K, 8); X.tube([[t - 0.05, y + 0.08, s], [t - 0.03, y + 0.15, s], [t + 0.03, y + 0.15, s], [t + 0.05, y + 0.08, s]], 0.006, C.black, 5); K.rod([t, y + 0.05, s + 0.06], [t, y + 0.09, s + 0.12], 0.012, C.steel, { seg: 6, r2: 0.007 }); };

/** A sink let into a counter (the hole is the counter's), with its tap. Returns the hole for the counter's outline. */
function sink(X, sd, t, s, y, w = 0.3, d = 0.26, deep = 0.13) {
  const { K, C } = X, t0 = t - d / 2, t1 = t + d / 2, s0 = s - w / 2, s1 = s + w / 2, q = (pts, face) => K.quad(pts, C.steel, { face });
  q([[t0, y - deep, s0], [t1, y - deep, s0], [t1, y - deep, s1], [t0, y - deep, s1]], [0, 1, 0]);
  q([[t0, y - deep, s0], [t0, y, s0], [t0, y, s1], [t0, y - deep, s1]], [1, 0, 0]); q([[t1, y - deep, s0], [t1, y, s0], [t1, y, s1], [t1, y - deep, s1]], [-1, 0, 0]);
  q([[t0, y - deep, s0], [t1, y - deep, s0], [t1, y, s0], [t0, y, s0]], [0, 0, -1]); q([[t0, y - deep, s1], [t1, y - deep, s1], [t1, y, s1], [t0, y, s1]], [0, 0, 1]);
  for (const [a, b, c, e] of [[t0 - 0.012, t1 + 0.012, s0 - 0.012, s0], [t0 - 0.012, t1 + 0.012, s1, s1 + 0.012], [t0 - 0.012, t0, s0, s1], [t1, t1 + 0.012, s0, s1]]) K.box(a, b, c, e, y - 0.002, y + 0.003, C.steel);
  ringOf(t, y - deep, s, 0.022, 0.003, C.black, K, 8);
  const o = t + sd * (d / 2 + 0.035); ringOf(o, y, s, 0.02, 0.02, C.steel, K, 8); X.tube([[o, y + 0.02, s], [o, y + 0.2, s], [o - sd * 0.05, y + 0.25, s], [o - sd * 0.12, y + 0.22, s], [o - sd * 0.13, y + 0.18, s]], 0.009, C.steel, 6); K.rod([o, y + 0.03, s + 0.035], [o, y + 0.075, s + 0.06], 0.006, C.steel, { seg: 5 });
  return [[t0, s0], [t1, s0], [t1, s1], [t0, s1]];
}

/** A cooker with an oven at s, swung on gimbals in a counter cy high whose front is u off the centreline: its rail, its bar, a kettle on it. */
function cooker(X, sd, sv, u, cy) {
  const { K, C, lin } = X, f = sd * u, w = 0.25, od = Math.min(0.42, lin(sv, cy - 0.52) - u - 0.03);
  K.box(f - sd * 0.02, f + sd * od, sv - w, sv + w, cy - 0.52, cy + 0.004, C.steel); X.slab('t', f - sd * 0.02, -sd, sv - w + 0.04, sv + w - 0.04, cy - 0.5, cy - 0.2, 0, 0.004, C.appliance);
  X.tube([[f - sd * 0.02, cy - 0.15, sv - w + 0.05], [f - sd * 0.06, cy - 0.15, sv - w + 0.06], [f - sd * 0.06, cy - 0.15, sv + w - 0.06], [f - sd * 0.02, cy - 0.15, sv + w - 0.05]], 0.008, C.steel, 6);
  for (const e of [-0.15, -0.05, 0.05, 0.15]) X.knob('t', f - sd * 0.02, -sd, sv + e, cy - 0.07, 0.016, 0, 0.022, C.black, 10);
  hob(X, sd, f + sd * 0.2, sv, cy - 0.006, 9, 0.44, 0.32);
  for (const e of [-1, 1]) K.box(f + sd * 0.16, f + sd * 0.24, sv + e * (w + 0.012) - 0.008, sv + e * (w + 0.012) + 0.008, cy - 0.12, cy + 0.02, C.steel);
  X.tube([[f - sd * 0.01, cy + 0.02, sv - w - 0.06], [f - sd * 0.07, cy + 0.02, sv - w - 0.03], [f - sd * 0.07, cy + 0.02, sv + w + 0.03], [f - sd * 0.01, cy + 0.02, sv + w + 0.06]], 0.011, C.steel, 6);
  kettle(X, f + sd * 0.2, cy + 0.03, sv - 0.11);
}

/**
 * The galley on side sd from s0 to s1: a counter cy high with its front u off the centreline, a sink, a stove (with an oven on a cruiser),
 * an icebox lid or a fridge's door, fiddles, lockers and drawers below, a shelf or lockers above where there is height for them.
 */
export function galley(X, sd, s0, s1, u, cy) {
  const { K, C, lin, B, st } = X, W = X.wood, len = s1 - s0, big = len > 1.25 && B.type === 'cruiser', mid = (s0 + s1) / 2, dep = lin(mid, cy) - u, tm = sd * (u + Math.min(dep / 2, 0.3)), oven = B.oven ?? big;
  const tiny = len < 0.95, sv = oven ? s0 + 0.33 : tiny ? s0 + 0.19 : s0 + 0.3, sk = s1 - (tiny ? 0.2 : 0.27), wide = dep > 0.5;
  const be = X.bench(sd, s0, s1, u, cy - 0.03, { front: st === 'trad' ? X.front : W, top: X.front, walk: false }), d0 = oven ? sv + 0.29 : s0 + 0.03, d1 = s1 - 0.03, nd = Math.max(1, Math.round((d1 - d0) / 0.45));
  if (st !== 'sport') X.fronts('t', sd * u, -sd, d0, d1, Math.max(be.lo(d0), be.lo(d1)) + 0.07, cy - 0.08, { w: (d1 - d0) / nd, drawers: [nd > 1 ? (st === 'modern' ? nd - 1 : 0) : 9], rows: 3 });
  const holes = [sink(X, sd, sd * (u + Math.min(dep / 2, wide ? 0.33 : 0.24)), sk, cy, Math.min(0.32, len * 0.3), Math.min(0.28, dep - 0.2), tiny ? 0.09 : 0.13)].map((h) => h.map(([t, s]) => [t, s]));
  const ss = range(s0, s1, 0.2), poly = [[sd * (u - 0.014), s0], ...ss.map((s) => [sd * (lin(s, cy) - 0.008), s]), [sd * (u - 0.014), s1]];
  K.prism(poly, cy - 0.03, cy, C.counter, { holes });
  K.wall([[sd * (lin(s0, cy) - 0.03), s0 + 0.008], [sd * (u - 0.007), s0 + 0.008], [sd * (u - 0.007), s1 - 0.008], [sd * (lin(s1, cy) - 0.03), s1 - 0.008]], cy - 0.032, cy + 0.035, 0.014, X.trim);
  // the stove: a cooker with an oven hung in the counter's front, or two burners on the counter
  if (oven) {
    cooker(X, sd, sv, u, cy);
  } else { hob(X, sd, sd * (u + Math.min(dep / 2, 0.24)), sv, cy, u, tiny ? 0.26 : Math.min(0.44, len * 0.42), Math.min(0.3, dep - 0.16), tiny ? 1 : 2); if (!tiny) kettle(X, sd * (u + Math.min(dep / 2, 0.24)), cy + 0.03, sv + Math.min(0.44, len * 0.42) * 0.24); }
  // the icebox's lid in the counter between them, or a fridge's door below
  const si = mix(sv + 0.25, sk - 0.17, 0.5), wi = sk - 0.19 - (sv + 0.27);
  if (wi > 0.24 && st !== 'modern') { const a = sd * (u + 0.07), b = sd * (u + Math.min(dep - 0.12, 0.45)); K.box(a - sd * 0.004, b + sd * 0.004, si - wi / 2, si + wi / 2, cy, cy + 0.002, C.black); K.box(a, b, si - wi / 2 + 0.004, si + wi / 2 - 0.004, cy, cy + 0.008, C.counter); X.tube([[(a + b) / 2, cy + 0.008, si - 0.03], [(a + b) / 2, cy + 0.03, si], [(a + b) / 2, cy + 0.008, si + 0.03]], 0.004, C.steel, 5); }
  if (st === 'modern' && wi > 0.3) { X.slab('t', sd * u, -sd, si - 0.21, si + 0.21, cy - 0.66, cy - 0.08, 0.016, 0.03, C.steel); X.tube([[sd * u - sd * 0.03, cy - 0.16, si + 0.16], [sd * u - sd * 0.07, cy - 0.17, si + 0.16], [sd * u - sd * 0.07, cy - 0.5, si + 0.16], [sd * u - sd * 0.03, cy - 0.51, si + 0.16]], 0.007, C.steel, 5); }
  // above: lockers with sliding doors under the side deck, or a shelf for the plates
  const h = X.wall(mid) - cy;
  if (h > 0.62) X.uppers(sd, s0 + 0.02, s1 - 0.02, cy + 0.4);
  else if (h > 0.3) { const ys = cy + Math.min(0.3, h - 0.1); X.shelf(sd, s0 + 0.02, s1 - 0.02, ys, (s) => lin(s, ys) - 0.15); const r = Math.min(0.085, (X.wall(sk) - ys) / 2 - 0.012); if (r > 0.05) for (let i = 0; i < 4; i++) K.rod([sd * (lin(sk, ys) - 0.1), ys + r + 0.004, sk - 0.1 + i * 0.022], [sd * (lin(sk, ys) - 0.1), ys + r + 0.004, sk - 0.085 + i * 0.022], r, C.ceramic, { seg: 12 }); }
  // a towel over the bar, and the extinguisher
  extinguisher(X, 't', sd * u, -sd, s1 - 0.08, cy - 0.42);
}

/**
 * A galley shaped like a U (cabin.galleyU) on side sd: a counter across the after end that runs back under the cockpit seat to `aft` over the icebox,
 * drawers under it; a cooker outboard with its front `t` off the centreline; and an arm `arm` wide that comes in to `armT` at the forward end s1, with
 * the sink in it, a board to cut on hinged to its end, and a cupboard over the settee. a: the after bulkhead; tIn: the inner end of the after counter.
 */
export function galleyU(X, sd, s1, cy, { aft, t: st = 0.8, arm = 0.46, armT = 0.31, tIn }) {
  const { K, C, lin, a, sole, seat } = X, W = X.wood, sf = a + 0.08, sa = s1 - arm, mid = (sf + sa) / 2, hull = (s) => lin(s, cy) - 0.008, fiddle = (pts) => K.wall(pts.map(([t, s]) => [sd * t, s]), cy - 0.032, cy + 0.035, 0.014, X.trim);
  // the sink first, for the hole it needs in the counter; then one counter for all three sides
  const hole = sink(X, sd, sd * (armT + 0.27), s1 - arm / 2, cy, Math.min(0.32, arm - 0.12), 0.36, 0.15);
  K.prism([[sd * tIn, aft], ...range(aft, s1, 0.2).map((s) => [sd * hull(s), s]), [sd * armT, s1], [sd * armT, sa], [sd * st, sa], [sd * st, sf], [sd * tIn, sf]], cy - 0.03, cy, C.counter, { holes: [hole] });
  fiddle([[tIn + 0.007, a + 0.01], [tIn + 0.007, sf - 0.007], [st - 0.007, sf - 0.007]]); fiddle([[st - 0.007, sa + 0.007], [armT + 0.007, sa + 0.007], [armT + 0.007, s1 - 0.007], [hull(s1) - 0.02, s1 - 0.007]]);
  // the after side: a panel with two drawers over a cupboard, facing forward; the two halves of the icebox's lid in the counter
  const y0 = Math.max(X.rise(sf, st - 0.02), sole) + 0.02; X.part(sf, sd > 0 ? tIn : -st - 0.02, sd > 0 ? st + 0.02 : -tIn, -9, cy - 0.03, W); X.wallT(sd * tIn, a, sf, { y: [sole, cy - 0.03] });
  X.fronts('s', sf, 1, sd * (tIn + 0.02), sd * (st - 0.03), y0 + 0.42, cy - 0.07, { w: 9, drawers: [0], rows: 2 }); X.fronts('s', sf, 1, sd * (tIn + 0.02), sd * (st - 0.03), y0 + 0.05, y0 + 0.4, { w: 9 });
  for (const [p, q] of [[tIn + 0.06, tIn + 0.33], [tIn + 0.345, tIn + 0.62]]) { const lo = Math.max(aft + 0.06, a - 0.42), hi = a - 0.03; if (q > lin(lo, cy) - 0.04) continue; K.box(sd * (p - 0.004), sd * (q + 0.004), lo - 0.004, hi + 0.004, cy, cy + 0.002, C.black); K.box(sd * p, sd * q, lo, hi, cy, cy + 0.008, C.counter); X.tube([[sd * (p + q) / 2, cy + 0.008, hi - 0.1], [sd * (p + q) / 2, cy + 0.03, hi - 0.07], [sd * (p + q) / 2, cy + 0.008, hi - 0.04]], 0.004, C.steel, 5); }
  // outboard: the cooker
  X.bench(sd, sf, sa, st, cy - 0.03, { front: W, top: W, walk: false, ends: [] }); cooker(X, sd, mid, st, cy);
  // the arm: its after side and its end to the sole, its forward side over the settee
  X.part(sa, sd > 0 ? armT : -st, sd > 0 ? st : -armT, -9, cy - 0.03, W); X.part(s1, sd > 0 ? armT : -9, sd > 0 ? 9 : -armT, -9, cy - 0.03, W); X.wallT(sd * armT, sa, s1, { y: [sole, cy - 0.03] });
  X.fronts('s', sa, -1, sd * (armT + 0.03), sd * (st - 0.03), Math.max(sole, X.rise(sa, st)) + 0.07, cy - 0.2, { w: 9 }); X.door('s', s1, 1, sd * (armT + 0.32), sd * (armT + 0.78), seat + 0.13, cy - 0.06);
  K.box(sd * (armT - 0.004), sd * (armT - 0.024), sa + 0.04, s1 - 0.04, cy - 0.37, cy - 0.035, C.oak2); for (const s of [sa + 0.1, s1 - 0.1]) K.box(sd * (armT + 0.002), sd * (armT - 0.027), s - 0.025, s + 0.025, cy - 0.045, cy - 0.03, C.steel);
  // open stowage behind the cooker, with the plates in it
  const h = X.wall(mid) - cy; if (h > 0.3) { const ys = cy + Math.min(0.24, h - 0.1); X.shelf(sd, a + 0.03, s1 - 0.02, ys, (s) => lin(s, ys) - 0.15); const r = Math.min(0.085, (X.wall(sa) - ys) / 2 - 0.012); if (r > 0.05) for (let i = 0; i < 5; i++) K.rod([sd * (lin(sa, ys) - 0.1), ys + r + 0.004, sa + i * 0.022], [sd * (lin(sa, ys) - 0.1), ys + r + 0.004, sa + 0.015 + i * 0.022], r, C.ceramic, { seg: 12 }); }
  extinguisher(X, 's', a + 0.008, 1, sd * (st - 0.1), X.wall(a) + 0.02);
}

/** A fire extinguisher in its bracket on a panel. */
export function extinguisher(X, ax, at, dir, a, y) { const { K, C } = X, p = (d, h) => X.p3(ax, at, dir, a, y + h, d); K.rod(p(0.055, 0), p(0.055, 0.26), 0.042, C.red, { seg: 10 }); K.rod(p(0.055, 0.26), p(0.055, 0.31), 0.018, C.black, { seg: 6 }); K.rod(p(0.055, 0.3), p(0.11, 0.33), 0.008, C.black, { seg: 5 }); X.slab(ax, at, dir, a - 0.05, a + 0.05, y + 0.1, y + 0.13, 0, 0.1, C.black); }

/**
 * The chart table on side sd from s0 to s1: a desk with a lid and a drawer, and on a panel along the hull the switch panel, the radio and
 * the chart plotter (a live one). Books on the desk. The navigator sits on the end of the berth or settee aft or forward of it.
 */
export function chart(X, sd, s0, s1, u, ny = X.sole + 0.76) {
  const { K, C, lin } = X, W = X.wood, mid = (s0 + s1) / 2, ss = range(s0, s1, 0.2);
  X.bench(sd, s0, s1, u, ny - 0.03, { front: W, top: W, walk: false, doors: { w: s1 - s0, drawers: [0], rows: 2 } });
  K.prism([[sd * (u - 0.014), s0], ...ss.map((s) => [sd * (lin(s, ny) - 0.008), s]), [sd * (u - 0.014), s1]], ny - 0.03, ny, W);
  K.wall([[sd * (u - 0.007), s0 + 0.008], [sd * (u - 0.007), s1 - 0.008]], ny - 0.03, ny + 0.025, 0.014, X.trim); K.box(sd * (u + 0.05), sd * (u + 0.052), s0 + 0.04, s1 - 0.04, ny, ny + 0.002, C.black);
  const tp = Math.min(lin(s0, ny + 0.2), lin(s1, ny + 0.2)) - 0.09, top = Math.min(ny + 0.52, X.wall(mid) - 0.02), f = sd * tp, h = top - ny;
  K.box(f, f + sd * 0.014, s0 + 0.02, s1 - 0.02, ny, top, W); K.band(ss.map((s) => [f, top, s]), ss.map((s) => [sd * (lin(s, top) - 0.01), top, s]), W, UP);
  // the plotter, the switches with two dials, the radio and its microphone
  const two = h > 0.36, pw = Math.min(0.3, (s1 - s0) * 0.45), ph = Math.min(0.2, h - 0.08), p0 = s1 - 0.06 - pw, py = top - 0.04 - ph, e = f - sd * 0.02;
  X.slab('t', f, -sd, p0, p0 + pw, py, py + ph, 0, 0.02, C.black); K.quad([[e - sd * 0.001, py + 0.012, p0 + 0.012], [e - sd * 0.001, py + 0.012, p0 + pw - 0.012], [e - sd * 0.001, py + ph - 0.012, p0 + pw - 0.012], [e - sd * 0.001, py + ph - 0.012, p0 + 0.012]], C.black, { screen: 'chart', face: [-sd, 0, 0] });
  const q0 = s0 + 0.06, qw = Math.min(0.26, p0 - q0 - 0.04), qy = top - 0.04 - ph;
  if (qw > 0.12) { X.slab('t', f, -sd, q0, q0 + qw, qy, qy + ph, 0, 0.006, C.black); for (const r of [0, 1]) for (let i = 0; i < Math.floor(qw / 0.04) - 1; i++) X.slab('t', f, -sd, q0 + 0.03 + i * 0.04, q0 + 0.042 + i * 0.04, qy + 0.025 + r * 0.05, qy + 0.05 + r * 0.05, 0.006, 0.014, r ? C.counter : C.steel); if (ph > 0.16) for (const i of [0, 1]) { X.knob('t', f, -sd, q0 + 0.05 + i * 0.09, qy + ph - 0.045, 0.034, 0.006, 0.012, C.steel, 12); X.knob('t', f, -sd, q0 + 0.05 + i * 0.09, qy + ph - 0.045, 0.028, 0.012, 0.013, C.counter, 12); } }
  const ry = two ? ny + 0.05 : py, r0 = two ? q0 : q0 + qw + 0.03;
  if (two) { X.slab('t', f, -sd, r0, r0 + 0.17, ry, ry + 0.065, 0, 0.05, C.black); X.knob('t', f, -sd, r0 + 0.14, ry + 0.032, 0.014, 0.05, 0.062, C.steel); X.slab('t', f, -sd, r0 + 0.02, r0 + 0.1, ry + 0.02, ry + 0.05, 0.05, 0.051, C.appliance); X.slab('t', f, -sd, r0 + 0.2, r0 + 0.25, ry, ry + 0.08, 0.004, 0.035, C.black); X.tube([[f - sd * 0.02, ry + 0.005, r0 + 0.225], [f - sd * 0.04, ry - 0.04, r0 + 0.2], [f - sd * 0.03, ry - 0.02, r0 + 0.15], [f - sd * 0.05, ry + 0.01, r0 + 0.12]], 0.004, C.black, 5); }
  // books and a rolled chart on the desk
  const cols = [C.red, C.stripe, C.linen, C.cover, C.black]; let b = s0 + 0.05; for (let i = 0; i < 5 && b < s0 + 0.3; i++) { const w = 0.022 + (i % 3) * 0.008; K.box(f - sd * 0.02, f - sd * (0.15 + (i % 2) * 0.02), b, b + w, ny, ny + 0.2 + (i % 2) * 0.03, cols[i]); b += w + 0.002; }
  K.rod([sd * (u + 0.12), ny + 0.022, s0 + 0.1], [sd * (u + 0.3), ny + 0.022, s1 - 0.12], 0.02, C.linen, { seg: 8 });
  X.spot('t', f, -sd, mid, top - 0.015);
}

/** A sea toilet at [t, s] on a floor at y, its pump on the side e (+1 forward). */
export function toilet(X, t, y, s, e = 1) {
  const { K, C } = X;
  K.rod([t, y, s], [t, y + 0.16, s], 0.12, C.ceramic, { seg: 12, r2: 0.09 }); K.rod([t, y + 0.16, s], [t, y + 0.36, s], 0.1, C.ceramic, { seg: 14, r2: 0.175 });
  K.rod([t, y + 0.36, s], [t, y + 0.385, s], 0.185, C.counter, { seg: 16 }); K.rod([t, y + 0.385, s], [t, y + 0.4, s], 0.18, C.ceramic, { seg: 16, r2: 0.16 });
  K.rod([t, y + 0.02, s + e * 0.21], [t, y + 0.34, s + e * 0.21], 0.032, C.counter, { seg: 8 }); K.rod([t, y + 0.34, s + e * 0.21], [t, y + 0.47, s + e * 0.21], 0.008, C.steel, { seg: 5 }); K.rod([t - 0.04, y + 0.47, s + e * 0.21], [t + 0.04, y + 0.47, s + e * 0.21], 0.014, C.black, { seg: 6 });
  K.box(t - 0.1, t + 0.1, s + e * 0.1, s + e * 0.24, y, y + 0.03, C.counter);
}
/** A portable toilet: two moulded tanks and a lid. */
export function potty(X, t, y, s) { const { K, C } = X; X.soft(t - 0.19, t + 0.19, s - 0.21, s + 0.21, y, y + 0.17, C.liner2, 0.03); X.soft(t - 0.185, t + 0.185, s - 0.205, s + 0.205, y + 0.172, y + 0.31, C.counter, 0.04); K.rod([t, y + 0.31, s + 0.02], [t, y + 0.33, s + 0.02], 0.15, C.counter, { seg: 14 }); K.box(t - 0.04, t + 0.04, s - 0.215, s - 0.2, y + 0.12, y + 0.16, C.black); ringOf(t + 0.13, y + 0.31, s - 0.15, 0.028, 0.015, C.black, K, 8); }

/**
 * The head on side sd between the bulkheads at s0 and s1: a wall tw off the centreline with its door open against the forward bulkhead, a
 * toilet against the hull, a basin in a small vanity with a mirror over it, a moulded floor.
 */
export function headRoom(X, sd, s0, s1, tw) {
  const { K, C, lin, low, sole } = X, W = X.wood, len = s1 - s0, dw = Math.min(0.52, len - 0.12), e = X.rise(s1, tw + dw + 0.04) < X.rise(s0, tw + dw + 0.04) + 0.03 ? 1 : -1, sb = e > 0 ? s1 : s0, sv = e > 0 ? s0 : s1;
  const d0 = e > 0 ? s1 - 0.05 - dw : s0 + 0.05, d1 = d0 + dw, top = Math.min(sole + 1.82, X.ceil(d0, sd * tw) - 0.08), ss = range(s0, s1, 0.2), fy = sole + 0.02;
  X.wallT(sd * tw, s0, d0); X.wallT(sd * tw, d1, s1); X.wallT(sd * tw, d0, d1, { y: [top] });
  if (X.st !== 'sport') { for (const s of [d0, d1]) K.box(sd * tw - 0.02, sd * tw + 0.02, s - 0.015, s + 0.015, X.rise(s, tw + 0.03), top, W); K.box(sd * tw - 0.02, sd * tw + 0.02, d0, d1, top, top + 0.03, W); }
  // the door, open: folded back on the wall where that is long enough, else against the bulkhead, cut down where the side deck is over it
  if (len > 2 * dw + 0.16) X.door('t', sd * tw, -sd, e > 0 ? d0 - 0.03 - dw : d1 + 0.03, e > 0 ? d0 - 0.03 : d1 + 0.03 + dw, Math.max(low(d0), X.rise(e > 0 ? d0 - dw : d1 + dw, tw + 0.03)) + 0.06, top - 0.01, { handle: e, plain: X.st === 'modern' });
  else X.door('s', sb - e * 0.012, -e, sd * (tw + 0.02), sd * (tw + 0.02 + dw), Math.max(low(sb) + 0.06, X.rise(sb, tw + dw + 0.04) + 0.02), Math.min(top - 0.01, X.ceil(sb - e * 0.03, sd * (tw + dw + 0.03)) - 0.02), { handle: -sd, plain: X.st === 'modern' });
  const fl = (s) => Math.max(fy, X.rise(s, tw + 0.03)); K.band(ss.map((s) => [sd * (tw + 0.003), fl(s), s]), ss.map((s) => [sd * Math.max(tw + 0.01, lin(s, fl(s)) - 0.005), fl(s), s]), C.counter, WALK);
  // the toilet, outboard, on a step where the hull has risen under it
  const st = len > 1.1 ? sv + e * len * 0.62 : mix(s0, s1, 0.5), tt = Math.min(lin(st, sole + 0.3) - 0.26, tw + 0.62), ty = Math.max(fy, X.rise(st, tt + 0.16));
  if (ty > fy + 0.02) X.bench(sd, st - 0.26, st + 0.26, tt - 0.22, ty, { front: C.liner2, walk: false });
  toilet(X, sd * tt, ty, st, e);
  // the basin, in a vanity against the other bulkhead, and the mirror on the bulkhead over it
  const vy = sole + 0.8, vl = Math.min(Math.abs(st - sv) - 0.33, 0.5), va = Math.min(sv, sv + e * vl), vb = Math.max(sv, sv + e * vl), uv = Math.max(tw + 0.1, lin((va + vb) / 2, vy) - 0.5), f = sv + e * 0.012;
  if (vl > 0.2 && lin(va, vy) - uv > 0.3 && lin(vb, vy) - uv > 0.3) {
    X.bench(sd, va + (e > 0 ? 0.012 : 0), vb - (e > 0 ? 0 : 0.012), uv, vy - 0.025, { front: X.st === 'trad' ? X.front : W, walk: false, ends: [sv + e * vl], doors: { w: 1 } });
    const hole = sink(X, sd, sd * (uv + 0.2), (va + vb) / 2, vy, Math.min(0.24, vl - 0.1), 0.22, 0.09), vs = range(va, vb, 0.15);
    K.prism([[sd * (uv - 0.012), va], ...vs.map((s) => [sd * (lin(s, vy) - 0.008), s]), [sd * (uv - 0.012), vb]], vy - 0.025, vy, C.counter, { holes: [hole] });
    const mw = Math.min(0.4, lin(sv, vy + 0.4) - uv - 0.1), my = Math.min(vy + 0.62, X.ceil(sv + e * 0.05, sd * (uv + 0.2)) - 0.06, X.ceil(sv + e * 0.05, sd * (uv + 0.06 + mw)) - 0.03); X.slab('s', f, e, sd * (uv + 0.04), sd * (uv + 0.04 + mw), vy + 0.2, my, 0, 0.012, W); X.slab('s', f, e, sd * (uv + 0.055), sd * (uv + 0.025 + mw), vy + 0.215, my - 0.015, 0.012, 0.015, C.mirror);
  }
  // the paper, a light
  const ps = e > 0 ? Math.max(s0 + 0.1, d0 - 0.18) : Math.min(s1 - 0.1, d1 + 0.18); K.rod([sd * (tw + 0.02), sole + 0.62, ps - 0.06], [sd * (tw + 0.02), sole + 0.62, ps + 0.06], 0.05, C.linen, { seg: 10 }); K.rod([sd * (tw + 0.02), sole + 0.62, ps - 0.075], [sd * (tw + 0.02), sole + 0.62, ps + 0.075], 0.008, C.steel, { seg: 5 });
  X.lamp(sd * (tw + 0.14), mix(s0, s1, 0.5));
}

/**
 * A head that takes the whole width between the bulkheads at s0 and s1 (cabin.head 'across'): the toilet on side sd with an open locker outboard
 * of it, a vanity with the basin and a mirror on the other side, a grating in the sole between them.
 */
export function headAcross(X, sd, s0, s1) {
  const { K, C, lin } = X, fl = Math.max(X.sole, X.low(s0), X.low(s1)), W = X.wood, m = (s0 + s1) / 2, vy = X.sole + 0.82, uv = 0.6, ss = range(s0 + 0.012, s1 - 0.012, 0.15), od = -sd;
  // the toilet, on a step where the hull has risen under it, and the locker outboard of it: a flat, a rail with oilskins on hangers, a shelf over
  const lt = Math.min(0.8, lin(m, fl + 0.5) - 0.3), tt = lt - 0.27, ty = Math.max(fl + 0.02, X.rise(m, tt + 0.16)); if (ty > fl + 0.03) X.bench(sd, s0 + 0.01, s1 - 0.01, tt - 0.21, ty, { front: C.liner2, walk: false, ends: [] });
  toilet(X, sd * tt, ty, m, 1);
  const fy = ty + 0.42, sy = X.wall(m) - 0.06; X.bench(sd, s0 + 0.01, s1 - 0.01, lt, fy, { front: W, top: W, walk: false, ends: [] }); X.shelf(sd, s0 + 0.01, s1 - 0.01, sy, lt + 0.06);
  const rt = Math.min(lt + 0.2, lin(m, sy) - 0.12); K.rod([sd * rt, sy - 0.05, s0 + 0.01], [sd * rt, sy - 0.05, s1 - 0.01], 0.01, C.steel, { seg: 6 });
  const drop = Math.min(0.5, sy - 0.1 - fy - 0.02); if (drop > 0.18) [C.red, C.cover, C.linen, C.stripe].forEach((c, i) => X.soft(sd * (rt - 0.12), sd * (rt + 0.1), s0 + 0.09 + i * 0.075, s0 + 0.135 + i * 0.075, sy - 0.09 - drop, sy - 0.08, c, 0.02));
  // the vanity: drawers and a door, a round basin and its tap, a backsplash and a mirror against the hull
  X.bench(od, s0 + 0.012, s1 - 0.012, uv, vy - 0.025, { front: W, walk: false, ends: [] }); const y0 = Math.max(X.rise(s0 + 0.05, uv), X.rise(s1 - 0.05, uv), fl) + 0.06, sp = s0 + (s1 - s0) * 0.52;
  X.fronts('t', od * uv, -od, s0 + 0.03, sp, y0 + 0.24, vy - 0.07, { w: 9, drawers: [0], rows: 2 }); X.door('t', od * uv, -od, sp + 0.01, s1 - 0.03, y0, vy - 0.07);
  K.prism([[od * (uv - 0.012), s0 + 0.012], ...ss.map((s) => [od * (lin(s, vy) - 0.008), s]), [od * (uv - 0.012), s1 - 0.012]], vy - 0.025, vy, C.counter);
  const bt = od * (uv + 0.21); K.rod([bt, vy, m], [bt, vy + 0.004, m], 0.15, C.steel, { seg: 18 }); K.rod([bt, vy + 0.004, m], [bt, vy + 0.0055, m], 0.13, C.appliance, { seg: 18 }); ringOf(bt, vy + 0.0055, m, 0.018, 0.002, C.black, K, 8);
  X.tube([[od * (uv + 0.39), vy, m], [od * (uv + 0.39), vy + 0.12, m], [od * (uv + 0.35), vy + 0.15, m], [od * (uv + 0.27), vy + 0.12, m]], 0.01, C.steel, 6);
  const my = Math.min(X.wall(m) - 0.02, vy + 0.5), mt = Math.min(lin(s0 + 0.06, vy + 0.05), lin(s1 - 0.06, vy + 0.05), lin(s1 - 0.06, my)) - 0.03; if (my - vy > 0.14) { X.slab('t', od * mt, -od, s0 + 0.05, s1 - 0.05, vy + 0.03, my, 0, 0.012, W); X.slab('t', od * mt, -od, s0 + 0.075, s1 - 0.075, vy + 0.05, my - 0.02, 0.012, 0.015, C.mirror); }
  // the grating over the sump
  for (const t of range(-0.26, 0.26, 0.065)) K.box(t - 0.014, t + 0.014, s0 + 0.08, s1 - 0.08, fl + 0.002, fl + 0.02, W); for (const s of [s0 + 0.08, m, s1 - 0.08]) K.box(-0.275, 0.275, s - 0.014, s + 0.014, fl + 0.002, fl + 0.021, W);
  K.rod([od * uv - od * 0.03, vy - 0.2, s1 - 0.12], [od * uv - od * 0.03, vy - 0.2, s1 - 0.24], 0.05, C.linen, { seg: 10 }); X.lamp(sd * 0.4, m);
}

/** A sail in its bag lying along a berth, or a kit bag. */
export function bag(X, t, y, s, len, r, mat, across) { const { K } = X; if (across) X.soft(t - len / 2, t + len / 2, s - r, s + r, y, y + r * 1.7, mat, r * 0.8, 2); else X.soft(t - r, t + r, s - len / 2, s + len / 2, y, y + r * 1.7, mat, r * 0.8, 2); K.rod(across ? [t + len / 2 - 0.02, y + r * 0.85, s] : [t, y + r * 0.85, s + len / 2 - 0.02], across ? [t + len / 2 + 0.03, y + r * 0.85, s] : [t, y + r * 0.85, s + len / 2 + 0.03], r * 0.3, X.C.rope, { seg: 6 }); }
/** A cooler: the step at the foot of a small boat's companionway. */
export function cooler(X, t0, t1, s0, s1, y0, y1) { const { K, C } = X; K.box(t0 + 0.01, t1 - 0.01, s0 + 0.01, s1 - 0.01, y0, y1 - 0.06, C.counter); K.box(t0, t1, s0, s1, y1 - 0.06, y1, C.stripe, { walk: true }); K.box(t0 + 0.02, t1 - 0.02, s0 + 0.02, s1 - 0.02, y1, y1 + 0.004, C.counter); for (const t of [t0, t1]) K.box(t - 0.012, t + 0.012, mix(s0, s1, 0.3), mix(s0, s1, 0.7), y1 - 0.14, y1 - 0.11, C.black); }
/** Pillows and a folded blanket on a berth. */
export function bedding(X, t, y, s, n = 2, w = 0.2) { const { C } = X; for (let i = 0; i < n; i++) X.soft(t + (i - (n - 1) / 2) * (w * 2 + 0.04) - w, t + (i - (n - 1) / 2) * (w * 2 + 0.04) + w, s - 0.15, s + 0.15, y, y + 0.1, C.linen, 0.05, 2); }
export const blanket = (X, t, y, s, mat) => { for (let i = 0; i < 3; i++) X.soft(t - 0.2, t + 0.2, s - 0.15 + i * 0.006, s + 0.15 - i * 0.006, y + i * 0.05, y + i * 0.05 + 0.05, i === 2 ? mat : X.C.linen, 0.022, 1); };
