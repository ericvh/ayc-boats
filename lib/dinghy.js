// Dinghies: the moulded deck and cockpit of a boat sailed from her floor, and the gear in it.
//
// A boat with `dinghy: true` is built here instead of by deck.js and fittings.js (a small trimaran's middle hull too). Three kinds:
//   board  a deck all over with a small well to put the feet in (Laser, Sunfish)
//   tanks  an open cockpit between two side tanks, a foredeck, a case on the centreline (FJ, 420, Vanguard 15)
//   pram   no deck at all: the inside of the hull, a frame across it, a thwart for the mast (Optimist)
// The cockpit's size is `cockpit` in boat.js, as for a keelboat: aft, fwd, well (half-width of the floor), sole, open.
// `keel.box` [aft, fwd, height] is the case, `straps` the hiking straps' distances off the centreline, `thwarts` and `thwartY` a pram's mast thwart.
//
// Keys of `tub` in boat.js (her moulding), all optional:
//   kind     'board', 'tanks' or 'pram'. Default: from how wide the floor is against the deck.
//   step     'floor' or 'deck': where the mast stands. Default: 'floor' in a pram, and with tanks when the mast is at the foredeck's edge or aft of it.
//   fore     where the foredeck ends, m from the stern. Default: cockpit.fwd, or 0.12 m aft of a mast stepped on deck.
//   cuddy    with tanks: how far the cockpit runs on under the foredeck to the bow tank's bulkhead. Default 0.55 with a mast on the floor, else 0.
//   lean     how far the well's sides lean outboard at the top. Default 0.03 (0.015 for a board boat).
//   roll     radius of the rolled edge where the side meets the tank top. Default 0.045 with tanks, 0.02 otherwise.
//   tankMin  least width of a tank top or side deck, where the hull narrows. Default 0.17 with tanks, 0.11 otherwise.
//   grip     nonskid: 'floor', 'seats', 'all' (both, the default), 'deck' (those and the decks across her) or 'none'.
//   frame    a pram's midship frame, m from the stern. Default: just aft of the case.
//   skin     a pram's thickness of side. Default 0.012.
//   stripe   how many sixths of the decks' width, fore and aft of the well, are painted in the stripe's colour down the middle. Default 0.
//   corner   radius of the well's corners, seen from above. Default 0.06 (0 for a trimaran's middle hull, which is also left its plain nonskid).
//   gate     true: the mast stands in a slot cut into the foredeck from its after edge (a mast stepped on the floor ahead of that edge). Default off.
// Keys of `kit` in boat.js (her gear), all optional; `false` leaves a thing off:
//   thwart     where a thwart crosses the tanks. Default: where the mainsheet ends, in a boat with tanks and a closed transom.
//   bar        true: the thwart is an aluminium bar between the tanks (a Club 420's traveller bar). Default off.
//   sheetCam   false: the mainsheet's block stands on its spring alone, without the swivel base and jammer. Default: those, on a thwart or post.
//   jib        how the jib's sheet is led: 'track' (a fairlead on a track and a cam cleat inboard, the default), 'lead' (a bullseye fairlead
//              and a cam cleat on the tank), 'ratchet' (a ratchet block on a spring, on a car on a track, and no cleat).
//   traveller  { s, t, cleat, wire }: a rope across the stern through two fairleads, its tail to a cleat (cleat: m from the stern), or between two eye straps; wire: true for a wire bridle. Default: board boats.
//   grab       grab rails on the foredeck beside the board. Default: a board boat with an unstayed mast.
//   splash     [apex s, end s, end t]: a V of coaming ahead of the cockpit. Default: a lateen rig.
//   cubby      a locker let into the after end of the well. Default: a lateen rig.
//   bags       three air bags. Default: a pram.
//   bailers    [[t, s], ...] self-bailers in the floor. Default: two aft of the case with tanks, one at the after end of a well.
//   flaps      drain flaps in a closed transom. Default: with tanks.
//   ports      [[side, s], ...] inspection ports in the tanks' sides (side -1 or 1). Default: one a side.
//   pole       a spinnaker pole stowed on the floor, and her bags under the foredeck. Default: when she has a symmetric spinnaker.
//   trapeze    true, or { y, wire }: trapeze handles y above the deck (0.95) on wires from the hounds (wire: false if the rig draws them). Default: off.
//   dagger     true when the board of a boat with tanks lifts straight out: no bolt through the case or lines to haul it, a shock cord round it instead. Default: off.
//   controls   how many control lines come aft from the mast to cleats. Default 2 (none with a lateen or sprit rig).
//   extension  false: no tiller extension.
//   endSheet   false: no after block on the boom's end and no part of the sheet down to the traveller. Default: drawn where there is a traveller or bridle.

import { tex } from 'boats/materials.js';
import { V, UP, THREE, cleat, wire, spar, clamp, mix, range } from './parts.js';
import { half } from './hull.js';

let skid;
/** Moulded nonskid: rows of raised dimples, a colour and bump map for the boat's nonskid paint. UVs are in metres. */
const dimples = () => (skid ||= tex(128, 0.06, 0.06, (g, n) => { g.fillStyle = '#d9d9d9'; g.fillRect(0, 0, n, n); g.fillStyle = '#fff'; const w = n / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc((i + 0.5 + (j % 2) * 0.5) * w, (j + 0.5) * w, w * 0.3, 0, Math.PI * 2); g.fill(); } }));

const Y3 = new THREE.Vector3(0, 1, 0), Z3 = new THREE.Vector3(0, 0, 1), add = (p, d, k = 1) => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k];
const turn = (g, from, n, p) => g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(from, V(...n).normalize())).translate(p[0], p[1], -p[2]);
/** A ring about the axis n. */
const ring = (K, mat, p, n, R, r = 0.004, seg = 14) => K.add(turn(new THREE.TorusGeometry(R, r, 5, seg), Z3, n, p), mat);
/** A sausage from a to b. */
const capsule = (K, mat, a, b, r, seg = 12) => K.add(turn(new THREE.CapsuleGeometry(r, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), 4, seg), Y3, add(b, a, -1), add(a, add(b, a, -1), 0.5)), mat);
const rope = (K, mat, pts, r = 0.003) => K.pipe(pts, r, mat, { seg: 5 });

/** Both sides of a surface lofted through rows of [t, y, s] (starboard's half), cut into runs of columns [from, to, material, walk]. */
function loft(K, rows, runs) {
  for (const sd of [-1, 1]) for (const [a, b, mat, walk] of runs) if (mat && b > a) K.grid(rows.map((r) => r.slice(a, b + 1).map(([t, y, s]) => V(sd * t, y, s))), mat, { flip: sd > 0, ...(walk ? { walk: true } : {}) });
}

/** What the rest of the boat is built to: G.tub, and G.foot, the height the mast stands at. Called by makeBoat before anything is built. */
export function dinghyLayout(D, L, G, R) {
  const c = D.cockpit, T = D.tub || {}, m = mix(c.aft, c.fwd, 0.5), kind = T.kind ?? (c.well > L.De(m) - 0.1 ? 'pram' : c.well < 0.55 * L.De(m) ? 'board' : 'tanks');
  const tanks = kind === 'tanks', step = T.step ?? (kind === 'pram' || (tanks && R.mast < c.fwd + 0.15) ? 'floor' : 'deck'), fl = c.sole;
  const f = T.fore ?? (tanks && step === 'deck' ? Math.min(c.fwd, R.mast - 0.12) : c.fwd), a = c.open || kind === 'pram' ? 0 : c.aft, bulk = f + (tanks ? T.cuddy ?? (step === 'floor' ? 0.55 : 0) : 0);
  const lean = T.lean ?? (tanks ? 0.03 : 0.015), roll = T.roll ?? (tanks ? 0.045 : 0.02), skin = T.skin ?? 0.012;
  const rc = T.corner ?? (kind === 'pram' || D.amas ? 0 : 0.06), round = (s) => Math.max(0, ...[a > 0.02 ? a : -9, bulk].map((e) => { const u = rc - Math.abs(s - e); return u > 0 ? rc - Math.sqrt(rc * rc - u * u) : 0; }));      // the well's corners, seen from above
  const win = (s) => Math.max(0.05, Math.min(c.well, L.De(s) - 0.02 - (T.tankMin ?? (tanks ? 0.17 : 0.11)) - lean - roll, L.hb(s, fl + 0.04) - 0.03) - round(s)), wtop = (s) => win(s) + lean * clamp((s - a) / 0.3 + (c.open ? 0 : 1), 0, 1) + roll;
  const floor = kind === 'pram' ? (s) => Math.max(fl, ...[-0.09, 0, 0.09].map((d) => L.keelLine(clamp(s + d, 0, L.loa)) + skin)) : () => fl,      // a pram's floor is her bottom, kept clear of it where it turns up to the transoms
  side = (s, y) => Math.max(0.01, half(L, s, y) - skin);
  const k = D.keel, le = k.le ?? k.centre + k.chord * 0.55, slot = [le - k.chord - 0.012, le + 0.012], b0 = k.box || (tanks ? [slot[0] - 0.1, slot[1] + 0.1, fl + 0.28] : null), box = b0 && step === 'floor' && tanks ? [b0[0], Math.min(b0[1], R.mast - 0.12), b0[2]] : b0;
  const frame = kind === 'pram' ? T.frame ?? (box ? box[0] - 0.02 : m) : null, deck = (s, t = 0) => L.deckY(s, t);
  const foot = step === 'floor' ? floor(R.mast) + 0.03 : R.free || R.kind ? deck(R.mast) - 0.03 : deck(R.mast) + (tanks ? 0.012 : 0);
  const X = D.kit || {}, ms = D.fit?.sheetS, th = X.thwart ?? (tanks && !c.open && ms > a + 0.4 && ms < f ? ms : null), tr = X.traveller ?? (kind === 'board' && !c.open && (R.kind === 'lateen' ? { s: 0.22, t: 0.33 } : { s: 0.07, cleat: a - 0.1 })), thwart = th ? (X.bar ? [th - 0.024, th + 0.024, (D.fit.sheetY ?? fl + 0.3) - 0.075] : [th - 0.12, box && box[0] - th < 0.2 && box[0] > th ? box[0] : th + 0.09, (D.fit.sheetY ?? fl + 0.3) - 0.075]) : null;
  G.tub = { kind, tanks, step, a, f, bulk, rc, fl, lean, roll, skin, win, wtop, floor, side, slot, box, frame, deck, thwart, tr, T, X, grip: T.grip ?? 'all' }; G.foot = foot;
  return G.tub;
}

/** Her places, put where there is something to stand on, and a few more that only a dinghy has. */
export function dinghyPlaces(P, D, L, G) {
  const Q = G.tub, c = D.cockpit, at = (id) => P.find((p) => p.id === id), set = (id, t, s, y) => { const p = at(id); if (p) Object.assign(p, { t: +t.toFixed(2), s: +s.toFixed(2), y: +y.toFixed(2) }); };
  if (!Q) { const h = at('helm'), t = Math.min(h.t, L.De(h.s) - 0.14); return set('helm', t, h.s, L.deckY(h.s, t)); }      // a small trimaran: on the side deck, not beyond it
  const clear = (s) => !(Q.box && s > Q.box[0] - 0.15 && s < Q.box[1] + 0.1) && !(Q.thwart && s > Q.thwart[0] - 0.2 && s < Q.thwart[1] + 0.2) && Math.abs(s - (D.fit?.sheetS ?? -9)) > 0.2;
  const ck = at('cockpit'); let s = ck.s; for (const d of [0, -0.2, 0.2, -0.4, 0.4, -0.6]) if (clear(ck.s + d)) { s = ck.s + d; break; }
  set('cockpit', Q.kind === 'board' || clear(s) ? (D.straps?.includes(0) ? 0.12 : 0) : 0.26, s, Q.floor(s));
  if (Q.kind === 'pram') {
    const h = at('helm'), w = (s) => Q.side(s, Q.fl + 0.1) - 0.17; set('helm', w(h.s), h.s, Q.floor(h.s));
    set('sidedeck', -w(Q.frame - 0.35), Q.frame - 0.35, Q.fl); at('sidedeck').label = 'By the midship frame';
    const b = Q.box ? Q.box[1] + 0.12 : Q.frame + 0.5; set('foredeck', 0.22, mix(Q.frame, b, 0.5), Q.fl); at('foredeck').label = 'Beside the daggerboard case';
    set('stem', 0, b + 0.02, Q.floor(b)); at('stem').label = 'Forward, looking aft';
  } else {
    const h = at('helm'), t = mix(Q.wtop(h.s), L.De(h.s) - 0.05, 0.5); set('helm', t, h.s, Q.deck(h.s, t));
    if (Q.tanks && D.crew?.n > 1) { const s = mix(h.s, Q.f, 0.62), u = mix(Q.wtop(s), L.De(s), 0.5); P.splice(2, 0, { id: 'crew', label: 'Crew, on the port tank', t: -+u.toFixed(2), s: +s.toFixed(2), y: +Q.deck(s, u).toFixed(2), heading: 0 }); }
    if (Q.tanks) P.push({ id: 'transom', label: 'By the transom, looking forward', t: 0.2, s: +(Q.a + 0.3).toFixed(2), y: Q.fl, heading: 0 });
  }
}

/** Deck, cockpit and gear. Called by makeBoat for a boat with `dinghy: true`, after her hull and rig. */
export function dinghyGear(K, C, B) {
  const Q = B.G.tub;
  if (!Q) return;
  if (!C.grip.map && !B.D.amas) { C.grip.map = C.grip.bumpMap = dimples(); C.grip.bumpScale = 0.8; }
  shell(K, C, B);
  if (Q.kind === 'pram') pramGear(K, C, B); else wellGear(K, C, B);
  if (Q.box) trunk(K, C, B);
  mainsheet(K, C, B); straps(K, C, B); extension(K, C, B); endSheet(K, C, B);
}

// ------------------------------------------------------------------------------------------ small pieces

/** A block: cheeks, axle and a shackle. ax: the way its axle lies. */
const blk = (K, C, p, r = 0.022, ax = [1, 0, 0]) => { K.rod(add(p, ax, -0.009), add(p, ax, 0.009), r, C.black, { seg: 12 }); K.rod(add(p, ax, -0.012), add(p, ax, 0.012), r * 0.42, C.steel, { seg: 8 }); };
/** A cam cleat on a level place: base, two jaws and a wire fairlead. The line runs along the boat, or across her. */
function cam(K, C, [t, y, s], across) {
  const e = (a, b, h) => (across ? [t + b, y + h, s + a] : [t + a, y + h, s + b]), [w, l] = across ? [0.062, 0.042] : [0.042, 0.062];
  K.box(t - w / 2, t + w / 2, s - l / 2, s + l / 2, y, y + 0.008, C.black);
  for (const k of [-1, 1]) K.rod(e(k * 0.0115, 0.004, 0.008), e(k * 0.0115, 0.004, 0.027), 0.0105, C.black, { seg: 8, r2: 0.008 });
  ring(K, C.steel, e(0, 0.026, 0.008), across ? [1, 0, 0] : [0, 0, 1], 0.015, 0.002, 8);
}
/** An eye strap, or a bullseye fairlead lying on a pad. */
const eye = (K, C, p, n = [1, 0, 0], R = 0.011) => ring(K, C.steel, p, n, R, 0.003, 8);
const lead = (K, C, [t, y, s], n = [0, 0, 1]) => { K.rod([t, y, s], [t, y + 0.006, s], 0.02, C.black, { seg: 10 }); ring(K, C.black, [t, y + 0.016, s], n, 0.011, 0.005, 10); };
/** An inspection port: a ring and its lid, on a surface facing n. */
const port = (K, C, p, n, R = 0.062) => { K.rod(add(p, n, -0.004), add(p, n, 0.007), R, C.black, { seg: 18 }); K.rod(add(p, n, 0.007), add(p, n, 0.011), R * 0.8, C.deck, { seg: 18 }); K.rod(add(p, n, 0.011), add(p, n, 0.017), R * 0.2, C.black, { seg: 6 }); };
/** A block standing on a spring, on an eye strap: its sheave's middle at y1. */
function standup(K, C, [t, y, s], y1, r = 0.03) {
  K.box(t - 0.028, t + 0.028, s - 0.009, s + 0.009, y, y + 0.004, C.steel); eye(K, C, [t, y + 0.004, s], [0, 0, 1], 0.012);
  const c = Math.max(y1, y + r + 0.02), n = Math.round((c - r - y - 0.012) / 0.011);
  for (let i = 0; i < n; i++) ring(K, C.steel, [t, y + 0.012 + i * 0.011, s], [0, 1, 0], mix(0.017, 0.011, i / Math.max(1, n - 1)), 0.0028, 8);
  blk(K, C, [t, c, s], r); K.box(t - 0.013, t + 0.013, s - 0.004, s + 0.004, c - r - 0.012, c + r * 0.3, C.steel);
  return c;
}
/** Webbing along the boat through [t, y, s], padded, with a plate at each end. */
function webbing(K, C, mat, pts, w = 0.05, th = 0.01) {
  const h = w / 2; K.grid(pts.map(([t, y, s]) => [[-h, th], [h, th], [h, 0], [-h, 0], [-h, th]].map(([a, b]) => V(t + a, y + b, s))), mat);
  for (const [t, y, s] of [pts[0], pts.at(-1)]) K.box(t - h - 0.008, t + h + 0.008, s - 0.018, s + 0.018, y - 0.008, y + 0.013, C.steel);
}
/** A few turns of rope lying on something. */
const coil = (K, mat, [t, y, s], R = 0.1, n = 4, r = 0.004) => { for (let i = 0; i < n; i++) ring(K, mat, [t + 0.012 * Math.sin(i * 2.4), y + r + i * r * 1.6, s + 0.012 * Math.cos(i * 2.4)], [0.06 * Math.sin(i * 2), 1, 0.06 * Math.cos(i * 1.7)], R - 0.007 * (i % 2), r, 18); };
/** A stainless self-bailer let into the floor, or a plain drain. */
const bailer = (K, C, t, y, s, steel) => { if (steel) { K.box(t - 0.046, t + 0.046, s - 0.088, s + 0.088, y - 0.004, y + 0.006, C.steel); K.box(t - 0.028, t + 0.028, s - 0.06, s + 0.045, y + 0.006, y + 0.009, C.black); K.rod([t, y + 0.008, s + 0.05], [t, y + 0.03, s + 0.005], 0.005, C.steel, { seg: 6 }); } else { K.rod([t, y - 0.004, s], [t, y + 0.004, s], 0.034, C.black, { seg: 14 }); ring(K, C.steel, [t, y + 0.004, s], [0, 1, 0], 0.03, 0.003, 14); } };

// ------------------------------------------------------------------------------------------ what every dinghy has

/** The case of a centreboard or daggerboard: its sides, its cap with the slot and gasket, the bolt the board turns on. */
function trunk(K, C, { D, G }) {
  const Q = G.tub, [a, b, h] = Q.box, y0 = Q.floor(a), wb = 0.05, wt = 0.034, g = 0.012, s0 = Math.max(a + 0.03, Q.slot[0] - (Q.tanks ? 0.25 : 0)), s1 = Math.min(b - 0.03, Q.slot[1] + (Q.tanks ? 0.12 : 0));
  for (const sd of [-1, 1]) {
    K.band([a, b].map((s) => [sd * wb, y0, s]), [a, b].map((s) => [sd * wt, h, s]), C.deck);
    K.band([s0, s1].map((s) => [sd * g, h, s]), [s0, s1].map((s) => [sd * (wt + 0.006), h, s]), C.deck, UP);
    K.box(sd * (g - 0.002), sd * (g + 0.007), s0, s1, h - 0.002, h + 0.004, C.black);                                             // the gasket's lips
    K.box(sd * wt, sd * (wt + 0.008), a, b, h - 0.024, h - 0.003, C.deck);                                                       // the cap's edge
    if (Q.tanks && D.keel.up != null && !Q.X.dagger) K.rod([sd * 0.03, y0 + 0.07, Q.slot[1] - 0.07], [sd * (wb + 0.006), y0 + 0.07, Q.slot[1] - 0.07], 0.012, C.steel, { seg: 8 });
  }
  for (const [u, v] of [[a, s0], [s1, b]]) K.quad([[-wt - 0.006, h, u], [wt + 0.006, h, u], [wt + 0.006, h, v], [-wt - 0.006, h, v]], C.deck, UP);
  for (const s of [a, b]) K.quad([[-wb, y0, s], [wb, y0, s], [wt, h, s], [-wt, h, s]], C.deck);
  K.quad([[-g, h - 0.03, s0], [g, h - 0.03, s0], [g, h - 0.03, s1], [-g, h - 0.03, s1]], C.black, UP);
  if (Q.tanks && D.keel.up != null && !Q.X.dagger && s0 - a > 0.12) { cam(K, C, [0, h, s0 - 0.07]); rope(K, C.red, [[0, h - 0.02, s0 + 0.05], [0, h + 0.018, s0 - 0.07], [0.02, h + 0.012, s0 - 0.11], [wt + 0.02, y0 + 0.012, a + 0.02]], 0.003); }
}

/** Where the mainsheet comes down: a ratchet block on a spring, on the thwart with a jammer, or on a post of its own. */
function mainsheet(K, C, { D, G, S }) {
  const Q = G.tub, [t, y, s] = S.sheeting?.main?.ends?.[0] ?? S.fit.traveller, T = Q.thwart, on = T && s > T[0] && s < T[1], base = on ? T[2] : Q.kind === 'board' && (s < Q.a || s > Q.f) ? Q.deck(s) : Q.floor(s);
  let y0 = base;
  if (y - base > 0.17) { y0 = y - 0.1; K.grid([[0.07, 0.11, base], [0.04, 0.06, y0]].map(([w, l, h]) => [[-w, -l], [w, -l], [w, l], [-w, l], [-w, -l]].map(([u, v]) => V(t + u, h, s + v))), C.deck); K.box(t - 0.04, t + 0.04, s - 0.06, s + 0.06, y0 - 0.004, y0, C.deck); }      // a post
  if ((on || y0 > base) && Q.X.sheetCam !== false) {      // a swivel base: the block on its spring, and an arm aft with the cleat
    K.rod([t, y0, s], [t, y0 + 0.008, s], 0.042, C.steel, { seg: 16 }); standup(K, C, [t, y0 + 0.008, s], y);
    K.rod([t, y0 + 0.01, s - 0.03], [t, y0 + 0.04, s - 0.105], 0.007, C.steel, { seg: 6 }); cam(K, C, [t, y0 + 0.04, s - 0.11]);
  } else standup(K, C, [t, y0, s], y);
  { const cs = clamp(s - 0.3, Q.a + 0.2, Q.f - 0.2), ct = Math.min(0.2, Q.win?.(cs) - 0.1 || 0.2); coil(K, C.sheet, [Q.kind === 'pram' ? 0.26 : ct, Q.floor(cs), cs], 0.085, 4, 0.0045); }      // the sheet's tail
  if (Q.kind === 'pram') { eye(K, C, [0, Q.fl + 0.003, s - 0.108], [0, 0, 1]); blk(K, C, [0, Q.fl + 0.035, s - 0.108], 0.02); }      // the second block the class has on the floor
}

/** A sheet that goes to a traveller or bridle at the stern first: its after block on the boom's end, the part under the boom to the block the simulator hangs the sheet from, and, put away, the part down to the traveller. */
function endSheet(K, C, { D, G, R, S }) {
  const tr = G.tub.tr, M = S.main; if (!tr || !D.tiller || R.kind || G.tub.X.endSheet === false) return;
  const piv = M.neck[1], yb = (s) => mix(M.neck[0], M.clew[0], (piv - s) / (piv - M.clew[1])), bd = (R.boomW ?? 0.024) * 1.15, e = R.clewS - 0.06, fb = piv - (piv - M.clew[1]) * (S.sheeting?.main?.block ?? 0.5), mid = mix(e, fb, 0.5), u = (s, d) => [0, yb(s) - bd - d, s], TL = tillerLine(D), s = tr.s ?? 0.07;
  K.as('boom', () => { blk(K, C, u(e, 0.04), 0.02); K.rod(u(e, 0), u(e, 0.03), 0.004, C.steel, { seg: 5 }); rope(K, C.sheet, [u(e, 0.03), u(mid, 0.012), u(fb + 0.02, 0.03)], 0.0034); K.box(-0.012, 0.012, mid - 0.02, mid + 0.02, yb(mid) - bd - 0.016, yb(mid) - bd, C.black); });
  K.as('mainStow', () => rope(K, C.sheet, [u(e, 0.05), [0, TL.top(s) + (TL.b[2] < s + 0.05 ? 0.13 : 0.1), s + 0.004]], 0.0034));
}

/** Hiking straps, from `straps` (distances off the centreline). */
function straps(K, C, { D, G }) {
  const Q = G.tub, { a, f, fl } = Q, T = Q.thwart, list = D.straps === false ? [] : D.straps || (Q.kind === 'board' && Q.a ? [0] : []), run = (t, s0, s1, h = 0.085) => { if (s1 - s0 > 0.3) webbing(K, C, C.stripe, [[s0, 0.01], [s0 + 0.12, h * 0.8], [mix(s0, s1, 0.5), h], [s1 - 0.12, h * 0.8], [s1, 0.01]].map(([s, y]) => [t, fl + y, s])); };
  for (const t of list) {
    if (Q.kind === 'pram') run(t, 0.32, Q.frame - 0.03, 0.06);
    else if (!Q.tanks) { run(t, a + 0.32, f - 0.03, 0.07); rope(K, C.sheet, [[t, fl + 0.015, a + 0.3], [t, fl + 0.03, a + 0.06]], 0.0035); eye(K, C, [t, fl + 0.03, a + 0.045], [1, 0, 0]); }
    else { const m = T ? T[0] - 0.04 : mix(a, f, 0.42), e = Math.min(f, Q.box ? Q.box[1] : f) - 0.06; run(t, a + 0.3, m); run(t, T ? T[1] + 0.06 : m + 0.12, e); if (Q.X.dagger && Q.box && t) rope(K, C.black, [[t, fl + 0.02, e - 0.03], [Math.sign(t) * 0.02, Q.box[2] + 0.05, Q.slot[0] + 0.004], [0, Q.box[2] + 0.05, Q.slot[0] - 0.004]], 0.003); }      // the shock cord from the straps' ends round the daggerboard
  }
}

/** The tiller as hull.js draws it, [y, s] at the rudder and at its forward end, and the thin rod it lays back along it for an extension. */
function tillerLine(D) {
  const q = D.tiller, r = D.rudder, ax = r.hung ? Math.min(r.s + r.chord * 0.35 + 0.025, -0.03) : r.s, from = [q.y - 0.05, r.hung ? ax - r.chord * 0.25 : r.s], to = [q.y + (q.rise ?? 0.08), r.s + q.length];
  return { from, to, top: (s) => mix(from[0], to[0], (s - from[1]) / (to[1] - from[1])) + 0.024, a: [0.02, to[0] + 0.03, to[1] + 0.05], b: [0.03, to[0] * 0.9 + from[0] * 0.1 + 0.03, mix(to[1], from[1], 0.75)] };
}

/** The tiller extension: its joint on the tiller's end, the tube (over hull.js's rod) and its grip. It turns with the rudder, and stops short of a traveller. */
function extension(K, C, { D, G }) {
  if (!D.tiller || G.tub.X.extension === false) return;
  const { to, a, b } = tillerLine(D), at = (u) => add(a, add(b, a, -1), u), u1 = 1.03;
  K.as('rudder', () => {
    K.rod([0, to[0] + 0.012, to[1] + 0.02], [0, to[0] + 0.012, to[1] + 0.07], 0.012, C.steel, { seg: 8 }); K.rod(at(-0.035), at(0.02), 0.014, C.black, { seg: 8 });      // the fitting on the tiller's end, the rubber joint
    K.rod(at(0.02), at(u1), 0.0105, D.tiller.wood === false ? C.black : C.alu, { seg: 8 }); K.rod(at(u1 - 0.3), at(u1), 0.015, C.black, { seg: 9 }); const e = at(u1); K.add(new THREE.SphereGeometry(0.019, 8, 6).translate(e[0], e[1], -e[2]), C.black);
  });
}

// ------------------------------------------------------------------------------------------ the moulding

/** Deck and well. The decks end at the top of the hull's skin, where hull.js puts the rail that covers the joint. */
function shell(K, C, B) {
  const { D, L, G } = B, Q = G.tub, { a, f, bulk, fl, win, wtop, roll, deck } = Q, grip = (k) => (Q.grip === 'all' || Q.grip === 'deck' || Q.grip === k ? C.grip : C.deck);
  if (Q.kind === 'pram') return pram(K, C, B);
  const tr = D.amas ? 0 : D.transomRadius ?? clamp(0.05 * (L.sheer(0) - L.keelLine(0)), 0.006, 0.04), e = (s) => Math.max(0.003, L.De(s) - 0.02 - (s < tr ? 0.3 * tr * (1 - Math.sqrt(1 - (1 - s / tr) ** 2)) : 0)), { rc } = Q;      // hull.js rounds the transom's corners
  // stations from s0 to s1, closer together round a corner of the well (r0, r1) and round the transom's
  const st = (s0, s1, r0, r1, d = 0.14) => [...range(s0, s1, d), ...(s0 < 1e-3 ? [0.18, 0.57, 1].map((q) => q * tr) : []), ...[0.03, 0.134, 0.3, 0.5, 0.75, 1].flatMap((q) => [...(r0 ? [s0 + q * r0] : []), ...(r1 ? [s1 - q * r1] : [])])].sort((x, y) => x - y).filter((s, i, o) => !i || s - o[i - 1] > 2e-3);
  const lip = (s) => { const E = e(s), y = L.sheer(s); return [[Math.max(0.002, E - 0.03), deck(s, E - 0.03), s], [Math.max(0.0025, E - 0.008), y + 0.004, s], [E + 0.001, y - 0.004, s]]; };      // the roll over the gunwale
  const across = (s0, s1, slot) => {      // slot: [to, half-width] of a gap left along the middle, from s0
    if (s1 - s0 < 0.02) return; const ss = s1 > L.loa * 0.85 ? [...st(s0, L.loa * 0.85, 0, 0, 0.15), ...range(L.loa * 0.85, s1, 0.05).slice(1)] : st(s0, s1, 0, 0, 0.15), n = 6, sk = Q.T.stripe ?? 0, rows = slot ? [...ss.filter((s) => s < slot[0] - 0.01).map((s) => [s, slot[1]]), [slot[0], slot[1]], [slot[0], 0], ...ss.filter((s) => s > slot[0] + 0.01).map((s) => [s, 0])] : ss.map((s) => [s, 0]);
    loft(K, rows.map(([s, t0]) => [...range(0, 1, 1 / n).map((q) => { const t = mix(t0, Math.max(t0 + 0.002, e(s) - 0.03), q); return [t, deck(s, t), s]; }), ...lip(s).slice(1)]), [[0, sk, C.stripe, 1], [sk, n, Q.grip === 'deck' ? C.grip : C.deck, 1], [n, n + 2, C.deck]]);
  };
  // one half of the well's section: floor, a fillet, the side, the rolled edge, the tank top or side deck, the gunwale
  const sec = (s, under) => {
    const w = win(s), wt = wtop(s), yi = under ? deck(s, wt) - 0.012 : deck(s, wt), r = 0.025, E = e(s);
    return [...[[0, fl], [w - r - 0.035, fl], [w - r, fl], [w - r * 0.3, fl + r * 0.3], [w, fl + r], [wt - roll, yi - roll], ...[30, 60, 90].map((q) => [wt - roll * Math.cos((q * Math.PI) / 180), yi - roll + roll * Math.sin((q * Math.PI) / 180)]), [wt + 0.02, deck(s, wt + 0.02)], [E - 0.055, deck(s, E - 0.055)]].map(([t, y]) => [t, y, s]), ...lip(s)];
  };
  const flat = bulk <= f + 0.02;
  loft(K, st(a, f, a > 0.02 && rc, flat && rc).map((s) => sec(s)), [[0, 1, grip('floor'), 1], [1, 2, C.deck, 1], [2, 8, C.deck], [8, 9, C.deck, 1], [9, 10, grip('seats'), 1], [10, 11, C.deck, 1], [11, 13, C.deck]]);      // nonskid on the floor and the seats, with a smooth margin
  if (!flat) loft(K, st(f, bulk, 0, rc).map((s) => sec(s, true).slice(0, 6)), [[0, 2, C.deck, 1], [2, 5, C.deck]]);
  // the ends of the well: a wall under the deck's edge, with any locker let into it
  const end = (s, under, hole) => { const p = sec(s, under).slice(4, under ? 6 : 9).map(([t, y]) => [t, y]), top = p.at(-1), crown = range(-1, 1, 0.25).slice(1, -1).reverse().map((q) => [q * top[0], deck(s, q * top[0]) - (under ? 0.012 : 0)]); K.sheet(s, [[-p[0][0], fl], [p[0][0], fl], ...p, ...crown, ...p.slice().reverse().map(([t, y]) => [-t, y])], C.deck, hole ? { holes: [hole] } : {}); };
  const cub = (Q.X.cubby ?? B.R.kind === 'lateen') && a > 0.5 ? [Math.min(0.2, win(a) - 0.03), fl + 0.035, deck(a, 0.2) - 0.07] : null;
  if (a > 0.02) { end(a, false, cub && [[-cub[0], cub[1]], [cub[0], cub[1]], [cub[0], cub[2]], [-cub[0], cub[2]]]); across(0, a); }
  if (cub) K.faces(-cub[0], cub[0], a - 0.34, a, cub[1], cub[2], C.deck, ['top', 'bottom', '+t', '-t', 'aft']);
  const m = B.R.mast, gw = 0.056, gate = Q.T.gate && !flat && m > f && m < bulk - 0.1 ? [m + gw, gw] : null;
  end(bulk, !flat); across(f, L.loa - 0.02, gate);
  if (!flat) for (const [q0, q1] of gate ? [[-1, -(gw + 0.012) / wtop(f)], [(gw + 0.012) / wtop(f), 1]] : [[-1, 1]]) K.pipe(range(q0, q1, (q1 - q0) / 5).map((q) => { const t = q * (wtop(f) - 0.01); return [t, deck(f, t) - 0.012, f]; }), 0.012, C.deck, { seg: 6 });      // the foredeck's rolled after edge
  if (gate) { const y = deck(m, gw); for (const sd of [-1, 1]) K.box(sd * gw, sd * (gw + 0.022), f - 0.012, m + gw, y - 0.03, y + 0.006, C.deck); K.box(-gw - 0.022, gw + 0.022, m + gw, m + gw + 0.024, y - 0.03, y + 0.006, C.deck); K.rod([-gw - 0.03, y - 0.01, f + 0.012], [gw + 0.03, y - 0.01, f + 0.012], 0.005, C.steel, { seg: 6 }); }      // the mast gate's lips, and the pin that shuts it
}

/** A pram has no deck: the inside of her skin, her floor, the inner half of her gunwale and the tops of her transoms. */
function pram(K, C, { L, G }) {
  const Q = G.tub, { floor, side } = Q, ss = [...range(0.006, L.loa - 0.3, 0.13), ...range(L.loa - 0.3, L.loa - 0.024, 0.046).slice(1)], cap = C.hull;
  loft(K, ss.map((s) => { const y0 = floor(s), y1 = L.sheer(s), w = side(s, y0 + 0.03), o = L.hb(s, y1); return [[0, y0], [w - 0.03, y0], [w - 0.008, y0 + 0.008], ...[0.1, 0.4, 0.7, 0.93].map((v) => [side(s, mix(y0, y1, v)), mix(y0, y1, v)]), [o - 0.03, y1 - 0.02], [o - 0.03, y1 + 0.001], [o - 0.001, y1 + 0.001]].map(([t, y]) => [t, y, s]); }), [[0, 1, Q.grip === 'none' ? C.deck : C.grip, 1], [1, 6, C.deck], [6, 9, cap]]);
  for (const [s, d] of [[0.002, 1], [L.loa - 0.022, -1]]) { const w = L.hb(s, L.sheer(s)), y = L.sheer(s); K.box(-w, w, Math.min(s, s + d * 0.028), Math.max(s, s + d * 0.028), y - 0.022, y + 0.001, cap); }
}

// ------------------------------------------------------------------------------------------ gear by kind

/** A boat with a well: a board boat or one with tanks. */
function wellGear(K, C, B) {
  const { D, L, G, R, S } = B, Q = G.tub, X = Q.X, { a, f, bulk, fl, win, wtop, roll, deck } = Q, m = R.mast, lateen = R.kind === 'lateen', loose = R.free || !!R.kind, k = D.keel, De = L.De;
  const wall = (sd, s, v) => [sd * mix(win(s), wtop(s) - roll, v), mix(fl + 0.025, deck(s, wtop(s)) - roll, v), s], on = (t, s, h = 0) => [t, deck(s, t) + h, s], w = R.kind === 'lateen' ? 0.029 : D.loa > 7 ? 0.055 : 0.04;
  // ---- the mast: a collar where it goes through the deck, a step on the floor and partners, or a pad on the foredeck
  if (Q.step === 'floor') {
    K.box(-0.04, 0.04, m - 0.12, m + 0.12, fl, fl + 0.018, C.alu); for (const sd of [-1, 1]) K.box(sd * 0.04, sd * 0.05, m - 0.12, m + 0.12, fl, fl + 0.036, C.alu);
    if (m < f) for (const sd of [-1, 1]) { K.box(sd * (w + 0.012), sd * (w + 0.034), m - 0.075, f + 0.03, deck(f) - 0.034, deck(f) - 0.004, C.deck); K.rod([-w - 0.03, deck(f) - 0.019, m - 0.066], [w + 0.03, deck(f) - 0.019, m - 0.066], 0.005, C.steel, { seg: 6 }); }
  }
  if (!(Q.T.gate && Q.step === 'floor' && m > f) && (Q.step !== 'floor' || m >= f)) { const r = loose ? w * (lateen ? 1.5 : 1.75) : w * 2.1; if (loose || Q.step === 'floor') { K.rod(on(0, m, -0.004), on(0, m, 0.012), r, C.black, { seg: 18 }); K.rod(on(0, m, 0.012), on(0, m, 0.016), r * 0.84, C.deck, { seg: 18 }); } else K.rbox(-0.075, 0.075, m - 0.11, m + 0.11, deck(m) - 0.02, deck(m) + 0.012, C.deck, 0.012); }
  // ---- the board's slot in a deck, and the cord that keeps it down
  if (!Q.box) { const [s0, s1] = Q.slot, y = deck(mix(s0, s1, 0.5), 0.02); K.box(-0.017, 0.017, s0, s1, y - 0.01, y + 0.003, C.black); for (const sd of [-1, 1]) K.box(sd * 0.017, sd * 0.024, s0 - 0.007, s1 + 0.007, y - 0.01, y + 0.005, C.deck); if (R.free) { rope(K, C.black, [[0, (k.top ?? 0.5) - 0.035, s1 - 0.06], [0, deck(m - 0.2) + 0.012, m - 0.2]], 0.0025); eye(K, C, on(0, m - 0.2, 0.002)); } }
  // ---- control lines from the mast to cam cleats, their tails left in the cockpit
  const n = X.controls ?? (R.kind ? 0 : 2);
  for (let i = 0; i < n; i++) {
    const sd = i % 2 ? -1 : 1, o = 0.035 + 0.035 * (i >> 1), up = [sd * w * 0.7, mix(G.foot, R.neck, 0.75), R.at(R.neck) - w * 1.3];
    if (!Q.tanks) {      // along the deck, either side of the board
      const s0 = m - w - 0.1, cs = Math.min(m - 0.45, Q.slot[1] + 0.13), t = sd * o; if (!i) K.box(-0.06, 0.06, s0 - 0.03, s0 + 0.03, deck(s0) - 0.004, deck(s0) + 0.005, C.steel);
      blk(K, C, on(t, s0, 0.022), 0.014, [0, 1, 0]); cam(K, C, on(t * 1.3, cs)); rope(K, i ? C.sheet : C.red, [up, on(t, s0 + 0.012, 0.022), on(t * 1.3, cs, 0.016), on(sd * (o + 0.06), Q.slot[0], 0.006), on(sd * (o + 0.08), f + 0.02, 0.006), ...(D.amas ? [[sd * (o + 0.08), deck(f) - 0.09, f - 0.012]] : [[sd * (o + 0.08), deck(f, o + 0.08) + 0.005, f - 0.012], [sd * (o + 0.08), fl + 0.03, f - 0.016], [sd * (o + 0.1), fl + 0.006, f - 0.16]])]);
    } else {      // on the foredeck's edge, either side of the mast
      const t = sd * (w + 0.11 + o), cs = f + 0.07; cam(K, C, on(t, cs)); blk(K, C, on(t, cs + 0.11, 0.02), 0.014, [0, 1, 0]);
      rope(K, i ? C.sheet : C.red, [up, on(t, cs + 0.122, 0.02), on(t, cs, 0.016), on(t, f + 0.004, 0.012), [t, deck(f) - 0.16, f - 0.014]]);
    }
  }
  // ---- headsail sheets: a fairlead on its track on the tank, a cam cleat inboard of it, the tail in the cockpit; blocks for a spinnaker's
  for (const h of S.headsails) {
    const car = S.sheeting?.[h.id]?.car; if (!car) continue;
    for (const sd of [-1, 1]) {
      const s = car[2], t = Math.min(car[0], De(s) - 0.06), y = deck(s, t);
      if (h.kind === 'jib' || h.kind === 'genoa') {
        const how = X.jib ?? 'track', ct = how === 'track' ? Math.max(wtop(s - 0.2) + 0.035, t - 0.13) : Math.max(wtop(s - 0.2) + 0.03, t - 0.02), cy = deck(s - 0.2, ct);
        if (how !== 'lead') { K.box(sd * t - 0.012, sd * t + 0.012, s - 0.15, s + 0.15, y - 0.002, y + 0.008, C.black); K.box(sd * t - 0.018, sd * t + 0.018, s - 0.03, s + 0.03, y + 0.008, y + 0.02, C.alu); }
        if (how === 'ratchet') standup(K, C, [sd * t, y + 0.02, s], y + 0.078, 0.026); else if (how === 'lead') lead(K, C, [sd * t, y, s], [0, 0, 1]); else ring(K, C.steel, [sd * t, y + 0.036, s], [0, 0, 1], 0.014, 0.004, 10);
        if (how !== 'ratchet') cam(K, C, [sd * ct, cy, s - 0.2]);
        rope(K, C.sheet, [[sd * t, y + (how === 'ratchet' ? 0.078 : how === 'lead' ? 0.016 : 0.036), s], [sd * ct, cy + 0.018, s - 0.2], [sd * (wtop(s - 0.3) - 0.005), cy + 0.012, s - 0.3], [sd * (win(s - 0.34) - 0.01), fl + 0.012, s - 0.36], [sd * (win(s) - 0.12), fl + 0.008, s - 0.55]], 0.004);
      } else { K.rod([sd * t, y, s], [sd * t, y + 0.045, s], 0.013, C.black, { seg: 8, r2: 0.009 }); blk(K, C, [sd * t, y + 0.07, s], 0.024); }
    }
  }
  // ---- a thwart across the tanks
  if (Q.thwart && X.bar) { const [s0, s1, y] = Q.thwart, u = wall(1, s0, (y - fl - 0.04) / (deck(s0, wtop(s0)) - roll - fl - 0.025))[0] + 0.004; K.box(-u, u, s0, s1, y - 0.03, y, C.alu, { walk: true }); for (const sd of [-1, 1]) K.box(sd * (u - 0.045), sd * (u + 0.004), s0 - 0.014, s1 + 0.014, y - 0.042, y + 0.008, C.black); }
  else if (Q.thwart) { const [s0, s1, y] = Q.thwart, u = win(s0) + 0.03; K.rbox(-u, u, s0, s1, y - 0.03, y, C.deck, 0.01, { walk: true }); for (const sd of [-1, 1]) K.box(sd * (u - 0.02), sd * (u - 0.06), s0 + 0.02, s1 - 0.02, y - 0.1, y - 0.03, C.deck); }
  // ---- drains: bailers in the floor, flaps in a closed transom, a plug in the transom
  const bs = Q.thwart ? Q.thwart[0] - 0.28 : Q.box ? Q.box[0] - 0.3 : a + 0.09;
  for (const [t, s] of X.bailers ?? (!a ? [] : Q.tanks ? [[-0.32, bs], [0.32, bs]] : lateen ? [[win(f - 0.13) - 0.09, f - 0.13]] : [[0, a + 0.09]])) bailer(K, C, t, fl, s, Q.tanks);
  if (Q.tanks && a > 0.02 && X.flaps !== false) for (const sd of [-1, 1]) { const t = sd * win(a) * 0.5; K.box(t - 0.07, t + 0.07, a - 0.004, a + 0.006, fl + 0.02, fl + 0.085, C.black); K.box(t - 0.06, t + 0.06, a + 0.006, a + 0.009, fl + 0.028, fl + 0.077, C.glass); K.box(t - 0.07, t + 0.07, -0.012, -0.002, fl + 0.02, fl + 0.085, C.black); }
  if (a > 0.02) { const t = De(0) * 0.55, y = L.sheer(0) - 0.07; K.rod([t, y, 0.004], [t, y, -0.012], 0.016, C.black, { seg: 10 }); }
  // ---- inspection ports in the tanks, a hatch in the bow tank
  if (Q.tanks) { for (const [sd, s] of X.ports ?? [[-1, a + 0.55], [1, a + 0.55]]) port(K, C, wall(sd, s, 0.55), [-sd, 0.1, 0], 0.058); const y = mix(fl, deck(bulk), 0.5); port(K, C, [bulk > f ? 0.2 : 0.24, y, bulk], [0, 0, -1], 0.07); }
  for (const [t, s] of (!Q.tanks && X.ports) || []) port(K, C, on(t, s), [0, 1, 0]);
  // ---- a rope across the stern for the mainsheet's block, the tiller under it
  const tr = Q.tr;
  if (tr && D.tiller) {
    const s = tr.s ?? 0.07, t = tr.t ?? De(s) - 0.09, TL = tillerLine(D), A = [0, TL.top(s) + (TL.b[2] < s + 0.05 ? 0.06 : 0.03), s];
    for (const sd of [-1, 1]) { const p = on(sd * t, s, 0.014); if (tr.cleat) lead(K, C, on(sd * t, s), [1, 0, 0.5]); else eye(K, C, on(sd * t, s, 0.002), [0, 0, 1]); rope(K, tr.wire ? C.steel : C.sheet, [p, A], tr.wire ? 0.002 : 0.0035); if (tr.cleat) rope(K, C.sheet, [p, on(sd * 0.012, tr.cleat - 0.03, 0.01)], 0.0035); }
    blk(K, C, add(A, [0, 0.014, 0]), 0.014, [0, 0, 1]); if (TL.b[2] > s + 0.03) blk(K, C, add(A, [0, 0.052, 0]), 0.022);
    if (tr.cleat) { const c = tr.cleat; K.box(-0.013, 0.013, c - 0.034, c + 0.034, deck(c) - 0.002, deck(c) + 0.012, C.alu); rope(K, C.sheet, [on(0, c - 0.03, 0.009), on(0, c + 0.06, 0.009), on(0.03, a - 0.004, 0.006), [0.035, deck(a) - 0.08, a + 0.014]], 0.0035); }
  }
  // ---- a bow eye, or a handle
  { const s = L.loa - (lateen ? 0.3 : 0.14); if (lateen) K.pipe([[-0.06, deck(s) - 0.005, s], [-0.055, deck(s) + 0.035, s], [0.055, deck(s) + 0.035, s], [0.06, deck(s) - 0.005, s]], 0.006, C.alu, { seg: 6 }); else if (!D.sprit) eye(K, C, on(0, s, 0.002), [1, 0, 0], 0.014); }
  // ---- grab rails beside the board
  if (X.grab ?? (!Q.tanks && R.free)) for (const sd of [-1, 1]) { const g = (s, h) => on(sd * (win(f - 0.2) + 0.14 - 0.1 * (s - f)), s, h), s0 = f + 0.06, s1 = f + 0.5; K.pipe([g(s0, 0), g(s0 + 0.03, 0.03), g(s1 - 0.03, 0.03), g(s1, 0)], 0.011, C.deck, { seg: 7 }); K.rod(g(mix(s0, s1, 0.5), 0), g(mix(s0, s1, 0.5), 0.03), 0.011, C.deck, { seg: 7 }); }
  // ---- a lateen rig's deck: the coaming in a V ahead of the cockpit, the halyard through its fairlead to a cleat
  const sp = X.splash ?? (lateen && [m - 0.2, f + 0.08, De(f + 0.08) - 0.05]);
  if (sp) for (const sd of [-1, 1]) { const P = range(0, 1, 0.2).map((q) => [sd * q * sp[2], mix(sp[0], sp[1], q)]), row = (h, d) => P.map(([t, s]) => [t, deck(s, t) + h, s - d]); K.band(row(-0.004, 0), row(0.05, 0.02), C.hull); K.band(row(0.05, 0.02), row(0.05, 0.03), C.hull); K.band(row(0.05, 0.03), row(-0.004, 0.014), C.hull); }
  if (lateen) { const t = 0.085; K.pipe([on(0, f + 0.012, -0.004), on(0, f + 0.012, 0.03), on(0, f - 0.02, 0.034), on(0, f - 0.03, 0.02)], 0.004, C.steel, { seg: 6 }); lead(K, C, on(t, m - 0.03), [1, 0, 1]); cleat(K, C, t, deck(m - 0.3, t), m - 0.3, 0.12); rope(K, C.sheet, [[0.04, G.foot + 0.07, m], on(t, m - 0.03, 0.016), on(t, m - 0.26, 0.03), on(t, m - 0.34, 0.03)], 0.003); coil(K, C.sheet, on(t + 0.1, m - 0.42), 0.07, 3, 0.003); }
  // ---- a spinnaker: her pole on the floor, her bags under the foredeck; trapeze handles
  const sym = S.headsails.find((h) => h.kind === 'symmetric');
  if (X.pole ?? !!sym) {
    const len = sym?.pole?.len ?? R.J, s0 = Math.max(a + 0.35, f - len - 0.3), t = -(win(s0) - 0.07); spar(K, C.alu, [t, fl + 0.024, s0], [t, fl + 0.024, s0 + len], 0.019, 0.019, 1, 9); for (const s of [s0, s0 + len]) K.rod([t, fl + 0.024, s - 0.03], [t, fl + 0.024, s + 0.03], 0.021, C.black, { seg: 9 });
    if (bulk > f + 0.2) for (const sd of [-1, 1]) { const t0 = w + 0.07, t1 = Math.min(win(f + 0.1) - 0.03, t0 + 0.3), y1 = deck(f, t1) - 0.03; K.rbox(sd * t0, sd * t1, f + 0.03, f + 0.36, y1 - 0.26, y1, C.net, 0.05); K.rbox(sd * (t0 + 0.015), sd * (t1 - 0.015), f + 0.05, f + 0.34, y1 - 0.25, y1 - 0.06, C.stripe, 0.06); }
  }
  if (X.trapeze && !R.trapeze) for (const sd of [-1, 1]) {      // unless the rig hangs its own (rig.trapeze)
    const s = m - 0.3, top = [sd * w, R.hounds - 0.06, R.at(R.hounds)], foot = on(sd * (De(s) - 0.05), s), q = (foot[1] + (X.trapeze.y ?? 0.95) - top[1]) / (foot[1] - top[1]), h = add(top, add(foot, top, -1), q);
    if (X.trapeze.wire !== false) wire(K, C, top, h, 0.0015); K.rod(add(h, [0, 0.012, -0.05]), add(h, [0, 0.012, 0.05]), 0.011, C.black, { seg: 8 }); rope(K, C.sheet, [h, add(h, [0, -0.2, 0])], 0.003); ring(K, C.steel, add(h, [0, -0.235, 0]), [1, 0, 0], 0.032, 0.004, 12);
    rope(K, C.black, [add(h, [0, -0.27, 0]), add(foot, [0, 0.01, 0])], 0.002); eye(K, C, add(foot, [0, 0.002, 0]), [0, 0, 1]);
  }
}

/** An Optimist's inside: the midship frame, the mast thwart and step, three air bags, bailers and the painter. */
function pramGear(K, C, { D, L, G, R }) {
  const Q = G.tub, { fl, floor, side, frame } = Q, X = Q.X, m = R.mast;
  // ---- the midship frame, cut down in the middle for the helmsman's legs
  { const y1 = L.sheer(frame) - 0.025, w = side(frame, y1), yc = Math.min(Q.box ? Q.box[2] : y1, y1) - 0.05, top = range(-1, 1, 0.125).map((q) => [q * (w - 0.004), yc + (y1 - yc) * q ** 4]);
    K.sheet(frame, [...[1, 0.6, 0.3, 0.1].map((v) => [-side(frame, mix(fl, y1, v)), mix(fl, y1, v)]), [-side(frame, fl + 0.03) + 0.02, fl], [side(frame, fl + 0.03) - 0.02, fl], ...[0.1, 0.3, 0.6, 1].map((v) => [side(frame, mix(fl, y1, v)), mix(fl, y1, v)]), ...top.slice(1, -1).reverse()], C.deck);
    K.pipe(top.map(([t, y]) => [t, y, frame]), 0.009, C.deck, { seg: 6 }); }
  // ---- the mast thwart, the mast's collar in it and its step on the floor
  const ty = D.thwartY ?? L.sheer(m) - 0.04;
  for (const s of D.thwarts || [m]) { const u = side(s, ty) + 0.004; K.rbox(-u, u, s - 0.0975, s + 0.0975, ty - 0.024, ty, C.deck, 0.008); }
  K.rod([0, ty - 0.002, m], [0, ty + 0.012, m], 0.045, C.black, { seg: 16 }); K.box(-0.022, 0.022, m - 0.1, m + 0.1, floor(m), floor(m) + 0.014, C.alu); K.rod([0, floor(m) + 0.014, m], [0, floor(m) + 0.045, m], 0.034, C.black, { seg: 12, r2: 0.03 });
  // ---- air bags: one along each side between the frame and the mast thwart, one across the transom, three straps each
  if (X.bags ?? true) {
    const r = 0.122, bag = (p, q) => { capsule(K, C.red, p, q, r); for (const v of [0.12, 0.5, 0.88]) { const c = add(p, add(q, p, -1), v), d = add(q, p, -1), l = Math.hypot(...d); K.rod(add(c, d, -0.022 / l), add(c, d, 0.022 / l), r + 0.003, C.black, { seg: 12, open: true }); } };
    const at = (sd, s) => [sd * (side(s, fl + r) - r - 0.012), floor(s) + r + 0.004, s];
    for (const sd of [-1, 1]) bag(at(sd, frame + 0.03 + r), at(sd, m - 0.11 - r));
    const s = 0.035 + r, u = side(s, floor(s) + r) - r - 0.02; bag([-u, floor(s) + r + 0.004, s], [u, floor(s) + r + 0.004, s]);
  }
  // ---- the cord that holds the daggerboard down, bailers on their lanyards, the painter coiled forward
  if (Q.box) { const [a, b, h] = Q.box, k = D.keel; rope(K, C.black, [[0.036, h - 0.02, b - 0.04], [0.02, (k.top ?? h + 0.1) + 0.004, Q.slot[1] - 0.05], [-0.02, (k.top ?? h + 0.1) + 0.004, Q.slot[1] - 0.09], [-0.036, h - 0.02, b - 0.08]], 0.003); }
  for (const [t, s, a] of [[-0.3, 0.62, 0.5], [-0.34, 0.86, -0.3]]) { const d = [Math.sin(a), 0, Math.cos(a)], p = [t, fl + 0.056, s]; K.rod(p, add(p, d, 0.2), 0.055, C.stripe, { seg: 10, r2: 0.04, open: true }); K.rod(p, add(p, d, 0.004), 0.055, C.stripe, { seg: 10 }); ring(K, C.stripe, add(add(p, d, 0.2), [0, 0.03, 0]), [d[2], 0, -d[0]], 0.026, 0.006, 8); rope(K, C.black, [add(p, d, 0.2), [D.straps?.[0] ?? 0, fl + 0.015, 0.32]], 0.002); }
  { const t = (s) => side(s, fl + 0.05) - 0.07; K.rod([t(0.45), fl + 0.018, 0.45], [t(0.95), fl + 0.018, 0.95], 0.012, C.black, { seg: 7 }); K.box(t(1) - 0.05, t(1) + 0.05, 0.94, 1.1, fl + 0.008, fl + 0.024, C.stripe); K.rod([t(0.45) - 0.04, fl + 0.018, 0.45], [t(0.45) + 0.04, fl + 0.018, 0.45], 0.013, C.black, { seg: 7 }); }      // the paddle the class asks for
  coil(K, C.sheet, [0.2, fl, m - 0.38], 0.1, 5); rope(K, C.sheet, [[0.2, fl + 0.02, m - 0.28], [0.02, floor(m) + 0.03, m - 0.04]], 0.004);
}

