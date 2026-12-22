// Club 420, the stouter American version of the 420.
// Published: 4.20 m long, beam 1.63 m, draft 0.97 m, 100 kg, mast 6.26 m; mainsail 7.45, jib 2.8, spinnaker 8.83 m2.
// Estimated: 8 kg of sails, the sections, side tanks and all positions. The crew's trapeze, the pole and the spinnaker bags are the class's; where they hang is estimated.

export default {
  // what she is
  id: 'c420',
  name: 'Club 420',
  type: 'dinghy',
  dinghy: true,
  layout: 'two-person training and racing dinghy, centreboard, spinnaker',
  // hull and weights
  loa: 4.2,
  lwl: 4,
  beam: 1.63,
  draft: 0.97,
  weight: 100,
  extra: 8,
  crew: { n: 2, kg: 65 },
  unballasted: true,
  kg: -0.6,
  sections: 'dinghy',
  overhang: 0.02,
  widest: 0.42,
  transom: 0.82,
  freeboard: [0.4, 0.4, 0.5],
  counter: 0.01,
  stem: 1.1,
  camber: 0.06,
  residuary: 'dinghy',
  windage: { front: 0.6, side: 1.6, y: 0.5 },
  engine: { n: 1, kw: 0, sep: 0 },
  rubRail: 'rubber',
  // keel, rudder and steering
  keel: { kind: 'board', pivots: true, up: 0.16, centre: 2.2, chord: 0.34, sweep: 0.14, top: 0.4, deckY: 0.3, box: [1.75, 2.65, 0.34] },
  rudder: { hung: true, s: -0.12, chord: 0.24, draft: 0.66, head: 0.46, top: 0.3 },
  tiller: { y: 0.54, length: 1, wood: false },
  // rig and sails
  rig: { I: 4.25, J: 1.55, P: 5, E: 2.5, tack: 4.1, boom: 0.98, spreaders: 1, sweep: 0.3, rake: 0.2 },
  main: { area: 7.45, boomMax: 78, battens: { n: 4, full: 0 } },
  mastArea: 0.4,
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 2.8, lp: 1 },
    { id: 'symmetric', kind: 'symmetric', area: 8.83, foot: 2.4 },
  ],
  boomBlock: 0.58,
  fit: { sheetS: 1.6, sheetY: 0.36, track: 0, roll: 0.54 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.03, fwd: 2.62, half: 0.62, well: 0.5, sole: 0.05, rim: 0.2 },
  trunk: null,
  toeRail: 'low',
  lifelines: false,
  foreHatch: false,
  straps: [-0.22, 0.22],
  jibLead: 0.62,
  tub: { gate: true, fore: 2.45, cuddy: 0.72 },
  kit: { trapeze: true, bar: true, sheetCam: false, jib: 'lead', flaps: false, traveller: { s: 0.1 } },
  // colours
  colours: { boot: 0xf3f2ee, bottom: 0xf3f2ee, stripe: 0xb02a2a, cover: 0xf2f1ec, foil: 0xf0efe9 },
  sheerStripe: null,
};
