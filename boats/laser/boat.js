// Laser, now the ILCA 7 (Bruce Kirby, 1970).
// Published: 4.20 m long, LWL 3.81 m, beam 1.39 m, bare hull 59 kg; sail 7.06 m2 (luff 5.13, foot 2.74, leech 5.55 m).
// From the builder's rigging manual and the class rules (how she is rigged, not where to the centimetre): an unstayed mast in two
// halves, a sleeved sail, the mainsheet's ratchet block on a spring at the forward end of the cockpit by the hiking strap, the
// traveller through two fairleads on the stern to a cleat on the deck, the cunningham and outhaul from a block plate by the mast
// to a plate of two cleats by the daggerboard well, the vang on the mast, a bailer, a shock cord on the daggerboard.
// Estimated: 16 kg of spars, sail and foils, the sections, the size and depth of the cockpit, and all positions.
// The centre of gravity stands for a sailor hiking out. Her own pieces are in detail.js.

export default {
  // what she is
  id: 'laser',
  name: 'Laser (ILCA 7)',
  type: 'dinghy',
  dinghy: true,
  layout: 'singlehanded dinghy, one sail on an unstayed mast',
  // hull and weights
  loa: 4.2,
  lwl: 3.81,
  beam: 1.39,
  draft: 0.84,
  weight: 59,
  extra: 16,
  crew: { n: 1, kg: 80 },
  phrf: { rating: 213, est: true, src: "US Sailing's Portsmouth number 90.6 (2021), by its conversion 6 x D-PN - 330" },
  unballasted: true,
  kg: -0.55,
  sections: 'board',
  overhang: 0.1,
  widest: 0.4,
  transom: 0.74,
  freeboard: [0.24, 0.24, 0.32],
  counter: 0.03,
  stem: 1.1,
  camber: 0.09,
  residuary: 'dinghy',
  windage: { front: 0.45, side: 1.1, y: 0.45 },
  engine: { n: 1, kw: 0, sep: 0 },
  wet: { drain: 3 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.12, centre: 2.2, chord: 0.36, sweep: 0.06, top: 0.48, deckY: 0.3 },
  rudder: { hung: true, s: -0.12, chord: 0.22, draft: 0.62, head: 0.3, top: 0.18 },
  tiller: { y: 0.36, length: 0.98, wood: false },
  // rig and sails
  rig: { I: 5.2, J: 0.8, P: 5.13, E: 2.74, mast: 3.3, tack: 4.1, boom: 0.86, free: true, rake: 0.3, taper: 0.5, noJib: true, stow: false },
  main: { area: 7.06, rise: 0.05, boomMax: 90, battens: { n: 3, full: 0 } },
  mastArea: 0.35,
  sails: [
  ],
  boomBlock: 0.52,
  fit: { sheetS: 1.98, sheetY: 0.36, track: 0, roll: 0.45 },
  // deck and cockpit
  cockpit: { flush: true, aft: 0.5, fwd: 1.95, half: 0.4, well: 0.26, sole: 0.1, rim: 0.2 },
  trunk: null,
  toeRail: 'none',
  lifelines: false,
  foreHatch: false,
  straps: [0],
  // colours
  colours: { boot: 0xf3f2ee, bottom: 0xf3f2ee, cover: 0xf2f1ec, foil: 0xf0efe9, grip: 0xe9e8e2 },
  sheerStripe: null,
};
