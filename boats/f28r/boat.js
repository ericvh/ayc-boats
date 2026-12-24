// Corsair F-28R (Ian Farrier, 1997), the racing version.
// Published: LOA 8.66 m (28 ft 5 in), LWL 8.0 m, beam 6.05 m, draft 1.5 m down and 0.36 m up, 1,224 kg; mainsail 29.8, jib 16.3, asymmetric spinnaker 78 m2.
// Published, from Corsair's sailing manual of 1997 and the class's pages: an aft cockpit, a rotating mast and a bowsprit, both of carbon on the R; a kick-up rudder on the transom;
// a daggerboard with a red line to raise it and a blue one to lower it; a pop-top; nets each side and ahead of the forward beams; no backstay, the cap shrouds to the floats.
// Estimated: the shapes of the three hulls, the rig's proportions, the screecher, the layout below and all positions. She is shown unfolded.

export default {
  // what she is
  id: 'f28r',
  name: 'Corsair F-28R',
  type: 'trimaran',
  layout: 'trailerable folding trimaran, racing rig with a rotating carbon mast and bowsprit',
  // hull and weights
  loa: 8.66,
  lwl: 8,
  beam: 6.05,
  hullBeam: 1.98,
  draft: 1.5,
  weight: 1224,
  crew: { n: 3, kg: 80 },
  phrf: { rating: 21, src: 'Corsair ratings sheet the club refers to' },
  unballasted: true,
  kg: 0.55,
  sections: 'float',
  overhang: 0.1,
  widest: 0.42,
  transom: 0.72,
  bowFull: 2.3,
  freeboard: [0.88, 0.92, 1.1],
  reverse: 0.1,
  counter: 0.02,
  stem: 1.1,
  skin: 0.025,
  amas: {
    x: 2.77,
    half: 0.27,
    s0: 0.95,
    s1: 8.15,
    deck: 0.76,
    keelLine: [[0.95, 0.17], [2.5, 0.03], [4.6, -0.03], [6.5, 0.05], [7.6, 0.2], [8.15, 0.45]],
    beams: [2.9, 5.6],
    netY: 0.78,
    beamR: 0.1,
    beam: 'fold',
    sternRake: 0.2,
    bowNet: 7.3,
  },
  rail: 2.67,
  heel: 12,
  residuary: ['slim', 1.8],
  windage: { front: 4.2, side: 9, y: 0.7 },
  engine: { n: 1, kw: 6, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.36, centre: 4.35, chord: 0.55, sweep: 0.1, deckY: 1.44, top: 1.52, le: 4.58 },
  rudder: { hung: true, s: -0.18, chord: 0.36, draft: 1.1, head: 0.98, top: 0.78 },
  tiller: { y: 1.06, length: 1.15, wood: false },
  outboard: { t: -0.48, y: 0.32 },
  // rig and sails
  rig: { I: 9.2, J: 3.55, P: 10.4, E: 3.6, tack: 8.35, boom: 1.8, spreaders: 1, sweep: 1.1, chainAt: [2.72, 0.8, 3.45], rake: 0.35 },
  main: { area: 29.8, battens: { n: 6, full: 6 }, boomMax: 70 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 16.3, lp: 1.1 },
    { id: 'screecher', name: 'Screecher', kind: 'code0', area: 36 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 78 },
  ],
  sprit: 1.2,
  fit: { sheetS: 0.24, sheetY: 1, track: 0.55 },
  sheeting: {      // as the builder leads them, but the light sails' sheets to a block on each float's stern
    main: { block: 0.95, drop: 0.1, ends: [[0, 1, 0.24]], track: 0.55 },
    jib: { car: [0.83, 1.02, 4.58], stbd: [[0.9, 1.17, 1.75]], fitted: true },
    screecher: { car: [2.75, 0.86, 1.55], stbd: [[0.9, 1.17, 1.75]] },
    spinnaker: { car: [2.75, 0.86, 1.55], stbd: [[0.9, 1.17, 1.75]] },
  },
  // deck and cockpit
  cockpit: { aft: 0.35, fwd: 2.6, half: 0.8, well: 0.32, sole: 0.33, rim: 0.18 },
  trunk: { half: 0.7, fwd: 5.9, rake: 0.7, halfFwd: 0.32, aftH: 0.5, fwdH: 0.3, lean: 0.3, windows: [[2.95, 4.9, 0.36, 0.76]], popTop: [2.72, 3.85] },
  toeRail: 'none',
  lifelines: false,
  // below
  cabin: { type: 'cuddy', sole: -0.24, vee: 5.4, seat: 0.42, aisle: 0.26, end: 7.3, galley: 'port' },
  places: [{ id: 'saloon', label: 'Cabin', t: 0.16, s: 3.45, y: -0.22, heading: 0 }],
  // colours
  colours: { stripe: 0xc23a2e, boot: 0xc23a2e, cover: 0x23272d, spar: 0x1b1d20, foil: 0xe8e8e4 },
};
