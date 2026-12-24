// J/24 (Rod Johnstone, 1977).
// Published dimensions: LOA 24 ft, LWL 20 ft, beam 8 ft 11 in, draft 4 ft; I 26.25, J 9.5, P 28, E 9.75 ft. Weight, crew and sail areas are those of
// an ORC certificate.
// Published descriptions (boat tests in Practical Sailor and Sailing, Perry's design review, the class's encyclopedia entry): a plain flush deck
// with no seat backs, the traveller across the middle of the cockpit, winches on the cabin top, tracks for jib and genoa, a rudder on a plumb
// transom with a fixed outboard bracket, a keel-stepped mast with three internal halyards, swept spreaders and lowers led aft of the mast,
// a backstay adjuster, a sliding hatch with no hood, a forward hatch, four berths, a sink, and a portable icebox that is the companionway step.
// Estimated: hull sections, freeboard, the keel's sweep, every position and size on deck and below, the cockpit lockers' lids, the handrails,
// the one long window a side, the stern rail in one piece, the side the bracket is on.
export default {
  // what she is
  id: 'j24',
  name: 'J/24',
  type: 'keelboat',
  layout: 'fractional sloop, fixed keel, flush cockpit, four berths under a low coachroof',
  // hull and weights
  loa: 7.32,
  lwl: 6.1,
  beam: 2.71,
  draft: 1.22,
  weight: 1271,
  weighed: 'as her ORC certificate has her, with a crew of five (350 kg)',
  ballast: 431,
  crew: { n: 5, kg: 70 },
  phrf: { rating: 168, src: 'Austin Yacht Club' },
  sections: 'sport',
  overhang: 0.42,
  widest: 0.42,
  transom: 0.72,
  freeboard: [0.78, 0.8, 0.98],
  reverse: -0.12,
  camber: 0.05,
  residuary: ['sport', 0.9],
  // keel, rudder and steering
  keel: { centre: 3.75, chord: 0.86, root: 1.12, tip: 0.66, sweep: 0.68, le: 4.35 },
  rudder: { hung: true, s: -0.16, chord: 0.38, draft: 0.95, head: 0.88, top: 0.62 },
  tiller: { y: 0.98, length: 1.15 },
  // rig and sails
  rig: { I: 8.13, J: 2.9, P: 8.54, E: 2.97, tack: 7.24, boom: 1.62, spreaders: 1, sweep: 0.2, keelStepped: true, spread: 0.72, halyards: 'internal', backstay: 'split', backstayAdj: 'tackle' },
  main: { area: 15.66, boomMax: 80 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.48, area: 18.79 },
    { id: 'symmetric', kind: 'symmetric', area: 41.8, foot: 5.2 },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.75, sheetY: 0.86, track: 0.55, bar: 0.78 },
  winch: [0.52, 1.18, 2.98],
  // deck and cockpit
  cockpit: { flush: true, aft: 0.5, fwd: 2.72, half: 0.95, well: 0.36, sole: 0.3, seat: 0.8, coaming: 0.86, footrest: false },
  trunk: { half: 0.86, fwd: 5.15, halfFwd: 0.34, aftH: 0.24, fwdH: 0.1, rake: 0.6, lean: 0.5, hatch: 0.6, sill: 0.52, windows: [[2.98, 4.2, 0.25, 0.78]], rails: 'teak', instruments: [] },
  toeRail: 'low',
  pushpit: true,
  ledAft: 0,
  foreHatch: 5.6,
  // below
  cabin: { type: 'cuddy', sole: -0.2, vee: 4.75, from: 3.05, seat: 0.36, aisle: 0.24, end: 6.35, galley: 'port' },
  placeAt: [{ id: 'cockpit', s: 2.3 }, { id: 'saloon', s: 3.3, heading: 20 }],
  // colours
  colours: { stripe: 0x1f3f7a, cover: 0x1f3f7a, bottom: 0x20354f },
  bootTop: 0.05,
};
