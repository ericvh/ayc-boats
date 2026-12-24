// Corsair 31, the F-31 with the one-design racing rig (Ian Farrier, 1991).
// Published: LOA 9.40 m (30 ft 10 in), LWL 9.14 m, beam 6.83 m, draft 1.68 m down and 0.41 m up, 1,647 to 2,087 kg by version (1,750 taken); 55.6 m2 of mainsail and jib; spade rudder with a tiller, reverse transom, board under the mast.
// Published, from Corsair's sailing manual of 1997 and reviews (boats.com, Practical Sailor): the aft-cockpit boat's rudder hangs on the transom and kicks up (her sailing data
// keep the place it was given, under the cockpit); a boarding step on the transom; a rotating mast and a retractable carbon bowsprit; a pop-top, 1.88 m under it; grey windows
// the length of the cabin; a galley with a two-burner stove and a sink, settees, an enclosed head forward and a double V-berth; the board's red and blue lines; winches and lines led aft.
// Estimated: the shapes of the three hulls, how the sail area divides, the light sails, the sides things are on below and all positions. She is shown unfolded.

export default {
  // what she is
  id: 'corsair31',
  name: 'Corsair 31 (F-31 1D)',
  type: 'trimaran',
  layout: 'trailerable folding trimaran, one-design racing rig, aft cockpit',
  // hull and weights
  loa: 9.4,
  lwl: 9.14,
  beam: 6.83,
  hullBeam: 2.15,
  draft: 1.68,
  weight: 1750,
  crew: { n: 4, kg: 80 },
  phrf: { rating: -51, src: 'Austin Yacht Club' },
  unballasted: true,
  kg: 0.6,
  sections: 'float',
  overhang: 0.1,
  widest: 0.42,
  transom: 0.72,
  bowFull: 2.3,
  freeboard: [0.94, 0.98, 1.16],
  reverse: 0.18,
  counter: 0.02,
  stem: 1.1,
  skin: 0.025,
  amas: {
    x: 3.12,
    half: 0.3,
    s0: 1,
    s1: 8.9,
    deck: 0.82,
    keelLine: [[1, 0.18], [2.7, 0.03], [5, -0.04], [7.1, 0.05], [8.3, 0.22], [8.9, 0.5]],
    beams: [3.15, 6.1],
    netY: 0.84,
    beamR: 0.1,
    beam: 'fold',
    sternRake: 0.22,
    bowNet: 8,
  },
  rail: 3.02,
  heel: 12,
  residuary: ['slim', 1.8],
  windage: { front: 4.9, side: 10.5, y: 0.7 },
  engine: { n: 1, kw: 7.3, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.41, centre: 4.75, chord: 0.62, sweep: 0.1, deckY: 1.59, top: 1.67, le: 5.02 },
  rudder: { hung: true, s: 0.55, chord: 0.4, draft: 1.3, head: 1.04, top: 0.84 },
  tiller: { y: 1.12, length: 1.15, wood: false },
  outboard: { t: -0.52, y: 0.32 },
  // rig and sails
  rig: { I: 10.2, J: 3.85, P: 11.4, E: 4, tack: 9.1, boom: 1.95, spreaders: 1, sweep: 1.1, chainAt: [3.07, 0.86, 3.75], rake: 0.35 },
  main: { area: 36.5, battens: { n: 6, full: 6 }, boomMax: 70 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 19.1, lp: 1.1 },
    { id: 'screecher', name: 'Screecher', kind: 'code0', area: 43 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 93 },
  ],
  sprit: 1.3,
  fit: { sheetS: 0.24, sheetY: 1.06, track: 0.55 },
  sheeting: {      // as the builder leads them, but the light sails' sheets to a block on each float's stern
    main: { block: 0.95, drop: 0.1, ends: [[0, 1.06, 0.24]], track: 0.55 },
    jib: { car: [0.91, 1.08, 4.99], stbd: [[0.98, 1.23, 1.96]], fitted: true },
    screecher: { car: [3.1, 0.92, 1.6], stbd: [[0.98, 1.23, 1.96]] },
    spinnaker: { car: [3.1, 0.92, 1.6], stbd: [[0.98, 1.23, 1.96]] },
  },
  // deck and cockpit
  cockpit: { aft: 0.35, fwd: 2.95, half: 0.88, well: 0.32, sole: 0.36, rim: 0.18 },
  trunk: { half: 0.78, fwd: 6.6, rake: 0.7, halfFwd: 0.32, aftH: 0.6, fwdH: 0.36, lean: 0.3, windows: [[3.3, 5.6, 0.36, 0.76]], popTop: [3.07, 4.2] },
  toeRail: 'none',
  lifelines: false,
  // below
  cabin: { type: 'weekend', sole: -0.24, seat: 0.42, aisle: 0.26, end: 8.1, galley: 'port' },
  places: [{ id: 'saloon', label: 'Saloon', t: 0.16, s: 4.15, y: -0.22, heading: 0 }, { id: 'bulkhead', label: 'Main bulkhead, looking aft', t: 0.17, s: 5.2, y: -0.22, heading: 180 }],
  // colours
  colours: { stripe: 0x146b6b, boot: 0x146b6b, cover: 0x23272d, spar: 0x1b1d20, foil: 0xe8e8e4 },
};
