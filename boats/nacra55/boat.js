// Nacra 5.5, sailed as a sloop. The club also has them with the mainsail alone (uni rig).
// Published: 18 ft long, 8 ft 6 in beam.
// Estimated: weight (172 kg, that of the 18 ft cats of her time), sail areas, hull shape, boards and all positions; no class sheet was found.
// Drawn from what the class is known for: deep V hulls with a deck flange, daggerboards, kick-up rudders, a rotating mast with diamonds; the deck gear's places are estimated.

export default {
  // what she is
  id: 'nacra55',
  name: 'Nacra 5.5 (sloop)',
  type: 'cat',
  layout: '18 ft beach catamaran, boards, rotating mast, main and jib',
  // hull and weights
  loa: 5.49,
  lwl: 5.3,
  beam: 2.59,
  draft: 0.95,
  weight: 172,
  crew: { n: 2, kg: 72 },
  kg: 0.45,
  cat: {
    c: 1.09,
    half: 0.165,
    deck: 0.42,
    sheer: 0.06,
    beamY: 0.52,
    rear: 0.53,
    front: 3.05,
    forefoot: 0.6,
    section: 'vee',
    stripes: [[0.66, 0.84], [0.56, 0.61, 'boot']],
    lip: 0.012,
    flare: 1.22,
    vee: 0.7,
    tramp: { sides: 'track' },
    castings: 'nacra',
    bridleFoil: 0.66,
  },
  trapeze: 2.34,
  windage: { front: 1.1, side: 2.2, y: 0.6 },
  engine: { n: 1, kw: 0, sep: 0 },
  tuning: { rig: { upwind: 0.95, seal: 0.95 } },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.2, centre: 2.45, chord: 0.24 },
  rudder: { s: -0.14, chord: 0.2, draft: 0.75 },
  // rig and sails
  rig: { P: 8.3, E: 2.2, I: 5.7, J: 1.55, mast: 3.05, tack: 4.75, y0: 0.62, boom: 0.95, hounds: 6.4 },
  main: { area: 16.7, clew: [1, 0.85], boomMax: 65, battens: { n: 8, full: 8 } },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 4.2, lp: 1, high: 0.35 },
  ],
  // colours
  colours: { stripe: 0xc8322b, boot: 0x1f3f7a, cover: 0xb02e28, grip: 0xd4d6d6, foil: 0xecebe6 },
};
