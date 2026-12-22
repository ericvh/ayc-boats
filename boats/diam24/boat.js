// Diam 24 One Design (VPLP, 2011; built by ADH Inotec from 2014 for the Tour Voile).
// Published: LOA 7.25 m, beam 5.62 m, draft 1.5 m down and 0.2 m up, 450 to 500 kg, rotating carbon mast 12.2 m above the water; P 10.8 m, E 2.9 m; mainsail 24, jib 9.5, gennaker 32, spinnaker 54 m2; crew of three or four.
// Published, from the class rules of 2016 and Yachting World's account of her: two rudders, one on each float, their tillers joined by a bar behind the rear beam with a 1.85 m
// extension each side, 1 m out from the middle; one daggerboard in the middle hull; the mainsheet's traveller rail (2.5 m) on the rear beam; two small winches for the gennaker;
// a mast with a rotator, spreaders and diamonds, textile shrouds to the floats; a black aluminium boom 3 m long; two trampolines with hiking straps.
// Estimated: the shapes of the three hulls and all positions; where the rear beam is (under the boom's end); the cockpit, a shallow well between the beams.
// Not as she is: her real jib is a self-tacker ahead of the mast; the one she sails with here overlaps it (rig and sails are left as they were), so it is sheeted to each side.

export default {
  // what she is
  id: 'diam24',
  name: 'Diam 24',
  type: 'trimaran',
  layout: 'one-design racing trimaran, no cabin, rotating carbon mast, long bowsprit',
  // hull and weights
  loa: 7.25,
  lwl: 7.1,
  beam: 5.62,
  hullBeam: 1.1,
  draft: 1.5,
  weight: 480,
  crew: { n: 3, kg: 80 },
  unballasted: true,
  kg: 0.2,
  sections: 'float',
  overhang: 0.05,
  widest: 0.42,
  transom: 0.72,
  bowFull: 2.3,
  freeboard: [0.62, 0.64, 0.74],
  reverse: 0,
  counter: 0.02,
  stem: 1.1,
  skin: 0.025,
  amas: {
    x: 2.56,
    half: 0.23,
    s0: 0.1,
    s1: 7.15,
    deck: 0.62,
    keelLine: [[0.1, 0.1], [1.8, 0.02], [3.8, -0.02], [5.5, 0], [6.7, 0.02], [7.15, 0.08]],
    beams: [1.6, 4.35],
    netY: 0.6,
    beamR: 0.09,
    arch: 0.05,
    beam: 'tube',
    net: 'tramp',
    netColour: 0x2a2d32,
  },
  rail: 2.46,
  heel: 12,
  residuary: ['slim', 1.8],
  windage: { front: 2.3, side: 4.6, y: 0.7 },
  engine: { n: 1, kw: 0, sep: 0 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.2, centre: 4, chord: 0.36, sweep: 0.1, deckY: 0.64 },
  rudder: { hung: true, s: 0.07, chord: 0.24, draft: 0.72, twin: { x: 2.56, cant: 0 }, head: 0.72, top: 0.52, draw: false },
  tiller: { y: 0.8, length: 1.15, wood: false },
  // rig and sails
  rig: { I: 9, J: 2.55, P: 10.8, E: 2.9, tack: 6.95, boom: 1.3, spreaders: 1, sweep: 1.1, chainAt: [2.51, 0.66, 3.35], rake: 0.35, furler: true },
  main: { area: 24, battens: { n: 6, full: 6 }, boomMax: 70 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 9.5, lp: 1.1 },
    { id: 'screecher', name: 'Screecher', kind: 'code0', area: 32 },
    { id: 'spinnaker', name: 'Asymmetric spinnaker', kind: 'spinnaker', area: 54 },
  ],
  sprit: 1.7,
  fit: { sheetS: 0.24, sheetY: 0.74, track: 0.55, leadAft: 2.75, rail: false },
  sheeting: {
    main: { block: 0.95, drop: 0.1, ends: [[0, 0.79, 1.6]], track: 1.1 },
    jib: { car: [0.38, 0.74, 4.31], stbd: [[0.42, 0.79, 2.05]] },
    screecher: { car: [2.42, 0.68, 0.9], stbd: [[0.42, 0.79, 2.05]] },
    spinnaker: { car: [2.42, 0.68, 0.9], stbd: [[0.42, 0.79, 2.05]] },
  },
  // deck and cockpit
  cockpit: { flush: true, aft: 1.85, fwd: 3.3, half: 0.42, well: 0.3, sole: 0.42, rim: 0.08 },
  trunk: null,
  toeRail: 'none',
  lifelines: false,
  foreHatch: false,
  places: [{ id: 'helm', label: 'At the tiller extension', t: 1.8, s: 2.7, y: 0.57, heading: -10 }, { id: 'foredeck', label: 'Foredeck', t: 0.1, s: 5.3, y: 0.73, heading: 0 }],
  // colours
  colours: { hull: 0xf5f5f3, stripe: 0x1a1d21, boot: 0xd13a30, cover: 0x23272d, spar: 0x17191c, foil: 0x17191c, bottom: 0xf5f5f3 },
};
