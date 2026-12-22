// Beach catamarans: two hulls, two beams, a trampoline, and a rotating mast on the front beam.
//
// Keys of boat.js that shape what is seen (none of them changes how she sails). In `cat`:
//   section   'vee' (deep V with a deck flange: the Nacras), 'slab' (slab sides, raked bows: the Prindles) or 'pierce'
//             (wave-piercing bows, flat decks). Default 'vee'. Each sets the next eight, which may also be given one by one:
//   vee       0 a round bottom, 1 a straight V.            flare   breadth at the gunwale over that at the water.
//   slab      how soon the topsides stand up (1 straight flare, 0.4 slab sides).    tumble  how much they lean in again at the top.
//   flange    width of the deck flange, m (0: none).       crown   height of the deck's camber, m.
//   foot      how much the forefoot is cut away (0 to 1).  stem    how far the stem's head is ahead of its foot, m (negative: reverse). Default loa - lwl.
//   asym      how far the keel is off the middle of the hull, as a share of her breadth. Default 0.
//   stripes   bands along the topsides: [[from, to, 'stripe' or 'boot', start, end], ...], heights and lengths as shares. Default [[0.7, 0.86]].
//   grip      the non-skid patch on each deck, [from, to] in s. Default from the rear beam to a little ahead of the front one.
//   ports     s of the inspection ports in each deck. Default one ahead of the rear beam and one ahead of the front beam.
//   beamR     half the height of the beams, m. Default 0.04.
//   tramp     { sides: 'track' or 'lace', centre: true for two halves laced down the middle, straps: [t, ...] }. Default track, one piece, straps at 0.3 and 0.62.
//   selfTack  true: the jib sheets to a car on a curved track ahead of the front beam. Default false: two cars on the front beam.
//   traps     trapeze wires a side. Default her crew's number, two at most.
//   diamonds  { spread: half-length of the spreaders, sweep: how far aft their tips are }. Default 0.36 and 0.1.
//   snuffer   false for a pole without a spinnaker chute. Default true where she has a pole (`sprit`).
// In `keel`: pivot: true for centreboards that swing up into the hulls (drawn sliding into them). In `colours`: tramp, beam.
// `sheeting` (where the sheets run, in the simulator's form) is worked out in catlines.js and the fittings are put there.

import { Kit } from 'boats/kit.js';
import { tex } from 'boats/materials.js';
import { V, THREE, paint, clamp, mix, range, spline } from './parts.js';
import { foil } from './hull.js';
import { colours } from './colours.js';
import { catLines } from './catlines.js';
import { rigCat, sailingOf } from './spec.js';
import { fan, loft, oval, pad, hoop, ball, lace, blk, port, tang, cam } from './multi.js';
import { catRig } from './catrig.js';

const STYLE = {
  vee: { vee: 0.5, flare: 1.08, slab: 1, tumble: 0.05, flange: 0.018, crown: 0.016, foot: 0.75, asym: 0 },
  slab: { vee: 0.15, flare: 1.2, slab: 0.4, tumble: 0, flange: 0.01, crown: 0.02, foot: 0.85, asym: 0.18 },
  pierce: { vee: 0.2, flare: 1.16, slab: 0.5, tumble: 0.38, flange: 0, crown: 0.006, foot: 0.2, asym: 0 },
};
const US = [0, 0.15, 0.32, 0.52, 0.72, 0.9], VS = [0, 0.18, 0.4, 0.65, 0.85, 1];

/** D0: her boat.js. X: her own pieces, from a detail.js beside it: { extra(K, C, ctx) }, run after the rest is built. */
export function makeCat(D0, X = {}) {
  const D = catLines(D0), A = { ...STYLE[D.cat.section ?? 'vee'], ...D.cat }, S = sailingOf(D), R = rigCat(D), L = D.lwl, w = spline(A.wl), k0 = spline(A.yk), stem = A.stem ?? D.loa - L;
  const deck = (s) => A.deck + (A.sheer ?? 0.05) * (s / D.loa) ** 2, y = A.beamY, half = A.c, rb = A.beamR ?? 0.04, gun = (s) => deck(s) - (A.flange ? 0.022 : 0);
  const k = (s) => k0(Math.min(s, L)) * (s > 0.93 * L ? 1 - A.foot * Math.min(1, (s - 0.93 * L) / (0.07 * L)) ** 2 : 1);
  /** Half-breadth of the topsides at the height v (0 at the water, 1 at the gunwale), and of the deck. */
  const top = (s, v) => (s >= L ? 0 : (w(s) * (1 + (A.flare - 1) * v ** A.slab) + 0.012 * Math.min(1, v * 3) * (1 - 0.6 * s / L)) * (1 - A.tumble * v * v)), xe = (s) => top(s, 1) + (s >= L ? 0 : A.flange);
  const lean = (s, yy) => s + (s > 0.8 * L ? stem * ((s - 0.8 * L) / (0.2 * L)) ** 1.5 * clamp((yy - k0(L)) / (deck(L) - k0(L)), 0, 1) : 0);
  /** A point on a hull's deck: f from -1 (its port edge) to 1; dy above it. */
  const on = (sd, s, f = 0, dy = 0) => [sd * half + f * xe(s), deck(s) + A.crown * (1 - f * f) + dy, lean(s, deck(s))];
  const stn = (s) => { let a = 0, b = L; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (lean(m, deck(m)) < s) a = m; else b = m; } return a; };      // the station whose deck is at s
  const mid = mix(A.rear, A.front, 0.5), tin = +(half - xe(mid) - 0.035).toFixed(3), s0 = A.rear + rb * 1.1 + 0.1, s1 = A.front - rb * 1.25 + 0.004, ty = (t) => y - 0.014 - 0.03 * (1 - (t / tin) ** 2);
  const PLACES = [
    ['helm', 'At the tiller', half - 0.3, A.rear + 0.55, y + 0.05, -20], ['tramp', 'On the trampoline', 0, mid, y + 0.05, 0], ['cockpit', 'Trampoline, aft', -0.4, A.rear + 0.5, y + 0.05, 0],
    ['hull', 'Out on the windward hull', half, mix(A.rear, A.front, 0.6), deck(1.5) + 0.02, -60], ['bow', 'By the bow, looking aft', -half, D.loa - 1.1, deck(D.loa - 1.1) + 0.02, 165],
  ].map(([id, label, t, s, yy, heading]) => ({ id, label, t: +t.toFixed(2), s: +s.toFixed(2), y: +yy.toFixed(2), heading }));
  const spec = { name: D.name, short: D.short || D.name, layout: D.layout, loa: D.loa, beam: D.beam, draft: D.draft, lwl: D.lwl, displacement: D.weight };

  function hull(K, C, sd) {
    const ss = [...range(0, L * 0.88, 0.18), ...range(L * 0.88, L, 0.06).slice(1)], t0 = sd * half;
    const side = (s, f) => [...US.map((u) => { const q = u * Math.PI / 2, b = s >= L ? 0 : w(s); return [f * b * mix(Math.sin(q), u, A.vee) + sd * A.asym * b * (1 - u), k(s) * mix(Math.cos(q), 1 - u, A.vee)]; }), ...VS.map((v) => [f * top(s, v), gun(s) * v]), ...(A.flange ? [[f * xe(s), gun(s) - 0.004], [f * xe(s), deck(s)]] : [])];
    const P = ss.map((s) => [...side(s, -1).reverse(), ...side(s, 1).slice(1)].map(([x, yy]) => V(t0 + x, yy, lean(s, yy))));
    K.grid(P, C.hull, { flip: false }); fan(K, C.hull, P[0], new THREE.Vector3(0, 0, 1));
    K.grid(ss.map((s) => [-1, -0.6, -0.2, 0.2, 0.6, 1].map((f) => V(...on(sd, s, f)))), C.deck, { walk: true, face: [0, 1, 0] });
    const g = A.grip ?? [A.rear - 0.25, A.front + 0.3]; K.grid(range(g[0], g[1], 0.2).map((s) => [-0.74, -0.3, 0.3, 0.74].map((f) => V(...on(sd, s, f, 0.003)))), C.grip, { walk: true, face: [0, 1, 0] });
    for (const [v0, v1, key = 'stripe', a = 0, b = 1] of A.stripes ?? [[0.7, 0.86]]) for (const f of [-1, 1]) {
      const q = ss.slice(0, -1).filter((s) => s >= a * L - 0.01 && s <= b * L + 0.01), at = (s, v) => { const e = q.length > 1 && (a > 0 || b < 1) ? Math.sin(Math.PI * clamp((s - q[0]) / (q.at(-1) - q[0]), 0, 1)) ** 0.5 : 1, vv = mix((v0 + v1) / 2, v, Math.max(0.02, e)); return [t0 + f * (top(s, vv) + 0.0025), gun(s) * vv, lean(s, gun(s) * vv)]; };
      K.band(q.map((s) => at(s, v0)), q.map((s) => at(s, v1)), C[key]);
    }
    for (const s of A.ports ?? [A.rear + 0.3, A.front + 0.5]) port(K, C, on(sd, s, 0, 0.004));
    K.rod([t0, 0.07, 0.004], [t0, 0.07, -0.012], 0.014, C.black, { seg: 8 });                                   // drain plug
  }

  function build(M) {
    const K = new Kit(), C = colours(D, M), col = D.colours || {};
    C.beam = col.beam == null ? C.alu : paint(`${D.id}-beam`, col.beam, 0.4);
    C.tramp = Object.assign(new THREE.MeshStandardMaterial({ color: col.tramp ?? 0x34373c, roughness: 0.95, side: THREE.DoubleSide, map: tex(32, 0.012, 0.012, (g, n) => { g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); g.fillStyle = '#8d8d8d'; g.fillRect(0, 0, n / 2, n / 2); g.fillRect(n / 2, n / 2, n / 2, n / 2); }) }), { name: `${D.id}-tramp` });
    for (const sd of [-1, 1]) hull(K, C, sd);

    // beams in their saddles on the decks, strapped and bolted down; the striker under the front one, the mast's step and ball on it
    const m = R.mast, secs = [oval(rb * 1.1, rb), oval(rb * 1.25, rb)];
    for (const [i, s] of [A.rear, A.front].entries()) {
      const a = rb * (i ? 1.25 : 1.1); loft(K, C.beam, [[-half - 0.075, y, s], [half + 0.075, y, s]], secs[i], [0, 0, 1], [0, 1, 0], { cap: false });
      for (const sd of [-1, 1]) {
        loft(K, C.black, [[sd * (half + 0.074), y, s], [sd * (half + 0.084), y, s]], secs[i], [0, 0, 1], [0, 1, 0], { k: [1.03, 0.94] });
        const d = deck(s), sy = y - rb * 0.5; pad(K, C.deck, sd * half - 0.105, sd * half + 0.105, s - a - 0.045, s + a + 0.045, d - 0.012, sy, 0.018);
        for (const o of [-0.062, 0.062]) {
          const t = sd * half + o, arc = range(-0.25, Math.PI + 0.25, 0.42).map((q) => [(a + 0.003) * Math.cos(q), (rb + 0.003) * Math.sin(q)]), pts = [[a + 0.03, sy - y + 0.002], [a + 0.006, sy - y + 0.002], ...arc, [-a - 0.006, sy - y + 0.002], [-a - 0.03, sy - y + 0.002]];
          K.band(pts.map(([ds, dy]) => [t - 0.013, y + dy, s + ds]), pts.map(([ds, dy]) => [t + 0.013, y + dy, s + ds]), C.steel);
          for (const e of [-1, 1]) K.rod([t, sy, s + e * (a + 0.019)], [t, sy + 0.009, s + e * (a + 0.019)], 0.007, C.steel, { seg: 6 });
        }
      }
    }
    const sk = y - rb - 0.17, f = A.front; K.rod([0, y - rb + 0.004, f], [0, sk, f], 0.012, C.beam, { seg: 8 }); K.rod([0, sk - 0.012, f], [0, sk + 0.01, f], 0.017, C.steel, { seg: 8 });
    for (const sd of [-1, 1]) { const e = [sd * (tin - 0.04), y - rb * 0.8, f]; K.rod(e, [0, sk, f], 0.0045, C.steel, { seg: 6 }); K.box(e[0] - 0.02, e[0] + 0.02, f - 0.014, f + 0.014, y - rb - 0.008, y - rb + 0.004, C.steel); }
    K.box(-0.055, 0.055, m - 0.042, m + 0.042, y + rb - 0.003, y + rb + 0.008, C.steel); K.rod([0, y + rb, m], [0, y + rb + 0.022, m], 0.009, C.steel, { seg: 6 }); ball(K, C.steel, [0, y + rb + 0.03, m], 0.016);

    // trampoline: its bolt ropes in tracks on the hulls (or laced to them), laced to the rear beam, with toe straps and a pocket for the halyard's tail
    const T = { sides: 'track', centre: false, straps: [0.3, 0.62], ...A.tramp }, q = range(s0, s1, 0.3), fs = T.centre ? [[-1, -0.012], [0.012, 1]] : [[-1, 1]];
    for (const [a, b] of fs) K.grid(q.map((s) => range(a, b, (b - a) / (T.centre ? 4 : 8)).map((f) => V(f * tin, ty(f * tin), s))), C.tramp, { walk: true, face: [0, 1, 0] });
    if (T.centre) { const n = range(s0 + 0.05, s1 - 0.05, 0.11); lace(K, C.sheet, n.map((s) => [-0.02, ty(0) + 0.004, s]), n.map((s) => [0.02, ty(0) + 0.004, s + 0.055]), 0.0025); K.quad([[-0.02, ty(0) - 0.004, s0], [0.02, ty(0) - 0.004, s0], [0.02, ty(0) - 0.004, s1], [-0.02, ty(0) - 0.004, s1]], C.tramp, { walk: true, face: [0, 1, 0] }); }
    const nr = range(-tin + 0.05, tin - 0.05, 0.1), ry = y - 0.006, rs = A.rear + rb * 1.1 + 0.012;
    K.rod([-tin, ry, rs], [tin, ry, rs], 0.004, C.steel, { seg: 5 }); K.rod([-tin, ty(tin), s0], [tin, ty(tin), s0], 0.007, C.tramp, { seg: 5 });
    lace(K, C.sheet, nr.map((t) => [t, ty(t) + 0.003, s0 + 0.012]), nr.map((t) => [t + 0.05, ry, rs]), 0.0025);
    for (const sd of [-1, 1]) {
      const n = range(s0, s1, 0.115), hullAt = (s) => [sd * (half - xe(s) * 0.9), deck(s) + A.crown * 0.19 + 0.014, s];
      K.rod([sd * tin, ty(tin), s0], [sd * tin, ty(tin), s1], 0.007, C.tramp, { seg: 5 });
      if (T.sides === 'lace') { lace(K, C.sheet, n.map((s) => [sd * (tin - 0.012), ty(tin) + 0.003, s]), n.map((s) => hullAt(s + 0.057)), 0.0025); K.pipe(range(s0, s1 + 0.06, 0.4).map(hullAt), 0.004, C.steel, { seg: 5 }); }
      else { const e = range(s0, s1, 0.3); K.band(e.map((s) => [sd * tin, ty(tin), s]), e.map(hullAt), C.tramp); K.pipe(e.map(hullAt), 0.007, C.alu, { seg: 5 }); }
    }
    for (const t0 of T.straps) for (const sd of [-1, 1]) {
      const t = sd * t0, e = [[s0 + 0.06, 0.004], [s0 + 0.16, 0.022], [s0 + 0.5, 0.05], [mid, 0.058], [s1 - 0.5, 0.05], [s1 - 0.16, 0.022], [s1 - 0.06, 0.004]];
      K.band(e.map(([s, h]) => [t - 0.024, ty(t) + h, s]), e.map(([s, h]) => [t + 0.024, ty(t) + h, s]), C.cover);
      for (const s of [s0 + 0.07, s1 - 0.07]) K.box(t - 0.04, t + 0.04, s - 0.05, s + 0.05, ty(t) + 0.001, ty(t) + 0.005, C.cover);
    }
    pad(K, C.cover, -0.5, -0.14, s1 - 0.36, s1 - 0.06, ty(0.3), ty(0.3) + 0.035, 0.014); K.box(-0.48, -0.16, s1 - 0.345, s1 - 0.335, ty(0.3) + 0.03, ty(0.3) + 0.04, C.black);
    for (const i of [0, 1, 2]) hoop(K, C.sheet, [-0.32, ty(0.3) + 0.045 + i * 0.011, s1 - 0.2], 0.075 - i * 0.004, 0.006, [0, 1, 0], 14, 4);

    // traveller: its track on the rear beam and the car with the mainsheet's lower blocks and cleat, which the simulator slides
    const W = S.sheeting || {}, tr = W.main?.track ?? 0.3, e = W.main?.ends[0] ?? [0, y + rb + 0.09, A.rear], by0 = y + rb;
    K.box(-tr - 0.09, tr + 0.09, e[2] - 0.013, e[2] + 0.013, by0 - 0.004, by0 + 0.012, C.black); for (const sd of [-1, 1]) K.box(sd * (tr + 0.075), sd * (tr + 0.1), e[2] - 0.018, e[2] + 0.018, by0, by0 + 0.024, C.steel);
    K.as('car_main', () => {
      pad(K, C.steel, -0.05, 0.05, e[2] - 0.024, e[2] + 0.024, by0 + 0.008, by0 + 0.032, 0.006); K.rod([0, by0 + 0.03, e[2]], [0, e[1] - 0.03, e[2]], 0.008, C.steel, { seg: 6 }); blk(K, C, [0, e[1], e[2]], 0.036, [1, 0, 0], 3);
      K.rod([0, e[1] - 0.02, e[2] + 0.02], [0, e[1] + 0.035, e[2] + 0.085], 0.006, C.steel, { seg: 5 }); cam(K, C, [0, e[1] + 0.03, e[2] + 0.09]);
    });

    // daggerboards in their trunks, centreboards under their cases, or skegs
    const kl = D.keel, kc = kl.centre, c = kl.chord, le = kc + c * 0.5;
    if (kl.kind === 'board') for (const [i, sd] of [-1, 1].entries()) {
      const t = sd * half, d = on(sd, kc)[1], head = kl.pivot ? k(kc) + 0.1 : kl.top ?? deck(kc) + 0.22;
      if (kl.pivot) { pad(K, C.deck, t - 0.03, t + 0.03, kc - c * 0.8, kc + c * 0.9, d - 0.01, d + 0.022, 0.01); K.box(t - 0.006, t + 0.006, kc - c * 0.6, kc + c * 0.7, d + 0.02, d + 0.024, C.black); K.rod([t, d + 0.03, kc - c * 0.6], [t, d + 0.02, kc - c * 0.8 - 0.2], 0.004, C.sheet, { seg: 4 }); cam(K, C, [t, d - 0.002, kc - c * 0.8 - 0.22]); }
      else { pad(K, C.black, t - 0.04, t + 0.04, kc - c * 0.5 - 0.035, kc + c * 0.5 + 0.035, d - 0.012, d + 0.014, 0.01); }
      K.as(`board${i}`, () => {
        foil(K, C.foil, kl.pivot ? [[head, le, c, 0.075], [-D.draft * 0.5, le - c * 0.1, c, 0.08], [-D.draft * 0.9, le - c * 0.28, c * 0.8, 0.085], [-D.draft, le - c * 0.5, c * 0.4, 0.09]] : [[head, le - c * 0.12, c * 0.76, 0.075], [head - 0.035, le, c, 0.07], [-0.05, le, c, 0.075], [-D.draft * 0.8, le - c * 0.03, c * 0.92, 0.085], [-D.draft * 0.95, le - c * 0.14, c * 0.68, 0.09], [-D.draft, le - c * 0.3, c * 0.36, 0.09]], { t });
        if (!kl.pivot) hoop(K, C.sheet, [t, head + 0.03, kc], 0.035, 0.005, [1, 0, 0], 8, 4);
      }, { at: [t, deck(kc), kc], top: +head.toFixed(3), tip: -D.draft });
    } else for (const sd of [-1, 1]) foil(K, C.hull, [[k(kc) + 0.07, kc + c * 0.72, c * 1.4, 0.07], [mix(k(kc), -D.draft, 0.6), kc + c * 0.5, c * 1.1, 0.055], [-D.draft + 0.015, kc + c * 0.3, c * 0.82, 0.045], [-D.draft, kc + c * 0.22, c * 0.7, 0.02]], { t: sd * half });

    // rudders: gudgeons on the transoms, kick-up castings on their pintles, blades, tiller arms; the bar between the arms and the long extension
    const r = D.rudder, bar = 0.62, by = y + 0.1, sp = +(r.s + r.chord * 0.5 + 0.005).toFixed(3), d0 = deck(0), gy = [0.14, d0 - 0.08], sb = sp + bar;
    for (const [i, sd] of [-1, 1].entries()) {
      const t = sd * half; for (const g of gy) K.box(t - 0.013, t + 0.013, sp - 0.011, 0.003, g - 0.006, g + 0.006, C.steel);
      K.as(`rudder${i}`, () => {
        const rc = r.chord, l = sp - 0.016;
        foil(K, C.foil, [[by + 0.01, l - 0.01, rc * 0.86, 0.1], [0.05, l, rc, 0.1], [-r.draft * 0.55, l - 0.012, rc * 0.96, 0.1], [-r.draft * 0.86, l - rc * 0.1, rc * 0.72, 0.1], [-r.draft * 0.97, l - rc * 0.24, rc * 0.44, 0.1], [-r.draft, l - rc * 0.36, rc * 0.22, 0.1]], { t });
        for (const o of [-1, 1]) { K.box(t + o * 0.0115, t + o * 0.02, sp - rc * 0.62, sp - 0.012, 0.13, d0 + 0.03, C.alu); K.box(t + o * 0.0115, t + o * 0.02, sp - rc * 0.8, sp - rc * 0.3, d0 + 0.03, by + 0.026, C.alu); } K.box(t - 0.02, t + 0.02, sp - 0.032, sp - 0.012, 0.13, d0 + 0.03, C.alu);
        for (const g of gy) K.box(t - 0.009, t + 0.009, sp - 0.02, sp + 0.009, g + 0.0065, g + 0.02, C.alu); K.rod([t, gy[0] - 0.03, sp], [t, gy[1] + 0.035, sp], 0.0045, C.steel, { seg: 6 });
        K.rod([t - 0.027, 0.24, sp - rc * 0.42], [t + 0.027, 0.24, sp - rc * 0.42], 0.009, C.steel, { seg: 8 }); K.rod([t - 0.025, by - 0.07, sp - rc * 0.7], [t + 0.025, by - 0.07, sp - rc * 0.7], 0.006, C.steel, { seg: 6 });
        K.rod([t, by, sp - rc * 0.8], [t, by, sb], 0.013, C.alu, { seg: 8 }); K.box(t - 0.018, t + 0.018, sb - 0.035, sb + 0.02, by - 0.018, by + 0.018, C.black);
        K.rod([t, by + 0.03, sp - rc * 0.5], [t, by + 0.017, sp + 0.3], 0.003, C.sheet, { seg: 4 }); K.box(t - 0.012, t + 0.012, sp + 0.28, sp + 0.33, by + 0.012, by + 0.024, C.black);                // the line that lets the blade kick up, and its cleat
      }, { at: [t, 0.2, sp] });
    }
    K.as('tillerbar', () => {
      const h = by + 0.034; K.rod([-half - 0.02, h, sb], [half + 0.02, h, sb], 0.012, C.alu, { seg: 8 }); for (const sd of [-1, 1]) { K.rod([sd * half, by, sb], [sd * half, h + 0.014, sb], 0.007, C.steel, { seg: 6 }); K.rod([sd * (half + 0.02), h, sb], [sd * (half + 0.03), h, sb], 0.013, C.black, { seg: 8 }); }
      const a = [-0.05, h + 0.03, sb], b = [-(tin - 0.12), ty(tin - 0.12) + 0.02, Math.min(sb + 2.1, s1 - 0.5)], u = (g) => a.map((v, i) => mix(v, b[i], g));
      K.rod([-0.05, h, sb], a, 0.011, C.black, { seg: 6 }); ball(K, C.black, a, 0.014, 6); K.rod(a, u(0.86), 0.0095, C.black, { seg: 6 }); K.rod(u(0.86), b, 0.012, C.cover, { seg: 6 }); ball(K, C.cover, b, 0.014, 6);
    }, { at: [0, by, sp], length: bar });

    catRig(K, C, { D, A, R, S, W, half, y, rb, deck, on, stn, tin, ty, s0, s1, xe });
    X.extra?.(K, C, { D, A, R, S });
    const out = K.build(); out.group.name = D.id; return { ...out, places: PLACES, spec };
  }
  return { PLACES, SAILING: S, SPEC: spec, build };
}
