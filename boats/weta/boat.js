// Weta 4.4 (Roger, Chris and TC Kitchen, New Zealand, 2006).
// Published: 4.40 m long, 3.50 m beam, about 120 kg ready to sail, 6.6 m carbon mast; mainsail 9.3, jib 3.2, gennaker 8.0 m2; sailed by one to three.
// Published, from the class's rigging guide and pages: a two-piece carbon mast with the sail in a track and no boom (the sheet goes to the clew); shrouds to the floats;
// a gennaker rolled on a furler at the end of a carbon prod; a rudder that kicks up; hulls in one colour without stripes (white, grey, yellow, red or blue).
// Estimated: the shapes of the three hulls, board and rudder, and all positions; that the mast is round and does not rotate (from memory).

export default {
  // what she is
  id: 'weta',
  name: 'Weta 4.4',
  type: 'trimaran',
  dinghy: true,
  layout: 'small trimaran for one or two, self-tacking-size jib and a gennaker on a bowsprit',
  // hull and weights
  loa: 4.4,
  lwl: 4.3,
  beam: 3.5,
  hullBeam: 0.78,
  draft: 0.8,
  weight: 120,
  crew: { n: 1, kg: 85 },
  phrf: { rating: 192, est: true, src: "US Sailing's Portsmouth number 86.8 (2021, provisional), by its conversion 6 x D-PN - 330" },
  unballasted: true,
  kg: 0.05,
  sections: 'float',
  overhang: 0.03,
  widest: 0.4,
  transom: 0.72,
  bowFull: 2.6,
  freeboard: [0.36, 0.38, 0.44],
  reverse: 0,
  stem: 1.1,
  camber: 0.05,
  skin: 0.02,
  amas: {
    x: 1.6,
    half: 0.15,
    s0: 0.35,
    s1: 4.1,
    deck: 0.38,
    keelLine: [[0.35, 0.1], [1.4, 0.02], [2.5, 0], [3.5, 0.04], [4.1, 0.16]],
    beams: [1.15, 2.75],
    netY: 0.36,
    beamR: 0.045,
    arch: 0.05,
    beam: 'tube',
    round: true,
    net: 'tramp',
    netColour: 0x2b2e33,
  },
  rail: 1.55,
  heel: 12,
  residuary: ['slim', 1.6],
  windage: { front: 0.8, side: 1.9, y: 0.5 },
  engine: { n: 1, kw: 0, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.16, centre: 2.25, chord: 0.3, sweep: 0.05, deckY: 0.4, top: 0.62 },
  rudder: { hung: true, s: -0.12, chord: 0.22, draft: 0.66, head: 0.4, top: 0.24 },
  tiller: { y: 0.46, length: 0.85, wood: false },
  // rig and sails
  rig: { I: 4.9, J: 1.5, P: 5.55, E: 2.3, tack: 4.2, boom: 0.86, spreaders: 0, sweep: 0.5, chainAt: [1.58, 0.4, 2.35], rake: 0.35, rotating: false, section: 'round', boomless: true },
  main: { area: 9.3, battens: { n: 5, full: 5 }, boomMax: 75 },
  mastArea: 0.4,
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 3.2, lp: 1 },
    { id: 'gennaker', name: 'Gennaker', kind: 'gennaker', area: 8, high: 0.4 },
  ],
  sprit: 1.1,
  spritR: 0.021,
  boomBlock: 0.72,
  fit: { sheetS: 0.95, sheetY: 0.42, track: 0 },
  // deck and cockpit
  cockpit: { flush: true, open: true, aft: 0.05, fwd: 2.05, half: 0.3, well: 0.2, sole: 0.12, rim: 0.05 },
  trunk: null,
  toeRail: 'none',
  lifelines: false,
  foreHatch: false,
  straps: [-0.19, 0.19],
  sheerStripe: null,
  bootTop: 0,
  // colours
  colours: { stripe: 0xd4472a, boot: 0xd4472a, cover: 0xf2f1ec, spar: 0x1b1d20, foil: 0x1b1d20, bottom: 0xf5f5f3 },
};
