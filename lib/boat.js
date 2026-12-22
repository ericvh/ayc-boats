// Puts a keelboat, or a trimaran with a cockpit, together from her boat.js.
// placeAt in boat.js: { <place id>: { t, s, y, heading, label } } moves or renames one of the places worked out here; null takes it away. A list of { id, t, s, ... } does the same.

import { Kit } from 'boats/kit.js';
import { linesOf, clamp, mix } from './shape.js';
import { rigOf, sailingOf } from './spec.js';
import { colours } from './colours.js';
import { hullSkin, appendages } from './hull.js';
import { layout, buildDeck } from './deck.js';
import { fittings } from './fittings.js';
import { buildCabin, dryOutline, cabinPlaces } from './cabin.js';
import { dinghyGear, dinghyLayout, dinghyPlaces } from './dinghy.js';
import { buildRig } from './rig.js';
import { keelboat } from './defaults.js';
import { floats } from './trimaran.js';

const deg = (t, s, tt, ss) => Math.round((Math.atan2(tt - t, ss - s) * 180) / Math.PI);

/** wheel.stand in boat.js: how far behind the wheel the `helm` place stands (0.42 m). wheel.standT: how far to starboard of the wheel (0).
 * cabin.bulkheadT: how far to starboard of the middle the `bulkhead` place stands (0): beside a mast that comes down through the cabin.
 * D0: her boat.js. X: her own pieces, from a detail.js beside it: { extra(K, C, { D, L, G, R, S }) }, run after the rest is built. */
export function makeBoat(D0, X = {}) {
  const D = keelboat(D0), L = linesOf(D), R = rigOf(D, L), S = sailingOf(D), G = layout(D, L), c = D.cockpit, T = D.trunk;
  if (D.dinghy) dinghyLayout(D, L, G, R);
  const P = [], put = (id, label, t, s, y, heading) => P.push({ id, label, t: +t.toFixed(2), s: +s.toFixed(2), y: +y.toFixed(2), heading });
  const mid = mix(c.aft, c.fwd, 0.55), seatY = c.flush ? L.deckY(mid, c.well + 0.3) : c.seat, seatT = c.flush ? c.well + 0.28 : mix(c.well, Math.min(c.half, L.De(mid) - 0.12), 0.5), stand = c.well > 0.16;
  put('cockpit', 'Cockpit', stand ? 0 : seatT, mid, stand ? c.sole : seatY, 0);
  if (D.wheels) put('helm', 'At the wheel', (D.wheels[D.wheels.length - 1] ?? 0) + (D.wheel.standT ?? 0), D.wheel.s - (D.wheel.stand ?? 0.42), c.sole, 0); else { const s = clamp(D.rudder.s + D.tiller.length * 0.7, c.aft + 0.2, c.fwd - 0.2); put('helm', 'At the tiller', c.flush ? c.well + 0.25 : mix(c.well, G.ch(s), 0.45), s, c.flush ? L.deckY(s, c.well + 0.25) : c.seat, -12); }
  if (T) {
    const B = D.cabin, a = c.fwd;
    put('companionway', 'Companionway', 0, a + 0.55, B.sole + 0.02, 0);
    put('saloon', B.type === 'cuddy' ? 'Cabin' : 'Saloon', 0, B.type === 'cuddy' ? mix(a, B.vee, 0.5) : mix(B.galleyTo ?? a + 1.2, B.main, 0.25), B.sole + 0.02, 0);
    if (B.type !== 'cuddy') { put('galley', 'Galley', 0, mix(a, B.galleyTo ?? a + 1.2, 0.75), B.sole + 0.02, B.galley === 'starboard' ? 95 : -95); put('bulkhead', 'Main bulkhead, looking aft', B.bulkheadT ?? 0, B.main - 0.15, B.sole + 0.02, 180); }
    if (B.fore) put('head', 'Between the head and the locker', 0, mix(B.main, B.fore, 0.45), B.sole + 0.02, B.galley === 'starboard' ? -80 : 80);
    put('vberth', 'Forward berths', 0, (B.type === 'cuddy' ? B.vee : B.fore ?? B.vee ?? B.main + 0.6) - (B.type === 'cuddy' ? 0.2 : 0.12), B.sole + 0.02, 0);
    put('cabintop', 'Cabin top, looking aft', 0.3, Math.min(R.mast - 0.4, G.k - 0.25), G.roofY(Math.min(R.mast - 0.4, G.k - 0.25), 0.3), 180);
  }
  const sd = T ? mix(c.fwd, T.fwd, 0.35) : mix(c.fwd, L.loa, 0.12); put('sidedeck', 'Side deck', L.De(sd) - 0.22, sd, L.deckY(sd, L.De(sd) - 0.22), 0);
  const fd = Math.min(L.loa - 1, T ? T.fwd + 0.5 : c.fwd + 0.9); put('foredeck', 'Foredeck', 0.12, fd, L.deckY(fd, 0.1), 0); put('stem', 'Bow, looking aft', 0, L.loa - 0.7, L.deckY(L.loa - 0.7, 0), 180);
  if (D.amas) { const s = mix(D.amas.beams[0], D.amas.beams[1], 0.55); put('net', 'On the net', mix(D.hullBeam / 2, D.amas.x, 0.5), s, D.amas.netY, -30); put('float', 'On the float, looking across', D.amas.x, s, D.amas.deck + 0.03, -90); }
  if (D.dinghy) dinghyPlaces(P, D, L, G);
  for (const p of D.places || []) { const i = P.findIndex((q) => q.id === p.id); if (i < 0) P.push(p); else P[i] = p; }      // a place of her own with the id of a built one takes its place
  if (T) cabinPlaces(P, D, G);
  for (const [id, o] of Array.isArray(D.placeAt) ? D.placeAt.map((q) => [q.id, q]) : Object.entries(D.placeAt || {})) { const i = P.findIndex((p) => p.id === id); if (i >= 0) { if (o) Object.assign(P[i], o); else P.splice(i, 1); } }

  const spec = { name: D.name, short: D.short || D.name, layout: D.layout, loa: D.loa, beam: D.beam, draft: D.draft, lwl: D.lwl, displacement: D.weight };
  if (T) { const y = G.roofY(G.hatch + 0.3, 0) - 0.035 - D.cabin.sole; spec.headroom = +y.toFixed(2); if (y < 1.86) spec.stoop = true; }
  return {
    PLACES: P, SAILING: S, SPEC: spec, L, G, R,
    build(M) {
      const K = new Kit(), C = colours(D, M);
      hullSkin(K, L, C, { stripe: D.sheerStripe === null ? null : D.sheerStripe || [0.17, 0.05], notch: c.open ? [G.tub ? G.tub.win(0) : c.flush ? c.well : G.ch(L.aft), c.sole] : D.outboard?.well ? [D.outboard.well[0], L.sheer(0) - D.outboard.well[1]] : null, boot: D.bootTop ?? 0.05 });
      appendages(K, L, C, D); if (!G.tub) { buildDeck(K, L, C, D, G); fittings(K, L, C, D, G, R, S); }
      let dry = null;
      if (T) { K.below(() => buildCabin(K, L, C, D, G, R)); dry = [dryOutline(L, G, D.cabin.end ?? L.b - 0.35)]; }
      else if (c.sole < 0.12) dry = [dryOutline(L, G, c.fwd)];
      const onRoof = T && R.mast < T.fwd - 0.02, foot = G.foot ?? (onRoof ? G.roofY(R.mast, 0) : L.deckY(R.mast, 0));
      buildRig(K, L, C, D, R, S, { foot, through: T && R.keelStepped ? D.cabin.sole : null });
      if (D.amas) floats(K, L, C, D);
      if (D.sprit) K.rod([0, L.sheer(L.loa - 1.2) + 0.06, L.loa - 1.2], [0, L.sheer(L.loa) + 0.06, D.loa + D.sprit], D.spritR ?? 0.035, C.black, { seg: 12, r2: (D.spritR ?? 0.035) * 0.8 });      // spritR: the bowsprit's radius
      if (D.dinghy) dinghyGear(K, C, { D, L, G, R, S });
      X.extra?.(K, C, { D, L, G, R, S });
      const out = K.build(); out.group.name = D.id;
      return { ...out, places: P, spec, ...(dry ? { dry } : {}) };
    },
  };
}
