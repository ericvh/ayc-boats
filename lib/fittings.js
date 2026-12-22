// Deck gear of the keelboats: rails, winches, cleats, tracks, and what a dinghy has in her cockpit.

import { V, UP, WALK, THREE, winch, cleat, block, wire, spar, tube, tiller, outboard, clamp, mix, range, spline } from './parts.js';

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
