// Masts, standing rigging, booms and stowed sails for sloops with a forestay.

import { V, WALK, block, clamp, cleat, mix, range, spar, tube, wire, winch, THREE } from './parts.js';

/** opts: foot (height the mast stands at), below(fn) wraps the part of a keel-stepped mast that is in the cabin. */
export function buildRig(K, L, C, D, R, S, { foot, through = null }) {
  if (R.kind === 'lateen') return lateen(K, C, D, R, S, foot);
  if (R.kind === 'sprit') return sprit(K, C, D, R, S, foot);
  const w = D.loa > 9.4 ? 0.075 : D.loa > 7 ? 0.055 : 0.04, top = R.top + 0.12, at = R.at, swept = R.sweep ?? 0.12;
  // ---- mast
  const steps = [foot, mix(foot, top, 0.5), top];
  spar(K, C.spar, [0, foot, at(foot)], [0, steps[1], at(steps[1])], w, w, 1.45, 16);
  spar(K, C.spar, [0, steps[1], at(steps[1])], [0, top, at(top)], w, w * (R.taper ?? 0.75), 1.45, 16);
  K.box(-w * 1.6, w * 1.6, at(foot) - w * 2.2, at(foot) + w * 2.2, foot, foot + 0.02, C.steel);
  if (through != null) K.below(() => spar(K, C.spar, [0, through, at(through)], [0, foot, at(foot)], w, w, 1.45, 14));
  K.box(-0.02, 0.02, at(top) - 0.22, at(top) + 0.1, top, top + 0.02, C.black);
  K.rod([0, top, at(top) + 0.05], [0, top + 0.32, at(top) + 0.05], 0.003, C.black, { seg: 4 }); K.box(-0.003, 0.003, at(top) - 0.12, at(top) + 0.18, top + 0.24, top + 0.26, C.black);
  // halyards down the mast to cleats
  for (const sd of [-1, 1]) { K.rod([sd * (w + 0.012), top - 0.2, at(top)], [sd * (w + 0.03), R.neck + 0.1, at(R.neck)], 0.004, C.sheet, { seg: 4 }); cleat(K, C, sd * (w + 0.03), Math.max(foot + 0.25, R.neck - 0.35), at(R.neck), 0.14); }
  if (D.loa > 6.5) K.rod([w, R.neck - 0.15, at(R.neck)], [w + 0.09, R.neck - 0.15, at(R.neck)], 0.04, C.steel, { seg: 12 });

  // ---- shrouds and spreaders
  const n = R.spreaders ?? 1, hounds = Math.min(R.hounds, top - 0.03), cp = R.chainAt?.[0] ?? (L.De(R.mast - swept) - (D.trunk && !R.outboard ? 0.16 : 0.05)), cs = R.chainAt?.[2] ?? R.mast - swept, dY = R.chainAt?.[1] ?? L.deckY(cs, cp);
  const ys = range(0, n + 1, 1).slice(1, -1).map((i) => mix(dY, hounds, i / (n + 1) + 0.02)), out = R.spread ?? Math.min(cp * 0.72, 0.36 + 0.055 * D.loa);
  if (n >= 0 && !R.free) for (const sd of [-1, 1]) {
    const tips = ys.map((y, i) => [sd * out * (1 - 0.13 * i), y + 0.04, at(y) - swept * 0.8 * (1 - 0.12 * i)]);
    const chain = [sd * cp, dY, cs];
    ys.forEach((y, i) => { spar(K, C.spar, [sd * w, y, at(y)], tips[i], 0.012, 0.009, 1.9, 8); K.rod([tips[i][0] - sd * 0.01, tips[i][1], tips[i][2]], [tips[i][0] + sd * 0.02, tips[i][1], tips[i][2]], 0.016, C.ceramic, { seg: 8 }); });
    const cap = [chain, ...tips, [sd * w * 0.8, hounds, at(hounds)]]; for (let i = 1; i < cap.length; i++) wire(K, C, cap[i - 1], cap[i], D.loa > 9 ? 0.004 : 0.003);
    if (ys.length) { const lower = [sd * w, ys[0] - 0.06, at(ys[0])]; wire(K, C, [sd * (cp - 0.03), dY, cs - 0.35], lower); if (R.forwardLowers) wire(K, C, [sd * (cp - 0.05), L.deckY(cs + 0.5, cp), cs + 0.55], lower); if (ys.length > 1) wire(K, C, tips[0], [sd * w, ys[1] - 0.06, at(ys[1])]); }
    K.box(sd * (cp - 0.004), sd * (cp + 0.004), cs - 0.025, cs + 0.025, dY - 0.02, dY + 0.07, C.steel); K.rod([sd * cp, dY + 0.05, cs], [sd * mix(cp, Math.abs(tips[0]?.[0] ?? 0), 0.08), dY + 0.28, cs], 0.009, C.steel, { seg: 7 });
  }
  // ---- stays
  if (!R.free) {
    wire(K, C, [0, L.sheer(R.tack) + 0.03, R.tack], [0, hounds, at(hounds) + w], 0.0035); K.box(-0.006, 0.006, R.tack - 0.05, R.tack + 0.03, L.sheer(R.tack) - 0.02, L.sheer(R.tack) + 0.09, C.steel);
    if (R.backstay !== 'none' && !D.dinghy && !D.amas) {
      const q = L.aft + 0.04, end = [0, top, at(top) - 0.18], split = R.backstay === 'split', yq = L.sheer(0) + 0.02, tq = L.De(q) * 0.75;
      if (split) { const j = [0, mix(yq, top, 0.22), mix(q, at(top), 0.2)]; for (const sd of [-1, 1]) wire(K, C, [sd * tq, yq, q], j); wire(K, C, j, end); block(K, C, j, 0.025); }
      else { const o = R.backstayT ?? 0; wire(K, C, [o, yq, q], end); K.rod([o, yq, q], mixP([o, yq, q], end, 0.03), 0.01, C.steel, { seg: 7 }); }
    }
  }
  // ---- boom, vang, stowed mainsail
  const nk = R.neck, aft = R.clewS - 0.12, b = w * 0.8;
  K.as('boom', () => {
    spar(K, C.spar, [0, nk, at(nk) - w * 1.7], [0, nk, aft], b, b, 1.5, 14); K.box(-b, b, aft - 0.02, aft + 0.03, nk - b * 1.5, nk + b * 1.4, C.black); K.box(-0.02, 0.02, at(nk) - w * 1.9, at(nk) - w * 1.2, nk - 0.04, nk + 0.04, C.steel);
    const S0 = mix(aft, R.mast, 1 - (D.boomBlock ?? 0.95)); block(K, C, [0, nk - b * 1.5 - 0.04, Math.max(aft + 0.06, S0)], 0.03);
    K.rod([0, nk - b * 1.4, at(nk) - 0.28 * R.E], [0, mix(foot, nk, 0.2) + 0.02, at(nk) - w * 1.6], R.vang === 'rod' ? 0.022 : 0.007, R.vang === 'rod' ? C.spar : C.sheet, { seg: 8 }); if (R.vang !== 'rod') { block(K, C, [0, nk - b * 1.4 - 0.05, at(nk) - 0.27 * R.E], 0.026); block(K, C, [0, mix(foot, nk, 0.2) + 0.09, at(nk) - w * 1.6 - 0.05], 0.026); }
  });
  K.as('mainStow', () => {
    const h = 0.13 + 0.011 * R.P, rows = range(0, 1, 0.1).map((f) => { const s = mix(at(nk) - w * 1.6, aft + 0.12, f), hh = h * mix(1.45, 0.55, f ** 0.7), ww = h * mix(0.55, 0.32, f) * (f === 0 || f === 1 ? 0.5 : 1); return range(0, 1, 1 / 12).map((g) => { const a = g * Math.PI * 2; return V(ww * Math.sin(a) * (0.75 + 0.25 * Math.cos(a)), nk + b * 1.2 + hh * 0.5 * (1 - Math.cos(a)), s); }); });
    K.grid(rows, C.cover); for (const r of [rows[0], rows.at(-1)]) K.grid([r, r.map(() => r[0].clone().lerp(r[6], 0.5))], C.cover);
    const e = D.sheetEnds || [S.fit.traveller], s = Math.max(aft + 0.06, mix(aft, R.mast, 1 - (D.boomBlock ?? 0.95))); for (const q of e) for (const o of [-0.015, 0.015]) K.rod([q[0] + o, q[1] + 0.05, q[2]], [o, nk - b * 1.5 - 0.07, s], 0.005, C.sheet, { seg: 5 });
  });
  // ---- headsail: rolled on its furler, or lashed along the foredeck
  const J = S.headsails[0]; if (!J || R.noJib) return;
  K.as('jibStow', () => {
    if (R.furler) {
      const a = [0, J.tack[0] + 0.1, J.tack[1]], c = [0, J.head[0] - 0.2, J.head[1]], m = mixP(a, c, 0.35);
      spar(K, C.cover, a, m, 0.045, 0.07, 1, 10); spar(K, C.cover, m, c, 0.07, 0.022, 1, 10); K.rod([0, a[1] - 0.1, a[2]], [0, a[1] - 0.02, a[2]], 0.075, C.black, { seg: 14 });
    } else {
      const s0 = R.mast + 0.55, s1 = R.tack - 0.25, n = 7, pts = range(0, 1, 1 / n).map((f) => { const s = mix(s0, s1, f); return [0.1 * Math.sin(f * 7) * (1 - f), Math.max(D.trunk && s < D.trunk.fwd ? 0 : 0, L.deckY(s, 0.1) + 0.07), s]; });
      if (!D.trunk || s0 > D.trunk.fwd) tube(K, C.sail, pts, 0.065, 9);
    }
  });
}
export const mixP = (a, b, f) => a.map((v, i) => mix(v, b[i], f));

/** A roll of sailcloth along a spar. */
const roll = (K, mat, a, b, r) => { spar(K, mat, a, mixP(a, b, 0.5), r * 0.5, r, 1.3, 10); spar(K, mat, mixP(a, b, 0.5), b, r, r * 0.45, 1.3, 10); };

/** The crab-claw rig of a Sunfish: a short mast, and two spars joined at the tack that swing about it together. */
function lateen(K, C, D, R, S, foot) {
  const M = S.main, m = R.mast, top = M.mast[0], P = ([y, s]) => [0, y, s], T = P(M.neck), H = P(M.head), A = P(M.clew);
  spar(K, C.spar, [0, foot - 0.02, m], [0, top, m], 0.029, 0.029, 1, 16); K.rod([0, top, m], [0, top + 0.02, m], 0.031, C.black, { seg: 14 });
  const on = (a, b, s) => mixP(a, b, (a[2] - s) / (a[2] - b[2])), off = ([t, y, s]) => [t + 0.05, y, s];
  K.as('boom', () => {
    spar(K, C.spar, off(T), off(H), 0.019, 0.019, 1, 12); spar(K, C.spar, off(T), off(A), 0.019, 0.019, 1, 12); K.rod(off(T), [0.05, T[1] + 0.03, T[2] + 0.06], 0.024, C.steel, { seg: 10 });
    const g = on(T, A, m); K.rod([0.05, g[1], m], [-0.02, g[1], m], 0.034, C.black, { seg: 10 });                      // the gooseneck clamped round the boom
    block(K, C, [0.05, on(T, A, D.fit.sheetS + 0.2)[1] - 0.05, D.fit.sheetS + 0.2], 0.022);
  });
  const y = on(T, H, m); K.rod([0, top, m], [0.04, y[1], y[2]], 0.003, C.sheet, { seg: 5 }); K.rod([0.032, top - 0.02, m], [0.04, foot + 0.05, m], 0.003, C.sheet, { seg: 5 });
  K.as('mainStow', () => { roll(K, C.sail, [0.05, T[1] + 0.06, T[2] - 0.1], [0.05, A[1] + 0.06, A[2] + 0.1], 0.05); K.rod([0, D.fit.sheetY, D.fit.sheetS], [0.05, on(T, A, D.fit.sheetS + 0.2)[1] - 0.07, D.fit.sheetS + 0.2], 0.004, C.sheet, { seg: 5 }); });
}

/** The spritsail of an Optimist: mast, boom, and a sprit up to the peak. */
function sprit(K, C, D, R, S, foot) {
  const M = S.main, m = R.mast, top = R.masthead, nk = M.neck[0];
  spar(K, C.spar, [0, foot - 0.02, m], [0, top, m], 0.0225, 0.0225, 1, 14); K.rod([0, top, m], [0, top + 0.03, m], 0.024, C.black, { seg: 12 });
  K.as('boom', () => {
    spar(K, C.spar, [0, nk - 0.02, m - 0.03], [0, nk - 0.02, M.clew[1] - 0.04], 0.018, 0.018, 1, 12); K.box(-0.02, 0.02, m - 0.06, m - 0.02, nk - 0.045, nk + 0.005, C.black);
    spar(K, C.spar, [0.035, nk + 0.42, m - 0.02], [0.02, M.head[0] - 0.01, M.head[1] + 0.02], 0.0135, 0.0135, 1, 10);
    K.rod([0, nk - 0.03, m - 0.55], [0, foot + 0.12, m - 0.03], 0.003, C.sheet, { seg: 5 }); block(K, C, [0, nk - 0.07, D.fit.sheetS + 0.05], 0.02);
  });
  K.as('mainStow', () => { roll(K, C.sail, [0, nk + 0.06, m - 0.08], [0, nk + 0.06, M.clew[1] + 0.1], 0.045); K.rod([0, D.fit.sheetY, D.fit.sheetS], [0, nk - 0.09, D.fit.sheetS + 0.05], 0.004, C.sheet, { seg: 5 }); });
}
