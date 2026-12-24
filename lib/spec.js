// The sailing specification (what the simulator's physics runs on) from a boat's boat.js. No graphics here.
// The fields are those of src/sail/specs.js in the simulator's repository.

import { linesOf, sailingWeight, mix } from './shape.js';
import { keelboat } from './defaults.js';
import { catLines } from './catlines.js';

const r2 = (x) => +x.toFixed(2), P2 = (p) => p.map(r2);

/** Resistance / weight against Froude number, for boats that plane or surf. The keelboats that do neither use the simulator's own curve. */
export const PLANING = {
  dinghy: { fn: [0, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.8, 1, 1.5], rr: [0, 0.0003, 0.0009, 0.0022, 0.0048, 0.0095, 0.019, 0.034, 0.048, 0.056, 0.06, 0.064, 0.066, 0.075] },
  skiff: { fn: [0, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.8, 1, 1.5], rr: [0, 0.0003, 0.0009, 0.0022, 0.0048, 0.0095, 0.018, 0.03, 0.04, 0.045, 0.046, 0.044, 0.043, 0.05] },
  sport: { fn: [0, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.8, 1, 1.5], rr: [0, 0.0003, 0.0009, 0.0024, 0.0055, 0.0112, 0.023, 0.038, 0.048, 0.055, 0.061, 0.07, 0.078, 0.1] },
  surfer: { fn: [0, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.8, 1, 1.5], rr: [0, 0.0003, 0.0009, 0.0024, 0.0055, 0.0115, 0.0245, 0.044, 0.062, 0.076, 0.086, 0.105, 0.12, 0.15] },
  tub: { fn: [0, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.8, 1.5], rr: [0, 0.0006, 0.0018, 0.0045, 0.0105, 0.022, 0.044, 0.075, 0.1, 0.115, 0.125, 0.14, 0.2] },
  slim: { fn: [0, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.8, 1, 1.5, 2], rr: [0, 0.0003, 0.0008, 0.0018, 0.0036, 0.0064, 0.0115, 0.018, 0.023, 0.026, 0.027, 0.027, 0.026, 0.024, 0.023] },   // a trimaran's middle hull and one float
};

/** Where the rig stands: the mast, the forestay's foot, the gooseneck, the masthead, from I, J, P and E. */
export function rigOf(D, L) {
  const R = D.rig, tack = R.tack ?? D.loa - 0.12, mast = R.mast ?? tack - R.J, d = L.sheer(mast), y0 = L.sheer(Math.min(tack, D.loa));
  const hounds = d + R.I, neck = R.boom ?? hounds - R.P - (R.short ?? 0.15), top = neck + R.P, rake = R.rake ?? 0.02 * R.P;
  return { ...R, tack, mast, hounds, neck, top, rake, y0, headS: mast - rake, clewS: mast - R.E, at: (y) => mast - (rake * (y - neck)) / R.P };
}

/** Triangle of a headsail lp x J on the forestay. */
function headsail(D, R, h) {
  const J = R.J, foot = (h.lp ?? 1) * J, y0 = h.tackY ?? R.y0 + 0.2, top = h.headY ?? R.hounds - 0.3, tack = h.tackS ?? R.tack - 0.05;
  const f = (top - y0) / (R.hounds - R.y0), head = [top, mix(tack, R.mast + 0.05, f)];
  const luff = Math.hypot(head[0] - y0, head[1] - tack), clew = h.clew ?? [y0 + (h.high ?? 0.3), tack - foot * 1.03];
  return { id: h.id, name: h.name, kind: h.kind, area: r2(h.area ?? 0.5 * luff * foot), tack: P2([y0, tack]), head: P2(head), clew: P2(clew) };
}

/** A symmetric spinnaker on a pole, of the size ORC takes when none is measured. */
function chute(D, R, h) {
  const len = h.pole ?? R.J, luff = 0.95 * Math.hypot(R.I, R.J), foot = h.foot ?? 1.8 * R.J, area = h.area ?? (0.83 * luff * (4 * foot + foot)) / 6 * 1.2, y = R.y0 + 0.75;
  return { id: 'symmetric', name: 'Symmetric spinnaker', kind: 'symmetric', area: r2(area), tack: P2([y, R.mast + len]), head: P2([R.hounds + 0.05, R.mast + 0.1]), clew: P2([y, R.mast + len - foot]), foot: r2(foot), pole: { len: r2(len), s: r2(R.mast + 0.08), max: h.max ?? 75 } };
}

/** An asymmetric spinnaker or a reacher off a bowsprit or the stem. */
function flying(D, R, h) {
  const tack = h.tackS ?? D.loa + (D.sprit ?? 0), y = h.tackY ?? R.y0 + 0.15, top = h.headY ?? R.hounds + 0.05, foot = h.foot ?? (tack - R.clewS) * (h.kind === 'spinnaker' ? 0.92 : 0.8);
  return { id: h.id, name: h.name, kind: h.kind, area: r2(h.area), tack: P2([y, tack]), head: P2([top, R.mast + 0.08]), clew: P2(h.clew ?? [y + 0.5, tack - foot]) };
}

const SAILS = { symmetric: chute, spinnaker: flying, gennaker: flying, code0: flying, jib: headsail, genoa: headsail };

export function sailingOf(D0) {
  const D = D0.type === 'cat' ? catLines(D0) : keelboat(D0), cat = D.cat, L = cat ? null : linesOf(D), R = cat ? rigCat(D) : rigOf(D, L), W = sailingWeight(D), deck = cat ? cat.deck : L.H.deck, K = D.keel;
  const F = D.fit || {}, m = D.main || {}, T = D.type === 'keelboat' && !D.amas;
  const S = {
    name: D.name, loa: D.loa, displacement: Math.round(W),
    weighed: D.weighed || `as published, with a crew of ${D.crew.n} (${D.crew.n * D.crew.kg} kg)`,
    crewIn: D.crew,
    ...(D.phrf ? { phrf: D.phrf } : {}),                          // her handicap, for races between boats of different kinds; the physics does not use it
    ...(cat ? {} : { mono: true }), lwl: D.lwl,
    hull: cat ? { c: cat.c, wl: cat.wl, yk: cat.yk, deck } : L.H,
    ...(D.unballasted ? { unballasted: true } : {}),
    kg: D.kg ?? r2(centre(D, L)),
    keel: { kind: K.kind || 'fixed', draft: D.draft, ...(K.up != null ? { draftUp: K.up } : {}), chord: K.chord, s: r2(K.centre), ...(K.plate ? { plate: K.plate } : {}) },
    rudder: { draft: D.rudder.draft, chord: D.rudder.chord, s: D.rudder.s, ...(D.wheels ? {} : { tiller: true }), ...(D.rudder.twin ? { twin: D.rudder.twin } : {}) },
    main: { area: r2(m.area ?? 0.5 * R.P * R.E * (m.roach ?? 1.08)), neck: P2(m.neck ?? [R.neck, R.mast - 0.06]), clew: P2(m.clew ?? [R.neck + (m.rise ?? 0), R.clewS]), head: P2(m.head ?? [R.top, R.headS - 0.06]), boomMax: m.boomMax ?? 80, ...Object.fromEntries(['battens', 'pivot', 'throat', 'mast'].filter((k) => m[k] != null).map((k) => [k, m[k]])) },
    headsails: (D.sails || []).map((h) => SAILS[h.kind](D, R, h)),
    windage: D.windage || { front: r2(D.beam * deck * 1.03), side: r2(D.loa * deck * 1.03), y: r2(0.72 * deck) },
    engine: D.engine || { n: 1, kw: T ? 4.5 : 0.6, sep: 0 },
    ...Object.fromEntries(['rail', 'trapeze', 'heel', 'mastArea', 'poleMax', 'wet'].filter((k) => D[k] != null).map((k) => [k, D[k]])),
    ...(D.dinghy || cat ? { lamps: false } : {}),                 // no navigation lights
    ...(D.tuning ? D.tuning : {}),
  };
  if (D.residuary) { const [name, k = 1] = [D.residuary].flat(), C = PLANING[name]; S.residuary = { fn: C.fn, rr: C.rr.map((r) => +(r * k).toFixed(5)) }; }                                              // a curve by name, or [name, how much of it]
  if (!cat) S.fit = { traveller: P2([0, F.sheetY ?? 0.5, F.sheetS ?? 0.4]), track: F.track ?? 0.3, lead: r2(F.lead ?? L.De(R.mast - 0.8) - 0.12), leadAft: r2(F.leadAft ?? (D.cockpit ? D.cockpit.fwd - 0.2 : 0.5)), shroud: P2([F.shroudT ?? L.De(R.mast) - 0.1, deck + 1.4, R.mast - 0.15]), roll: r2(F.roll ?? 0.4 * (D.hullBeam ?? D.beam)), below: D.trunk ? P2([0.1, D.cockpit.fwd]) : [-1, 0], ...(D.wheels ? {} : { tiller: P2([D.tiller.y, D.tiller.length]) }), dials: P2(F.dials ?? (D.trunk ? [D.trunk.dials ?? 0.55, L.sheer(D.cockpit.fwd) + 0.15, D.cockpit.fwd - 0.02] : [0, R.neck - 0.35, R.mast - 0.1])) };
  if (D.sheeting !== null) S.sheeting = D.sheeting || sheets(D, L, R, S);
  return JSON.parse(JSON.stringify(S));
}

/** Height of the centre of gravity: the ballast in the keel, and the rest of her about half way up her sides. */
function centre(D, L) {
  const W = sailingWeight(D), b = D.ballast || 0, y = D.keel.ballastY ?? -(L.Tc + 0.55 * (D.draft - L.Tc));
  return (b * y + (W - b) * 0.52 * L.H.deck) / W;
}

/** A beach cat's rig stands on her front beam. */
export function rigCat(D) { const R = D.rig, top = R.boom + R.P; return { ...R, hounds: R.hounds, neck: R.boom, top, rake: R.rake ?? 0.35, headS: R.mast - (R.rake ?? 0.35), clewS: R.mast - R.E, y0: R.y0 ?? 0.5, at: (y) => R.mast - ((R.rake ?? 0.35) * (y - R.boom)) / R.P }; }

/** Where the sheets lead: to cars on the side decks and winches by the cockpit. */
function sheets(D, L, R, S) {
  const c = D.cockpit, out = { main: { block: r2(D.boomBlock ?? 0.95), drop: D.dinghy || !L ? 0.06 : 0.1, ends: D.sheetEnds || [S.fit ? S.fit.traveller : [0, D.cat.beamY + 0.08, D.cat.rear]], track: D.fit?.track ?? 0.3 } };
  if (!L) { for (const h of S.headsails) out[h.id] = h.kind === 'jib' ? { car: [0.42, D.cat.beamY + 0.06, D.cat.front - 0.3], stbd: [] } : { car: [D.cat.c, D.cat.deck + 0.08, D.cat.rear + 0.25], stbd: [] }; return out; }
  if (D.dinghy) { for (const h of S.headsails) { const jib = h.kind === 'jib', s = r2(jib ? h.clew[1] + 0.12 : 0.45), t = r2(jib ? Math.min(L.De(s) - 0.08, D.jibLead ?? 9) : L.De(s) - 0.06); out[h.id] = { car: [t, r2(L.deckY(s, t) + 0.05), s], stbd: [] }; } return out; }
  const winch = D.winch || [r2((c.half ?? 0.8) + 0.1), r2(c.coaming + 0.1), r2(mix(c.aft, c.fwd, 0.62))];
  for (const h of S.headsails) {
    if (h.kind === 'jib' || h.kind === 'genoa') { const s = r2(Math.max(winch[2] + 0.35, h.clew[1] + 0.3)), t = r2(Math.min(L.De(s) - 0.14, D.fit?.carT ?? (h.kind === 'jib' && D.trunk ? D.trunk.half + 0.14 : 9))); out[h.id] = { car: [t, r2(L.deckY(s, t) + 0.06), s], stbd: [winch], ...(D.trunk && !Object.values(out).some((q) => q.fitted) ? { fitted: true } : {}) }; }      // the first has the model's own cars (fittings.js)
    else { const s = r2(L.aft + 0.35), t = r2(L.De(s) - 0.1); out[h.id] = { car: [t, r2(L.sheer(s) + 0.08), s], stbd: [winch] }; }
  }
  return out;
}
