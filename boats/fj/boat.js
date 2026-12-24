// Club FJ, the collegiate version of the Flying Junior.
// Published: 13 ft 3 in long, beam 4 ft 11 in, 100 kg, draft 0.76 m down and 0.18 m up; mainsail 65 and jib 36.5 sq ft.
// From the builder's parts guides for the collegiate and club boats: the mast on a step by the centreboard case, the mainsheet
// from the boom's blocks to a block on a spring (no bridle at the stern), the jib's ratchet blocks on cars on tracks, hiking straps
// fore and aft, an uphaul cleat for the centreboard, scuppers shut by tennis balls, a bumper on the stem. No spinnaker gear is
// drawn: college boats sail without, and she has no chute in the foredeck.
// Estimated: 5 kg of sails, the sections, the width of the side tanks, the thwart, the mast gate's shape, and all positions.
// Her own pieces are in detail.js.

export default {
  // what she is
  id: 'fj',
  name: 'Club FJ',
  type: 'dinghy',
  dinghy: true,
  layout: 'two-person collegiate dinghy, centreboard, sloop',
  // hull and weights
  loa: 4.04,
  lwl: 3.85,
  beam: 1.5,
  draft: 0.76,
  weight: 100,
  extra: 5,
  crew: { n: 2, kg: 65 },
  phrf: { rating: 258, est: true, src: "US Sailing's Portsmouth number 97.9 (2017, International FJ), by its conversion 6 x D-PN - 330" },
  unballasted: true,
  kg: -0.5,
  sections: 'dinghy',
  overhang: 0.03,
  widest: 0.42,
  transom: 0.8,
  freeboard: [0.4, 0.4, 0.5],
  counter: 0.01,
  stem: 1.15,
  camber: 0.06,
  residuary: 'dinghy',
  windage: { front: 0.55, side: 1.5, y: 0.5 },
  engine: { n: 1, kw: 0, sep: 0 },
  rubRail: 'rubber',
  // keel, rudder and steering
  keel: { kind: 'board', pivots: true, up: 0.18, centre: 2.15, chord: 0.34, sweep: 0.12, top: 0.4, deckY: 0.3, box: [1.75, 2.55, 0.34] },
  rudder: { hung: true, s: -0.12, chord: 0.24, draft: 0.62, head: 0.46, top: 0.3 },
  tiller: { y: 0.54, length: 0.95, wood: false },
  // rig and sails
  rig: { I: 4.05, J: 1.35, P: 4.8, E: 2.4, tack: 3.98, boom: 0.95, spreaders: 1, sweep: 0.3, rake: 0.2 },
  main: { area: 6.04, boomMax: 80, battens: { n: 4, full: 0 } },
  mastArea: 0.4,
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 3.39, lp: 1.15 },
  ],
  boomBlock: 0.55,
  fit: { sheetS: 1.7, sheetY: 0.36, track: 0, roll: 0.5 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.03, fwd: 2.55, half: 0.55, well: 0.45, sole: 0.05, rim: 0.2 },
  trunk: null,
  toeRail: 'low',
  lifelines: false,
  foreHatch: false,
  straps: [-0.22, 0.22],
  jibLead: 0.56,
  tub: { gate: true },
  kit: { flaps: false, sheetCam: false, jib: 'ratchet', controls: 0 },
  // colours
  colours: { boot: 0xf3f2ee, bottom: 0xf3f2ee, stripe: 0x1f4f9a, cover: 0xf2f1ec, foil: 0xf0efe9 },
  sheerStripe: null,
};
