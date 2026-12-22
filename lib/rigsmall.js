// The two rigs without a forestay: the Sunfish's lateen sail on two spars that swing about a short mast, and the Optimist's
// spritsail. Where the spars are is the sailing specification's (main.neck, clew, head, throat, mast).
// A dinghy's mast step, collar and thwart are built with her cockpit (dinghy.js).

import { THREE, mix, range } from './parts.js';
import { mixP, dist, toward, off, turned, sweep, blk, horn, rolled } from './rigparts.js';

const hoop = (K, mat, p, R, r, flat = false) => { const g = new THREE.TorusGeometry(R, r, 4, 10); if (flat) g.rotateX(Math.PI / 2); K.add(g.translate(p[0], p[1], -p[2]), mat); };
/** Where the mainsheet's block hangs, as the simulator has it: a share of the foot aft of the pivot. */
const sheetAt = (S, D) => { const M = S.main, W = S.sheeting?.main ?? { block: D.boomBlock ?? 0.5, ends: [S.fit.traveller] }, piv = M.pivot ?? M.neck[1]; return [piv - (piv - M.clew[1]) * W.block, W.ends[0]]; };

/** The crab-claw rig of a Sunfish: a short mast, and two spars joined at the tack that swing about it together. */
export function lateen(K, C, D, R, S, foot) {
  const M = S.main, m = R.mast, top = M.mast[0], o = 0.05, P = ([y, s]) => [o, y, s], T = P(M.neck), H = P(M.head), A = P(M.clew), r = 0.019, rm = 0.0285;
  const on = (a, b, s) => mixP(a, b, (a[2] - s) / (a[2] - b[2])), [bs, end] = sheetAt(S, D);
  K.rod([0, foot - 0.02, m], [0, top, m], rm, C.spar, { seg: 14 }); turned(K, C.black, [0, top - 0.004, m], [0, 1, 0], [[rm + 0.002, 0], [rm + 0.002, 0.016], [rm * 0.7, 0.03], [0.008, 0.034]], 12);
  K.rod([-0.012, top + 0.012, m - rm - 0.004], [0.012, top + 0.012, m - rm - 0.004], 0.012, C.black, { seg: 8 });                  // the halyard's fairlead in the cap
  K.as('boom', () => {
    for (const e of [H, A]) {
      K.rod(T, e, r, C.spar, { seg: 10 }); const d = e.map((v, i) => v - T[i]), L = dist(T, e);
      for (const [p, k] of [[T, -1], [e, 1]]) turned(K, C.black, p, d.map((v) => v * k), [[r + 0.0015, -0.03], [r + 0.0015, 0.004], [r * 0.6, 0.012]], 8);
      for (const f of range(0.06, 0.96, 0.9 / (e === H ? 9 : 8))) { const c = toward(T, e, f * L), g = new THREE.TorusGeometry(r + 0.006, 0.0028, 3, 8).rotateY(Math.PI / 2).rotateX(-Math.atan2(d[1], -d[2])); K.add(g.translate(c[0], c[1] - 0.004, -c[2]), C.ceramic); }      // the rings that hold the sail to the spar
    }
    for (const sd of [-1, 1]) K.rod(off(T, sd * 0.012, 0.03, 0.035), off(T, sd * 0.012, -0.03, 0.035), 0.004, C.steel, { seg: 5 }); K.rod(off(T, -0.016, 0, 0.035), off(T, 0.016, 0, 0.035), 0.005, C.steel, { seg: 5 });      // the eye bolts that join them
    // the gooseneck: a bronze casting clamped round the boom, with a ring that the mast goes through
    const g = on(T, A, m), dA = A.map((v, i) => v - T[i]); turned(K, C.oak2 ?? C.steel, off(g, 0, 0, 0.028), dA, [[r + 0.006, 0], [r + 0.006, 0.056]], 10); hoop(K, C.steel, [0, g[1], m], rm + 0.008, 0.006, true); K.rod(off(g, -0.004, -r - 0.022, 0), off(g, -0.004, -r, 0), 0.005, C.steel, { seg: 5 });
    // the sheet's blocks under the boom, and the sheet between them
    const b1 = on(T, A, bs), b0 = on(T, A, Math.max(A[2] + 0.35, end[2] - 0.35)); for (const p of [b0, b1]) { blk(K, C, off(p, 0, -r - 0.036), 0.02, 't', 1); K.box(p[0] - 0.006, p[0] + 0.006, p[2] - 0.022, p[2] + 0.022, p[1] - r - 0.006, p[1] - r + 0.004, C.steel); }
    if (Math.abs(b0[2] - b1[2]) > 0.2) K.rod(off(b0, 0, -r - 0.034), off(b1, 0, -r - 0.034), 0.0038, C.sheet, { seg: 4, open: true });
    K.rod(off(A, 0, 0.004, 0.06), off(A, 0, 0.03, 0.02), 0.003, C.sheet, { seg: 4 }); K.rod(off(H, 0, 0.0, 0.05), off(H, 0.0, -0.03, 0.03), 0.003, C.sheet, { seg: 4 });      // the outhauls' lashings
  });
  // the halyard: from the upper spar over the masthead and down to the deck
  const y = on(T, H, m); sweep(K, C.sheet, [off(y, -0.01, 0.02), [0.012, top + 0.024, m - rm - 0.004], [-0.012, top + 0.01, m - rm - 0.012], [-0.02, mix(foot, top, 0.5), m - rm - 0.004], [-0.03, foot + 0.02, m - rm - 0.02]], 0.0032, 4);
  K.as('mainStow', () => {
    const a = off(T, 0, r + 0.045, -0.12), e = off(A, 0, r + 0.045, 0.12); rolled(K, C.sail, a, e, 0.05, 0.4); for (const f of [0.12, 0.38, 0.64, 0.9]) { const p = mixP(off(T, 0, 0.03, -0.12), off(A, 0, 0.03, 0.12), f); hoop(K, C.cover, p, 0.058, 0.005); }
    const b0 = on(T, A, Math.max(A[2] + 0.35, end[2] - 0.35)); K.rod(off(end, 0, 0.04), off(b0, 0, -r - 0.05), 0.004, C.sheet, { seg: 5, open: true });
  });
}

/** The spritsail of an Optimist: mast, boom with its jaws, and a sprit up to the peak on its tackle. */
export function sprit(K, C, D, R, S, foot) {
  const M = S.main, m = R.mast, top = R.masthead, nk = M.neck[0], rm = 0.0225, rb = 0.018, low = Math.min(foot, (D.cockpit?.sole ?? foot) + 0.03) - 0.02, ty = D.thwartY ?? foot, [bs, end] = sheetAt(S, D);
  K.rod([0, low, m], [0, top, m], rm, C.spar, { seg: 14 }); turned(K, C.black, [0, top - 0.004, m], [0, 1, 0], [[rm + 0.002, 0], [rm + 0.002, 0.02], [0.01, 0.03]], 12);
  for (const d of [0.6225, 0.612]) K.rod([0, top - d - 0.005, m], [0, top - d + 0.005, m], rm + 0.0006, C.black, { seg: 14, open: true });      // the two bands the class rules ask for, between which the sail's throat is set
  K.rod([0, top + 0.026, m], [0, top + 0.2, m], 0.002, C.black, { seg: 4 }); K.quad([[0, top + 0.13, m], [0, top + 0.2, m], [0, top + 0.19, m - 0.13], [0, top + 0.15, m - 0.11]], C.red, { face: [1, 0, 0] });      // the wind indicator
  const by = nk - 0.02, aft = M.clew[1] - 0.04, heel = [0.03, nk + 0.42, m + rm + 0.018], peak = [0.018, M.head[0] - 0.01, M.head[1] + 0.02], hb = [0.012, heel[1] + 0.5, m + rm + 0.012];
  K.as('boom', () => {
    K.rod([0, by, m - rm - 0.03], [0, by, aft], rb, C.spar, { seg: 10 }); turned(K, C.black, [0, by, aft], [0, 0, -1], [[rb + 0.0015, -0.03], [rb + 0.0015, 0.004], [rb * 0.6, 0.012]], 8);
    for (const sd of [-1, 1]) K.box(sd * (rm + 0.003), sd * (rm + 0.013), m - rm - 0.035, m + 0.012, by - 0.014, by + 0.014, C.black); K.box(-rm - 0.013, rm + 0.013, m - rm - 0.06, m - rm - 0.028, by - 0.02, by + 0.02, C.black);      // the jaws round the mast
    // the bridle under the boom with the sheet's block on its ring, the outhaul, and the vang's eye
    const a = [0, by - rb, bs + 0.42], e = [0, by - rb, bs - 0.42], rg = [0, by - rb - 0.085, bs]; sweep(K, C.sheet, [a, rg, e], 0.003, 4); hoop(K, C.steel, off(rg, 0, -0.012), 0.012, 0.003); blk(K, C, off(rg, 0, -0.05), 0.02, 't', 1);
    K.rod([0, by + rb, aft + 0.02], [0, by + rb + 0.012, M.clew[1] + 0.06], 0.0028, C.sheet, { seg: 4 }); horn(K, C.black, [0, by + rb * 0.4, M.clew[1] + 0.3], [1, 0, 0], [0, 0, 1], 0.06);
    const v = [0, by - rb, m - 0.5], yv = Math.max(ty + 0.07, nk - 0.3); K.rod(v, [0, yv, m - rm - 0.008], 0.003, C.sheet, { seg: 4, open: true }); K.box(-0.006, 0.006, m - rm - 0.022, m - rm, yv - 0.03, yv + 0.01, C.black);
    // the sprit, and the tackle on the mast that pushes it up
    K.rod(heel, peak, 0.0135, C.spar, { seg: 8 }); const d = peak.map((x, i) => x - heel[i]); for (const [p, k] of [[heel, -1], [peak, 1]]) turned(K, C.black, p, d.map((x) => x * k), [[0.015, -0.03], [0.015, 0.004], [0.008, 0.014]], 6);
    blk(K, C, hb, 0.014, 't', 1); K.rod(off(hb, 0, 0.03), off(hb, -0.012, 0.03, -0.02), 0.004, C.steel, { seg: 4 }); for (const x of [-0.006, 0.006]) K.rod(off(heel, x, -0.012), off(hb, x, -0.012), 0.0025, C.sheet, { seg: 4, open: true });
    K.rod(off(hb, 0.014, -0.012), [rm + 0.006, nk + 0.22, m + 0.004], 0.0025, C.sheet, { seg: 4, open: true }); K.box(rm - 0.002, rm + 0.012, m - 0.012, m + 0.02, nk + 0.18, nk + 0.23, C.black);
  });
  K.as('mainStow', () => {
    const a = [0, by + rb + 0.04, m - rm - 0.08], e = [0, by + rb + 0.04, M.clew[1] + 0.1]; rolled(K, C.sail, a, e, 0.045, 0.45); for (const f of [0.15, 0.5, 0.85]) hoop(K, C.cover, off(mixP(a, e, f), 0, -0.022), 0.056, 0.005);
    K.rod(off(end, 0, 0.04), [0, by - rb - 0.165, bs], 0.004, C.sheet, { seg: 5, open: true });
  });
}
