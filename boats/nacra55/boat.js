// Nacra 5.5, sailed as a sloop (the 5.5 SL). The club also has them with the mainsail alone (uni rig).
// Published (sailboat data sheets): 18 ft long, twin daggerboards, a rotating mast; Tom Roland and the Nacra design group, Performance Catamarans.
// Published (a Nacra class measurement sheet): mast 8.86 m with the hounds 6.40 m up it, two trapeze wires, a mainsheet of 8:1 at most, and on the 5.5 a foil 1.32 m long
// between the bows that the forestay comes down to. Owners' forums name the same bow foil on the 5.5 and the 6.0.
// Estimated: weight (172 kg, that of the 18 ft cats of her time), sail areas, the 8 ft 6 in beam taken in the first round (some sheets give 8 ft), hull sections, all positions.
// From what the Nacras of her time are known for, not from a drawing: deep V hulls with flare and a deck lip, black rudder castings with round arms, round beams in
// saddles, a black trampoline in tracks on the hulls, white boards and blades. Stripes are our own.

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
  phrf: { rating: 72, est: true, src: "US Sailing's Portsmouth number 67.0 (2017), by its conversion 6 x D-PN - 330" },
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
