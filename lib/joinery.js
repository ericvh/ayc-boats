// Joinery for the cabins: doors and drawers, lockers shaped to the hull, cushions, shelves, bulkheads, tables, ladders.
// joinery(X) returns the pieces, bound to one boat. X is made in cabin.js: the Kit, her lines and layout, the heights of
// her sole and seats, and the materials her style calls for (wood: panels and trim, front: locker fronts, sport: no wood).

import { V, UP, WALK, clamp, mix, range, tube } from './parts.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function joinery(X) {
  const { K, C, lin, low, st } = X, W = X.wood, sport = st === 'sport', modern = st === 'modern', num = (u) => (typeof u === 'function' ? u : () => u);

  /** A slab on a panel. ax 't': the panel is at t = at and faces dir, a runs along s. ax 's': it is at s = at, a runs along t. d: how far it stands off. */
  const slab = (ax, at, dir, a0, a1, y0, y1, d0, d1, mat) => (ax === 't' ? K.box(at + dir * d0, at + dir * d1, a0, a1, y0, y1, mat) : K.box(a0, a1, at + dir * d0, at + dir * d1, y0, y1, mat));
  const p3 = (ax, at, dir, a, y, d) => (ax === 't' ? [at + dir * d, y, a] : [a, y, at + dir * d]);
  const knob = (ax, at, dir, a, y, r, d0, d1, mat, seg = 8) => K.rod(p3(ax, at, dir, a, y, d0), p3(ax, at, dir, a, y, d1), r, mat, { seg });

  /** A locker door or a drawer's front. A framed and raised panel with a finger hole; flat with a shadow gap on a modern boat; a moulded lid on a sport boat. o: mat, louvre, handle, plain. */
  const door = (ax, at, dir, a0, a1, y0, y1, o = {}) => {
    if (a0 > a1) [a0, a1] = [a1, a0]; if (a1 - a0 < 0.1 || y1 - y0 < 0.08) return; const m = (a0 + a1) / 2, mat = o.mat || W, f = Math.min(0.045, (a1 - a0) / 5, (y1 - y0) / 4), yp = y1 - f / 2;
    if (sport) { slab(ax, at, dir, a0, a1, y0, y1, 0, 0.006, C.counter); knob(ax, at, dir, m, yp - 0.02, 0.016, 0.006, 0.013, C.black); return; }
    if (modern) { slab(ax, at, dir, a0 - 0.005, a1 + 0.005, y0 - 0.005, y1 + 0.005, 0, 0.003, C.black); slab(ax, at, dir, a0, a1, y0, y1, 0, 0.015, mat); if (!o.handle) slab(ax, at, dir, m - 0.05, m + 0.05, yp - 0.03, yp - 0.014, 0.015, 0.017, C.black); }
    else {
      slab(ax, at, dir, a0, a1, y0, y1, 0, 0.012, mat);
      if (o.louvre) for (const y of range(y0 + f + 0.02, y1 - f - 0.02, 0.05)) slab(ax, at, dir, a0 + f, a1 - f, y - 0.013, y + 0.013, 0.012, 0.021, mat);
      else if (!o.plain) slab(ax, at, dir, a0 + f, a1 - f, y0 + f, y1 - f, 0.012, 0.019, mat);
      if (!o.handle) knob(ax, at, dir, m, yp, 0.012, 0.011, 0.0126, C.black);
    }
    if (o.handle) { const e = o.handle > 0 ? a1 - 0.06 : a0 + 0.06, y = y0 + Math.min(1, (y1 - y0) * 0.55); K.pipe([p3(ax, at, dir, e, y, 0.012), p3(ax, at, dir, e, y, 0.05), p3(ax, at, dir, e - Math.sign(o.handle) * 0.1, y, 0.05)], 0.008, C.steel, { seg: 6 }); knob(ax, at, dir, e, y, 0.024, 0.012, 0.018, C.steel, 10); }
  };
  /** Doors across a front, each about o.w wide; the columns listed in o.drawers are stacks of o.rows drawers. */
  const fronts = (ax, at, dir, a0, a1, y0, y1, o = {}) => {
    if (a0 > a1) [a0, a1] = [a1, a0]; const n = Math.max(1, Math.round((a1 - a0) / (o.w || 0.48))), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const p = a0 + i * w + 0.02, q = a0 + (i + 1) * w - 0.02, k = o.drawers?.includes(i) ? o.rows || 3 : 1, h = (y1 - y0) / k;
      for (let j = 0; j < k; j++) door(ax, at, dir, p, q, y0 + j * h + (k > 1 ? 0.012 : 0), y0 + (j + 1) * h - (k > 1 ? 0.012 : 0), o);
    }
  };

  /** The height at which the liner is t off the centreline at s: a locker's front stops there, not below the hull. */
  const rise = (s, t) => { let a = low(s), b = X.wall(s); if (lin(s, a) >= t) return a; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (lin(s, m) < t) a = m; else b = m; } return b; };

  /** Cushions on a flat from ui(s) to uo(s, y), split into n along her, with a rounded front and piping in her trim colour. */
  const cushions = (sd, s0, s1, ui, uo, y, th = 0.1, n = Math.max(1, Math.round((s1 - s0) / 0.85)), mat = X.cush) => {
    for (let i = 0; i < n; i++) {
      const p = mix(s0, s1, i / n) + 0.006, q = mix(s0, s1, (i + 1) / n) - 0.006, ss = range(p, q, 0.22), sec = (s) => { const a = ui(s) + 0.005, b = Math.max(a + 0.05, uo(s, y + th)); return [[a, y], [a, y + th - 0.022], [a + 0.007, y + th - 0.006], [a + 0.024, y + th], [b, y + th]]; };
      K.grid(ss.map((s) => sec(s).map(([t, h]) => V(sd * t, h, s))), mat, WALK);
      for (const s of [p, q]) K.sheet(s, [...sec(s), [Math.max(ui(s) + 0.05, uo(s, y)), y]].map(([t, h]) => [sd * t, h]), mat);
      if (!sport) K.pipe(ss.map((s) => [sd * (ui(s) + 0.011), y + th - 0.004, s]), 0.0045, C.stripe, { seg: 4, open: true });
    }
  };
  /** Back cushions leaning on a panel at bd(s), from y up h. */
  const backs = (sd, s0, s1, bd, y, h, n = Math.max(1, Math.round((s1 - s0) / 0.85)), mat = X.cush) => {
    for (let i = 0; i < n; i++) {
      const p = mix(s0, s1, i / n) + 0.006, q = mix(s0, s1, (i + 1) / n) - 0.006, ss = range(p, q, 0.22), sec = (s) => { const b = bd(s); return [[b - 0.11, y], [b - 0.09, y + h - 0.03], [b - 0.075, y + h - 0.006], [b - 0.055, y + h], [b - 0.004, y + h]]; };
      K.grid(ss.map((s) => sec(s).map(([t, v]) => V(sd * t, v, s))), mat);
      for (const s of [p, q]) K.sheet(s, [...sec(s), [bd(s) - 0.004, y]].map(([t, v]) => [sd * t, v]), mat);
      if (!sport) K.pipe(ss.map((s) => [sd * (bd(s) - 0.081), y + h - 0.012, s]), 0.0045, C.stripe, { seg: 4, open: true });
    }
  };

  /**
   * A locker against the hull on side sd from s0 to s1: its front u off the centreline (a number or a function of s), its top at y1.
   * o: front and top (materials), doors (true, or what fronts() takes), cushion (thickness), n (cushions), ends (which to close), walk.
   */
  const bench = (sd, s0, s1, u, y1, o = {}) => {
    if (s1 - s0 < 0.1) return null; const q = range(s0, s1, 0.2), U = num(u), uu = (s) => Math.min(U(s), lin(s, y1) - 0.05), out = (s, y) => Math.max(uu(s) + 0.03, lin(s, y) - 0.012), F = o.front || X.front, lo = (s) => Math.min(y1 - 0.02, rise(s, uu(s) + 0.012));
    K.band(q.map((s) => [sd * uu(s), lo(s), s]), q.map((s) => [sd * uu(s), y1, s]), F, { face: [-sd, 0, 0] });
    K.band(q.map((s) => [sd * uu(s), y1, s]), q.map((s) => [sd * out(s, y1), y1, s]), o.top || F, o.walk === false ? UP : WALK);
    for (const s of o.ends ?? [s0, s1]) K.sheet(s, [[uu(s), lo(s)], ...range(lo(s), y1, 0.1).map((y) => [out(s, y), y]), [uu(s), y1]].map(([t, y]) => [sd * t, y]), F);
    if (o.doors && !sport) { const ok = q.filter((s) => uu(s) > U(s) - 1e-3 && lo(s) < y1 - 0.24), p = ok[0], r = ok.at(-1); if (r - p > 0.3 && typeof u !== 'function') fronts('t', sd * u, -sd, p + 0.03, r - 0.03, Math.max(lo(p), lo(r), X.sole) + 0.07, y1 - 0.05, o.doors === true ? {} : o.doors); }
    if (o.cushion) cushions(sd, s0, s1, uu, out, y1, o.cushion, o.n);
    return { uu, out, lo };
  };

  /** A shelf along the hull at y, from tIn(s) out to the liner, with a fiddle along its edge. */
  const shelf = (sd, s0, s1, y, tIn, o = {}) => {
    if (s1 - s0 < 0.15) return; const ss = range(s0, s1, 0.2), ti = (s) => Math.min(num(tIn)(s), lin(s, y) - 0.05), mat = o.mat || W;
    K.band(ss.map((s) => [sd * ti(s), y, s]), ss.map((s) => [sd * (lin(s, y) - 0.008), y, s]), mat, UP);
    K.band(ss.map((s) => [sd * ti(s), y - 0.02, s]), ss.map((s) => [sd * ti(s), y + (o.fiddle ?? 0.045), s]), mat, { face: [-sd, 0, 0] });
  };
  /** Ceiling: n wooden battens along the hull's side between two heights. */
  const strips = (sd, s0, s1, y0, y1, n) => {
    if (s1 - s0 < 0.2 || st !== 'trad') return; const ss = range(s0, s1, 0.16), A = num(y0), B = num(y1), m = (s0 + s1) / 2; n ??= Math.max(1, Math.floor((B(m) - A(m)) / 0.075));
    for (let k = 0; k < n; k++) { const yy = (s) => mix(A(s), B(s), (k + 0.5) / n), hw = (s) => Math.min(0.026, (B(s) - A(s)) / n * 0.36), at = (s, y) => [sd * Math.max(0.01, lin(s, y) - 0.012), y, s]; K.band(ss.map((s) => at(s, yy(s) - hw(s))), ss.map((s) => at(s, yy(s) + hw(s))), W, { face: [-sd, 0, 0] }); }
  };

  /** The outline of the cabin at s, cut down to a box. */
  const cut = (s, t0, t1, y0 = -9, y1 = 9, P = X.ring(s)) => X.clip(X.clip(X.clip(X.clip(P, 0, t0, 1), 0, t1, -1), 1, y0, 1), 1, y1, -1);
  const part = (s, t0, t1, y0, y1, mat = W, P) => { const q = cut(s, t0, t1, y0, y1, P); if (q.length > 2) K.sheet(s, q, mat); };
  /**
   * A bulkhead at s. o.keep: [t0, t1], the part of the boat's width it spans. o.doors: openings, each [t0, t1, top, sill, trim]: top null for one
   * open to the deckhead, sill 7 cm above the sole unless given, trim false for a plain hole. o.mat. o.ring: an outline other than the cabin's.
   */
  const bulk = (s, o = {}) => {
    const [k0, k1] = o.keep || [-9, 9], mat = o.mat || W, ds = (o.doors || []).slice().sort((p, q) => p[0] - q[0]), P = o.ring; let t = k0;
    for (const [t0, t1, top = X.sole + 1.84, sill = low(s) + 0.07, trim = true] of ds) {
      const y1 = top == null ? 9 : Math.min(top, X.ceil(s, (t0 + t1) / 2) - 0.1), a = Math.max(t0, k0), b = Math.min(t1, k1);
      part(s, t, a, -9, 9, mat, P); part(s, a, b, -9, sill, mat, P); if (top != null) part(s, a, b, y1, 9, mat, P); t = b;
      if (trim && !sport) { const j = modern ? 0.022 : 0.035; for (const e of [a, b]) K.box(e - j / 2, e + j / 2, s - 0.02, s + 0.02, sill, Math.min(y1, X.ceil(s, e) - 0.02), W); K.box(a, b, s - 0.02, s + 0.02, sill - 0.025, sill, W); if (top != null) K.box(a - j / 2, b + j / 2, s - 0.02, s + 0.02, y1, y1 + j, W); }
    }
    part(s, t, k1, -9, 9, mat, P);
  };
  /** A fore-and-aft panel at t from s0 to s1, from the hull or the sole up to the deckhead (or between o.y). */
  const wallT = (t, s0, s1, o = {}) => { if (s1 - s0 < 0.03) return; const ss = range(s0, s1, 0.2), u = Math.abs(t); K.band(ss.map((s) => [t, o.y?.[0] ?? rise(s, u + 0.012), s]), ss.map((s) => [t, o.y?.[1] ?? X.ceil(s, t), s]), o.mat || W, { face: [o.face ?? -Math.sign(t), 0, 0] }); };

  /** A drop-leaf table at t0 from s0 to s1: a narrow middle with fiddles and a well for bottles, a leaf hanging at each side, two legs. o.half, o.leaf, o.up (leaves raised), o.legs. */
  const table = (t0, s0, s1, o = {}) => {
    const y = X.sole + 0.72, w = o.half ?? 0.12, lw = o.leaf ?? 0.27;
    K.box(t0 - w, t0 + w, s0, s1, y - 0.026, y, W);
    for (const sd of [-1, 1]) {
      if (o.up) K.box(t0 + sd * (w + 0.003), t0 + sd * (w + lw), s0 + 0.01, s1 - 0.01, y - 0.024, y - 0.002, W); else K.box(t0 + sd * (w + 0.003), t0 + sd * (w + 0.023), s0 + 0.02, s1 - 0.02, y - lw - 0.03, y - 0.03, W);
      for (const s of [mix(s0, s1, 0.2), mix(s0, s1, 0.8)]) K.box(t0 + sd * (w - 0.03), t0 + sd * (w + 0.026), s - 0.03, s + 0.03, y - 0.032, y - 0.026, C.steel);
    }
    K.wall([[t0 - w + 0.012, s0 + 0.012], [t0 + w - 0.012, s0 + 0.012], [t0 + w - 0.012, s1 - 0.012], [t0 - w + 0.012, s1 - 0.012], [t0 - w + 0.012, s0 + 0.012]], y, y + 0.028, 0.012, W);
    K.box(t0 - w + 0.03, t0 + w - 0.03, mix(s0, s1, 0.3), mix(s0, s1, 0.7), y - 0.17, y - 0.026, W);
    for (const s of o.legs ?? [s0 + 0.09, s1 - 0.09]) K.box(t0 - 0.035, t0 + 0.035, s - 0.035, s + 0.035, low(s), y - 0.026, W);
  };
  /** A table with fiddles on one pedestal: a dinette's. */
  const pedestal = (t0, t1, s0, s1, y = X.sole + 0.72, y0 = low((s0 + s1) / 2)) => {
    const tm = (t0 + t1) / 2, sm = (s0 + s1) / 2, a = Math.min(t0, t1), b = Math.max(t0, t1);
    K.box(a, b, s0, s1, y - 0.028, y, sport ? C.counter : W); if (!sport) K.wall([[a + 0.008, s0 + 0.008], [b - 0.008, s0 + 0.008], [b - 0.008, s1 - 0.008], [a + 0.008, s1 - 0.008], [a + 0.008, s0 + 0.008]], y, y + 0.022, 0.012, W);
    K.rod([tm, y0, sm], [tm, y - 0.028, sm], 0.032, C.steel, { seg: 10 }); K.rod([tm, y0, sm], [tm, y0 + 0.012, sm], 0.13, C.steel, { seg: 14 }); K.rod([tm, y - 0.045, sm], [tm, y - 0.028, sm], 0.09, C.steel, { seg: 12 });
  };

  /** A cushion standing on edge across the boat at s, facing dir (1 forward): the back of a dinette's seat. */
  const backT = (s, dir, t0, t1, y, h, mat = X.cush) => { const a = Math.min(t0, t1), b = Math.max(t0, t1); K.add(new RoundedBoxGeometry(b - a, h, 0.09, 1, 0.025).translate((a + b) / 2, y + h / 2, -(s + dir * 0.05)), mat); if (!sport) K.pipe([[a + 0.01, y + h - 0.01, s + dir * 0.092], [b - 0.01, y + h - 0.01, s + dir * 0.092]], 0.0045, C.stripe, { seg: 4, open: true }); };
  /** Something soft with rounded edges: a pillow, a bag, a folded blanket. */
  const soft = (t0, t1, s0, s1, y0, y1, mat, r = 0.04, seg = 1) => K.add(new RoundedBoxGeometry(Math.abs(t1 - t0), y1 - y0, Math.abs(s1 - s0), seg, Math.min(r, Math.abs(t1 - t0) / 2.2, (y1 - y0) / 2.2, Math.abs(s1 - s0) / 2.2)).translate((t0 + t1) / 2, (y0 + y1) / 2, -(s0 + s1) / 2), mat);

  /** A light on the deckhead, or on a panel (ax, dir as for a slab). */
  const lamp = (t, s, y = Math.min(X.ceil(s, t - 0.07), X.ceil(s, t + 0.07), X.ceil(s - 0.07, t), X.ceil(s + 0.07, t))) => { K.rod([t, y - 0.012, s], [t, y - 0.001, s], 0.062, sport ? C.counter : C.steel, { seg: 14 }); K.rod([t, y - 0.026, s], [t, y - 0.012, s], 0.047, C.lamp, { seg: 12, r2: 0.055 }); };
  const spot = (ax, at, dir, a, y) => { knob(ax, at, dir, a, y, 0.02, 0, 0.02, C.steel); K.rod(p3(ax, at, dir, a, y, 0.02), p3(ax, at, dir, a, y - 0.05, 0.06), 0.022, C.steel, { seg: 8, r2: 0.03 }); K.rod(p3(ax, at, dir, a, y - 0.05, 0.06), p3(ax, at, dir, a, y - 0.054, 0.063), 0.026, C.lamp, { seg: 8 }); };

  /** Lockers under the side deck from yb up, with doors, and lights under them. */
  const uppers = (sd, s0, s1, yb, depth = 0.3) => {
    const ss = range(s0, s1, 0.2), ti = Math.min(lin(s0, yb), lin(s1, yb)) - depth, yt = (s) => X.wall(s) - 0.005;
    K.band(ss.map((s) => [sd * ti, yb, s]), ss.map((s) => [sd * ti, yt(s), s]), W, { face: [-sd, 0, 0] }); K.band(ss.map((s) => [sd * ti, yb, s]), ss.map((s) => [sd * (lin(s, yb) - 0.01), yb, s]), W, { face: [0, -1, 0] });
    for (const s of [s0, s1]) K.quad([[sd * ti, yb, s], [sd * (lin(s, yb) - 0.01), yb, s], [sd * (lin(s, yt(s)) - 0.01), yt(s), s], [sd * ti, yt(s), s]], W);
    fronts('t', sd * ti, -sd, s0 + 0.03, s1 - 0.03, yb + 0.03, Math.min(yt(s0), yt(s1)) - 0.03, { w: 0.55 });
    for (const s of range(s0 + 0.3, s1 - 0.3, 0.7)) lamp(sd * (ti + 0.1), s, yb);
  };

  return { uppers, slab, p3, knob, door, fronts, rise, cushions, backs, bench, shelf, strips, cut, part, bulk, wallT, table, pedestal, backT, soft, lamp, spot, tube: (pts, r, mat = C.steel, seg = 6) => tube(K, mat, pts, r, seg), clamp };
}
