// Deck gear of the keelboats: rails, winches, cleats, tracks, steering, and what a dinghy has in her cockpit.
//
// Keys of boat.js read here (group "deck and cockpit"). Each has a default worked out from the boat (see `style` in deck.js); false or null leaves the thing off.
//   lifelines          false for none; 2 for a lower wire as well on a boat under 9.4 m (the bigger ones have it). pulpit, pushpit: false to leave either off; they default to having lifelines (a 'tri' has a pulpit anyway).
//   pushpit            'split' leaves it open in the middle (a 'racer', and any open transom).
//   gate               stanchions braced for a gate beside the cockpit. true over 9.4 m.
//   winches            false: the sheets end at cam cleats, not winches (the smallest boats).
//   winchR             radius of the sheet winches' drums (m). 0.062 over 9.4 m, else 0.048. Over 0.055 they are self-tailing.
//   ledAft             how many halyards and control lines a side run aft over the roof to clutches and a winch. 3 on 'racer' and 'modern', 2 on a 'tri' and a 'cruiser' over 8.8 m, else 0.
//   hatches            more hatches, [[t, s, across, long], ...], on the roof or the deck. By style.
//   vents              [[t, s, 'cowl' or 'mushroom'], ...]. One mushroom on a 'cruiser' or 'pocket', two cowls over 8.8 m.
//   foreHatch          s of the forehatch (as before), false for none.
//   anchor             true for a roller at the stem with an anchor in it ('cruiser' and 'modern' over 7.5 m).
//   ladder             a ladder on the transom: t of its middle. 0.42 on a 'cruiser' with a closed transom.
//   buoy               a horseshoe buoy on the pushpit ('cruiser', 'modern').
//   sternSeats         seats in the pushpit's corners ('modern' with one wheel).
//   inboard            she has an engine below: its panel in the cockpit, a fuel filler. Default: no `outboard` and over 7.9 m.
//   fills              [[t, s], ...] deck plates. Default: water forward, waste amidships, fuel aft, by size.
//   cockpit.table      a table on the centreline between the seats ('modern' with two wheels).
//   shore              a shore-power inlet in the cockpit ('cruiser' and 'modern' over 8.5 m).
//   fit.carT           how far off the centreline the headsails' tracks are at most (m). A jib's: beside the trunk; a genoa's: by the rail.
//   fit.rail           false: an open boat's mainsheet traveller is not drawn here (her detail.js builds it where it really is: the Diam 24's on her rear beam).

import { V, UP, WALK, THREE, winch, cleat, block, wire, spar, tube, tiller, outboard, clamp, mix, range, spline, turned, beam, slab, rrect, cam, clutches, padeye, vent, plate, hatch, coil } from './parts.js';
import { outboardMotor } from './hullgear.js';

export function fittings(K, L, C, D, G, R, S) {
  if (!G.T || D.dinghy) return openGear(K, L, C, D, G, R, S);
  const { c, T, kind, surf, door } = G, fit = S.fit, big = D.loa > 9.4, e = (s) => L.De(s) - 0.07, open = c.open, has = (k, d) => (D[k] === undefined ? d : D[k]), cruising = kind === 'cruiser' || kind === 'modern';
  const rope = (pts, m = C.sheet, r = 0.004) => K.pipe(pts, r, m, { seg: 5 }), foot = (t, y, s) => K.rod([t, y - 0.004, s], [t, y + 0.012, s], 0.025, C.steel, { seg: 8 });
  // ---- pulpit, stanchions and lifelines, pushpit
  const lines = D.lifelines !== false, h = big ? 0.6 : 0.52, a = L.aft + 0.06, b = L.loa - 0.42, top = (s) => L.sheer(s) + h;
  if (has('pulpit', lines || kind === 'tri')) {
    const m = L.loa - 0.02, hp = lines ? h : 0.42, y = L.sheer(b) + hp, p = (sd, s, f = 1) => [sd * e(s), L.sheer(s) + hp * f, s];
    tube(K, C.steel, [p(-1, b - 0.55), p(-1, b), [-0.1, y + 0.03, m], [0.1, y + 0.03, m], p(1, b), p(1, b - 0.55)], 0.0125);
    for (const sd of [-1, 1]) { tube(K, C.steel, [p(sd, b - 0.55, 0.5), p(sd, b, 0.5), [sd * 0.09, L.sheer(m) + hp * 0.52, m - 0.03]], 0.01, 6); const fs = L.loa - 0.34, ft = sd * Math.max(0.05, L.De(fs) - 0.06); K.rod([sd * e(b - 0.55), L.sheer(b - 0.55), b - 0.55], [sd * e(b - 0.55), y - 0.01, b - 0.55], 0.0125, C.steel); foot(sd * e(b - 0.55), L.sheer(b - 0.55), b - 0.55); K.rod([ft, L.sheer(fs), fs], [sd * 0.1, y + 0.03, m], 0.0125, C.steel); foot(ft, L.sheer(fs), fs); }
  }
  const split = open || has('pushpit', kind === 'racer' ? 'split' : true) === 'split', pt = split ? (open ? Math.min(G.co(a)[1], e(a) - 0.1) : 0.32) : 0;
  if (lines) {
    const st = range(a + 0.8, b - 0.55, big ? 1.9 : 1.65), gate = has('gate', big), gi = gate ? st.reduce((m, s, i) => (Math.abs(s - c.fwd) < Math.abs(st[m] - c.fwd) ? i : m), 1) : -1;
    for (const sd of [-1, 1]) {
      const p = st.map((s) => [sd * e(s), L.sheer(s), s]);
      p.forEach(([t, y, s], i) => { if (i && i < p.length - 1) { K.rod([t, y, s], [t, y + h, s], 0.0115, C.steel, { seg: 6, r2: 0.01 }); foot(t, y, s); K.rod([t, y + h, s], [t, y + h + 0.012, s], 0.014, C.steel, { seg: 6 }); if (i === gi || i === gi - 1) K.rod([t, y + 0.02, s + (i === gi ? 0.28 : -0.28)], [t, y + h * 0.62, s], 0.008, C.steel, { seg: 5 }); } });
      for (const d of big || D.lifelines === 2 ? [h * 0.5, h] : [h]) K.pipe(p.map(([t, y, s]) => [t, y + d - 0.012, s]), 0.0035, C.steel, { seg: 5 });
      if (has('pushpit', true)) { // a corner each side: top rail, a lower one, three legs on their feet
        const q = (s, f = 1, t = e(s)) => [sd * t, L.sheer(s) + h * f, s], rail = (f, r) => tube(K, C.steel, [q(a + 0.8, f), q(a + 0.25, f), q(a, f, e(a) - 0.09), q(a, f, pt)], r, 6);
        rail(1, 0.0125); rail(0.5, 0.01); for (const [s, t] of [[a + 0.8, e(a + 0.8)], [a, e(a) - 0.09], ...(split ? [[a, pt]] : [])]) { K.rod([sd * t, L.sheer(s), s], q(s, 1, t), 0.0125, C.steel); foot(sd * t, L.sheer(s), s); }
        if (split && !open && sd > 0) for (const f of [0.5, 1]) K.rod(q(a, f - 0.02, -pt), q(a, f - 0.02, pt), 0.0035, C.steel, { seg: 5 });
      }
    }
    if (has('buoy', cruising)) { const s = a + 0.5, t = -e(s); K.add(new THREE.TorusGeometry(0.2, 0.045, 6, 14, Math.PI * 1.55).rotateZ(Math.PI * 1.225).rotateY(-Math.PI / 2).translate(t - 0.05, top(s) - 0.24, -s), C.red); }
    if (has('sternSeats', kind === 'modern' && D.wheels?.length < 2)) for (const sd of [-1, 1]) { const t = e(a + 0.3), y = top(a) - 0.2; slab(K, C.deck, [0, y, 0], [[sd * (t + 0.02), a + 0.55], [sd * (t - 0.02), a - 0.01], [sd * (t - 0.42), a - 0.01], [sd * (t - 0.3), a + 0.3]], 0, 0.022); }
  }
  // ---- sheet winches where the sails' sheets end, each on its pad with a cleat behind it
  const seen = new Set(), wr = D.winchR ?? (big ? 0.062 : 0.048);
  for (const q of Object.values(S.sheeting || {})) if (q.stbd?.length) { const [t0, y, s] = q.stbd.at(-1), k = `${t0}${s}`; if (seen.has(k)) continue; seen.add(k); let t = t0;
    if (!c.flush) { const [a, b] = G.co(s), out = L.De(s) - 0.05 - wr; t = b - a > wr * 2.6 ? clamp(t0, a + wr * 1.3, b - wr * 1.3) : out > b + wr * 1.6 ? clamp(t0, b + wr * 1.6, out) : (a + b) / 2; }      // on the coaming's top if it is wide enough, else on the deck outside it
    for (const sd of [-1, 1]) {
    if (D.winches === false) { cam(K, C, sd * t, surf(s, t), s); continue; }
    const fl = surf(s, t), base = Math.max(fl + 0.016, y - wr * 1.2); slab(K, C.deck, [sd * t, fl, s], rrect(wr * 2.9, wr * 2.9, wr), -0.02, 0.016);
    if (base > fl + 0.02) turned(K, C.deck, [sd * t, fl, s], [[wr * 1.7, 0], [wr * 1.5, (base - fl) * 0.7], [wr * 1.35, base - fl], [0.002, base - fl]], 14);
    winch(K, C, sd * t, base, s, wr); const cs = s - wr * 3 - 0.14; if (surf(cs, t) > fl - 0.03) cleat(K, C, sd * t, surf(cs, t), cs, 0.16); else cam(K, C, sd * t, surf(s - wr * 2.4, t), s - wr * 2.4);
  } }
  // ---- headsail tracks on the deck, end stops, and the working sail's cars (they slide: car_p, car_s)
  let first = true;
  for (const hs of S.headsails) if (hs.kind === 'jib' || hs.kind === 'genoa') { const q = S.sheeting?.[hs.id], [t, , s] = q?.car || []; if (!t) continue; const l = hs.kind === 'genoa' ? clamp(0.16 * D.loa, 0.9, 1.6) : clamp(0.09 * D.loa, 0.5, 0.9), own = first && q.fitted; first = false;
    for (const sd of [-1, 1]) {
      const f = (d, up = 0) => [sd * t, surf(s + d, t) + up, s + d], ss = range(-l / 2, l / 2, 0.4);
      for (let i = 1; i < ss.length; i++) beam(K, C.black, f(ss[i - 1], -0.002), f(ss[i], -0.002), 0.028, 0.016); for (const d of [-l / 2, l / 2]) beam(K, C.alu, f(d - 0.02), f(d + 0.02), 0.036, 0.028);
      const car = () => { beam(K, C.alu, f(-0.055, 0.012), f(0.055, 0.012), 0.05, 0.02); K.rod(f(-0.035, 0.03), f(-0.035, 0.05), 0.006, C.steel, { seg: 5 }); block(K, C, f(0.01, 0.068), 0.03); };
      if (own) K.as(sd < 0 ? 'car_p' : 'car_s', car); else if (!q.fitted && hs === S.headsails.find((x) => x.kind === 'jib' || x.kind === 'genoa')) car();
    } }
  // ---- mooring cleats and chocks, the stem fitting, a roller and its anchor
  for (const sd of [-1, 1]) {
    const sa = L.aft + 0.3; cleat(K, C, sd * (e(sa) - 0.04), surf(sa, e(sa) - 0.04) + 0.002, sa, big ? 0.22 : 0.17);
    if (D.loa > 7.6) { const s = L.loa - 1.05, t = Math.max(0.12, e(s) - 0.05); cleat(K, C, sd * t, L.deckY(s, t) + 0.002, s, big ? 0.24 : 0.19); }
    if (D.loa > 10) { const s = L.loa * 0.52, t = e(s) + 0.01; cleat(K, C, sd * t, L.deckY(s, t) + 0.002, s, 0.22); }
    const s = L.loa - 0.42, t = L.De(s) - 0.02; if (kind !== 'racer' && kind !== 'tri') for (const d of [-0.035, 0.035]) K.rod([sd * t, L.sheer(s), s + d], [sd * (t - 0.012), L.sheer(s) + 0.07, s + d * 0.5], 0.008, C.steel, { seg: 5 });
  }
  if (D.loa <= 7.6) cleat(K, C, 0, L.deckY(L.loa - 0.75, 0) + 0.002, L.loa - 0.75, 0.2);
  const bw = L.loa, by = L.sheer(bw - 0.1); K.box(-0.022, 0.022, bw - 0.24, bw - 0.004, by + 0.0, by + 0.012, C.steel); K.box(-0.004, 0.004, bw - 0.17, bw - 0.07, by + 0.012, by + 0.06, C.steel);
  if (has('anchor', cruising && D.loa > 7.5)) {
    const t = -0.085, n = clamp(0.055 * D.loa + 0.08, 0.45, 0.8), y = by + 0.055;
    for (const d of [-0.04, 0.04]) K.box(t + d - 0.003, t + d + 0.003, bw - 0.3, bw + 0.07, by, y + 0.03, C.steel); K.rod([t - 0.04, y - 0.012, bw + 0.03], [t + 0.04, y - 0.012, bw + 0.03], 0.024, C.black, { seg: 10 }); K.box(t - 0.04, t + 0.04, bw - 0.3, bw + 0.02, by, by + 0.006, C.steel);
    K.as('anchor', () => { // a plough: the shank lies aft over the roller, the blade hangs under the stem head
      const tip = [t, y - 0.04 - n * 0.4, bw + 0.1 + n * 0.16], heel = [t, y - 0.02, bw + 0.1], wing = (sd) => [t + sd * n * 0.25, y - 0.07 - n * 0.1, bw + 0.03];
      beam(K, C.steel, [t, y + 0.012, bw - n * 0.75], [t, y + 0.012, bw + 0.06], 0.014, 0.03); beam(K, C.steel, [t, y + 0.03, bw + 0.04], heel, 0.014, 0.035);
      for (const sd of [-1, 1]) { K.quad([heel, wing(sd), tip, heel], C.steel, { face: [sd, 0.5, 0.3] }); K.quad([[t, y - 0.07, bw + 0.06], tip, wing(sd), [t, y - 0.07, bw + 0.06]], C.steel, { face: [sd, -1, -0.3] }); }
      K.pipe([[t, y + 0.03, bw - n * 0.75], [t, y + 0.02, bw - n * 0.75 - 0.12], [t, L.deckY(bw - n * 0.75 - 0.3, t) + 0.01, bw - n * 0.75 - 0.3]], 0.006, C.steel, { seg: 5 });
    });
  }
  // ---- hatches and ventilators
  const onRoof = (s, t = 0) => s < T.fwd - 0.05 && Math.abs(t) < G.top(s), put = (t, s, w, l) => { const d = 0.12, yy = (q) => surf(q, t), sl = (yy(s + d) - yy(s - d)) / (2 * d); hatch(K, C, [t, yy(s) + (onRoof(s, t) ? 0.02 * Math.min(1, w / 0.4) : 0), s], w, l, sl, { frame: kind === 'modern' || kind === 'racer' || kind === 'tri' ? C.black : C.alu }); };
  if (D.foreHatch !== false) { const s = D.foreHatch ?? T.fwd + 0.55, w = D.loa < 7 ? 0.42 : big ? 0.56 : 0.5; if (L.De(s) > 0.5 && !(G.locker && s + w / 2 > G.locker[0] - 0.05)) put(0, s, w, w); else if (L.De(s) > 0.5) put(0, (D.foreHatch ?? Math.min(G.locker[0] - 0.1 - w / 2, T.fwd + 0.55)), w, w); }
  const tr = fit.track > 0.05 ? fit.traveller[2] : -9, hl = G.hatch - c.fwd + 0.05, he = G.hatch + hl + (G.garage ? 0.14 : 0.05), clear = (s, r = 0.4) => Math.abs(s - tr) > r && Math.abs(s - R.mast) > r && s > he + 0.2 && s < G.k - 0.25;
  for (const [t, s, w = 0.36, l = w] of D.hatches ?? (kind === 'modern' ? [-1, 1].map((sd) => [sd * G.top(mix(he, R.mast, 0.55)) * 0.52, mix(he, R.mast, 0.55)]).concat([[0, R.mast + 0.75, 0.5]]) : kind === 'cruiser' && D.loa > 8.8 ? [[0, R.mast - 0.65, 0.46]] : [])) if (D.hatches || clear(s, w / 2 + 0.12)) put(t, s, w, l);
  for (const [t, s, kd] of D.vents ?? (kind === 'cruiser' && D.loa > 8.8 ? [-1, 1].map((sd) => [sd * (G.top(R.mast + 0.42) - 0.17), R.mast + 0.42, 'cowl']) : kind === 'cruiser' || kind === 'pocket' ? [[0, Math.min(G.k - 0.2, R.mast + 0.45)]] : [])) if (D.vents || (onRoof(s, t) && s < G.k - 0.1 && !(D.foreHatch !== false && Math.abs((D.foreHatch ?? T.fwd + 0.55) - s) < 0.45))) vent(K, C, t, surf(s, t), s, kd === 'cowl');
  // ---- halyards and control lines led aft over the roof: turning blocks at the mast, organisers, clutches, a winch each side
  const n0 = has('ledAft', kind === 'racer' || kind === 'modern' ? 3 : kind === 'tri' || (kind === 'cruiser' && D.loa > 8.8) ? 2 : 0), sc = c.fwd + 0.5, n = Math.max(0, Math.min(n0, Math.floor((G.top(sc) - 0.14 - door - 0.19) / 0.042) + 1));
  if (n && R.mast < T.fwd && R.mast > he + 0.5) for (const sd of [-1, 1]) {
    const so = Math.max(he + 0.12, R.mast - 0.5), rf = (t, s) => G.roofY(s, t), cols = [C.sheet, C.red, C.cover], tc = sd * (door + 0.19 + ((n - 1) * 0.042) / 2);
    for (let i = 0; i < n; i++) { const o = sd * (door + 0.19 + i * 0.042), m = [sd * (0.1 + 0.035 * i), rf(0.1, R.mast - 0.16) + 0.03, R.mast - 0.16];
      rope([[sd * 0.05, rf(0, R.mast) + 0.2, R.mast - 0.07], m, [o, rf(o, so) + 0.022, so], [o, rf(o, sc + 0.07) + 0.03, sc + 0.07]], cols[i % 3]); block(K, C, m, 0.022, 's');
      rope([[o, rf(o, sc - 0.07) + 0.03, sc - 0.07], [tc, rf(tc, c.fwd + 0.2) + 0.05, c.fwd + 0.2], [o, rf(o, c.fwd + 0.01) + 0.006, c.fwd + 0.005], [o, rf(o, c.fwd) - 0.3 - 0.05 * i, c.fwd - 0.02]], cols[i % 3]); }
    slab(K, C.alu, [tc, rf(tc, so), so], rrect(n * 0.042 + 0.05, 0.11, 0.02), -0.01, 0.03, (rf(tc, so + 0.1) - rf(tc, so - 0.1)) / 0.2); clutches(K, C, tc, rf(tc, sc) - 0.004, sc, n);
    if (n > 1 || kind === 'racer') winch(K, C, tc, rf(tc, c.fwd + 0.2) - 0.004, c.fwd + 0.2, big ? 0.052 : 0.042, { tail: big }); else cam(K, C, tc, rf(tc, c.fwd + 0.25), c.fwd + 0.25);
  }
  // ---- mainsheet: a traveller across the boat with its track, car (car_main), stops and control lines, or blocks where the tails end
  const [, ty, ts] = fit.traveller, th = fit.track + 0.08;
  if (fit.track > 0.05) {
    const bar = D.fit?.bar, y0 = ty - 0.045;
    if (bar && G.low) for (const sd of [-1, 1]) K.rbox(sd * (door + 0.16), sd * (th + 0.04), ts - 0.055, ts + 0.055, bar, y0, C.deck, 0.022);      // a bridge over the hatch's slides
    else if (bar) K.rbox(-th - 0.04, th + 0.04, ts - 0.055, ts + 0.055, bar, y0, C.deck, 0.022); else for (const sd of [-1, 1]) { const fl = surf(ts, th * 0.9); if (y0 - fl > 0.02) K.rbox(sd * th - 0.03, sd * th + 0.03, ts - 0.05, ts + 0.05, Math.min(fl, D.fit?.barFoot ?? fl) - 0.01, y0, C.deck, 0.012); }
    K.box(-th, th, ts - 0.016, ts + 0.016, y0, y0 + 0.018, C.black); K.box(-th, th, ts - 0.026, ts + 0.026, y0 - 0.004, y0 + 0.004, C.alu);
    for (const sd of [-1, 1]) { K.box(sd * th, sd * (th - 0.035), ts - 0.03, ts + 0.03, y0, y0 + 0.04, C.alu); block(K, C, [sd * (th - 0.05), y0 + 0.032, ts - 0.04], 0.016, 'y'); cam(K, C, sd * (th - 0.02), y0 + 0.002, ts - 0.085, true); rope([[sd * 0.05, y0 + 0.03, ts - 0.04], [sd * (th - 0.05), y0 + 0.032, ts - 0.045], [sd * (th - 0.02), y0 + 0.03, ts - 0.085], [sd * (th + 0.02), y0 - 0.06, ts - 0.12]], C.red, 0.003); }
    K.as('car_main', () => { K.box(-0.065, 0.065, ts - 0.028, ts + 0.028, y0 + 0.018, y0 + 0.04, C.alu); K.rod([0, y0 + 0.04, ts], [0, y0 + 0.062, ts], 0.012, C.steel, { seg: 6 }); block(K, C, [0, y0 + 0.085, ts], 0.034); block(K, C, [0, y0 + 0.07, ts - 0.045], 0.016, 'y'); });
  } else for (const q of D.sheetEnds || [fit.traveller]) { padeye(K, C, q[0], q[1] - 0.07, q[2]); block(K, C, [q[0], q[1] - 0.02, q[2]], 0.032); }
  // ---- in the cockpit: a table between the seats of a big cruiser, pockets for the winch handles, a coil of the mainsheet's tail
  if (!c.flush) {
    if (c.table ?? (kind === 'modern' && D.wheels?.length > 1)) { const a = c.fwd - 1.25, b = c.fwd - 0.45, h = c.seat + 0.3; K.rbox(-0.1, 0.1, a + 0.12, b - 0.12, c.sole, h - 0.03, C.deck, 0.03); slab(K, C.teak, [0, h, (a + b) / 2], rrect(0.34, b - a, 0.05), -0.03, 0); tube(K, C.steel, [[-0.13, h, a + 0.04], [-0.13, h + 0.15, a + 0.04], [0.13, h + 0.15, a + 0.04], [0.13, h, a + 0.04]], 0.012, 6); }
    const wn = Object.values(S.sheeting || {}).find((q) => q.stbd?.length)?.stbd.at(-1), ps = (wn ? wn[2] : mix(G.sa, c.fwd, 0.6)) + 0.32, [ca, , chi] = G.co(ps);
    if (cruising && ps < c.fwd - 0.2 && chi - c.seat > 0.22) for (const sd of [-1, 1]) { const t = sd * (ca - c.lean * 0.5 - 0.016), y = mix(c.seat, chi, 0.55); K.box(t - 0.012, t + 0.012, ps - 0.15, ps + 0.15, y - 0.05, y + 0.05, C.black); K.rod([t - sd * 0.014, y - 0.01, ps - 0.11], [t - sd * 0.014, y - 0.01, ps + 0.11], 0.011, C.steel, { seg: 6 }); }
    if (kind !== 'classic') { const cs = mix(G.sa, c.fwd, 0.36); coil(K, C.sheet, [-(G.wf(cs) - 0.17), c.sole + 0.002, cs], 0.12); }
  }
  // ---- steering: a pedestal with its compass, guard, engine lever and plotter, and the wheel
  if (D.wheels) for (const [i, t] of (D.wheels.length ? D.wheels : [0]).entries()) {
    const W = D.wheel, at = [t, W.y, W.s], ps = W.s + 0.17, H = Math.max(W.y + 0.1, c.sole + 0.9) - c.sole, twin = D.wheels.length > 1, py = c.sole + H;
    turned(K, C.deck, [t, c.sole, ps], [[0.12, 0], [0.12, 0.015], [0.075, 0.05], [0.06, H - 0.16], [0.085, H - 0.07], [0.095, H], [0.002, H]], 14); K.rod([t, W.y, ps], [t, W.y, W.s - 0.02], 0.028, C.steel, { seg: 10 });
    turned(K, C.steel, [t, py, ps], [[0.078, 0], [0.078, 0.02], [0.07, 0.024]], 14); K.add(new THREE.SphereGeometry(0.07, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2).translate(t, py + 0.02, -ps), C.darkGlass);
    const gs = ps + 0.14, gy = py + 0.3; if (!twin) { tube(K, C.steel, [[t - 0.15, c.sole, gs], [t - 0.15, gy - 0.12, gs], [t - 0.09, gy, gs], [t + 0.09, gy, gs], [t + 0.15, gy - 0.12, gs], [t + 0.15, c.sole, gs]], 0.014, 7); for (const sd of [-1, 1]) K.rod([t + sd * 0.15, c.sole, gs], [t + sd * 0.15, c.sole + 0.012, gs], 0.03, C.steel, { seg: 8 }); }
    const y0 = twin ? py + 0.03 : gy - 0.2, sy = twin ? ps + 0.1 : gs - 0.02; K.rbox(t - 0.125, t + 0.125, sy, sy + 0.06, y0, y0 + 0.17, C.black, 0.012);
    K.quad([[t - 0.11, y0 + 0.015, sy - 0.002], [t + 0.11, y0 + 0.015, sy - 0.002], [t + 0.11, y0 + 0.155, sy - 0.002], [t - 0.11, y0 + 0.155, sy - 0.002]], C.darkGlass, { screen: i ? 'wind' : 'chart', face: [0, 0, 1] });
    K.rod([t + 0.07, py - 0.22, ps], [t + 0.12, py - 0.05, ps - 0.06], 0.007, C.steel, { seg: 5 }); K.rod([t + 0.116, py - 0.065, ps - 0.055], [t + 0.127, py - 0.025, ps - 0.068], 0.014, C.black, { seg: 7 });
    K.as(i ? 'wheel2' : 'wheel', () => { K.add(new THREE.TorusGeometry(W.r, 0.015, 7, 36).translate(...V(...at).toArray()), C.steel); const n = W.r > 0.6 ? 8 : 6; for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2; K.rod(at, [t + W.r * Math.sin(a), W.y + W.r * Math.cos(a), W.s], 0.007, C.steel, { seg: 5 }); } K.rod([t, W.y, W.s - 0.035], [t, W.y, W.s + 0.03], 0.05, C.steel, { seg: 12, r2: 0.035 }); }, { at, r: W.r, tilt: 0 });
  }
  if (D.arch) { const A = D.arch, t = G.ch(A.s) + 0.12, y0 = Math.min(c.coaming, L.deckY(A.s, t)), legs = [[-t, y0, A.s - 0.25], [-t * 0.96, A.y * 0.75 + y0 * 0.25, A.s - 0.06], [-t * 0.8, A.y - 0.06, A.s], [0, A.y, A.s], [t * 0.8, A.y - 0.06, A.s], [t * 0.96, A.y * 0.75 + y0 * 0.25, A.s - 0.06], [t, y0, A.s - 0.25]]; tube(K, C.deck, legs, 0.055, 10); tube(K, C.deck, legs.map(([a, b, d]) => [a, b, d + 0.09]), 0.055, 10); }
  // ---- what an engine below, a water tank and a berth alongside bring: fillers, the engine's panel, a shore-power inlet; a ladder on the transom
  const inboard = has('inboard', !D.outboard && D.loa > 7.9), sm = mix(c.fwd, T.fwd, 0.5);
  for (const [t, s] of D.fills ?? (kind === 'racer' || kind === 'tri' || D.loa < 7.4 ? [] : [[-(e(sm + 0.6) - 0.02), sm + 0.6], ...(D.loa > 7.9 ? [[e(sm) - 0.02, sm]] : []), ...(inboard ? [[e(c.fwd - 0.5) + 0.01, c.fwd - 0.5]] : [])])) plate(K, C, t, surf(s, t) + 0.002, s, 0.032);
  if (!c.flush) { const s = mix(G.sa, c.fwd, 0.22), w = G.wf(s), y = mix(c.sole, c.seat, 0.5);
    if (inboard) { K.box(w - 0.012, w + 0.002, s - 0.11, s + 0.11, y - 0.07, y + 0.07, C.black); for (const d of [-0.06, 0, 0.06]) K.rod([w - 0.012, y + 0.02, s + d], [w - 0.016, y + 0.02, s + d], 0.022, C.darkGlass, { seg: 10 }); K.rod([w - 0.012, y - 0.04, s + 0.07], [w - 0.03, y - 0.04, s + 0.07], 0.008, C.steel, { seg: 6 }); }
    if (has('shore', cruising && D.loa > 8.5)) { K.rod([-w + 0.001, y, s], [-w + 0.014, y, s], 0.045, C.deck, { seg: 12 }); K.rod([-w + 0.014, y, s], [-w + 0.02, y, s], 0.036, C.steel, { seg: 12 }); } }
  const lt = has('ladder', kind === 'cruiser' && !open && lines ? (D.outboard?.t > 0 ? -0.42 : 0.42) : null);
  if (lt != null && lt !== false) { const tr = (y) => L.lean(0, L.frac(0, y)) - 0.035, ys = [L.sheer(L.aft) + 0.5, L.sheer(L.aft) + 0.06, 0.2]; for (const d of [-0.13, 0.13]) { tube(K, C.steel, [[lt + d, ys[0], L.aft + 0.25], [lt + d, ys[0] + 0.03, tr(ys[1]) + 0.02], [lt + d, ys[1], tr(ys[1])], [lt + d, ys[2], tr(ys[2])]], 0.011, 6); foot(lt + d, L.sheer(L.aft + 0.25), L.aft + 0.25); K.rod([lt + d, L.sheer(L.aft + 0.25), L.aft + 0.25], [lt + d, ys[0], L.aft + 0.25], 0.011, C.steel, { seg: 6 }); } for (const y of range(ys[2] + 0.04, ys[1] - 0.1, 0.27)) beam(K, C.teak, [lt - 0.13, y, tr(y)], [lt + 0.13, y, tr(y)], 0.05, 0.016); }
  if (D.outboard?.well) { const y = L.sheer(0) - D.outboard.well[1], k = D.outboard.size ?? clamp(L.loa / 8, 0.72, 1.08); outboardMotor(K, C, 0, y - 0.02 * k, L.lean(0, L.frac(0, y)) + 0.145 * k, { size: k, bracket: false }); }      // in her well, clamped on the cut-down transom
  else if (D.outboard) { const s = L.aft > 0.1 && !D.outboard.s ? 0 : D.outboard.s ?? 0; outboardMotor(K, C, D.outboard.t ?? -0.5, D.outboard.y ?? 0.42, s, { L }); }
}

/** The gear of a dinghy or an open trimaran, as it was before the keelboats got theirs. */
function openGear(K, L, C, D, G, R, S) {
  const { c, T } = G, fit = S.fit, e = (s) => L.De(s) - 0.07, big = D.loa > 9.4;
  if (D.lifelines !== false) {
    const h = big ? 0.6 : 0.52, a = L.aft + 0.06, b = L.loa - 0.42, st = range(a, b, big ? 1.9 : 1.65);
    for (const sd of [-1, 1]) {
      const p = st.map((s) => [sd * e(s), L.sheer(s), s]);
      p.forEach(([t, y, s], i) => K.rod([t, y, s], [t, y + h, s], i && i < p.length - 1 ? 0.0115 : 0.0125, C.steel));
      for (const d of big || D.lifelines === 2 ? [h * 0.5, h] : [h]) K.pipe(p.map(([t, y, s]) => [t, y + d - 0.01, s]), 0.0035, C.steel, { seg: 5 });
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
  if (D.fit?.rail === false) ; else if (fit.track > 0.05) { K.box(-half, half, ts - 0.018, ts + 0.018, ty - 0.03, ty - 0.005, C.black); for (const sd of [-1, 1]) K.box(sd * half, sd * (half - 0.03), ts - 0.03, ts + 0.03, Math.min(ty - 0.03, D.fit?.barFoot ?? ty - 0.1), ty, C.steel); if (D.fit?.bar) K.box(-half, half, ts - 0.05, ts + 0.05, D.fit.bar, ty - 0.03, C.deck); }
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
  if (D.outboard) { const s = L.aft > 0.1 && !D.outboard.s ? 0 : D.outboard.s ?? 0; outboardMotor(K, C, D.outboard.t ?? -0.5, D.outboard.y ?? 0.42, s, { L }); }
}
