// Corsair Sprint 750 Mk2.
// Published: LOA 7.40 m (24 ft 3 in), 2.5 m folded, 816 kg, mast 10.5 m; mainsail 24, jib 15, spinnaker 58 m2.
// Published (the Corsair 24 Mk II, whose hulls she has): a rotating mast, a daggerboard, a kick-up rudder on the transom, a folding bowsprit.
// Estimated: the beam unfolded (5.5 m), the draft, the shapes of the three hulls, the screecher, the cuddy and all positions.
// Not certain: her real cockpit is longer than the one drawn (reviews say it was lengthened at the cuddy's expense, and give no figure); left as estimated.

export default {
  // what she is
  id: 'sprint750',
  name: 'Corsair Sprint 750 Mk2',
  type: 'trimaran',
  layout: 'trailerable folding trimaran with a long cockpit and a small cuddy',
  // hull and weights
  loa: 7.4,
  lwl: 7.2,
  beam: 5.5,
  hullBeam: 1.7,
  draft: 1.65,
  weight: 816,
  crew: { n: 3, kg: 80 },
  phrf: { rating: 33, src: 'Corsair ratings sheet the club refers to' },
  unballasted: true,
  kg: 0.45,
  sections: 'float',
  overhang: 0.1,
  widest: 0.42,
  transom: 0.72,
  bowFull: 2.3,
  freeboard: [0.78, 0.82, 0.98],
  reverse: 0.1,
  counter: 0.02,
  stem: 1.1,
  skin: 0.025,
  amas: {
    x: 2.52,
    half: 0.25,
    s0: 0.75,
    s1: 7.05,
    deck: 0.68,
    keelLine: [[0.75, 0.15], [2.1, 0.03], [4, -0.03], [5.7, 0.05], [6.6, 0.18], [7.05, 0.4]],
    beams: [2.55, 4.85],
    netY: 0.7,
    beamR: 0.1,
    beam: 'fold',
    sternRake: 0.18,
  },
  rail: 2.42,
  heel: 12,
  residuary: ['slim', 1.8],
  windage: { front: 3.3, side: 6.8, y: 0.7 },
  engine: { n: 1, kw: 4.5, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.3, centre: 3.57, chord: 0.5, sweep: 0.1, deckY: 1.23, top: 1.31, le: 3.74 },
  rudder: { hung: true, s: -0.17, chord: 0.36, draft: 1.05, head: 0.88, top: 0.68 },
  tiller: { y: 0.96, length: 1.15, wood: false },
  outboard: { t: -0.41, y: 0.32 },
  // rig and sails
  rig: { I: 8.2, J: 3.2, P: 8.7, E: 3.4, tack: 7.15, boom: 1.5, spreaders: 1, sweep: 1.1, chainAt: [2.47, 0.72, 3.05], rake: 0.35 },
  main: { area: 24, battens: { n: 6, full: 6 }, boomMax: 70 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 15, lp: 1.1 },
    { id: 'screecher', name: 'Screecher', kind: 'code0', area: 29 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 58 },
  ],
  sprit: 1.1,
  fit: { sheetS: 0.24, sheetY: 0.9, track: 0.55 },
  sheeting: {      // as the builder leads them, but the light sails' sheets to a block on each float's stern
    main: { block: 0.95, drop: 0.1, ends: [[0, 0.9, 0.24]], track: 0.55 },
    jib: { car: [0.7, 0.92, 3.77], stbd: [[0.82, 1.07, 1.84]], fitted: true },
    screecher: { car: [2.5, 0.78, 1.35], stbd: [[0.82, 1.07, 1.84]] },
    spinnaker: { car: [2.5, 0.78, 1.35], stbd: [[0.82, 1.07, 1.84]] },
  },
  // deck and cockpit
  cockpit: { aft: 0.35, fwd: 2.75, half: 0.72, well: 0.32, sole: 0.28, rim: 0.18 },
  trunk: { half: 0.6, fwd: 4.95, rake: 0.7, halfFwd: 0.32, aftH: 0.34, fwdH: 0.2, lean: 0.3, windows: [[3.05, 4, 0.34, 0.78]] },
  toeRail: 'none',
  lifelines: false,
  // below
  cabin: { type: 'cuddy', sole: -0.24, vee: 4.35, seat: 0.42, aisle: 0.26, end: 6.1 },
  places: [{ id: 'saloon', label: 'Cabin', t: 0.16, s: 3.0, y: -0.22, heading: 0 }],
  // colours
  colours: { stripe: 0xd8641c, boot: 0xd8641c, cover: 0x2a2f36, spar: 0x1b1d20, foil: 0xe8e8e4 },
};
