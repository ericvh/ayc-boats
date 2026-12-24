// Nacra 6.0 (NA).
// Published (sailboat data sheets): 20 ft long, 8 ft 6 in beam, 420 lb, draft 3 ft 2 in with the boards down, twin daggerboards, a rotating mast, trapezes for two; Roy Seaman, 1988;
// I 26.3, J 7, P 28, E 8 ft; about 264 sq ft of mainsail and jib and a spinnaker of about 260 sq ft. Owners' forums name the foil between the bows (as on the 5.5).
// Estimated: hull sections and all positions; the pole's length and the chute's place (the North American boats carry a spinnaker on a pole with a snuffer).
// From what the Nacras of her time are known for, not from a drawing: deep V hulls with flare and a deck lip, black rudder castings, a black trampoline in tracks, white boards. Stripes are our own.

export default {
  // what she is
  id: 'nacra60',
  name: 'Nacra 6.0',
  type: 'cat',
  layout: '20 ft beach catamaran, boards, rotating mast, main, jib and spinnaker',
  // hull and weights
  loa: 6.1,
  lwl: 5.9,
  beam: 2.59,
  draft: 0.97,
  weight: 190,
  crew: { n: 2, kg: 75 },
  phrf: { rating: 33, est: true, src: "US Sailing's Portsmouth number 60.4 (2017, with a spinnaker), by its conversion 6 x D-PN - 330" },
  kg: 0.45,
  cat: {
    c: 1.08,
    half: 0.175,
    deck: 0.42,
    sheer: 0.06,
    beamY: 0.52,
    rear: 0.59,
    front: 3.35,
    forefoot: 0.6,
    section: 'vee',
    stripes: [[0.42, 0.86, 'stripe', 0.02, 0.72]],
    lip: 0.012,
    flare: 1.22,
    vee: 0.7,
    tramp: { sides: 'track' },
    castings: 'nacra',
    bridleFoil: 0.66,
  },
  trapeze: 2.33,
  windage: { front: 1.1, side: 2.2, y: 0.6 },
  engine: { n: 1, kw: 0, sep: 0 },
  tuning: { rig: { upwind: 0.95, seal: 0.95 } },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.2, centre: 2.75, chord: 0.25 },
  rudder: { s: -0.14, chord: 0.2, draft: 0.75 },
  // rig and sails
  rig: { P: 8.55, E: 2.44, I: 8, J: 2.13, mast: 3.35, tack: 5.45, y0: 0.62, boom: 0.97, hounds: 7 },
  main: { area: 18.9, clew: [1.02, 0.91], boomMax: 65, battens: { n: 8, full: 8 } },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 5.6, lp: 0.9, high: 0.35 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 24, foot: 3.6 },
  ],
  sprit: 0.75,
  // colours
  colours: { stripe: 0x1a1d21, cover: 0x596069, grip: 0xd4d6d6, foil: 0xecebe6 },
};
