// Goodall C2, a Formula 18 (2010).
// Published (the builder's owner's manual): 5.5 m long, 2.6 m beam, 180 kg, 9.1 m mast, draft 1.25 m; jib 4.15, spinnaker 21 m2. The trampoline in tracks on the hulls and a groove in
// the front beam, laced to the rear beam, with toe straps and a halyard pocket; a striker strap over a post; the two boards joined by a cord; rudder stocks with a sprung lock-down rod, a
// crossbar and extension; diamonds; the pole pinned to the front beam, braced from the bows and hung from the bridle, the chute strapped to it; spinnaker sheets through ratchets on the
// decks and turning blocks on the front beam; the jib's sheet from its car by a cheek block on the pole.
// Published (the builder's page): wave-piercing, high-volume stepped bows, high-aspect boards, a wing mast, a self-tacking jib, a carbon tiller, foam deck grip; mainsail 17 m2.
// Estimated: hull sections, the step's height, boards' and rudders' outlines, all positions; the self-tacking track stands ahead of the beam on struts. Graphics are our own.

export default {
  // what she is
  id: 'c2',
  name: 'Goodall C2',
  type: 'cat',
  layout: 'Formula 18 catamaran, wave-piercing bows, main, self-tacking jib and spinnaker',
  // hull and weights
  loa: 5.52,
  lwl: 5.5,
  beam: 2.6,
  draft: 1.3,
  weight: 180,
  crew: { n: 2, kg: 75 },
  phrf: { rating: 45, est: true, src: "US Sailing's Portsmouth number 62.4 (2017, Formula 18), by its conversion 6 x D-PN - 330" },
  kg: 0.45,
  cat: {
    c: 1.09,
    half: 0.17,
    deck: 0.42,
    sheer: -0.04,
    beamY: 0.52,
    rear: 0.55,
    front: 2.95,
    forefoot: 0.6,
    section: 'pierce',
    stem: -0.3,
    stripes: [[0.5, 0.86, 'stripe', 0.3, 1], [0.3, 0.42, 'boot', 0.3, 0.92]],
    selfTack: true,
    grip: [0.3, 3.9],
    tramp: { sides: 'track' },
    castings: 'stock',
    tip: 'square',
    step: [0.5, 0.22, 0.2],
    mastSec: [0.032, 0.15],
  },
  trapeze: 2.34,
  windage: { front: 1.1, side: 2.2, y: 0.6 },
  engine: { n: 1, kw: 0, sep: 0 },
  tuning: { rig: { upwind: 0.95, seal: 0.95 } },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.2, centre: 2.65, chord: 0.2 },
  rudder: { s: -0.14, chord: 0.2, draft: 0.75 },
  // rig and sails
  rig: { P: 8.5, E: 2.35, I: 6.2, J: 1.7, mast: 2.95, tack: 4.65, y0: 0.62, boom: 0.95, hounds: 6.9 },
  main: { area: 17, clew: [1, 0.6], boomMax: 65, battens: { n: 8, full: 8 } },
  sails: [
    { id: 'jib', name: 'Self-tacking jib', kind: 'jib', area: 4.15, lp: 0.85, high: 0.4 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 21, foot: 3.4 },
  ],
  sprit: 1.2,
  // colours
  colours: { stripe: 0x1a1d21, boot: 0xc23a2e, spar: 0x23262a, foil: 0x17191c, beam: 0x2a2d31, tiller: 0x1d1f22, casting: 0x53575c, cover: 0xc23a2e, grip: 0x80858a },
};
