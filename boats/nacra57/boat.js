// Nacra 5.7 (1984).
// Published (data sheets, first round): 18 ft 6 in long, 375 lb, no boards and no boom; the 570 Sport's sails are 16.55 and 4.9 m2. The beam is 2.5 m (8 ft 2 in), as one data sheet has the 570's; others give 8 ft.
// Published (owners on thebeachcats.com): skeg hulls with no boards, a boomless mainsail on which sheet tension does the work of a boom, a big uncluttered trampoline,
// a mast extrusion of 29 ft, longer rudders than the 5.2's, sharp bows; early boats were solid glass.
// Estimated: the sail areas (those of the later 570 taken), hull sections, the skegs' outline, all positions.
// From what the Nacras of her time are known for, not from a drawing: deep V hulls with flare and a deck lip, the plate with a row of holes at the clew, jib blocks on the
// front beam, black rudder castings, a black trampoline in tracks. Hulls were often moulded in colour: yellow here, with our own stripes.

export default {
  // what she is
  id: 'nacra57',
  name: 'Nacra 5.7',
  type: 'cat',
  layout: '18 ft 6 in beach catamaran, boardless hulls, boomless mainsail, main and jib',
  // hull and weights
  loa: 5.64,
  lwl: 5.45,
  beam: 2.5,
  draft: 0.42,
  weight: 170,
  crew: { n: 2, kg: 72 },
  phrf: { rating: 105, est: true, src: "US Sailing's Portsmouth number 72.6 (2017), by its conversion 6 x D-PN - 330" },
  kg: 0.45,
  cat: {
    c: 1.035,
    half: 0.17,
    deck: 0.42,
    sheer: 0.06,
    beamY: 0.52,
    rear: 0.55,
    front: 3.1,
    forefoot: 0.6,
    section: 'vee',
    stripes: [[0.74, 0.86], [0.62, 0.68]],
    lip: 0.012,
    flare: 1.22,
    vee: 0.7,
    tramp: { sides: 'track' },
    castings: 'nacra',
  },
  trapeze: 2.33,
  windage: { front: 1.1, side: 2.2, y: 0.6 },
  engine: { n: 1, kw: 0, sep: 0 },
  tuning: { rig: { upwind: 0.95, seal: 0.95 } },
  // keel, rudder and steering
  keel: { kind: 'fixed', centre: 2.3, chord: 1.1 },
  rudder: { s: -0.14, chord: 0.2, draft: 0.75 },
  // rig and sails
  rig: { P: 8.3, E: 2.35, I: 5.6, J: 1.6, mast: 3.1, tack: 4.85, y0: 0.62, boom: 0.95, hounds: 6.3, boomless: true },
  main: { area: 16.5, clew: [1.15, 0.75], boomMax: 65, battens: { n: 8, full: 8 } },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 4.9, lp: 1, high: 0.35 },
  ],
  // colours
  colours: { hull: 0xe8c238, deck: 0xe8c238, stripe: 0xf4f2ea, cover: 0x2456a8, grip: 0xeed777, foil: 0xecebe6 },
};
