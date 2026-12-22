// Where a keelboat's cockpit, coachroof and cabin go when her boat.js does not say. No graphics here.

import { mix } from './shape.js';

/** Fills in cockpit, trunk, cabin, tiller, fit. Anything the boat gives herself is kept. */
export function keelboat(D) {
  if (D.type === 'cat' || D.filled) return D;
  const L = D.loa, B = D.hullBeam ?? D.beam, [fA, fM] = D.freeboard, big = L > 9.4, c0 = D.cockpit || {}, t0 = D.trunk, b0 = D.cabin || {};
  const c = { flush: false, aft: Math.max(0.35, 0.06 * L), fwd: 0.36 * L, half: Math.min(1.25, 0.37 * B), well: Math.min(0.46, 0.145 * B), sole: Math.max(0.2, fA - (big ? 0.62 : 0.55)), ...c0 };
  c.seat ??= c.flush ? fA : c.sole + (big ? 0.44 : 0.4); c.coaming ??= c.flush ? fA + 0.06 : mix(fA, fM, 0.5) + 0.17;
  const out = { ...D, filled: true, cockpit: c };
  const mast = (D.rig.tack ?? L - 0.12) - D.rig.J;
  if (t0 !== null) {
    const T = { half: 0.31 * B, fwd: 0.71 * L, lean: 0.22, hatch: 0.62, rake: 0.4, ...t0 }, sole = b0.sole ?? -0.3, H = b0.headroom ?? 1.7;
    T.aftH ??= Math.max(0.15, sole + H + 0.035 - 0.09 - fM - 0.03); T.fwdH ??= T.aftH * (big ? 0.62 : 0.68); T.halfFwd ??= T.half * 0.58;
    if (!T.windows) { const a = c.fwd + 0.35, b = T.fwd - T.rake - 0.2, n = T.panes ?? (big ? 3 : 2), w = (b - a - 0.18 * (n - 1)) / n; T.windows = Array.from({ length: n }, (_, i) => [a + i * (w + 0.18), a + i * (w + 0.18) + w, 0.3, 0.76]); }
    out.trunk = T;
    const type = b0.type ?? (L < 7 ? 'cuddy' : 'weekend'), C = { type, sole, seat: 0.4, ...b0 };
    C.style ??= D.sections === 'sport' || D.amas ? 'sport' : big && D.sections === 'wide' ? 'modern' : 'trad';
    C.main ??= Math.min(mast + 0.12, T.fwd - 0.5); if (type === 'cruiser') C.fore ??= C.main + (big ? 0.95 : 0.75); if (type === 'weekend' && (C.head ?? 'fore') === 'fore') C.fore ??= C.main + 0.72;
    C.vee ??= type === 'cuddy' ? T.fwd - 0.35 : (C.fore ?? C.main + 0.62); C.galleyTo ??= c.fwd + (big ? 1.55 : type === 'weekend' ? Math.min(1.15, (C.main - c.fwd) * 0.5) : 1.15) + (C.aft ? 0.8 : 0); C.aisle ??= big ? 0.42 : 0.33;
    out.cabin = C;
  }
  if (!D.wheels) out.tiller = { y: c.flush ? fA + 0.2 : c.seat + 0.28, length: Math.min(1.25, 0.15 * L), ...D.tiller };
  else out.wheel = { s: c.aft + 0.62, r: big ? 0.48 : 0.4, y: c.sole + 0.86, ...D.wheel };
  out.fit = { track: 0.3, ...D.fit }; out.fit.sheetS ??= big ? c.aft - 0.1 : 0.12; out.fit.sheetY ??= fA + 0.14;
  return out;
}
