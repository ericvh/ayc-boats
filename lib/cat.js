// Beach catamarans: two hulls, two beams, a trampoline, and a rotating mast on the front beam.

import { Kit } from 'boats/kit.js';
import { V, THREE, spar, block, wire, tube, cleat, mix, range, spline } from './parts.js';
import { foil } from './hull.js';
import { colours } from './colours.js';
import { catLines } from './catlines.js';
import { rigCat, sailingOf } from './spec.js';

/** D0: her boat.js. X: her own pieces, from a detail.js beside it: { extra(K, C, ctx) }, run after the rest is built. */
export function makeCat(D0, X = {}) {
  const D = catLines(D0), A = D.cat, S = sailingOf(D), R = rigCat(D), w = spline(A.wl), k = spline(A.yk), rake = D.loa - D.lwl;
  const deck = (s) => A.deck + (A.sheer ?? 0.05) * (s / D.loa) ** 2, y = A.beamY, half = A.c, inner = half - 0.12;
  const PLACES = [
    ['helm', 'At the tiller', half - 0.22, A.rear + 0.55, y + 0.05, -20], ['tramp', 'On the trampoline', 0, mix(A.rear, A.front, 0.5), y + 0.05, 0], ['cockpit', 'Trampoline, aft', -0.4, A.rear + 0.5, y + 0.05, 0],
    ['hull', 'Out on the windward hull', half, mix(A.rear, A.front, 0.6), deck(1.5) + 0.02, -60], ['bow', 'By the bow, looking aft', -half, D.loa - 1.1, deck(D.loa - 1.1) + 0.02, 165],
  ].map(([id, label, t, s, yy, heading]) => ({ id, label, t: +t.toFixed(2), s: +s.toFixed(2), y: +yy.toFixed(2), heading }));
  const spec = { name: D.name, short: D.short || D.name, layout: D.layout, loa: D.loa, beam: D.beam, draft: D.draft, lwl: D.lwl, displacement: D.weight };

  function hull(K, C, sd) {
    const at = (s, a) => { // round the section: a from 0 (keel) to 1 (deck edge)
      const f = Math.min(1, s / D.lwl), b = Math.max(0.006, w(Math.min(s, D.lwl))), T = k(Math.min(s, D.lwl)); const h = deck(s);
      if (a < 0.5) { const q = (a / 0.5) * Math.PI / 2; return [b * Math.sin(q), T * Math.cos(q)]; }
      const v = (a - 0.5) / 0.5; return [b * mix(1, A.flare ?? 1.12, v) * (v > 0.85 ? mix(1, 0.86, (v - 0.85) / 0.15) : 1) + 0.012 * Math.min(1, v * 3) * (1 - f * 0.6), h * v];
    };
    const lean = (s, yy) => s + (s > D.lwl * 0.8 ? rake * ((s - D.lwl * 0.8) / (D.lwl * 0.2)) * (yy - k(D.lwl)) / (deck(s) - k(D.lwl)) : 0), as = [1, 0.96, 0.92, 0.8, 0.65, 0.5, 0.4, 0.28, 0.14, 0], ss = [...range(0, D.lwl * 0.9, 0.2), ...range(D.lwl * 0.9, D.lwl, 0.07).slice(1)];
    const ring = (s) => [...as.map((a) => { const [b, yy] = at(s, a); return V(sd * half - b, yy, lean(s, yy)); }), ...as.slice(0, -1).reverse().map((a) => { const [b, yy] = at(s, a); return V(sd * half + b, yy, lean(s, yy)); })];
    const P = ss.map(ring); K.grid(P, C.hull, { flip: false });
    K.grid(ss.map((s) => [-1, -0.5, 0, 0.5, 1].map((f) => { const [b, yy] = at(s, 1); return V(sd * half + f * b, yy + 0.018 * (1 - f * f), lean(s, yy)); })), C.grip, { walk: true, face: [0, 1, 0] });
    const n = as.length, st = P[0]; K.grid(range(0, n - 1, 1).map((i) => [st[i], st[st.length - 1 - i]]), C.hull, { face: [0, 0, 1] });
    for (const f of [-1, 1]) K.band(ss.slice(0, -1).map((s) => { const [b, yy] = at(s, 0.86); return [sd * half + f * (b + 0.002), yy - 0.05, lean(s, yy)]; }), ss.slice(0, -1).map((s) => { const [b, yy] = at(s, 0.88); return [sd * half + f * (b + 0.002), yy, lean(s, yy)]; }), C.stripe);
  }

  function build(M) {
    const K = new Kit(), C = colours(D, M);
    for (const sd of [-1, 1]) hull(K, C, sd);
    // beams, with the striker under the front one
    for (const s of [A.front, A.rear]) { K.rod([-half - 0.02, y, s], [half + 0.02, y, s], 0.04, C.alu, { seg: 16 }); for (const sd of [-1, 1]) { K.rod([sd * (half + 0.02), y, s], [sd * (half + 0.035), y, s], 0.043, C.black, { seg: 16 }); K.box(sd * half - 0.06, sd * half + 0.06, s - 0.05, s + 0.05, deck(s) - 0.02, y - 0.02, C.deck); } }
    K.pipe([[-half + 0.1, y - 0.04, A.front], [0, y - 0.17, A.front], [half - 0.1, y - 0.04, A.front]], 0.007, C.steel); K.rod([0, y - 0.17, A.front], [0, y - 0.03, A.front], 0.014, C.steel);
    // trampoline, its lacing, the toe straps
    const q = range(A.rear + 0.1, A.front - 0.05, 0.3), ty = (t) => y - 0.015 - 0.03 * (1 - (t / inner) ** 2);
    K.grid(q.map((s) => range(-1, 1, 0.25).map((f) => V(f * inner, ty(f * inner), s))), D.colours?.tramp == null ? C.net : C.cover, { walk: true, face: [0, 1, 0] });
    for (let i = -8; i <= 8; i++) K.rod([i * 0.1, ty(i * 0.1), A.rear + 0.1], [i * 0.1 + 0.05, y, A.rear + 0.03], 0.0025, C.sheet, { seg: 4 });
    for (const t of [-0.3, 0.3]) tube(K, C.black, [[t, ty(t) + 0.01, A.rear + 0.15], [t, ty(t) + 0.07, A.rear + 0.4], [t, ty(t) + 0.07, A.front - 0.35], [t, ty(t) + 0.01, A.front - 0.12]], 0.016, 5);
    // traveller on the rear beam
    K.box(-half + 0.25, half - 0.25, A.rear - 0.012, A.rear + 0.012, y + 0.04, y + 0.052, C.black); K.box(-0.04, 0.04, A.rear - 0.03, A.rear + 0.03, y + 0.05, y + 0.075, C.steel);
    // boards or skegs
    const kl = D.keel;
    if (kl.kind === 'board') for (const [i, sd] of [-1, 1].entries()) K.as(`board${i}`, () => foil(K, C.foil, [[kl.top ?? deck(kl.centre) + 0.22, kl.centre + kl.chord * 0.5, kl.chord, 0.07], [-0.05, kl.centre + kl.chord * 0.5, kl.chord, 0.08], [-D.draft * 0.85, kl.centre + kl.chord * 0.45, kl.chord * 0.86, 0.09], [-D.draft, kl.centre + kl.chord * 0.25, kl.chord * 0.5, 0.09]], { t: sd * half }), { at: [sd * half, deck(kl.centre), kl.centre], top: kl.top ?? deck(kl.centre) + 0.22, tip: -D.draft });
    else for (const sd of [-1, 1]) foil(K, C.hull, [[k(kl.centre) + 0.05, kl.centre + kl.chord * 0.7, kl.chord * 1.35, 0.06], [-D.draft, kl.centre + kl.chord * 0.25, kl.chord * 0.75, 0.06]], { t: sd * half });
    // rudders on the transoms, their tillers, the bar between them and its long extension
    const r = D.rudder, bar = 0.62, by = y + 0.1;
    for (const [i, sd] of [-1, 1].entries()) K.as(`rudder${i}`, () => { foil(K, C.foil, [[0.06, r.s + r.chord * 0.5, r.chord, 0.09], [-r.draft * 0.6, r.s + r.chord * 0.52, r.chord * 0.95, 0.09], [-r.draft, r.s + r.chord * 0.35, r.chord * 0.55, 0.09]], { t: sd * half }); K.box(sd * half - 0.028, sd * half + 0.028, r.s - 0.04, r.s + 0.1, 0.0, by + 0.02, C.black); K.rod([sd * half, by, r.s], [sd * half, by, r.s + bar], 0.014, C.alu); }, { at: [sd * half, 0.2, r.s] });
    K.as('tillerbar', () => { K.rod([-half, by, r.s + bar], [half, by, r.s + bar], 0.013, C.alu); K.rod([0, by + 0.015, r.s + bar], [half * 0.8, by + 0.12, r.s + bar + 1.25], 0.011, C.black); }, { at: [0, by, r.s], length: bar });
    // rig
    const m = R.mast, foot = y + 0.05, top = R.top + 0.06, at = R.at, sail = S.main;
    K.rod([0, y + 0.03, m], [0, foot + 0.02, m], 0.045, C.steel, { seg: 14 }); spar(K, C.spar, [0, foot, at(foot)], [0, top, at(top)], 0.034, 0.03, 2, 18);
    for (const sd of [-1, 1]) { const h = [sd * 0.03, R.hounds, at(R.hounds) + 0.03]; wire(K, C, [sd * half, deck(m - 0.5) + 0.02, m - 0.5], h); K.box(sd * half - 0.004, sd * half + 0.004, m - 0.53, m - 0.47, deck(m) - 0.02, deck(m) + 0.12, C.steel); const j = [0, mix(y0(), R.hounds, 0.07), mix(D.loa - 0.35, at(R.hounds), 0.1)]; wire(K, C, [sd * half, deck(D.loa - 0.3) + 0.02, D.loa - 0.35], j); if (sd > 0) wire(K, C, j, [0, h[1], h[2]]); spar(K, C.spar, [sd * 0.03, mix(foot, R.hounds, 0.52), at(3)], [sd * 0.34, mix(foot, R.hounds, 0.52), at(3) - 0.12], 0.009, 0.007, 1.8, 8); wire(K, C, [sd * 0.34, mix(foot, R.hounds, 0.52), at(3) - 0.12], [sd * 0.03, R.top - 0.7, at(R.top)], 0.002); wire(K, C, [sd * 0.34, mix(foot, R.hounds, 0.52), at(3) - 0.12], [sd * 0.03, foot + 0.35, at(foot)], 0.002); }
    function y0() { return deck(D.loa) + 0.05; }
    if (D.sprit) { K.rod([0, y - 0.02, A.front], [0, y0() - 0.03, D.loa + D.sprit], 0.024, C.black, { seg: 12 }); for (const sd of [-1, 1]) wire(K, C, [0, y0() - 0.03, D.loa + D.sprit * 0.8], [sd * half, deck(D.loa) - 0.02, D.loa - 0.25], 0.0025); }
    K.as('boom', () => { if (R.boomless) { block(K, C, [0, sail.clew[0] - 0.06, sail.clew[1]], 0.035); return; } spar(K, C.spar, [0, R.neck, m - 0.1], [0, sail.clew[0] - 0.02, sail.clew[1] - 0.04], 0.022, 0.022, 1.4, 12); block(K, C, [0, sail.clew[0] - 0.09, sail.clew[1] + 0.05], 0.032); });
    K.as('mainStow', () => { const a = [0, y + 0.1, m - 0.25], b = [0, y + 0.1, A.rear + 0.2]; spar(K, C.sail, a, b, 0.07, 0.05, 1, 12); });      // the sail rolled up on the trampoline
    if (S.headsails[0]) K.as('jibStow', () => spar(K, C.sail, [0, S.headsails[0].tack[0], S.headsails[0].tack[1]], [0, S.headsails[0].head[0], S.headsails[0].head[1]], 0.035, 0.02, 1, 8));
    X.extra?.(K, C, { D, A, R, S });
    const out = K.build(); out.group.name = D.id; return { ...out, places: PLACES, spec };
  }
  return { PLACES, SAILING: S, SPEC: spec, build };
}
