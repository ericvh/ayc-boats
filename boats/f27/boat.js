// Corsair F-27 (Ian Farrier, 1985).
// Published: LOA 8.25 m (27 ft 1 in), LWL 8.0 m, beam 5.82 m (2.57 m folded), draft 1.5 m down and 0.36 m up, 1,179 kg; mainsail 25, jib 16.3, spinnaker 76.4 m2.
// Published, from Practical Sailor's review of her and the class's pages: an after cabin for two behind a small cockpit for four, with two windows in the transom; a pop-top over
// the galley by the companionway; settees facing each other, a table hung on the daggerboard's case, a head forward by the V-berth; the outboard on the port quarter; a kick-up
// rudder on the transom; board and rudder lines led to the cockpit; no backstay, the cap shrouds to the floats.
// Estimated: the shapes of the three hulls, the rig's proportions (a rotating aluminium mast, from memory), where the traveller is, and all positions. She is shown unfolded.
// Not certain: her cockpit may be further aft and her after cabin's top shorter than the real boat's. No drawing with stations was found, so both are left
// as estimated. Her tiller reaches over the after cabin into the cockpit.

export default {
  // what she is
  id: 'f27',
  name: 'Corsair F-27',
  type: 'trimaran',
  layout: 'trailerable folding trimaran, daggerboard, pop-top cabin and an after cabin behind the cockpit',
  // hull and weights
  loa: 8.25,
  lwl: 8,
  beam: 5.82,
  hullBeam: 1.95,
  draft: 1.5,
  weight: 1179,
  crew: { n: 3, kg: 80 },
  phrf: { rating: 60, src: 'Austin Yacht Club' },
  unballasted: true,
  kg: 0.55,
  sections: 'float',
  overhang: 0.1,
  widest: 0.42,
  transom: 0.72,
  bowFull: 2.3,
  freeboard: [0.86, 0.9, 1.08],
  reverse: 0.1,
  counter: 0.02,
  stem: 1.1,
  skin: 0.025,
  amas: {
    x: 2.66,
    half: 0.26,
    s0: 0.95,
    s1: 7.75,
    deck: 0.74,
    keelLine: [[0.95, 0.16], [2.4, 0.03], [4.4, -0.03], [6.2, 0.05], [7.2, 0.2], [7.75, 0.42]],
    beams: [2.75, 5.35],
    netY: 0.76,
    beamR: 0.1,
    beam: 'fold',
    sternRake: 0.2,
    bowNet: 7,
  },
  rail: 2.56,
  heel: 12,
  residuary: ['slim', 1.8],
  windage: { front: 4, side: 8.6, y: 0.7 },
  engine: { n: 1, kw: 6, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.36, centre: 4.15, chord: 0.55, sweep: 0.1, deckY: 1.42, top: 1.5, le: 4.3 },
  rudder: { hung: true, s: -0.18, chord: 0.36, draft: 1.05, head: 0.96, top: 0.76 },
  tiller: { y: 1.04, length: 1.75, wood: false, rise: 0.3 },
  outboard: { t: -0.47, y: 0.32 },
  // rig and sails
  rig: { I: 8.6, J: 3.45, P: 9.3, E: 3.35, tack: 7.95, boom: 1.75, spreaders: 1, sweep: 1.1, chainAt: [2.61, 0.78, 3.3], rake: 0.35 },
  main: { area: 25, battens: { n: 6, full: 6 }, boomMax: 70 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 16.3, lp: 1.1 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 76.4 },
  ],
  sprit: 0.9,
  fit: { sheetS: 0.24, sheetY: 0.98, track: 0.55 },
  sheeting: {      // as the builder leads them, but the light sails' sheets to a block on each float's stern
    main: { block: 0.95, drop: 0.1, ends: [[0, 0.98, 0.24]], track: 0.55 },
    jib: { car: [0.82, 1, 4.29], stbd: [[0.9, 1.15, 1.97]], fitted: true },
    spinnaker: { car: [2.64, 0.84, 1.55], stbd: [[0.9, 1.15, 1.97]] },
  },
  // deck and cockpit
  cockpit: { aft: 1.1, fwd: 2.5, half: 0.8, well: 0.32, sole: 0.32, rim: 0.18 },
  trunk: { half: 0.68, fwd: 5.6, rake: 0.7, halfFwd: 0.32, aftH: 0.5, fwdH: 0.3, lean: 0.3, windows: [[2.85, 4.55, 0.36, 0.76]], popTop: [2.62, 3.62] },
  toeRail: 'none',
  lifelines: false,
  // below
  cabin: { type: 'cuddy', sole: -0.24, vee: 5.2, seat: 0.42, aisle: 0.26, end: 7, galley: 'port' },
  places: [{ id: 'saloon', label: 'Cabin', t: 0.16, s: 3.2, y: -0.22, heading: 0 }],
  // colours
  colours: { stripe: 0x1f4b8f, boot: 0x1f4b8f, cover: 0x1f4b8f, foil: 0xe8e8e4 },
};
