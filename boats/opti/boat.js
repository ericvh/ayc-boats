// Optimist (Clark Mills, 1947).
// Published: 2.30 m long, beam 1.13 m, hull 35 kg, mast 2.35 m, daggerboard 1,067 x 285 mm, sail about 3.3 m2.
// From the class rules: three air bags of 45 litres, one across the after transom and one along each side between the midship
// frame and the mast thwart, three straps each; the mainsheet's two blocks on the floor 786 and 894 mm from the transom; two
// toe straps; a painter, a bailer and a paddle; the boom's jaws; the sprit on a tackle.
// Estimated: 10 kg of rig and foils, a 45 kg sailor, the sections (her bottom is drawn flat between the chines), where the
// frame and thwart are, and all other positions.

export default {
  // what she is
  id: 'opti',
  name: 'Optimist',
  type: 'dinghy',
  dinghy: true,
  layout: 'singlehander for children: a pram with a spritsail',
  // hull and weights
  loa: 2.3,
  lwl: 2.1,
  beam: 1.13,
  draft: 0.84,
  weight: 35,
  extra: 10,
  crew: { n: 1, kg: 45 },
  phrf: { rating: 411, est: true, src: "US Sailing's Portsmouth number 123.6 (2021), by its conversion 6 x D-PN - 330" },
  unballasted: true,
  kg: -0.3,
  sections: 'pram',
  overhang: 0.08,
  widest: 0.5,
  transom: 0.86,
  bowFull: 2,
  bowWidth: 0.52,
  forefoot: 0.7,
  freeboard: [0.3, 0.3, 0.36],
  counter: 0.03,
  stem: 0.8,
  camber: 0,
  residuary: 'tub',
  chine: true,
  windage: { front: 0.4, side: 0.6, y: 0.4 },
  engine: { n: 1, kw: 0, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.12, centre: 1.35, chord: 0.28, sweep: 0, top: 0.42, deckY: 0.3, box: [1.18, 1.52, 0.3] },
  rudder: { hung: true, kick: false, s: -0.1, chord: 0.22, draft: 0.42, head: 0.36, top: 0.22 },
  tiller: { y: 0.42, length: 0.62, wood: false },
  // rig and sails
  rig: { kind: 'sprit', I: 2, J: 0.3, P: 1.73, E: 2, mast: 1.93, tack: 2.25, boom: 0.6, masthead: 2.42 },
  main: { area: 3.3, neck: [0.6, 1.9], clew: [0.68, -0.08], throat: [2.33, 1.9], head: [3.2, 1.05], pivot: 1.93, mast: [2.42, 1.93], boomMax: 90, battens: { n: 2, full: 0 } },
  mastArea: 0.12,
  sails: [
  ],
  boomBlock: 0.5,
  fit: { sheetS: 0.894, sheetY: 0.12, track: 0, roll: 0.36, shroudT: 0.4 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.05, fwd: 2.14, half: 0.6, well: 0.6, sole: 0.02, rim: 0.03 },
  trunk: null,
  toeRail: 'alu',
  lifelines: false,
  foreHatch: false,
  straps: [-0.1, 0.1],
  thwarts: [1.93],
  thwartY: 0.27,
  sheetEnds: [[0, 0.1, 0.894]],
  // colours
  colours: { boot: 0xf3f2ee, bottom: 0xf3f2ee, cover: 0xf2f1ec, foil: 0xf0efe9 },
  sheerStripe: null,
};
