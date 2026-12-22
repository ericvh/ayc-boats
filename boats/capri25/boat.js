// Capri 25 (Catalina Yachts, 1978 to 1986).
// Published: LOA 24 ft 7 in, LWL 19 ft 2 in, beam 9 ft 2 in, draft 4 ft 2 in, 2,785 lb with 900 lb of ballast; I 30.75, J 9.83, P 26.5, E 9.5 ft.
// Estimated: hull sections, freeboard, the layout inside and all positions. She is a racer by her gear (style: 'racer'): lines led aft, split pushpit, black window gaskets.

export default {
  // what she is
  id: 'capri25',
  name: 'Capri 25',
  type: 'keelboat',
  layout: 'light masthead racer, fin keel, outboard rudder, four berths under a low coachroof',
  // hull and weights
  loa: 7.49,
  lwl: 5.84,
  beam: 2.79,
  draft: 1.28,
  weight: 1263,
  ballast: 408,
  crew: { n: 4, kg: 80 },
  sections: 'sport',
  overhang: 0.5,
  widest: 0.42,
  transom: 0.72,
  freeboard: [0.8, 0.82, 1.02],
  reverse: -0.1,
  residuary: ['sport', 1],
  // keel, rudder and steering
  keel: { centre: 3.75, chord: 0.86, root: 1.1, tip: 0.66, sweep: 0.42 },
  rudder: { hung: true, s: -0.15, chord: 0.36, draft: 0.98, head: 0.92, top: 0.6 },
  tiller: { y: 1.04, length: 1.15 },
  // rig and sails
  rig: { I: 9.37, J: 3, P: 8.08, E: 2.9, spreaders: 1, forwardLowers: false },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '155% genoa', kind: 'genoa', lp: 1.55 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.55, sheetY: 0.86, track: 0.5, bar: 0.66 },
  // deck and cockpit
  cockpit: { aft: 0.45, fwd: 2.6, half: 0.98, well: 0.4, sole: 0.3, seat: 0.64, coaming: 0.9 },
  trunk: { half: 0.86, fwd: 5.4, aftH: 0.34, fwdH: 0.16, rake: 0.6, lean: 0.4, windows: [[2.95, 4.4, 0.28, 0.76]] },
  toeRail: 'alu',
  style: 'racer',
  // below
  cabin: { type: 'cuddy', sole: -0.2, vee: 4.75, seat: 0.38, end: 6.5 },
  // colours
  colours: { stripe: 0xb0302b, boot: 0xb0302b, cover: 0x333a44, bottom: 0x1c2733 },
};
