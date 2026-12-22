// A beach catamaran's rig: the rotating mast on its ball, diamonds, shrouds, the forestay on its bridle, trapezes,
// the boom and the mainsheet, the jib's and the spinnaker's gear, and the sails stowed.
// Called by cat.js, whose header lists the keys of boat.js.

import { spar, wire, mix, range } from './parts.js';
import { loft, oval, teardrop, pad, hoop, ball, blk, falls, tang, cam } from './multi.js';

export function catRig(K, C, { D, A, R, S, W, half, y, rb, deck, on, stn, tin, ty, s0, s1, G }) {
  const m = R.mast, at = R.at, foot = y + rb + 0.045, top = R.top + 0.06, sail = S.main, j0 = S.headsails[0]?.kind === 'jib' ? S.headsails[0] : null, ms = A.mastSec ?? [0.035, 0.112];
  // the simulator sets the jib on a line from the bridle to its head, which spec.js puts ahead of the stay to rig.hounds (it forgets the mast's rake): the hounds are drawn where that line meets the mast
  let hd = R.hounds; if (j0 && A.hounds !== 'spec') { for (let i = 0; i < 40; i++) hd += 2 * (R.tack + (j0.head[1] - R.tack) * (hd - R.y0) / (j0.head[0] - R.y0) - at(hd) - 0.058); hd = Math.min(hd, R.top - 0.9); } G.hd = hd;
  const P = (h, ds = 0, t = 0) => [t, h, at(h) + ds], T = [1, 0, 0], F = [0, 0, 1], U = [0, 1, 0], bt = y + rb;
  // the mast: a teardrop that turns on the ball; its foot and head castings, the arm that turns it and the lines that hold the arm
  loft(K, C.spar, [P(foot), P(top)], teardrop(ms[0], ms[1], 0.4), T, F); K.rod(P(foot + 0.5, -0.066), P(top, -0.066), 0.005, C.black, { seg: 4, open: true });      // the luff groove
  pad(K, C.black, -0.045, 0.045, at(foot) - 0.08, at(foot) + 0.056, foot - 0.013, foot + 0.045, 0.014); pad(K, C.black, -0.03, 0.03, at(top) - 0.09, at(top) + 0.05, top - 0.012, top + 0.03, 0.01); blk(K, C, P(top + 0.012, -0.085), 0.02);
  const arm = [0, foot + 0.09, at(foot) - 0.44]; K.rod(P(foot + 0.09, -0.06), arm, 0.008, C.alu, { seg: 6 }); ball(K, C.black, arm, 0.013, 6);
  for (const sd of [-1, 1]) { const c = [sd * 0.3, bt, A.front - 0.02]; K.rod(arm, [c[0], bt + 0.025, c[2]], 0.0025, C.sheet, { seg: 4 }); cam(K, C, c, true); }
  // the downhaul's tackles either side of the mast, led to cleats on the beam
  for (const sd of [-1, 1]) { const a = P(R.neck - 0.14, -0.02, sd * 0.045), b = P(foot + 0.1, -0.02, sd * 0.05); blk(K, C, a, 0.014, F); blk(K, C, b, 0.014, F); falls(K, C.red, a, b, 3, 0.007, 0.002); K.rod(b, [sd * 0.16, bt + 0.02, m - 0.01], 0.002, C.red, { seg: 4 }); cam(K, C, [sd * 0.16, bt - 0.004, m - 0.01], true); }
  // hounds; shrouds to adjusters on the hulls' chainplates; the forestay to a bridle from the two bows
  K.box(-0.014, 0.014, at(hd) + 0.035, at(hd) + 0.062, hd - 0.05, hd + 0.03, C.steel); K.rod([-0.05, hd - 0.03, at(hd)], [0.05, hd - 0.03, at(hd)], 0.006, C.steel, { seg: 6 });
  const apex = [0, R.y0, R.tack], hf = P(hd, 0.058), stay = (h) => apex.map((v, i) => mix(v, hf[i], (h - R.y0) / (hd - R.y0))), sc = A.chain ?? m - 0.5, sb = stn(D.loa - 0.32);
  const fly = [0, R.y0 + 0.3, R.tack + 0.16]; K.rod([0, R.y0 - 0.01, R.tack + 0.05], fly, 0.003, C.steel, { seg: 4 }); K.quad([fly, [0, fly[1] + 0.03, fly[2] - 0.2], [0, fly[1], fly[2] - 0.17], [0, fly[1] - 0.03, fly[2] - 0.2]], C.red);      // the wind vane on the bridle
  wire(K, C, stay(R.y0 + 0.12), hf); K.rod(apex, stay(R.y0 + 0.12), 0.007, C.steel, { seg: 5 }); hoop(K, C.steel, apex, 0.014, 0.004, T, 8, 4);
  for (const sd of [-1, 1]) {
    const c = on(sd, sc, sd * 0.78), h = [sd * 0.04, hd - 0.03, at(hd)], u = (g) => c.map((v, i) => mix(v, h[i], g)), a0 = [c[0], c[1] + 0.045, c[2]];
    tang(K, C, c, 0.06); K.rod(a0, u(0.035), 0.0095, C.steel, { seg: 4 }); K.rod(u(0.035), u(0.047), 0.007, C.black, { seg: 6 }); wire(K, C, u(0.047), h);
    const bf = A.bridleFoil, b = bf ? on(sd, stn(R.tack), -sd * 0.55) : on(sd, sb, -sd * 0.2); tang(K, C, b, 0.045, false); wire(K, C, [b[0], b[1] + 0.03, b[2]], bf ? [sd * bf, R.y0 - 0.085, R.tack] : apex, 0.0025);
    // diamonds over the spreaders, with their adjusters at the foot
    const dm = { spread: 0.36, sweep: 0.1, ...A.diamonds }, ys = mix(foot + 0.3, hd - 0.12, 0.5), tip = [sd * dm.spread, ys, at(ys) - dm.sweep], d0 = P(foot + 0.3, -0.01, sd * 0.037), d1 = P(hd - 0.12, 0, sd * 0.036), v = (g) => d0.map((q, i) => mix(q, tip[i], g));
    spar(K, C.spar, P(ys, -0.01, sd * 0.03), tip, 0.011, 0.007, 1.9, 6); K.box(sd * 0.03, sd * 0.062, at(ys) - 0.04, at(ys) + 0.012, ys - 0.02, ys + 0.02, C.black); ball(K, C.black, tip, 0.011, 6);
    K.rod(d0, v(0.045), 0.006, C.steel, { seg: 5 }); wire(K, C, v(0.045), tip, 0.002); wire(K, C, tip, d1, 0.002); K.box(sd * 0.034, sd * 0.042, at(foot + 0.3) - 0.03, at(foot + 0.3) + 0.01, foot + 0.24, foot + 0.3, C.steel);
    // trapeze wires to their handles and rings, held to the hull by shock cord
    for (let i = 0; i < (A.traps ?? Math.min(2, D.crew.n)); i++) {
      const s = sc - 0.12 - i * 0.8, g = [sd * (half - 0.05), y + 1.02, s], ring = [g[0], y + 0.78, s], e = on(sd, s, -sd * 0.8, 0.012);
      wire(K, C, [sd * 0.04, hd - 0.1, at(hd) - 0.01], [g[0], g[1] + 0.03, s], 0.002); K.rod([g[0], g[1], s - 0.055], [g[0], g[1], s + 0.055], 0.011, C.black, { seg: 6 }); K.rod([g[0], g[1] + 0.03, s], g, 0.004, C.steel, { seg: 4 });
      K.rod(g, [ring[0], ring[1] + 0.02, s], 0.004, C.sheet, { seg: 4 }); hoop(K, C.steel, ring, 0.02, 0.0045, F, 8, 4); K.rod([ring[0], ring[1] - 0.02, s], e, 0.003, C.black, { seg: 4 }); K.rod(e, [e[0], e[1] - 0.012, e[2]], 0.008, C.black, { seg: 6 });
    }
  }
  // a foil between the bows in place of a bridle: the forestay and the jib's tack come down to its middle
  if (A.bridleFoil) { const bf = A.bridleFoil, fy = R.y0 - 0.085; loft(K, C.alu, [[-bf, fy, R.tack], [0, fy + 0.03, R.tack], [bf, fy, R.tack]], teardrop(0.011, 0.085, 0.4), U, F); for (const t of [-bf, 0, bf]) K.box(t - 0.012, t + 0.012, R.tack - 0.02, R.tack + 0.02, fy - 0.014 + (t ? 0 : 0.03), fy + 0.02 + (t ? 0 : 0.035), C.steel); }
  // the jib: its roller at the bridle, cars on the front beam (or the self-tacking track ahead of it); furled, with its sheets, when stowed
  const jib = S.headsails[0]?.kind === 'jib' ? S.headsails[0] : null, J = jib && W[jib.id];
  if (jib) {
    K.rod(stay(R.y0 + 0.13), stay(R.y0 + 0.18), 0.034, C.black, { seg: 10 }); K.rod(stay(jib.head[0] + 0.03), stay(jib.head[0] + 0.09), 0.014, C.black, { seg: 6 });
    if (J?.car && A.jibWires) for (const sd of [-1, 1]) {           // each block floats on wires from the beam and the hull, with its cleat on it
      const p = [sd * J.car[0], J.car[1], J.car[2]], q = [p[0], p[1] - 0.035, p[2]]; blk(K, C, p, 0.026, F); K.box(p[0] - 0.012, p[0] + 0.012, p[2] - 0.075, p[2] - 0.02, p[1] - 0.012, p[1] + 0.006, C.black); K.rod([p[0], p[1], p[2] - 0.05], [p[0], p[1] + 0.012, p[2] - 0.05], 0.011, C.red, { seg: 6 });
      for (const e of [[sd * (J.car[0] - 0.3), bt, A.front], [sd * tin, bt, A.front], on(sd, p[2] - 0.25, -sd * 0.85, 0.01), [sd * (J.car[0] - 0.25), ty(J.car[0] - 0.25) + 0.004, p[2] - 0.3]]) { wire(K, C, q, e, 0.0018); K.rod(e, [e[0], e[1] - 0.01, e[2]], 0.007, C.steel, { seg: 5 }); }
    } else if (J?.car) for (const sd of [-1, 1]) { const [t, cy, s] = [sd * J.car[0], J.car[1], J.car[2]]; K.box(t - 0.15, t + 0.15, s - 0.011, s + 0.011, bt - 0.004, bt + 0.01, C.black); K.box(t - 0.028, t + 0.028, s - 0.016, s + 0.016, bt + 0.008, bt + 0.024, C.steel); blk(K, C, [t, cy, s], 0.022, F); cam(K, C, [t - sd * 0.075, bt + 0.008, s], true); }
    if (J?.track) {
      const k = J.track, a = A.front + rb * 1.25, c = (t) => [t, k.y - 0.014, k.s + k.bow * t * t]; K.pipe(range(-k.half - 0.06, k.half + 0.06, 0.13).map(c), 0.008, C.alu, { seg: 6 });
      for (const t of [-k.half, -k.half / 3, k.half / 3, k.half]) K.rod([t, y + 0.01, a - 0.01], c(t), 0.007, C.alu, { seg: 5 });
      K.as('car_self', () => { K.box(-0.032, 0.032, k.s - 0.017, k.s + 0.017, k.y - 0.026, k.y - 0.002, C.black); blk(K, C, [0, k.y + 0.022, k.s], 0.02, F); }, { at: [0, k.y, k.s] });
    }
    K.as('jibStow', () => {
      const hs = range(jib.tack[0], jib.head[0], (jib.head[0] - jib.tack[0]) / 5); loft(K, C.sail, hs.map(stay), oval(0.03, 0.03, 8), T, F, { k: [1, 0.95, 0.8, 0.62, 0.45, 0.3] });
      const c = stay(jib.tack[0] + 0.5), ends = J?.car ? [-1, 1].map((sd) => [sd * J.car[0], J.car[1], J.car[2]]) : J?.track ? [[0, J.track.y + 0.02, J.track.s]] : []; hoop(K, C.red, c, 0.027, 0.005, U, 8, 4);
      for (const e of ends) K.rod([c[0], c[1], c[2] - 0.02], e, 0.004, C.red, { seg: 4 });
    });
  }
  // the spinnaker's pole from the front beam, held by wires from the bows and hung from the bridle; the chute it is pulled into, and its blocks
  if (D.sprit) {
    const a = [0, y - 0.012, A.front + rb * 1.25 - 0.01], b = [0, deck(D.loa) + 0.02, D.loa + D.sprit], u = (g, t = 0, dy = 0) => [t, mix(a[1], b[1], g) + dy, mix(a[2], b[2], g)], gp = (s) => (s - a[2]) / (b[2] - a[2]);
    K.rod(a, b, 0.023, C.spar, { seg: 10, r2: 0.019 }); K.rod(u(0.985), u(1.004), 0.022, C.black, { seg: 8 }); blk(K, C, u(1, 0, 0.035), 0.016); K.box(-0.034, 0.034, a[2] - 0.01, a[2] + 0.05, a[1] - 0.034, a[1] + 0.034, C.black);
    for (const sd of [-1, 1]) { const e = on(sd, sb, -sd * 0.2, 0.03); wire(K, C, u(0.96), e, 0.002); }
    wire(K, C, u(gp(R.tack)), apex, 0.002); K.rod(u(1, 0, 0.03), u(0.03, 0.03, 0.03), 0.0025, C.red, { seg: 4 });
    const sp = S.headsails.find((h) => h.kind !== 'jib');
    if (A.snuffer !== false) {
      const g0 = gp(Math.min(D.loa - 0.05, R.tack + 0.4)), n = [0, 0.03, 0.12, 0.3, 0.55, 0.8, 1], pts = n.map((f) => u(mix(g0, 0.06, f), -0.2 + 0.08 * f, -0.03 - 0.07 * f * (1 - f) * 4));
      loft(K, C.cover, pts, oval(0.15, 0.15, 10), T, U, { cap: false, k: [1, 0.86, 0.7, 0.55, 0.45, 0.36, 0.3] }); hoop(K, C.black, pts[0], 0.152, 0.012, F, 14, 5); K.rod(pts[0], u(g0), 0.006, C.black, { seg: 5 });
      if (sp) K.rod([pts[0][0], pts[0][1] + 0.1, pts[0][2]], P(sp.head[0], 0.05), 0.0025, C.red, { seg: 4 });
    }
    const Q = sp && W[sp.id]; if (Q?.car) for (const sd of [-1, 1]) { const e = on(sd, Q.car[2], 0), c = [sd * Q.car[0], Q.car[1], Q.car[2]]; K.rod(e, [c[0], c[1] - 0.03, c[2]], 0.005, C.steel, { seg: 5 }); blk(K, C, c, 0.03, T); K.box(e[0] - 0.02, e[0] + 0.02, e[2] - 0.012, e[2] + 0.012, e[1] - 0.004, e[1] + 0.004, C.steel); }
  }
  // boom (or the blocks at the clew of a mainsail without one) with the upper mainsheet blocks
  const M = W.main || { block: 0.95, drop: 0.09, ends: [[0, bt + 0.085, A.rear]] }, pv = sail.neck[1], g = M.block, ub = [0, mix(sail.neck[0], sail.clew[0], g) - M.drop, pv - g * (pv - sail.clew[1])], e = M.ends[0], end = [0, sail.clew[0] - 0.025, sail.clew[1] - 0.06];
  K.as('boom', () => {
    blk(K, C, ub, 0.034, T, 3); K.rod([0, ub[1] + 0.03, ub[2]], [0, ub[1] + M.drop - 0.02, ub[2]], 0.005, C.steel, { seg: 5 });
    if (R.boomless) {       // the plate at the clew with its row of holes: the sheet's block is shackled into one of them to trim the foot
      const cy = ub[1] + M.drop; K.box(-0.003, 0.003, ub[2] - 0.03, ub[2] + 0.13, cy - 0.028, cy + 0.03, C.steel); for (let i = 0; i < 4; i++) K.rod([-0.0045, cy - 0.012, ub[2] - 0.01 + i * 0.036], [0.0045, cy - 0.012, ub[2] - 0.01 + i * 0.036], 0.007, C.black, { seg: 6 });
      hoop(K, C.steel, [0, ub[1] + M.drop - 0.04, ub[2]], 0.02, 0.004, F, 8, 4); return;
    }
    const a = [0, R.neck, pv - 0.012]; loft(K, C.spar, [a, end], oval(0.021, 0.031, 10), T, U); K.box(-0.014, 0.014, pv - 0.02, pv + 0.012, R.neck - 0.026, R.neck + 0.026, C.black);
    K.rod([0, end[1], end[2] + 0.012], [0, end[1], end[2] - 0.012], 0.034, C.black, { seg: 8 }); blk(K, C, [0, end[1] + 0.045, end[2] + 0.03], 0.016);
    hoop(K, C.steel, [0, ub[1] + M.drop - 0.04, ub[2]], 0.035, 0.004, F, 8, 4); K.rod([0, R.neck + 0.03, pv - 0.3], [0, end[1] + 0.04, end[2] + 0.04], 0.0025, C.red, { seg: 4 });
  });
  // stowed: the mainsail rolled round its battens on the trampoline, the halyard on the boom's end to hold it up, the mainsheet hauled taut
  K.as('mainStow', () => {
    falls(K, C.sheet, [0, ub[1] - 0.03, ub[2]], [0, e[1] + 0.03, e[2]], 6, 0.011, 0.0035); const tl = [0.12, ty(0.12) + 0.012, e[2] + 0.55];
    K.rod([0, e[1] + 0.045, e[2] + 0.09], tl, 0.0035, C.sheet, { seg: 4 }); for (const i of [0, 1, 2]) hoop(K, C.sheet, [tl[0], tl[1] + i * 0.009, tl[2] + 0.09], 0.09 - i * 0.005, 0.005, U, 14, 4);
    K.rod(P(top, -0.085), R.boomless ? [0, ub[1] + M.drop + 0.03, ub[2]] : [0, end[1] + 0.03, end[2]], 0.002, C.sheet, { seg: 4 });
    const t = 0.42, a = s0 + 0.14, b = Math.min(s1 - 0.25, a + (pv - sail.clew[1])), h = ty(t) + 0.088, n = [0, 0.03, 0.5, 0.97, 1];
    loft(K, C.sail, n.map((f) => [t, h, mix(a, b, f)]), oval(0.098, 0.088, 12), T, U, { k: [0.8, 1, 1.02, 1, 0.8] });
    for (const f of [0.14, 0.5, 0.86]) loft(K, C.cover, [-0.02, 0.02].map((o) => [t, h, mix(a, b, f) + o]), oval(0.102, 0.092, 12), T, U, { cap: false });
    for (const [i, o] of [[0, 0.03], [1, -0.04], [2, 0.05], [3, -0.01]]) K.rod([t + o, h + (i - 1.5) * 0.03, a + 0.01], [t + o, h + (i - 1.5) * 0.03, a - 0.035 - i * 0.008], 0.007, C.black, { seg: 5 });
  });
}
