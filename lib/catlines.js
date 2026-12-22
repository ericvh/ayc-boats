// Lines of a beach catamaran's hulls. No graphics here.

import { range, mix, RHO, sailingWeight } from './shape.js';

const r3 = (x) => +x.toFixed(3);

/** Adds what the physics and the model need to D.cat: wl (half-breadths at the water) and yk (depths) of one hull, deep enough to float her. */
export function catLines(D) {
  const c = D.cat; if (c.wl) return D;
  const L = D.lwl, wl = range(0, 1, 0.1).map((f) => [r3(f * L), r3(Math.max(0.004, c.half * (f < 0.42 ? mix(c.aft ?? 0.7, 1, Math.sin((f / 0.42) * Math.PI / 2)) : 1 - ((f - 0.42) / 0.58) ** 2.1)))]);
  const shape = (f) => (f < 0.45 ? mix(c.sternDepth ?? 0.25, 1, Math.sin((f / 0.45) * Math.PI / 2) ** 0.8) : mix(1, c.forefoot ?? 0.55, ((f - 0.45) / 0.55) ** 2.4));
  let v = 0; for (let i = 0; i < 40; i++) { const f = (i + 0.5) / 40, k = Math.min(9, f * 10 | 0), b = mix(wl[k][1], wl[k + 1][1], f * 10 - k); v += 2 * 0.98 * (Math.PI / 2) * b * shape(f) * (L / 40); }
  const T = sailingWeight(D) / RHO / v;
  return { ...D, cat: { ...c, wl, yk: range(0, 1, 0.1).map((f) => [r3(f * L), r3(-T * shape(f))]) }, ...(D.sheeting === undefined ? { sheeting: sheeting(D) } : {}) };
}

/**
 * Where her sheets run, in the simulator's form (cat.js puts the fittings there): the mainsheet to a car that runs most of the rear beam,
 * the jib to cars on the front beam or (cat.selfTack) to one on a curved track ahead of it, a spinnaker to blocks on the hulls by the rear beam.
 */
function sheeting(D) {
  const c = D.cat, y = c.beamY + (c.beamR ?? 0.04), out = { main: { block: D.boomBlock ?? (D.rig.boomless ? 1 : 0.95), drop: 0.09, ends: [[0, r3(y + 0.085), c.rear]], track: r3(c.c - 0.45) } };
  for (const h of D.sails || []) out[h.id] = h.kind !== 'jib' ? { car: [c.c, r3(c.deck + 0.1), r3(c.rear + 0.3)], stbd: [] } : c.selfTack ? { track: { y: r3(y + 0.03), s: r3(c.front + 0.13), half: 0.7, bow: 0.1 } } : { car: c.jibLead ?? [0.42, r3(y + 0.05), c.front], stbd: [] };
  return out;
}
