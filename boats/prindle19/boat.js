// Prindle 19 (1985).
// Published (sailboat data sheets): 19 ft 3 in long, LWL 18 ft 6 in, beam 8 ft 6 in, draft 2 ft 1 in down and 5 in up, 385 lb, symmetric hulls; mainsail luff 8.75 and foot 2.52 m, jib luff 5.8 and foot 1.98 m, 58 sq ft.
// Published (a chandler's parts list for the 18-2 and 19): centreboards, a black mesh trampoline, left and right rudder castings, round-tip rudder blades, jib blocks on four-way
// wires, double trapezes, a dolphin striker rod, diamond wires. Owners on thebeachcats.com: the boards are held down by shock cord and lifted by a line, the deck meets the hull at a hard angle.
// (One data sheet says daggerboards; the parts list and the owners are followed.)
// Estimated: the mainsail's area with its full roach, hull sections, her sheer, all positions. The centreboards cannot swing in the simulator: they slide up into the hulls, out of sight.
// Stripes in the colours of her time are our own.

export default {
  // what she is
  id: 'prindle19',
  name: 'Prindle 19',
  type: 'cat',
  layout: '19 ft beach catamaran, centreboards, rotating mast, main and jib',
  // hull and weights
  loa: 5.86,
  lwl: 5.64,
  beam: 2.59,
  draft: 0.63,
  weight: 175,
  crew: { n: 2, kg: 75 },
  phrf: { rating: 69, est: true, src: "US Sailing's Portsmouth number 66.4 (2017), by its conversion 6 x D-PN - 330" },
  kg: 0.45,
  cat: {
    c: 1.08,
    half: 0.17,
    deck: 0.42,
    sheer: 0.11,
    crown: 0.03,
    beamY: 0.52,
    rear: 0.56,
    front: 3.25,
    forefoot: 0.6,
    section: 'slab',
    stripes: [[0.76, 0.88], [0.62, 0.74, 'boot']],
    tramp: { sides: 'track', mesh: true },
    asym: 0,
    jibLead: [0.62, 0.68, 2.93],
    jibWires: true,
    castings: 'prindle',
    tip: 'round',
    tuck: [1.2, 0.4],
  },
  trapeze: 2.33,
  windage: { front: 1.1, side: 2.2, y: 0.6 },
  engine: { n: 1, kw: 0, sep: 0 },
  tuning: { rig: { upwind: 0.95, seal: 0.95 } },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.13, centre: 2.6, chord: 0.28, pivot: true },
  rudder: { s: -0.14, chord: 0.2, draft: 0.75 },
  // rig and sails
  rig: { P: 8.75, E: 2.52, I: 5.8, J: 1.9, mast: 3.25, tack: 5.15, y0: 0.62, boom: 0.95, hounds: 6.5 },
  main: { area: 17.2, clew: [1, 0.73], boomMax: 65, battens: { n: 8, full: 8 } },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 5.39, lp: 0.98, high: 0.35 },
  ],
  // colours
  colours: { stripe: 0xe0a020, boot: 0xd4601e, cover: 0xe0a020, tramp: 0x1c1d20, deck: 0xf2efe2, foil: 0xecebe6 },
};
