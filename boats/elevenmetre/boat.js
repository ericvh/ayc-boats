// 11:Metre One Design (Ron Holland, 1990).
// Published: LOA 10.30 m, LWL 8.20 m, beam 2.53 m, draft 1.75 m (1.71 to 1.80), about 1,635 kg with 725 kg of ballast; P 11.0, E 4.15, I 9.89, J 3.11 m; main 28.6, jib 13.96, spinnaker 74.25 m2.
// Estimated: hull sections, freeboard, the little cabin and all positions.

export default {
  // what she is
  id: 'elevenmetre',
  name: '11:Metre One Design',
  type: 'keelboat',
  layout: 'light one-design racer: long narrow hull, bulb keel, open cockpit, a shelter for a cabin',
  // hull and weights
  loa: 10.3,
  lwl: 8.2,
  beam: 2.53,
  draft: 1.75,
  weight: 1635,
  weighed: 'as published, with a crew of five (410 kg)',
  ballast: 725,
  crew: { n: 5, kg: 82 },
  sections: 'sport',
  overhang: 0.75,
  widest: 0.44,
  transom: 0.66,
  freeboard: [0.74, 0.76, 0.95],
  reverse: 0.35,
  camber: 0.05,
  residuary: ['sport', 0.68],
  // keel, rudder and steering
  keel: { centre: 5.25, chord: 0.72, root: 0.85, tip: 0.62, sweep: 0.2, bulb: [1.5, 0.15], ballastY: -1.55 },
  rudder: { s: 1, chord: 0.38, draft: 1.38 },
  tiller: { y: 0.98, length: 1.3 },
  // rig and sails
  rig: { I: 9.89, J: 3.11, P: 11, E: 4.15, tack: 9.75, boom: 1.55, spreaders: 2, sweep: 0.3 },
  main: { area: 28.6 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 13.96, lp: 0.95 },
    { id: 'symmetric', kind: 'symmetric', area: 74.25 },
  ],
  boomBlock: 0.75,
  fit: { sheetS: 2.2, sheetY: 0.86, track: 0.6, bar: 0.74 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.75, fwd: 4.35, half: 0.95, well: 0.42, sole: 0.26 },
  trunk: { half: 0.74, fwd: 7.3, halfFwd: 0.3, aftH: 0.24, fwdH: 0.1, rake: 0.8, lean: 0.5, hatch: 0.55, sill: 0.46, windows: [[4.7, 6.1, 0.3, 0.76]] },
  toeRail: 'low',
  lifelines: false,
  // below
  cabin: { type: 'cuddy', sole: -0.2, vee: 6.7, from: 4.8, seat: 0.3, end: 8.6, bare: true, cots: true },
  // colours
  colours: { hull: 0xf4f4f2, stripe: 0xd02f2f, boot: 0xd02f2f, cover: 0x23272d, bottom: 0x23272d },
};
