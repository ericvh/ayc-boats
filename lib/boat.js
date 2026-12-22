// Puts a keelboat, or a trimaran with a cockpit, together from her boat.js.

import { Kit } from 'boats/kit.js';
import { linesOf, clamp, mix } from './shape.js';
import { rigOf, sailingOf } from './spec.js';
import { V, colours, hullSkin, foil, bulb, tiller } from './parts.js';
import { layout, buildDeck, fittings, buildCabin, dryOutline } from './keelboat.js';
import { buildRig } from './rig.js';
import { keelboat } from './defaults.js';
import { floats } from './trimaran.js';

/** Keel, or centreboard, and rudder. */
export function appendages(K, L, C, D) {
  const k = D.keel, le = k.le ?? k.centre + k.chord * 0.55, root = Math.min(-0.02, L.keelLine(k.centre) + 0.06), tip = -D.draft, sweep = k.sweep ?? 0.25 * (D.draft + root), F = k.rows;
  if (F) foil(K, C.bottom, F.map(([y, s, c, th]) => [y, s, c, th ?? 0.09]));
  else if (k.type === 'swing') K.as('keel', () => { foil(K, C.bottom, [[root + 0.02, le, k.chord * 1.05, 0.09], [mix(root, tip, 0.6), le - sweep * 0.6, k.chord * 0.95, 0.09], [tip, le - sweep, k.chord * 0.72, 0.09]]); }, { root });
  else if (k.kind === 'board') { const top = k.top ?? L.sheer(k.centre) + 0.12; K.as('board0', () => foil(K, C.foil, [[top, le, k.chord, 0.055], [root, le, k.chord, 0.07], [mix(root, tip, 0.7), le - sweep * 0.4, k.chord * 0.95, 0.09], [tip, le - sweep, k.chord * 0.6, 0.09]]), { at: [0, k.deckY ?? L.sheer(k.centre), k.centre], top, tip }); }
  else {
    foil(K, C.bottom, [[root + 0.05, le + 0.08, (k.root ?? k.chord * 1.2) + 0.12, 0.13], [root - 0.1, le, k.root ?? k.chord * 1.2, 0.11], [mix(root, tip, 0.55), mix(le, le - sweep, 0.55), mix(k.root ?? k.chord * 1.2, k.tip ?? k.chord * 0.8, 0.55), 0.11], [tip, le - sweep, k.tip ?? k.chord * 0.8, k.fat ?? 0.13]]);
    const s = le - sweep, c = k.tip ?? k.chord * 0.8; if (k.bulb) bulb(K, C.bottom, tip + k.bulb[1] * 0.7, s - c * 0.5 - k.bulb[0] * 0.55, s - c * 0.5 + k.bulb[0] * 0.45, k.bulb[1]);
    if (k.wing) for (const sd of [-1, 1]) K.grid([[0, 0], [0.5, -0.03], [1, -0.06]].map(([f, d]) => [0.95, 0.5, 0.05].map((x, i) => V(sd * f * k.wing, tip + 0.05 + d + (i === 1 ? 0.025 : 0), s - c * (0.1 + 0.8 * (1 - x)) - f * 0.12))), C.bottom), K.grid([[0, 0], [0.5, -0.03], [1, -0.06]].map(([f, d]) => [0.95, 0.5, 0.05].map((x, i) => V(sd * f * k.wing, tip + 0.03 + d - (i === 1 ? 0.025 : 0), s - c * (0.1 + 0.8 * (1 - x)) - f * 0.12))), C.bottom);
  }
  const r = D.rudder, blades = r.twin ? [-r.twin.x, r.twin.x] : [0], sr = r.s, hung = r.hung, headY = r.head ?? (D.cockpit ? D.cockpit.sole + 0.1 : 0.4);
  const blade = (t) => {
    const yT = hung ? r.top ?? 0.35 : Math.min(-0.01, L.keelLine(Math.max(0.05, sr)) + 0.03), cant = t ? Math.sign(t) * Math.tan((r.twin.cant * Math.PI) / 180) : 0;
    if (r.rows) return foil(K, C.bottom, r.rows);
    foil(K, hung ? C.foil : C.bottom, [[yT, sr + r.chord * 0.35, r.chord * (hung ? 0.92 : 1.12), 0.1], [mix(yT, -r.draft, 0.5), sr + r.chord * 0.36, r.chord * 1.02, 0.1], [-r.draft, sr + r.chord * 0.22, r.chord * 0.62, 0.1]], { t, cant });
  };
  K.as(D.wheels ? 'blade' : 'rudder', () => {
    blades.forEach(blade); const q = D.tiller;
    if (q) { if (hung) { K.box(-0.022, 0.022, sr - 0.02, sr + 0.1, D.dinghy ? 0.06 : -0.02, headY, q.wood === false ? C.black : C.wood); for (const y of [0.1, Math.min(headY - 0.1, L.sheer(0) - 0.12)]) K.box(-0.03, 0.03, sr + 0.08, -0.0 + Math.max(0.01, L.lean(0, 0.8)), y - 0.02, y + 0.02, C.steel); } else K.rod([0, L.keelLine(Math.max(0.1, sr)), sr], [0, q.y - 0.06, sr], 0.024, C.steel, { seg: 10 }); tiller(K, C, [q.y - 0.05, sr], [q.y + (q.rise ?? 0.08), sr + q.length], q.wood !== false); }
  }, { at: [0, headY, sr] });
}

const deg = (t, s, tt, ss) => Math.round((Math.atan2(tt - t, ss - s) * 180) / Math.PI);

export function makeBoat(D0) {
  const D = keelboat(D0), L = linesOf(D), R = rigOf(D, L), S = sailingOf(D), G = layout(D, L), c = D.cockpit, T = D.trunk;
  const P = [], put = (id, label, t, s, y, heading) => P.push({ id, label, t: +t.toFixed(2), s: +s.toFixed(2), y: +y.toFixed(2), heading });
  const mid = mix(c.aft, c.fwd, 0.55), seatY = c.flush ? L.deckY(mid, c.well + 0.3) : c.seat, seatT = c.flush ? c.well + 0.28 : mix(c.well, Math.min(c.half, L.De(mid) - 0.12), 0.5), stand = c.well > 0.16;
  put('cockpit', 'Cockpit', stand ? 0 : seatT, mid, stand ? c.sole : seatY, 0);
  if (D.wheels) put('helm', 'At the wheel', D.wheels[D.wheels.length - 1] ?? 0, D.wheel.s - 0.42, c.sole, 0); else { const s = clamp(D.rudder.s + D.tiller.length * 0.7, c.aft + 0.2, c.fwd - 0.2); put('helm', 'At the tiller', c.flush ? c.well + 0.25 : mix(c.well, G.ch(s), 0.45), s, c.flush ? L.deckY(s, c.well + 0.25) : c.seat, -12); }
  if (T) {
    const B = D.cabin, a = c.fwd;
    put('companionway', 'Companionway', 0, a + 0.55, B.sole + 0.02, 0);
    put('saloon', B.type === 'cuddy' ? 'Cabin' : 'Saloon', 0, B.type === 'cuddy' ? mix(a, B.vee, 0.5) : mix(B.galleyTo ?? a + 1.2, B.main, 0.25), B.sole + 0.02, 0);
    if (B.type !== 'cuddy') { put('galley', 'Galley', 0, mix(a, B.galleyTo ?? a + 1.2, 0.75), B.sole + 0.02, B.galley === 'starboard' ? 95 : -95); put('bulkhead', 'Main bulkhead, looking aft', 0, B.main - 0.15, B.sole + 0.02, 180); }
    if (B.fore) put('head', 'Between the head and the locker', 0, mix(B.main, B.fore, 0.45), B.sole + 0.02, B.galley === 'starboard' ? -80 : 80);
    put('vberth', 'Forward berths', 0, (B.type === 'cuddy' ? B.vee : B.fore ?? B.vee ?? B.main + 0.6) - (B.type === 'cuddy' ? 0.2 : 0.12), B.sole + 0.02, 0);
    put('cabintop', 'Cabin top, looking aft', 0.3, Math.min(R.mast - 0.4, G.k - 0.25), G.roofY(Math.min(R.mast - 0.4, G.k - 0.25), 0.3), 180);
  }
  const sd = T ? mix(c.fwd, T.fwd, 0.35) : mix(c.fwd, L.loa, 0.12); put('sidedeck', 'Side deck', L.De(sd) - 0.22, sd, L.deckY(sd, L.De(sd) - 0.22), 0);
  const fd = Math.min(L.loa - 1, T ? T.fwd + 0.5 : c.fwd + 0.9); put('foredeck', 'Foredeck', 0.12, fd, L.deckY(fd, 0.1), 0); put('stem', 'Bow, looking aft', 0, L.loa - 0.7, L.deckY(L.loa - 0.7, 0), 180);
  if (D.amas) { const s = mix(D.amas.beams[0], D.amas.beams[1], 0.55); put('net', 'On the net', mix(D.hullBeam / 2, D.amas.x, 0.5), s, D.amas.netY, -30); put('float', 'On the float, looking across', D.amas.x, s, D.amas.deck + 0.03, -90); }
  P.push(...(D.places || []));

  const spec = { name: D.name, short: D.short || D.name, layout: D.layout, loa: D.loa, beam: D.beam, draft: D.draft, lwl: D.lwl, displacement: D.weight };
  if (T) { const y = G.roofY(G.hatch + 0.3, 0) - 0.035 - D.cabin.sole; spec.headroom = +y.toFixed(2); if (y < 1.86) spec.stoop = true; }
  return {
    PLACES: P, SAILING: S, SPEC: spec, L, G, R,
    build(M) {
      const K = new Kit(), C = colours(D, M);
      hullSkin(K, L, C, { stripe: D.sheerStripe === null ? null : D.sheerStripe || [0.17, 0.05], notch: c.open ? [c.flush ? c.well : G.ch(L.aft), c.sole] : null, boot: D.bootTop ?? 0.05 });
      appendages(K, L, C, D); buildDeck(K, L, C, D, G); fittings(K, L, C, D, G, R, S);
      let dry = null;
      if (T) { K.below(() => buildCabin(K, L, C, D, G, R)); dry = [dryOutline(L, G, D.cabin.end ?? L.b - 0.35)]; }
      else if (c.sole < 0.12) dry = [dryOutline(L, G, c.fwd)];
      const onRoof = T && R.mast < T.fwd - 0.02, foot = onRoof ? G.roofY(R.mast, 0) : L.deckY(R.mast, 0);
      buildRig(K, L, C, D, R, S, { foot, through: T && R.keelStepped ? D.cabin.sole : null });
      if (D.amas) floats(K, L, C, D);
      if (D.sprit) K.rod([0, L.sheer(L.loa - 1.2) + 0.06, L.loa - 1.2], [0, L.sheer(L.loa) + 0.06, D.loa + D.sprit], 0.035, C.black, { seg: 12, r2: 0.028 });
      D.extra3d?.(K, C, { L, G, R, S });
      const out = K.build(); out.group.name = D.id;
      return { ...out, places: P, spec, ...(dry ? { dry } : {}) };
    },
  };
}
