// 11:Metre One Design (Ron Holland and Rolf Gyhlenius, 1990).
// Published dimensions: LOA 10.30 m, LWL 8.20 m, beam 2.53 m, draft 1.75 m (1.71 to 1.80), about 1,635 kg with 725 kg of ballast; P 11.0, E 4.15,
// I 9.89, J 3.11 m; main 28.6, jib 13.96, spinnaker 74.25 m2.
// Published in the class rules (World Sailing, 2025): two sets of fixed spreaders (the lower 955 to 965 mm long) and one set of jumper
// spreaders, a permanent backstay on a bridle, running backstays and checkstays, a mandatory cockpit console with the mainsheet's cleat on a
// riser and a winch for the runners, winches on the cabin house, a track traveller on the foredeck as one of the two ways to sheet the jib,
// a wooden tiller with an extension, a 4 m aluminium spinnaker pole, pulpit and lifelines permitted but not required, the outboard and its
// bracket not carried when racing, three to five crew who may not hike. From her encyclopedia entry: a raked stem, a sharply reverse
// transom, a spade rudder, a fin with a lead bulb, a minimal cabin for stowage.
// Estimated: hull sections, freeboard, the little cabin, every position and size, the console's shape, the width of the cockpit.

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
  phrf: { rating: 69, src: 'Austin Yacht Club' },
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
  rig: { I: 9.89, J: 3.11, P: 11, E: 4.15, tack: 9.75, boom: 1.55, spreaders: 2, sweep: 0.3, spread: 0.96, jumpers: true, runners: true, backstay: 'split', backstayAdj: 'tackle', halyards: 'internal' },
  main: { area: 28.6 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 13.96, lp: 0.95 },
    { id: 'symmetric', kind: 'symmetric', area: 74.25 },
  ],
  boomBlock: 0.75,
  fit: { sheetS: 2.2, sheetY: 0.86, track: 0.6, bar: 0.74 },
  sheeting: {
    main: { block: 0.75, drop: 0.1, ends: [[0, 0.86, 2.2]], track: 0.6 },
    jib: { track: { y: 1.01, s: 6.98, half: 0.6, bow: -0.12 } },
    symmetric: { car: [0.8, 0.82, 0.7], stbd: [[0.45, 1.15, 4.65]] },
  },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.75, fwd: 4.35, half: 0.95, well: 0.62, sole: 0.26, footrest: false },
  trunk: { half: 0.74, fwd: 7.3, halfFwd: 0.3, aftH: 0.24, fwdH: 0.1, rake: 0.8, lean: 0.5, hatch: 0.55, sill: 0.46, windows: [[4.7, 6.1, 0.3, 0.76]] },
  toeRail: 'low',
  lifelines: false,
  pulpit: false,
  ledAft: 0,
  foreHatch: false,
  // below
  cabin: { type: 'cuddy', sole: -0.2, vee: 6.7, from: 4.8, seat: 0.3, end: 8.6, bare: true, cots: true },
  placeAt: [{ id: 'cockpit', s: 3.75 }, { id: 'saloon', s: 5.3 }, { id: 'vberth', s: 6.2, t: 0.22 }],
  // colours
  colours: { hull: 0xf4f4f2, stripe: 0xd02f2f, boot: 0xd02f2f, cover: 0x23272d, bottom: 0x23272d },
};
