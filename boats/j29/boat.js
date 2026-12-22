// J/29, the masthead version with the outboard rudder (Rod Johnstone, 1982). The club's results do not say which version theirs is.
// Published: LOA 29 ft 6 in, LWL 25 ft, beam 11 ft, draft 5 ft 7 in, 6,000 lb with 2,100 lb of ballast; I 40, J 12, P 35, E 12 ft.
// Estimated: hull sections, freeboard, the layout and all positions.

export default {
  // what she is
  id: 'j29',
  name: 'J/29',
  type: 'keelboat',
  layout: 'masthead racer, fixed keel, outboard rudder, long flush cockpit',
  // hull and weights
  loa: 8.99,
  lwl: 7.62,
  beam: 3.35,
  draft: 1.71,
  weight: 2722,
  ballast: 953,
  crew: { n: 6, kg: 80 },
  sections: 'sport',
  overhang: 0.4,
  widest: 0.42,
  transom: 0.74,
  freeboard: [0.94, 0.95, 1.16],
  reverse: -0.1,
  camber: 0.06,
  residuary: ['sport', 1],
  // keel, rudder and steering
  keel: { centre: 4.6, chord: 1.1, root: 1.4, tip: 0.84, sweep: 0.55 },
  rudder: { hung: true, s: -0.18, chord: 0.46, draft: 1.42, head: 1.06, top: 0.75 },
  tiller: { y: 1.16, length: 1.35 },
  // rig and sails
  rig: { I: 12.19, J: 3.66, P: 10.67, E: 3.66, spreaders: 2, sweep: 0.1 },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '155% genoa', kind: 'genoa', lp: 1.55 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 2.1, sheetY: 1.04, track: 0.7, bar: 0.94 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.55, fwd: 3.55, half: 1.2, well: 0.42, sole: 0.38 },
  trunk: { half: 1.02, fwd: 6.5, halfFwd: 0.45, aftH: 0.32, fwdH: 0.14, rake: 0.8, lean: 0.45, hatch: 0.6, sill: 0.62, windows: [[3.95, 5.2, 0.26, 0.76]] },
  toeRail: 'alu',
  // below
  cabin: { type: 'cuddy', sole: -0.26, vee: 5.75, from: 4.1, seat: 0.42, end: 7.9, aisle: 0.32, galley: 'port', cots: true },
  // colours
  colours: { stripe: 0x1a6b56, boot: 0x1a6b56, cover: 0x1f3d36, bottom: 0x1e2a2a },
};
