// Masts, standing rigging, booms and stowed sails for sloops with a forestay, and the Laser's unstayed mast.
// The lateen and sprit rigs are in rigsmall.js, the pieces all of them are made from in rigparts.js.
//
// Where the rig stands (I, J, P, E, tack, boom, mast, rake) is the sailing specification's and is not to be changed here.
// These keys of `rig` in a boat.js only change what she looks like. Each has a default worked out from her size and kind;
// false or null leaves a thing off.
//   spreaders      pairs of spreaders (1). 0 for none.
//   sweep          metres the chainplates stand aft of the mast (0.12). spread: length of the lower spreader. chainAt: [t, y, s] of the cap shroud's chainplate.
//   forwardLowers  true for forward lower shrouds as well as the after ones.
//   section        'oval' (masthead rigs), 'pear' (fractional rigs: narrower aft), 'round' (Laser, Weta), 'wing' (rotating masts).
//   mastW          the mast's half-width across (by length: 0.03 for a dinghy to 0.075 above 9.4 m). mastDeep: how much deeper it is fore and aft (1.45; a wing 1.8).
//   taper          the masthead's size as a share of the foot's (1 for a masthead rig, 0.62 fractional). taperFrom: height it begins at (the hounds).
//   rotating       a rotating mast on a ball, with diamonds and a rotation arm instead of spreaders and lowers (true for a trimaran). diamond: length of its spreaders.
//   keelStepped    the mast goes through the deck in a boot and stands in the cabin. tabernacle: a hinged step (deck-stepped boats under 8.3 m).
//   halyards       'aft' (out of the mast low down, where fittings.js takes them over the roof to the clutches: a boat with `ledAft` of 3, or a racer or modern cruiser by her style),
//                  'internal' (out above the boom to cleats and a winch on the mast, their tails coiled),
//                  'external' (down the outside from the masthead: small old masthead boats).
//   lights         masthead and steaming lights (boats with a cabin). windex: the wind indicator (true). instruments: wind transducer (over 9.4 m). aerial: VHF whip (cabin boats over 7 m).
//   furler         true for a roller furler: drum, foil, swivel, the furling line led aft, and the sail rolled on it. Otherwise the jib is bagged at the foot of the stay.
//   backstay       'single', 'split' (two legs to the quarters: the default with an open transom, or a racer's rudder hung on the transom) or 'none'. backstayT: a single one's offset.
//   backstayAdj    'tackle' (a split one squeezed by a car and tackle), 'cascade' (a tackle below a single one), 'hydraulic' (a cylinder), 'none' (a rigging screw).
//   babystay       true, or its foot's s. runners: true for running backstays to the quarters. jumpers: true for jumper struts and stays above the hounds.
//   shroudEnd      'turnbuckle', 'adjuster' (a dinghy's pinned plate) or 'lashing'. trapeze: true for trapeze wires with their handles.
//   vang           'tackle', 'rod' (a rigid strut and a tackle) or false (a trimaran, sheeted from a wide traveller).
//   reefs          reef lines along the boom with their cheek blocks and cleats (2 on a cruiser, 1 on a racer, 0 on a dinghy or trimaran).
//   stow           how the mainsail is put away: 'cover' (a laced cover with a collar round the mast), 'pack' (a stack-pack and lazy jacks: over 9.4 m with a rigid vang),
//                  'flaked' (over the boom under sail ties: racers), 'rolled' (a dinghy's rolled on the boom, a trimaran's round it).
//   toppingLift    the line from the masthead that holds the boom up: a wire lift on a cruiser, the main halyard on a racer (off with a rigid vang or a stack-pack).
//   pole           where the spinnaker pole lives: 'boom' (racers), 'mast' (stood up its track: cruisers) or false (a dinghy's lies in her cockpit: dinghy.js).
//   boomW          the boom's half-width (0.8 of the mast's).
//   boomless       true: no boom is drawn (the Weta); the sheet's blocks hang where the clew is, and the rolled sail lies in the boom's place at rest.

import { V, clamp, mix, range, THREE } from './parts.js';
import { mixP, dist, toward, off, section, loft, turned, sweep, strip, turnbuckle, blk, tackle, horn, coil, rolled } from './rigparts.js';
import { lateen, sprit } from './rigsmall.js';

/** opts: foot (height the mast stands at), through: the cabin sole a keel-stepped mast goes down to. */
export function buildRig(K, L, C, D, R, S, { foot, through = null }) {
  if (R.kind === 'lateen') return lateen(K, C, D, R, S, foot);
  if (R.kind === 'sprit') return sprit(K, C, D, R, S, foot);
  const X = plan(K, L, C, D, R, S, foot, through);
  mast(X); shrouds(X); stays(X); K.as('boom', () => boom(X)); K.as('mainStow', () => stowedMain(X)); headsails(X);
  if (X.sym && X.poleAt === 'mast') K.as('jibStow_symmetric', () => pole(X, [0, foot + 0.07, X.face(foot, 1) + X.pr + 0.05], [0, X.ringY, X.face(X.ringY, 1) + X.pr + 0.05]));
  if (D.sprit && D.amas) spritGear(X);
}

/** What the pieces agree on: sizes, the mast's faces, where things are along the boom. */
function plan(K, L, C, D, R, S, foot, through) {
  const din = !!D.dinghy, tri = !!D.amas, big = D.loa > 9.4, mid = D.loa > 7, c = D.cockpit || {}, racer = !!c.flush || D.sections === 'sport', free = !!R.free, rot = !free && (R.rotating ?? tri);
  const top = R.top + 0.12, hounds = Math.min(R.hounds, top - 0.03), mh = top - hounds < 0.5, nk = R.neck, at = R.at;
  const kind = R.section ?? (free ? 'round' : rot ? 'wing' : mh ? 'oval' : 'pear');
  const w = R.mastW ?? (din ? (tri || free ? 0.032 : 0.034) : rot ? clamp(0.006 * D.loa, 0.04, 0.056) : big ? 0.075 : mid ? 0.055 : D.loa > 5.5 ? 0.04 : 0.032), deep = R.mastDeep ?? (kind === 'round' ? 1 : kind === 'wing' ? 1.8 : din ? 1.2 : 1.45);
  const tip = R.taper ?? (mh ? 1 : rot ? 0.7 : 0.62), from = R.taperFrom ?? (free ? mix(foot, top, 0.47) : mh ? top - 0.6 : hounds), step = free ? 0.8 : 1;
  const k = (y) => (y <= from ? 1 : mix(step, tip, (y - from) / (top - from))), face = (y, sd) => at(y) + sd * w * deep * k(y);
  const M = S.main, piv = M.pivot ?? M.neck[1], E = piv - M.clew[1], yb = (s) => mix(M.neck[0], M.clew[0], (piv - s) / E), onBoom = (f, drop = 0) => [0, yb(piv - E * f) - drop, piv - E * f];
  const b = R.boomW ?? (din ? 0.024 : w * 0.8), bd = b * (din ? 1.15 : 1.5), sym = S.headsails.find((h) => h.pole), vang = R.vang ?? (tri ? false : 'tackle');
  const stow = R.stow ?? (din || tri ? 'rolled' : racer ? 'flaked' : big && vang === 'rod' ? 'pack' : 'cover'), poleAt = sym ? R.pole ?? (din ? false : racer ? 'boom' : 'mast') : false;
  const pl = sym ? sym.pole.len : 0, pr = clamp(pl * 0.008, 0.014, 0.045), ringY = poleAt === 'mast' ? foot + 0.07 + pl : sym ? sym.tack[0] : 0;
  return { K, L, C, D, R, S, foot, through, din, tri, big, mid, c, racer, free, rot, top, hounds, mh, nk, at, kind, w, deep, from, step, k, face, M, piv, E, yb, onBoom, b, bd, sym, vang, stow, poleAt, pl, pr, ringY,
    q: din ? 0.6 : big ? 1.25 : mid ? 1 : 0.8, wr: din ? 0.0022 : big ? 0.004 : 0.003, kites: S.headsails.filter((h) => h.kind !== 'jib' && h.kind !== 'genoa'), W: S.sheeting?.main ?? { block: D.boomBlock ?? 0.95, drop: 0.1, ends: [S.fit.traveller] },
    s0: face(nk, -1) - (din ? 0.035 : 0.06), aft: R.clewS - 0.12 };
}
const wire = (K, C, a, b, r) => K.rod(a, b, r, C.steel, { seg: 5, open: true });

// ---------------------------------------------------------------------------------------------- the mast and what is on it
function mast(X) {
  const { K, C, D, R, S, foot, top, hounds, nk, at, w, deep, k, face, din, tri, mid, big, mh, free, rot, q } = X;
  const sec = section(X.kind, w, w * deep, din ? 12 : 18), st = (y, f = k(y)) => [0, y, at(y), f], f0 = at(foot), d = w * deep;
  loft(K, C.spar, [...(rot ? [st(foot + 0.06, 0.5), st(foot + 0.2)] : [st(foot)]), ...(X.from > foot + 0.3 ? [st(X.from), ...(X.step < 1 ? [st(X.from + 0.004, X.step)] : [])] : []), st(top)], sec);
  // how she stands: through the deck in a boot, on a ball, in a tabernacle or a shoe, or in a dinghy's step
  if (X.through != null) {
    K.below(() => loft(K, C.spar, [st(X.through, 1), st(foot, 1)], sec));
    loft(K, C.black, [st(foot - 0.005, 1.36), st(foot + 0.03, 1.32), st(foot + 0.11, 1.08), st(foot + 0.14, 1.06)], sec, false); loft(K, C.steel, [st(foot + 0.115, 1.1), st(foot + 0.13, 1.1)], sec, false);
  } else if (rot) turned(K, C.steel, [0, foot - 0.002, f0], [0, 1, 0], [[0.085 * q, 0], [0.085 * q, 0.01], [0.022, 0.014], [0.034, 0.036], [0.037, 0.052], [0.03, 0.07]], 10);
  else if (din) { if (tri) K.box(-w - 0.014, w + 0.014, f0 - d - 0.02, f0 + d + 0.02, foot - 0.004, foot + 0.03, C.black); }      // a dinghy's step is built with her cockpit
  else {
    K.box(-w * 1.75, w * 1.75, f0 - d - 0.04, f0 + d + 0.04, foot - 0.004, foot + 0.01, C.steel);
    if (R.tabernacle ?? (D.loa < 8.3 && !!D.trunk)) { for (const sd of [-1, 1]) K.box(sd * (w + 0.001), sd * (w + 0.007), f0 - 0.055, f0 + 0.055, foot, foot + 0.13, C.steel); K.rod([-w - 0.016, foot + 0.09, f0], [w + 0.016, foot + 0.09, f0], 0.007, C.steel, { seg: 6 }); }
    else loft(K, C.alu, [st(foot + 0.008, 1.13), st(foot + 0.055, 1.1)], sec);
  }
  // the luff groove down the after face, and the gate the slides go in at
  if (!free) { const ys = [nk + 0.22, nk + 0.36, ...(X.from > nk + 0.5 && X.from < top - 0.3 ? [X.from] : []), top - 0.04]; ys.slice(1).forEach((y, i) => strip(K, C.black, [0, ys[i], face(ys[i], -1)], [0, y, face(y, -1)], i ? 0.0055 : 0.011, i ? 0.0012 : 0.002, -1)); }
  // masthead: a dinghy's cap; a keelboat's crane with a sheave at each end, the backstay's pin aft and (masthead rig) the forestay's forward
  const a0 = face(top, -1) - (din || tri || R.backstay === 'none' ? 0.02 : 0.2 * Math.min(1, q)), a1 = face(top, 1) + (mh && !din ? 0.075 : 0.012), hw = Math.min(0.02, w * k(top) * 0.8), ty = top + (din ? 0.018 : 0.04);
  if (din) loft(K, C.black, [st(top, k(top) * 1.1), st(top + 0.018, k(top) * 1.04)], sec);
  else {
    for (const sd of [-1, 1]) K.box(sd * (hw - 0.004), sd * hw, a0, a1, top - 0.025, top + 0.036, C.alu); K.box(-hw, hw, a0 + 0.03, a1 - 0.03, top + 0.032, top + 0.04, C.alu);
    for (const s of [a0 + 0.022, a1 - 0.022]) { K.rod([-hw + 0.005, top, s], [hw - 0.005, top, s], 0.03, C.black, { seg: 10 }); K.rod([-hw - 0.004, top, s], [hw + 0.004, top, s], 0.006, C.steel, { seg: 6 }); }
  }
  X.crane = [0, top - 0.03, a0 + 0.02]; X.sheave = [0, top - 0.02, a0 - 0.006];
  if (R.windex ?? true) {
    const s = at(top) + (din ? 0 : 0.03), h = din ? 0.2 : 0.32;
    K.rod([0, ty, s], [0, ty + h, s], 0.003, C.black, { seg: 4 }); K.rod([0, ty + h - 0.03, s - 0.6 * h], [0, ty + h - 0.03, s + 0.3 * h], 0.0025, C.black, { seg: 4 });
    K.quad([[0, ty + h - 0.07, s - 0.6 * h], [0, ty + h + 0.01, s - 0.66 * h], [0, ty + h - 0.015, s - 0.3 * h], [0, ty + h - 0.045, s - 0.3 * h]], C.red, { face: [1, 0, 0] });
    for (const sd of [-1, 1]) K.rod([0, ty + h * 0.62, s], [sd * 0.3 * h, ty + h * 0.62, s - 0.3 * h], 0.002, C.black, { seg: 4 });
  }
  const lights = R.lights ?? (S.lamps !== false && !!D.trunk);
  if (lights) {
    const s = at(top) - 0.045; turned(K, C.black, [0, ty, s], [0, 1, 0], [[0.024, 0], [0.024, 0.014]], 10); turned(K, C.lamp, [0, ty + 0.014, s], [0, 1, 0], [[0.021, 0], [0.021, 0.04], [0.014, 0.05], [0.002, 0.052]], 10);
    const y = mix(foot, hounds, 0.6), f = face(y, 1); K.box(-0.022, 0.022, f - 0.004, f + 0.04, y, y + 0.055, C.black); K.box(-0.015, 0.015, f + 0.04, f + 0.046, y + 0.01, y + 0.045, C.lamp);
    if (big) turned(K, C.lamp, [0, y - 0.004, f + 0.022], [0, -1, 0], [[0.016, 0], [0.018, 0.012], [0.002, 0.016]], 8);
  }
  if (R.aerial ?? (lights && mid && !!D.trunk)) { const p = [0.012, ty, a0 + 0.07]; turned(K, C.black, p, [0, 1, 0], [[0.007, 0], [0.007, 0.07], [0.002, 0.075], [0.002, 0.85]], 5); }
  if (R.instruments ?? (lights && big)) {
    const p = [-0.012, top + 0.03, a1 + 0.32]; K.rod([-0.012, top + 0.01, a1 - 0.03], p, 0.006, C.black, { seg: 5 }); K.rod(p, off(p, 0, 0.07), 0.004, C.black, { seg: 5 }); K.rod(off(p, 0, -0.07), p, 0.004, C.black, { seg: 5 });
    for (let i = 0; i < 3; i++) { const a = i * 2.094, e = off(p, 0.045 * Math.cos(a), 0.07, 0.045 * Math.sin(a)); K.rod(off(p, 0, 0.07), e, 0.002, C.black, { seg: 4 }); turned(K, C.black, e, [-Math.sin(a), 0, Math.cos(a)], [[0.012, 0], [0.002, 0.016]], 6); }
    K.quad([off(p, 0, -0.085, -0.06), off(p, 0, -0.045, -0.07), off(p, 0, -0.06, 0.03), off(p, 0, -0.07, 0.03)], C.black, { face: [1, 0, 0] });
  }
  // halyards: led aft from turning blocks at the foot, or to cleats (and a winch) on the mast with their tails coiled
  const style = D.style ?? (!D.trunk ? 'open' : X.c.flush ? 'racer' : X.c.open && D.wheels ? 'modern' : ''), led = D.ledAft ?? (style === 'racer' || style === 'modern' ? 3 : 0);          // as fittings.js has it
  const how = R.halyards ?? (din ? 'internal' : led > 2 && D.trunk && R.mast < D.trunk.fwd ? 'aft' : mh && D.loa < 8.3 ? 'external' : 'internal');
  const lines = free ? [] : [[1, C.sheet], ...(S.headsails.length ? [[-1, C.red]] : []), ...(X.kites.length && !din ? [[1, C.black], ...(X.sym && mid ? [[-1, C.sheet]] : [])] : [])];
  lines.forEach(([sd, mat], i) => {
    const j = i >> 1, r = din ? 0.003 : 0.0042;
    if (how === 'aft') { if (i < 2) K.box(sd * 0.034, sd * (w * 0.97 + 0.006), R.mast - 0.084, R.mast - 0.056, foot + 0.16, foot + 0.27, C.black); return; }      // fittings.js takes them from here to the clutches
    const lo = how === 'external' || din ? foot + 0.28 + 0.2 * j : Math.max(foot + 0.3 + 0.2 * j, nk - 0.42 - 0.22 * j), s = at(lo) + (j ? 0.5 : -0.2) * d, side = [sd, 0, 0], p = [sd * w * (j ? 0.87 : 0.98), lo, s];
    const hi = how === 'external' ? [sd * (w * k(top - 0.08) + 0.006), top - 0.08, at(top) + (i ? 0.4 : -0.4) * d * k(top)] : [p[0], din ? foot + 0.55 + 0.1 * j : nk + 0.4 + 0.16 * j, at(nk + 0.4) + (j ? 0.5 : -0.2) * d];
    if (how !== 'external') K.box(hi[0] - 0.005, hi[0] + 0.005, hi[2] - 0.011, hi[2] + 0.011, hi[1] - 0.01, hi[1] + 0.06, C.black);
    horn(K, C.alu, p, side, [0, 1, 0], din ? 0.08 : 0.13); const winch = !din && mid && !j && lo - foot > 0.55, yw = lo + 0.24;
    if (winch) turned(K, C.steel, [sd * w * 0.95, yw, s], side, [[0.036, 0], [0.036, 0.008], [0.027, 0.02], [0.025, 0.06], [0.033, 0.066], [0.033, 0.08], [0.02, 0.084]], 12);
    sweep(K, mat, [off(hi, sd * 0.004, 0.02), ...(winch ? [[sd * (w + 0.036), yw + 0.04, s - 0.027], [sd * (w + 0.04), yw - 0.01, s - 0.02]] : []), off(p, sd * 0.03, 0.03)], r, 4);
    if (!din) coil(K, mat, off(p, sd * 0.026, 0.02), sd, Math.min(0.32, lo - foot - 0.05), r);
  });
  // spinnaker pole's ring on the fore side, on a track where the boat is big enough for one
  if (X.sym) {
    const y = X.sym.tack[0], yr = X.poleAt === 'mast' ? X.ringY : y, f = face(yr, 1);
    if (mid) strip(K, C.alu, [0, y - 0.5, face(y - 0.5, 1)], [0, Math.max(y + 0.8, yr + 0.12), face(Math.max(y + 0.8, yr + 0.12), 1)], 0.012, 0.007, 1);
    K.box(-0.02 * q, 0.02 * q, f + 0.002, f + 0.02, yr - 0.04 * q, yr + 0.04 * q, mid ? C.black : C.steel); K.add(new THREE.TorusGeometry(0.024 * q, 0.005 * q, 5, 10).translate(0, yr, -(f + 0.02 + 0.024 * q)), C.steel);
  }
  // gooseneck bracket: a plate, two lugs and the pin the boom's toggle turns on; the vang's lug low down
  const g = face(nk, -1), gm = din ? C.black : C.steel;
  K.box(-0.022 * q, 0.022 * q, g - 0.007, g + 0.004, nk - 0.07 * q, nk + 0.07 * q, gm); for (const o of [-0.036 * q, 0.036 * q]) K.box(-0.015 * q, 0.015 * q, g - 0.042 * q, g, nk + o - 0.005, nk + o + 0.005, gm);
  K.rod([0, nk - 0.052 * q, g - 0.026 * q], [0, nk + 0.052 * q, g - 0.026 * q], 0.006 * q, C.steel, { seg: 6 });
  const yv = Math.min(nk - 0.25, mix(foot, nk, 0.2) + 0.03); X.vangFoot = [0, yv + 0.03, face(yv, -1) - 0.035];
  if (yv > foot + 0.04) K.box(-0.005, 0.005, face(yv, -1) - 0.05, face(yv, -1) + 0.004, yv, yv + 0.06, C.steel);
}

// ---------------------------------------------------------------------------------------------- spreaders and shrouds
function shrouds(X) {
  const { K, L, C, D, R, foot, top, hounds, nk, at, w, k, din, tri, mid, big, rot, q, wr } = X; if (X.free) return;
  const n = R.spreaders ?? 1, swept = R.sweep ?? 0.12, cp = R.chainAt?.[0] ?? (L.De(R.mast - swept) - (D.trunk && !R.outboard ? 0.16 : 0.05)), cs = R.chainAt?.[2] ?? R.mast - swept, dY = R.chainAt?.[1] ?? L.deckY(cs, cp);
  const ys = range(0, n + 1, 1).slice(1, -1).map((i) => mix(dY, hounds, i / (n + 1) + 0.02)), out = R.spread ?? Math.min(cp * 0.72, 0.36 + 0.055 * D.loa), ch = 0.034 * q, foil = section('foil', ch, ch * 0.3, 8);
  const end = R.shroudEnd ?? (din ? 'adjuster' : tri && !D.trunk ? 'lashing' : 'turnbuckle'), tbL = big ? 0.34 : mid ? 0.27 : 0.2;
  /** A shroud from its chainplate at a to the mast or a spreader at b: the plate, what tensions it, and the wire. */
  const shroud = (a, b, plate = true) => {
    const [t, y, s] = a, sd = Math.sign(t), p0 = off(a, 0, din ? 0.02 : 0.05); let p = p0;
    if (plate) { K.box(t - 0.004, t + 0.004, s - 0.02 * q, s + 0.02 * q, y - 0.02, y + (din ? 0.035 : 0.065), C.steel); if (!din) K.box(t - 0.028, t + 0.028, s - 0.045, s + 0.045, y - 0.004, y + 0.005, C.steel); }
    if (end === 'turnbuckle') p = turnbuckle(K, C, p0, b, tbL, big ? 0.0095 : 0.008);
    else if (end === 'adjuster') { p = toward(p0, b, 0.14); loft(K, C.steel, [p0, p], [[0.002, -0.011], [0.002, 0.011], [-0.002, 0.011], [-0.002, -0.011]]); for (const f of [0.2, 0.75]) { const e = mixP(p0, p, f); K.rod(off(e, -0.007), off(e, 0.007), 0.003, C.steel, { seg: 5 }); } }
    else { p = toward(p0, b, 0.3); tackle(K, C.black, p0, p, 4, 0.006, 2, 0.002); K.rod(toward(p0, b, 0.29), toward(p0, b, 0.33), 0.008, C.steel, { seg: 6 }); }
    wire(K, C, p, b, wr); return sd;
  };
  const tang = (p) => { if (!din) K.box(p[0] - 0.004, p[0] + 0.004, p[2] - 0.014, p[2] + 0.014, p[1] - 0.09, p[1] + 0.025, C.steel); return p; };
  for (const sd of [-1, 1]) {
    const chain = [sd * cp, dY, cs], hd = tang([sd * w * k(hounds) * 0.9, hounds, at(hounds)]), root = (y) => [sd * w * k(y) * 0.96, y, at(y)];
    if (rot) {       // a rotating mast: the cap shroud straight to the float, and a diamond over a short swept spreader on the mast itself
      shroud(chain, hd);
      if (n > 0) {
        const yd = mix(nk, hounds, 0.5), dl = R.diamond ?? 0.085 * (hounds - nk), tipD = [sd * dl * 0.9, yd, at(yd) - dl * 0.42], lo = [sd * w * 0.96, nk + 0.4, at(nk + 0.4) - 0.3 * w];
        loft(K, C.spar, [[...root(yd), 1], [...tipD, 0.6]], foil, true, [0, 0, 1]); K.rod(off(tipD, -sd * 0.012), off(tipD, sd * 0.014), 0.014, C.black, { seg: 8 });
        wire(K, C, turnbuckle(K, C, lo, tipD, 0.2, 0.007), tipD, wr); wire(K, C, tipD, tang([sd * w * k(hounds) * 0.9, hounds - 0.18, at(hounds - 0.18) - 0.3 * w]), wr);
      }
      continue;
    }
    const tips = ys.map((y, i) => [sd * out * (1 - 0.13 * i), y + 0.04, at(y) - swept * 0.8 * (1 - 0.12 * i)]);
    tips.forEach((tp, i) => {
      const y = ys[i], r = root(y);
      if (din) { K.rod(r, tp, 0.008, C.spar, { seg: 6 }); K.box(sd * (w - 0.004), sd * (w + 0.03), at(y) - 0.03, at(y) + 0.02, y - 0.02, y + 0.02, C.black); K.rod(off(tp, -sd * 0.012), off(tp, sd * 0.012), 0.012, C.black, { seg: 6 }); return; }
      loft(K, C.spar, [[...r, 1], [...tp, 0.62]], foil, true, [0, 0, 1]); K.box(sd * (w * k(y) - 0.006), sd * (w * k(y) + 0.035), at(y) - ch - 0.012, at(y) + ch + 0.008, y - 0.022, y + 0.024, C.alu);
      turned(K, C.ceramic, off(tp, -sd * 0.022), [sd, 0, 0], [[0.016, 0], [0.019, 0.016], [0.017, 0.036], [0.004, 0.046]], 8);
    });
    const cap = [chain, ...tips, hd]; shroud(cap[0], cap[1]); for (let i = 2; i < cap.length; i++) wire(K, C, cap[i - 1], cap[i], wr);
    if (ys.length) {
      const lower = tang([sd * w * 0.96, ys[0] - 0.07, at(ys[0] - 0.07)]), la = cs - (din ? 0.06 : 0.35);
      if (!din) shroud([sd * (cp - 0.03), R.chainAt ? dY : L.deckY(la, cp - 0.03), la], lower);
      if (R.forwardLowers) shroud([sd * (cp - 0.05), L.deckY(cs + 0.55, cp - 0.05), cs + 0.55], off(lower, 0, 0, 0.02));
      if (ys.length > 1) wire(K, C, tips[0], tang([sd * w * k(ys[1]) * 0.96, ys[1] - 0.07, at(ys[1] - 0.07)]), wr);
    }
    if (R.trapeze) {     // a wire from the hounds to a handle and ring by the shroud, held aft by shock cord
      const h = [sd * (cp - 0.05), dY + 0.95, cs + 0.03]; wire(K, C, [sd * w * 0.9, hounds - 0.1, at(hounds - 0.1)], h, 0.002);
      K.rod(off(h, 0, -0.01, -0.05), off(h, 0, -0.01, 0.05), 0.011, C.black, { seg: 6 }); K.add(new THREE.TorusGeometry(0.022, 0.004, 4, 8).rotateY(Math.PI / 2).translate(h[0], h[1] - 0.09, -h[2]), C.steel); K.rod(off(h, 0, -0.01), off(h, 0, -0.07), 0.003, C.steel, { seg: 4 });
      K.rod(off(h, 0, -0.11), [sd * (cp - 0.08), dY + 0.02, cs - 0.2], 0.0025, C.black, { seg: 4, open: true });
    }
    if (R.runners) { const a = [sd * L.De(L.aft + 0.7) * 0.8, L.sheer(L.aft + 0.7) + 0.03, L.aft + 0.7], b = [sd * w * 0.9, hounds - 0.06, at(hounds) - 0.5 * w], j = toward(a, b, 0.9); wire(K, C, j, b, wr); blk(K, C, j, 0.022, 's', 1); blk(K, C, off(a, 0, 0.05), 0.022, 's', -1); tackle(K, C.sheet, off(j, 0, -0.02), off(a, 0, 0.07), 3, 0.009, 2); }
    if (R.jumpers) { const y = hounds + 0.03, f = X.face(y, 1), tp = [sd * 0.19, y + 0.02, f + 0.2]; K.rod([sd * w * k(y) * 0.5, y, f - 0.01], tp, 0.009, C.spar, { seg: 6 }); wire(K, C, [sd * 0.01, top - 0.06, X.face(top - 0.06, 1)], tp, 0.0025); wire(K, C, tp, [sd * w * 0.7, mix(nk, hounds, 0.55), X.face(mix(nk, hounds, 0.55), 1) - 0.3 * w], 0.0025); }
  }
}

// ---------------------------------------------------------------------------------------------- forestay, backstay
function stays(X) {
  const { K, L, C, D, R, S, foot, top, hounds, nk, at, w, k, face, din, tri, mid, big, mh, racer, q, wr } = X; if (X.free) return;
  const sy = L.sheer(R.tack), p0 = [0, sy + (din ? 0.04 : 0.07), R.tack - 0.01], H = [0, hounds, face(hounds, 1) + (mh ? 0.05 : 0.014)], along = (d) => toward(p0, H, d), len = dist(p0, H), dir = H.map((v, i) => v - p0[i]);
  K.box(-0.006 * q, 0.006 * q, R.tack - 0.06 * q, R.tack + 0.03 * q, sy - 0.02, sy + (din ? 0.055 : 0.095), C.steel);
  if (mh) K.box(-0.004, 0.004, H[2] - 0.013, H[2] + 0.013, hounds - 0.04, top - 0.02, C.steel);
  else { const f = face(hounds, 1); K.box(-0.012 * q, 0.012 * q, f - 0.004, f + 0.022, hounds - 0.05, hounds + 0.03, C.steel); K.box(-0.011 * q, 0.011 * q, f - 0.004, f + 0.012, hounds - 0.24, hounds - 0.13, C.black); if (X.kites.length) { const y = hounds + (din ? 0.1 : 0.16), e = [0, y - 0.02, face(y, 1) + 0.05]; K.rod([0, y + 0.02, face(y, 1) - 0.005], e, 0.006 * q, C.steel, { seg: 5 }); blk(K, C, off(e, 0, -0.045 * q), 0.022 * q, 't', 1); } }
  if (R.furler) {       // link plates, the drum with its line, the foil and the halyard swivel
    const rd = big ? 0.085 : 0.068, d0 = Math.max(0.09, (S.headsails[0]?.tack[0] ?? sy + 0.2) - p0[1] - 0.06), a = along(d0);
    for (const o of [-0.012, 0.012]) K.rod(off(p0, o), off(a, o, 0, 0), 0.004, C.steel, { seg: 4 });
    turned(K, C.black, a, dir, [[0.02, 0], [rd, 0.004], [rd, 0.011], [0.03, 0.015], [0.03, 0.07], [rd, 0.074], [rd, 0.081], [0.024, 0.09], [0.017, 0.15]], 14); turned(K, C.sheet, along(d0 + 0.016), dir, [[0.03, 0], [rd * 0.74, 0.004], [rd * 0.76, 0.05], [0.03, 0.054]], 12);
    K.rod(along(d0 + 0.15), along(len - 0.3), big ? 0.014 : 0.011, C.alu, { seg: 6 }); turned(K, C.black, along(len - 0.62), dir, [[0.012, 0], [0.025, 0.006], [0.025, 0.075], [0.012, 0.085]], 8); wire(K, C, along(len - 0.3), H, wr);
    if (!tri) {     // the furling line, aft through leads at the stanchions to a cleat by the cockpit
      const rail = D.lifelines !== false, a0 = L.aft + 0.06, st = range(a0 + 0.8, L.loa - 0.97, big ? 1.9 : 1.65).slice(1).filter((s) => s > X.c.fwd + 0.3 && s < R.tack - 0.5).reverse(), t = (s) => -(L.De(s) - (rail ? 0.085 : 0.12)), y = (s) => L.deckY(s, -t(s)) + (rail ? 0.12 : 0.035), e = X.c.fwd + 0.15;
      sweep(K, C.sheet, [off(a, -rd * 0.75, 0.04, -0.01), ...st.map((s) => [t(s), y(s), s]), [t(e) + 0.02, L.deckY(e, -t(e)) + 0.035, e]], 0.0035, 4);
      for (const s of st) K.box(t(s) - 0.012, t(s) + (rail ? 0.016 : 0.012), s - 0.012, s + 0.012, y(s) - 0.014, y(s) + 0.014, C.black); K.box(t(e) + 0.004, t(e) + 0.036, e - 0.035, e + 0.035, L.deckY(e, -t(e)), L.deckY(e, -t(e)) + 0.03, C.black);
    }
  } else if (din) { wire(K, C, toward(p0, H, 0.1), H, wr); tackle(K, C.sheet, p0, toward(p0, H, 0.1), 3, 0.004, 0, 0.002); }
  else { wire(K, C, turnbuckle(K, C, p0, H, big ? 0.34 : mid ? 0.27 : 0.2, big ? 0.0095 : 0.008), H, wr + 0.0005); K.rod([0, sy + 0.05, R.tack - 0.05], [0, sy + 0.1, R.tack - 0.075], 0.005, C.steel, { seg: 5 }); }
  if (R.babystay) { const s = R.babystay === true ? R.mast + 0.3 * R.J : R.babystay, y = mix(foot, hounds, 0.42), a = [0, D.trunk && s < D.trunk.fwd ? foot - 0.03 : L.deckY(s, 0), s]; wire(K, C, turnbuckle(K, C, a, [0, y, face(y, 1)], 0.22), [0, y, face(y, 1)], wr); }
  const kindB = R.backstay ?? (X.c.open || (D.rudder.hung && !D.wheels && racer) ? 'split' : 'single'); if (kindB === 'none' || din || tri) return;
  const sq = L.aft + 0.04, yq = L.sheer(0) + 0.02, tq = L.De(sq) * 0.75, split = kindB === 'split', adj = R.backstayAdj ?? (split ? (racer && !X.c.open ? 'tackle' : 'none') : racer && mid ? (mh && big ? 'hydraulic' : 'cascade') : 'none'), tbL = big ? 0.34 : 0.27;
  const strap = (t) => K.box(t - 0.012, t + 0.012, sq - 0.006, sq + 0.004, yq - 0.09, yq + 0.05, C.steel);
  if (split) {
    const j = [0, mix(yq, top, 0.22), mix(sq, at(top), 0.2)], legs = [-1, 1].map((sd) => [sd * tq, yq + 0.03, sq]);
    for (const a of legs) { strap(a[0]); wire(K, C, adj === 'tackle' ? a : turnbuckle(K, C, a, j, tbL), j, wr); }
    K.box(-0.004, 0.004, j[2] - 0.03, j[2] + 0.03, j[1] - 0.035, j[1] + 0.03, C.steel); wire(K, C, j, X.crane, wr);
    if (adj === 'tackle') {     // a car of two blocks riding on the legs, hauled down by a tackle to squeeze them together
      const f = 0.62, m = [0, mix(yq, j[1], f), mix(sq, j[2], f)], g = tq * (1 - f); for (const sd of [-1, 1]) blk(K, C, [sd * g, m[1], m[2]], 0.02, 's', 0); K.rod(off(m, -g), off(m, g), 0.004, C.steel, { seg: 5 });
      blk(K, C, off(m, 0, -0.05), 0.024, 's', 1); blk(K, C, [0, yq + 0.08, sq + 0.02], 0.024, 's', -1); tackle(K, C.sheet, off(m, 0, -0.07), [0, yq + 0.1, sq + 0.02], 3, 0.008, 0);
    }
    return;
  }
  const a = [R.backstayT ?? (D.rudder.hung && !D.wheels ? Math.min(0.24, tq * 0.6) : 0), yq + 0.03, sq], e = X.crane, up = (d) => toward(a, e, d), dB = e.map((v, i) => v - a[i]); strap(a[0]);
  if (adj === 'cascade') { const j = up(1.7); wire(K, C, j, e, wr); blk(K, C, j, 0.026, 't', 1); blk(K, C, off(a, 0, 0.07), 0.026, 't', -1); tackle(K, C.sheet, off(j, 0, -0.03), off(a, 0, 0.1), 3, 0.008, 0); }
  else if (adj === 'hydraulic') { turned(K, C.steel, up(0.02), dB, [[0.009, 0], [0.009, 0.1], [0.024, 0.11], [0.024, 0.42], [0.016, 0.43], [0.011, 0.44], [0.011, 0.66], [0.006, 0.67], [0.006, 0.72]], 8); K.rod(off(up(0.2), 0, 0, 0), off(up(0.2), 0.0, 0.03, 0.14), 0.007, C.black, { seg: 5 }); wire(K, C, up(0.72), e, wr); }
  else wire(K, C, turnbuckle(K, C, a, e, tbL), e, wr);
}

// ---------------------------------------------------------------------------------------------- the boom and what swings with it
function boom(X) {
  const { K, C, D, R, S, foot, nk, w, face, din, tri, mid, big, rot, q, b, bd, yb, onBoom, s0, aft, W } = X;
  const g = face(nk, -1), sec = section(din ? 'oval' : 'box', b, bd, 12), P = (s, ...f) => [0, yb(s), s, ...f], under = (s, d = 0) => [0, yb(s) - bd - d, s];
  if (!R.boomless) { loft(K, C.spar, [P(s0), P(aft)], sec); loft(K, C.black, [P(aft + 0.045, 1.05), P(aft - 0.012, 1.05)], sec); loft(K, din ? C.black : C.alu, [P(s0 + 0.012, 1.05), P(s0 - 0.05, 1.05)], sec); }
  if (!din) loft(K, C.black, [s0 - 0.07, R.clewS + 0.06].map((v) => [0, yb(v) + bd + 0.0006, v]), [[0.005, -0.001], [0.005, 0.001], [-0.005, 0.001], [-0.005, -0.001]]);      // the groove for the sail's foot
  if (!R.boomless) K.box(-0.011 * q, 0.011 * q, s0 - 0.005, g - 0.014 * q, nk - 0.027 * q, nk + 0.027 * q, din ? C.black : C.steel);            // the toggle between the lugs
  // the clew's car and the outhaul over the sheave in the boom end, its tail under the boom to a cleat
  const cl = R.clewS, top = (s) => yb(s) + bd; if (!R.boomless) { K.box(-0.012 * q, 0.012 * q, cl - 0.035, cl + 0.035, top(cl) - 0.002, top(cl) + 0.022, C.black); K.rod([0, top(cl) + 0.012, cl - 0.03], [0, top(aft) + 0.006, aft + 0.01], 0.003, C.sheet, { seg: 4, open: true }); }
  if (!R.boomless) { K.rod([-0.008, top(aft) - 0.004, aft + 0.012], [0.008, top(aft) - 0.004, aft + 0.012], 0.016 * q + 0.004, C.black, { seg: 8 }); K.rod([0, top(aft) + 0.002, aft - 0.012], [0, top(aft) + 0.03, aft - 0.012], 0.004, C.steel, { seg: 5 }); }
  X.boomEnd = [0, top(aft) + 0.03, aft - 0.012];
  if (!din) { const a = X.piv - 0.42 * X.E, e = X.piv - 0.2 * X.E; K.rod(under(a, 0.004), under(e, 0.006), 0.003, C.sheet, { seg: 4, open: true }); K.box(-0.013, 0.013, e - 0.03, e + 0.03, yb(e) - bd - 0.02, yb(e) - bd, C.black); }
  // the mainsheet's blocks, each on a bail under the boom, where the sailing specification hangs the sheet
  const r = din ? 0.022 : big ? 0.036 : mid ? 0.03 : 0.026, p = onBoom(W.block, W.drop), n = W.ends.length; p[1] = Math.min(p[1], yb(p[2]) - bd - 0.014 - r);
  X.blocks = W.ends.map((_, i) => off(p, (i - (n - 1) / 2) * 0.075));
  for (const e of X.blocks) { blk(K, C, e, r, 't', 1); sweep(K, C.steel, [[e[0] - b * 0.85, yb(e[2]) - bd * 0.35, e[2]], [e[0] - b * 0.5, e[1] + r + 0.012, e[2]], [e[0] + b * 0.5, e[1] + r + 0.012, e[2]], [e[0] + b * 0.85, yb(e[2]) - bd * 0.35, e[2]]], 0.004, 4); }
  if (din && W.block < 0.8) blk(K, C, off(under(aft + 0.1), 0, -0.012 - r), r, 't', 1);
  // the vang: a tackle between fiddle blocks, or a rigid strut with its tackle
  const vs = X.at(nk) - 0.28 * R.E, vb = under(vs, 0.03), v0 = X.vangFoot;
  if (!R.boomless) K.box(-0.005, 0.005, vs - 0.03, vs + 0.03, vb[1] - 0.004, vb[1] + 0.034, C.steel);
  if (X.vang === 'rod') {
    const m = C.spar === C.alu ? C.alu : C.spar, a = off(v0, 0, 0.02, -0.02), e = off(vb, 0, 0, 0.02); K.rod(a, mixP(a, e, 0.62), 0.026 * q, m, { seg: 8 }); K.rod(mixP(a, e, 0.6), e, 0.019 * q, m, { seg: 8 }); K.rod(mixP(a, e, 0.6), mixP(a, e, 0.63), 0.03 * q, C.black, { seg: 8 });
    for (const [pt, o] of [[a, 1], [e, -1]]) K.box(-0.014, 0.014, pt[2] - 0.03, pt[2] + 0.03, pt[1] - 0.03, pt[1] + 0.03, C.black);
    const t0 = off(mixP(a, e, 0.12), 0, -0.05), t1 = off(mixP(a, e, 0.9), 0, -0.05); blk(K, C, t0, 0.022, 't', 0); blk(K, C, t1, 0.022, 't', 0); tackle(K, C.sheet, t0, t1, 3, 0.008, 0);
  } else if (X.vang) {
    const a = off(v0, 0, 0.03, -0.03), e = off(vb, 0, -0.035, 0.02), u = toward(a, e, 0.05), d = toward(e, a, 0.05);
    for (const [pt, o] of [[a, u], [e, d]]) { blk(K, C, pt, 0.024 * q, 't', 0); blk(K, C, toward(pt, o, 0.036 * q), 0.015 * q, 't', 0); }
    tackle(K, C.sheet, u, d, mid ? 4 : 3, 0.007, 0); K.rod(a, v0, 0.004, C.steel, { seg: 4 }); K.rod(e, vb, 0.004, C.steel, { seg: 4 });
  }
  // reef lines: a cheek block on the port side, the line forward along the boom to a cleat
  const reefs = R.reefs ?? (din || tri ? 0 : X.racer ? 1 : 2);
  for (let i = 0; i < reefs; i++) {
    const sa = X.piv - X.E * (0.87 - 0.14 * i), sf = X.piv - X.E * (0.14 + 0.07 * i), y = (s) => yb(s) + bd * (0.25 - 0.5 * i);
    K.rod([-b - 0.016, y(sa), sa], [-b + 0.002, y(sa), sa], 0.02, C.black, { seg: 8 }); K.rod([-b - 0.008, y(sa), sa - 0.015], [-b - 0.008, y(sf), sf + 0.06], 0.0032, i ? C.sheet : C.red, { seg: 4, open: true });
    horn(K, C.alu, [-b * 0.99, y(sf), sf], [-1, 0, 0], [0, 0, 1], 0.1); K.box(b - 0.002, b + 0.012, sa - 0.02, sa + 0.02, y(sa) - 0.008, y(sa) + 0.008, C.steel);
  }
  // a rotating mast's arm, with the tackle to the boom that sets how far it turns
  if (rot && R.rotArm !== false) { const a = [0, nk - 0.24, face(nk - 0.24, -1) + 0.01], e = off(a, 0, -0.04, -0.42), u = under(e[2] - 0.2); K.rod(a, e, 0.013, C.spar, { seg: 6 }); blk(K, C, e, 0.018, 't', 0); blk(K, C, off(u, 0, -0.03), 0.018, 't', 1); tackle(K, C.sheet, e, off(u, 0, -0.03), 2, 0.008, 0); }
  if (X.poleAt === 'boom') { const t = X.pr + 0.04, y = (s) => yb(s) - bd - X.pr - 0.006, a = X.piv - 0.08 * X.E, e = Math.max(aft + 0.1, a - X.pl); pole(X, [t, y(a), a], [t, y(e), e]); for (const s of [mix(a, e, 0.15), mix(a, e, 0.85)]) K.add(new THREE.TorusGeometry(X.pr + 0.007, 0.004, 4, 10).translate(t, y(s), -s), C.steel); }
}

/** A spinnaker pole from a to b, with its end fittings. */
function pole(X, a, b) {
  const { K, C, pr } = X, d = b.map((v, i) => v - a[i]), len = dist(a, b);
  turned(K, C.alu, a, d, [[pr * 0.7, 0.07], [pr, 0.1], [pr, len - 0.1], [pr * 0.7, len - 0.07]], 8);
  for (const [p, o] of [[a, 1], [b, -1]]) turned(K, C.black, p, d.map((v) => v * o), [[pr * 0.45, 0], [pr * 0.8, 0.012], [pr * 0.8, 0.075], [pr * 0.72, 0.085]], 6);
}

// ---------------------------------------------------------------------------------------------- the mainsail put away
function stowedMain(X) {
  const { K, C, D, R, S, top, hounds, nk, at, w, face, din, tri, mid, big, b, bd, yb, s0, aft, W, stow } = X, h = 0.13 + 0.011 * R.P;
  if (stow === 'rolled') {
    if (tri && !din) rolled(K, C.sail, [0, yb(aft + 0.06), aft + 0.06], [0, yb(s0 + 0.05), s0 + 0.05], 0.06 + 0.007 * R.P, 0.6, C.cover, (s0 - aft) * 1.3);
    else { const r = 0.036 + 0.004 * R.P, a = [0, yb(aft + 0.1) + bd + r * 0.85, aft + 0.1], e = [0, yb(s0 + 0.06) + bd + r * 0.85, s0 + 0.06]; rolled(K, C.sail, a, e, r, 0.55); for (const f of [0.15, 0.5, 0.85]) { const p = mixP(a, e, f); K.add(new THREE.TorusGeometry((r + bd) * 0.62, 0.006, 4, 10).scale(0.8, 1.25, 1).translate(0, p[1] - (r + bd) * 0.48, -p[2]), C.cover); } }
  } else if (stow) {
    // sections from the clew to the mast: [half-width, height above the boom's middle], the edge under the boom first, the crown last
    const g = face(nk, -1), f1 = face(nk, 1) + 0.014, col = stow !== 'flaked', ss = [...range(aft + 0.1, s0 + 0.04, 0.3), ...(col ? [g - 0.01, mix(g, f1, 0.5), f1 - 0.03, f1] : [g - 0.012])], n = ss.length;
    const rows = ss.map((s, i) => {
      const f = clamp((s - aft) / (s0 - aft), 0, 1), z = clamp((s - s0) / (g - s0), 0, 1), end = i === 0 || i === n - 1 ? (col || !i ? 0.35 : 0.6) : 1, wob = 1 + (stow === 'flaked' ? 0.1 : 0.04) * Math.sin(i * 2.4);
      let H, wd, p;
      if (stow === 'pack') { H = h * mix(0.9, 1.75, f ** 0.8) + z * 0.2; wd = Math.max(w * z + 0.014, h * mix(0.46, 0.66, f)) * end; p = [[b * 0.9, -bd * 0.6], [wd * 0.92, -bd * 0.15], [wd * 1.06, bd + 0.3 * H], [wd * 0.96, bd + 0.75 * H], [wd * 0.7, bd + H], [wd * 0.38, bd + H * 0.985], [wd * 0.14, bd + H * 0.93], [0, bd + H * 0.9]]; }
      else if (stow === 'flaked') { H = h * mix(0.42, 0.85, f) * (i === n - 1 ? 1.25 : 1); wd = h * mix(0.36, 0.56, f) * end; p = [[b * 0.8, -bd * 0.5], [wd * wob, -bd * 0.2], [wd * 0.74, bd * 0.3], [wd * (2 - wob), bd * 0.6 + 0.1 * H], [wd * 0.7, bd + 0.3 * H], [wd * 0.9 * wob, bd + 0.48 * H], [wd * 0.55, bd + 0.68 * H], [wd * 0.62 * (2 - wob), bd + 0.84 * H], [wd * 0.2, bd + 0.97 * H], [0, bd + H]]; }
      else { H = h * mix(0.55, 1.45, f ** 0.7) + z * (0.1 + 0.035 * R.P); wd = Math.max((w + 0.012) * z, h * mix(0.3, 0.52, f)) * end; p = [[Math.min(b * 0.7, wd), -bd - 0.002], [Math.max(b + 0.006, wd * 0.75) * end, -bd * 0.3], [wd * wob, bd * 0.4 + 0.12 * H], [wd * 0.95, bd + 0.45 * H], [wd * 0.7 * (2 - wob), bd + 0.74 * H], [wd * 0.36, bd + 0.93 * H], [wd * 0.12, bd + 0.99 * H], [0, bd + H]]; }
      return [...p.map(([t, y]) => V(t, yb(s) + y, s)), ...p.slice(0, -1).reverse().map(([t, y]) => V(-t, yb(s) + y, s))];
    });
    const m = stow === 'flaked' ? C.sail : C.cover, mid2 = rows[0].length >> 1, crown = (i) => [0, rows[i][mid2].y, ss[i]]; if (stow === 'flaked') for (let j = 0; j < rows[0].length - 1; j++) K.grid(rows.map((r) => [r[j], r[j + 1]]), m); else K.grid(rows, m);
    for (const r of [rows[0], rows.at(-1)]) K.grid([r, r.map(() => r[0].clone().lerp(r[r.length - 1], 0.5).setY((r[0].y + r[mid2].y) / 2))], m);
    if (stow === 'flaked') for (const i of range(1, n - 2, 3).map(Math.round)) { const r = rows[i].map((v) => { const c = new THREE.Vector3(0, yb(ss[i]) + bd * 0.5, -ss[i]); return v.clone().sub(c).multiplyScalar(1.06).add(c); }); K.grid([r.map((v) => v.clone().setZ(v.z - 0.022)), r.map((v) => v.clone().setZ(v.z + 0.022))], C.cover, { flip: true }); }
    else {
      sweep(K, stow === 'pack' ? C.black : C.sheet, ss.slice(1, col ? -4 : -1).map((s, i) => off(crown(i + 1), 0, 0.002)), 0.004, 3);           // the zip, or the seam along the top
      if (stow === 'cover') for (const s of range(aft + 0.3, s0 - 0.2, 0.42)) K.box(-b * 0.55, b * 0.55, s - 0.008, s + 0.008, yb(s) - bd - 0.012, yb(s) - bd, C.steel);                  // the lacing hooks under the boom
      if (stow === 'pack' && R.lazyJacks !== false) for (const sd of [-1, 1]) {
        const yj = mix(nk, hounds, 0.55), a = [sd * w * 0.9, yj, at(yj)], e = [0.35, 0.72].map((f) => { const i = Math.round(mix(0, n - 5, f)); return [sd * rows[i][4].x, rows[i][4].y, ss[i]]; }), j = mixP(a, mixP(e[0], e[1], 0.5), 0.6);
        for (const pt of [a, ...e]) K.rod(j, pt, 0.0035, C.sheet, { seg: 4, open: true });
      }
    }
  }
  // the sheet's parts between the boom's blocks and the car, the arch or a dinghy's block on the floor
  W.ends.forEach((e, i) => tackle(K, C.sheet, off(X.blocks[i], 0, -0.02), off(e, 0, 0.05), din ? 2 : W.ends.length > 1 || !mid ? 3 : 4, din ? 0.016 : 0.011, 0, big ? 0.005 : din ? 0.0036 : 0.0042));
  // what holds the boom up: a wire topping lift, or on a racer the main halyard made fast to its end
  if (R.toppingLift ?? (!X.free && X.vang !== 'rod' && stow !== 'pack')) { const rope = X.racer || din || tri; K.rod(X.boomEnd, X.sheave, rope ? 0.0038 : 0.0022, rope ? C.sheet : C.steel, { seg: 4, open: true }); }
}

// ---------------------------------------------------------------------------------------------- headsails put away
function headsails(X) {
  const { K, L, C, D, R, S, hounds, face, din, tri, mid, big, mh } = X, J = S.headsails[0];
  const sy = L.sheer(R.tack), p0 = [0, sy + (din ? 0.04 : 0.07), R.tack - 0.01], H = [0, hounds, face(hounds, 1) + (mh ? 0.05 : 0.014)], at = (y) => mixP(p0, H, (y - p0[1]) / (H[1] - p0[1]));
  if (J && !R.noJib) K.as('jibStow', () => {
    if (R.furler) { const a = at(J.tack[0] + 0.14), e = at(J.head[0] - 0.22); rolled(K, C.cover, a, e, big ? 0.07 : 0.058, 0.3, C.sail, dist(a, e) * 1.1); K.rod(off(at(J.tack[0] + 0.9), 0, 0, -0.07), off(at(J.tack[0] + 0.9), 0, -0.25, -0.13), 0.012, C.sheet, { seg: 6 }); return; }
    if (din) { const a = R.mast + 0.4, e = R.tack - 0.22; rolled(K, C.sail, [0.09, L.deckY(a, 0.09) + 0.045, a], [0.04, L.deckY(e, 0.04) + 0.04, e], 0.045, 0.4, C.sheet, 2); return; }
    // hanked on: in its bag on the foredeck, the tack still at the stem
    const T = D.trunk, e = R.tack - 0.22, a = Math.max(e - 1.5, T ? Math.max(T.fwd + 0.1, (D.foreHatch ?? T.fwd + 0.55) + 0.32) : 0), r = mid ? 0.13 : 0.1, n = 7; if (e - a < 0.6) return;
    const pts = range(0, n, 1).map((i) => { const f = i / n, s = mix(a, e, f), t = -Math.min(mix(0.3, 0.06, f), L.De(s) - r - 0.08); return [t, L.deckY(s, -t) + r * 0.78, s]; });
    sweep(K, C.cover, pts, (f) => r * (f === 0 || f === 1 ? 0.3 : f < 0.2 ? 0.82 : mix(1, 0.62, f)), 8); sweep(K, C.sheet, pts.slice(1, -1).map((p) => off(p, 0.015, r * 0.86)), 0.004, 3);
    K.rod(off(pts.at(-1), 0, 0, 0.0), [0, sy + 0.12, R.tack - 0.06], 0.004, C.sheet, { seg: 4 });
  });
  // halyards at rest: the jib's made fast at the stem, the spinnaker's at the pole's ring
  if (J && !R.noJib && !R.furler) K.as('jibStow', () => K.rod([0, sy + 0.11, R.tack - 0.075], [0, hounds - (mh ? 0.02 : 0.19), face(hounds, 1) + (mh ? 0.03 : 0.012)], din ? 0.003 : 0.004, C.red, { seg: 4, open: true }));
  if (X.sym && !din) K.as('jibStow_symmetric', () => { const y = X.poleAt === 'mast' ? X.sym.tack[0] + 0.5 : X.ringY, e = mh ? [0, hounds - 0.02, face(hounds, 1) + 0.02] : [0, hounds + 0.1, face(hounds + 0.1, 1) + 0.05]; K.rod([0, y, face(y, 1) + 0.045], e, 0.004, C.black, { seg: 4, open: true }); });
  // a screecher stays rolled on its own luff, from the furler at the bowsprit's end to the mast
  const sc = D.sprit && S.headsails.find((h) => h.kind === 'code0');
  if (sc) K.as(`jibStow_${sc.id}`, () => {
    const a = [0, sc.tack[0], sc.tack[1]], e = [0, sc.head[0], sc.head[1] + 0.02], d = e.map((v, i) => v - a[i]), len = dist(a, e);
    turned(K, C.black, toward(a, e, 0.03), d, [[0.012, 0], [0.05, 0.004], [0.05, 0.012], [0.03, 0.016], [0.03, 0.04], [0.05, 0.044], [0.05, 0.052], [0.014, 0.06]], 10); rolled(K, C.sail, toward(a, e, 0.14), toward(a, e, len - 0.3), 0.042, 0.3, C.cover, len * 0.9);
    turned(K, C.black, toward(a, e, len - 0.26), d, [[0.01, 0], [0.02, 0.005], [0.02, 0.06], [0.01, 0.066]], 6); K.rod(toward(a, e, len - 0.2), e, 0.003, C.sheet, { seg: 4 });
  });
}

/** A trimaran's bowsprit: the bobstay to the stem, the whisker stays to the floats' bows, and the tack block at its end. */
function spritGear(X) {
  const { K, L, C, D, din } = X, e = [0, L.sheer(L.loa) + 0.06, D.loa + D.sprit - 0.03], A = L.H.amas;
  K.rod(off(e, 0, 0.02, -0.02), off(e, 0, 0.065, 0), 0.005, C.steel, { seg: 5 }); K.rod(off(e, 0, 0.065, 0), off(e, 0, 0.02, 0.02), 0.005, C.steel, { seg: 5 }); blk(K, C, off(e, 0, -0.065), 0.02, 't', 1);
  if (din) return;
  let s = L.loa - 0.02; while (s > L.loa - 2 && L.keelLine(s) > 0.14) s -= 0.02;
  K.rod(off(e, 0, -0.035), [0, 0.15, s + 0.01], 0.003, C.steel, { seg: 5, open: true }); K.box(-0.004, 0.004, s - 0.02, s + 0.03, 0.1, 0.2, C.steel);
  if (A && D.sprit > 0.6) for (const sd of [-1, 1]) { const f = A.half.at(-1)[0] - 0.45; K.rod(off(e, 0, 0, -0.01), [sd * A.x, A.deck + 0.03, f], 0.003, C.steel, { seg: 5, open: true }); K.box(sd * A.x - 0.004, sd * A.x + 0.004, f - 0.02, f + 0.02, A.deck - 0.01, A.deck + 0.045, C.steel); }
}
