// J/22 (Rod Johnstone, 1983).
// Published dimensions: LOA 22 ft 6 in, LWL 19 ft, beam 8 ft, draft 3 ft 10 in, 700 lb of ballast; I 24.8, J 8.8, P 26.1, E 9 ft; spinnaker 342 sq ft.
// Weight and crew are those of an ORC certificate. The class races under a mainsail, one jib and a spinnaker, with no genoa; the jib's area is the
// foretriangle's (109 sq ft, as published).
// Published descriptions (the class's encyclopedia entry and the reviews it quotes): a plumb transom with the J/24's rudder hung on it, a
// self-bailing cockpit some 7 ft long with no coamings, the traveller across the middle of it, jib winches on the coach roof, a small low cabin
// with one fixed rectangular port a side and teak trim, an adjustable backstay, lifelines and a stern rail only as options, a lifting eye for the
// crane, a small outboard.
// Estimated: hull sections, freeboard, every position and size on deck and below, the jib's tracks on the roof, the mainsheet's pedestal, the
// bracket's side, the layout below.

export default {
  // what she is
  id: 'j22',
  name: 'J/22',
  type: 'keelboat',
  layout: 'fractional sloop, fixed keel, outboard rudder, long cockpit without coamings and a low cuddy',
  // hull and weights
  loa: 6.86,
  lwl: 5.79,
  beam: 2.44,
  draft: 1.17,
  weight: 857,
  weighed: 'as her ORC certificate has her, with a crew of four (276 kg)',
  ballast: 318,
  crew: { n: 4, kg: 69 },
  phrf: { rating: 174, src: 'Austin Yacht Club' },
  sections: 'sport',
  overhang: 0.36,
  widest: 0.42,
  transom: 0.74,
  freeboard: [0.68, 0.7, 0.86],
  reverse: -0.1,
  camber: 0.05,
  residuary: ['sport', 0.92],
  // keel, rudder and steering
  keel: { centre: 3.5, chord: 0.72, root: 0.95, tip: 0.55, sweep: 0.38 },
  rudder: { hung: true, s: -0.15, chord: 0.33, draft: 0.86, head: 0.8, top: 0.55 },
  tiller: { y: 0.9, length: 1.1 },
  // rig and sails
  rig: { I: 7.56, J: 2.68, P: 7.96, E: 2.74, tack: 6.78, boom: 1.45, spreaders: 1, sweep: 0.3, halyards: 'internal', backstay: 'split', backstayAdj: 'tackle' },
  main: { area: 12.2 },
  sails: [
    { id: 'jib', name: 'Class jib', kind: 'jib', area: 10.14, lp: 1 },
    { id: 'symmetric', kind: 'symmetric', area: 31.8, foot: 4.4 },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.6, sheetY: 0.78, track: 0.5, bar: 0.68 },
  sheeting: {
    main: { block: 0.62, drop: 0.1, ends: [[0, 0.78, 1.6]], track: 0.5 },
    jib: { car: [0.5, 1, 3.72], stbd: [[0.42, 1.07, 3.05]], fitted: true },
    symmetric: { car: [0.87, 0.76, 0.35], stbd: [[0.42, 1.07, 3.05]] },
  },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.35, fwd: 2.75, half: 0.86, well: 0.34, sole: 0.22, footrest: false },
  trunk: { half: 0.72, fwd: 4.75, halfFwd: 0.3, aftH: 0.22, fwdH: 0.1, rake: 0.55, lean: 0.5, hatch: 0.5, sill: 0.42, windows: [[3, 3.85, 0.25, 0.78]], rails: 'teak', trim: 'teak', instruments: [] },
  toeRail: 'low',
  lifelines: false,
  pulpit: true,
  ledAft: 0,
  winchR: 0.04,
  // below
  cabin: { type: 'cuddy', sole: -0.16, vee: 4.4, from: 3, seat: 0.3, end: 5.95 },
  placeAt: [{ id: 'cockpit', s: 2.3 }],
  // colours
  colours: { stripe: 0x8a1f2b, boot: 0x8a1f2b, cover: 0x2b3440, bottom: 0x20262e },
};
