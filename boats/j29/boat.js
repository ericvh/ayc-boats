// J/29, the masthead version with the outboard rudder (Rod Johnstone, 1982). The club's results do not say which version theirs is.
// Published dimensions: LOA 29 ft 6 in, LWL 25 ft, beam 11 ft, draft 5 ft 7 in, 6,000 lb with 2,100 lb of ballast; I 40, J 12, P 35, E 12 ft.
// Published descriptions (Sailing magazine's used boat notebook and a yacht database's entry): the traveller spans the cockpit, the sheet
// winches are forward of it, the helmsman sits on the after deck more than in the cockpit, an oak tiller on a stainless head, a high rudder
// on pintles on the transom, two compasses often in the coachroof's bulkhead, double lifelines, teak handrails and a teak toe rail "where
// applicable", a low coachroof over 5 ft 4 in of headroom, two quarter berths and two settees, a forward locker or berth, a sink and an
// Igloo cooler for a galley, a teak and holly sole, teak steps; most have an outboard (an inboard diesel was an option).
// Estimated: hull sections, freeboard, every position and size, the coamings beside the winches, the toe rail on the foredeck only, the one
// long window a side, double spreaders, the split backstay, the mast on the keel.

export default {
  // what she is
  id: 'j29',
  name: 'J/29',
  type: 'keelboat',
  layout: 'masthead racer, fixed keel, outboard rudder and tiller, long cockpit, two settees and two quarter berths under a low coachroof',
  // hull and weights
  loa: 8.99,
  lwl: 7.62,
  beam: 3.35,
  draft: 1.71,
  weight: 2722,
  ballast: 953,
  crew: { n: 6, kg: 80 },
  phrf: { rating: 108, src: 'Austin Yacht Club' },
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
  rig: { I: 12.19, J: 3.66, P: 10.67, E: 3.66, spreaders: 2, sweep: 0.1, keelStepped: true },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '155% genoa', kind: 'genoa', lp: 1.55 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 2.1, sheetY: 1.04, track: 0.7, bar: 0.94 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.55, fwd: 3.55, half: 1.2, well: 0.42, sole: 0.38, footrest: false },
  trunk: { half: 1.02, fwd: 6.5, halfFwd: 0.45, aftH: 0.32, fwdH: 0.14, rake: 0.8, lean: 0.45, hatch: 0.6, sill: 0.62, windows: [[3.95, 5.2, 0.26, 0.76]], rails: 'teak', trim: 'teak', instruments: ['num', 'data'] },
  toeRail: 'wood',
  toeRailFrom: 4.5,
  rubRail: 'alu',
  lifelines: 2,
  outboard: { t: -0.62, y: 0.5 },
  // below
  cabin: { type: 'weekend', style: 'trad', sole: -0.26, seat: 0.42, end: 7.9, aisle: 0.32, galley: 'port', head: 'fore', nav: false, quarter: true, table: false, curtains: false },
  placeAt: [{ id: 'cockpit', s: 3.0 }, { id: 'saloon', s: 4.45 }],
  // colours
  colours: { stripe: 0x1a6b56, boot: 0x1a6b56, cover: 0x1f3d36, bottom: 0x1e2a2a },
};
