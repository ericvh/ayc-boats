// West Wight Potter 15 (Stanley Smith).
// Published: LOA 15 ft, LWL 11 ft 10 in, beam 5 ft 6 in, draft 3 ft down and 7 in up, 475 lb; I 11, J 4.58, P 13.5, E 8.25 ft; mainsail 54 and jib 23 sq ft.
// Estimated: hull sections, freeboard, the board, the cabin and all positions. Her rig has no backstay: swept shrouds and the forestay hold the mast (as built).

export default {
  // what she is
  id: 'potter15',
  name: 'West Wight Potter 15',
  type: 'keelboat',
  layout: 'tiny cabin sloop with a daggerboard and hard chines',
  // hull and weights
  loa: 4.57,
  lwl: 3.61,
  beam: 1.68,
  draft: 0.91,
  weight: 215,
  ballast: 45,
  crew: { n: 2, kg: 75 },
  unballasted: true,
  kg: -0.1,
  sections: 'pram',
  overhang: 0.3,
  widest: 0.42,
  transom: 0.86,
  bowFull: 2.4,
  forefoot: 0.85,
  freeboard: [0.5, 0.5, 0.72],
  reverse: -0.06,
  counter: 0.06,
  residuary: 'tub',
  // keel, rudder and steering
  keel: { kind: 'board', shape: 'plate', up: 0.18, centre: 2.45, chord: 0.38, sweep: 0.05, top: 0.62, deckY: 0.35, ballastY: -0.5 },
  rudder: { hung: true, s: -0.12, chord: 0.24, draft: 0.62, head: 0.62, top: 0.34 },
  tiller: { y: 0.7, length: 0.8 },
  outboard: { t: -0.4, y: 0.2 },
  // rig and sails
  rig: { I: 3.35, J: 1.4, P: 4.11, E: 2.51, tack: 4.5, boom: 1.42, spreaders: 0, backstay: 'none' },
  main: { area: 5.05, roach: 1 },
  sails: [
    { id: 'jib', name: 'Working jib', kind: 'jib', area: 2.18, lp: 1 },
    { id: 'genoa', name: 'Genoa', kind: 'genoa', area: 3.6, lp: 1.5 },
  ],
  fit: { sheetS: 0.08, sheetY: 0.56, track: 0 },
  // deck and cockpit
  cockpit: { aft: 0.16, fwd: 1.75, half: 0.62, well: 0.3, sole: 0.1, seat: 0.36, coaming: 0.62 },
  trunk: { half: 0.56, fwd: 3.75, halfFwd: 0.34, aftH: 0.44, fwdH: 0.3, rake: 0.2, lean: 0.12, hatch: 0.5, door: 0.24, windows: [[2.05, 2.75, 0.3, 0.74]] },
  toeRail: 'low',
  lifelines: false,
  pulpit: true,
  winches: false,
  chine: 13,
  foreHatch: false,
  // below
  cabin: { type: 'cuddy', sole: -0.06, vee: 3.1, seat: 0.18, end: 3.95, aisle: 0.16 },
  placeAt: { saloon: { y: -0.3 }, vberth: { y: -0.3, t: 0.2, s: 2.75 } },
  // colours
  colours: { stripe: 0x2a5b9c, boot: 0x2a5b9c, cover: 0x2a5b9c, bottom: 0xe8e6df, foil: 0xb9bec3 },
};
