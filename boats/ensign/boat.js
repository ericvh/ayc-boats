// Pearson Ensign (Carl Alberg, 1962).
// Published: LOA 22 ft 6 in, LWL 16 ft 9 in, beam 7 ft, draft 3 ft, 3,000 lb with 1,200 lb of lead; I 25, J 7.5, P 25.4, E 11.1 ft; mainsail 140.8 and jib 93.75 sq ft; an 8 ft 8 in cockpit.
// Estimated: hull sections, freeboard, the long keel's outline and all positions.

export default {
  // what she is
  id: 'ensign',
  name: 'Ensign',
  type: 'keelboat',
  layout: 'full keel daysailer, big wooden-trimmed cockpit and a cuddy with two berths',
  // hull and weights
  loa: 6.86,
  lwl: 5.1,
  beam: 2.13,
  draft: 0.91,
  weight: 1361,
  ballast: 544,
  crew: { n: 3, kg: 80 },
  sections: 'classic',
  overhang: 0.82,
  widest: 0.47,
  deepest: 0.5,
  transom: 0.52,
  freeboard: [0.66, 0.6, 0.86],
  reverse: -0.2,
  counter: 0.3,
  stem: 1.6,
  // keel, rudder and steering
  keel: { centre: 2.95, chord: 2, ballastY: -0.62, rows: [[-0.14, 4.75, 3.45, 0.055], [-0.4, 4.25, 2.72, 0.075], [-0.68, 3.86, 2.16, 0.09], [-0.91, 3.55, 1.72, 0.09]] },
  rudder: { s: 1.55, chord: 0.48, draft: 0.86, rows: [[-0.1, 1.42, 0.42, 0.06], [-0.4, 1.5, 0.52, 0.06], [-0.86, 1.78, 0.5, 0.06]] },
  tiller: { y: 0.78, length: 1 },
  // rig and sails
  rig: { I: 7.62, J: 2.29, P: 7.75, E: 3.38, tack: 6.6, boom: 1.42, spreaders: 1, keelStepped: true },
  main: { area: 13.08, roach: 1 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 8.71, lp: 1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.7, sheetY: 0.78, track: 0.35 },
  // deck and cockpit
  cockpit: { aft: 0.95, fwd: 3.55, half: 0.82, well: 0.44, sole: 0.02, seat: 0.4, coaming: 0.8, wood: true, teak: true },
  trunk: { half: 0.72, fwd: 5, aftH: 0.24, fwdH: 0.17, halfFwd: 0.4, rake: 0.2, hatch: 0.45, sill: 0.24, windows: [[3.8, 4.55, 0.3, 0.72]], frames: 'wood' },
  wood: true,
  lifelines: false,
  foreHatch: false,
  // below
  cabin: { type: 'cuddy', sole: -0.12, vee: 4.7, from: 3.7, seat: 0.3, end: 5.7, head: false },
  // colours
  colours: { hull: 0x20406b, stripe: 0xe9e2cf, boot: 0xe9e2cf, bottom: 0x7a2a26, cover: 0x20406b, grip: 0xe8dfc4 },
};
