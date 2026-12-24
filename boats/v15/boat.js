// Vanguard 15 (Bob Ames, 1992).
// Published: 15 ft 3 in long, LWL 15 ft, beam 5 ft 6 in, draft 3 ft 5 in, 200 lb; mainsail 77 and jib 48 sq ft; raked stem, daggerboard, two crew.
// From the builder's rigging guide: the mast stands on a fitting on deck; the mainsheet has a bridle between two eye straps at the
// stern, runs along the boom and comes down to a ratchet block in the cockpit; the vang is on the mast and the cunningham is
// cleated on it; each jib sheet goes to a fairlead on its own side; a shock cord from the eye straps of the hiking straps holds
// the daggerboard; the tiller passes between the bridle's legs.
// Estimated: 8 kg of sails, the sections, side decks and all positions; where on the foredeck's after edge the mast's fitting
// is; that the mainsheet's block stands on a spring on the floor aft of the case (the guide says only "in the cockpit").

export default {
  // what she is
  id: 'v15',
  name: 'Vanguard 15',
  type: 'dinghy',
  dinghy: true,
  layout: 'light two-person planing dinghy, daggerboard, no spinnaker',
  // hull and weights
  loa: 4.65,
  lwl: 4.57,
  beam: 1.68,
  draft: 1.04,
  weight: 91,
  extra: 8,
  crew: { n: 2, kg: 70 },
  phrf: { rating: 210, est: true, src: "US Sailing's Portsmouth number 89.9 (2021), by its conversion 6 x D-PN - 330" },
  unballasted: true,
  kg: -0.65,
  sections: 'dinghy',
  overhang: 0.01,
  widest: 0.4,
  transom: 0.82,
  freeboard: [0.38, 0.38, 0.47],
  counter: 0.01,
  stem: 1.1,
  camber: 0.08,
  residuary: 'skiff',
  windage: { front: 0.55, side: 1.6, y: 0.5 },
  engine: { n: 1, kw: 0, sep: 0 },
  wet: { drain: 4 },
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.15, centre: 2.45, chord: 0.33, sweep: 0.05, top: 0.52, deckY: 0.3, box: [2.22, 2.68, 0.36] },
  rudder: { hung: true, s: -0.12, chord: 0.24, draft: 0.72, head: 0.44, top: 0.28 },
  tiller: { y: 0.52, length: 1.05, wood: false },
  // rig and sails
  rig: { I: 4.8, J: 1.7, P: 5.25, E: 2.55, tack: 4.5, boom: 0.98, spreaders: 1, sweep: 0.4, rake: 0.2 },
  main: { area: 7.2, boomMax: 75, battens: { n: 4, full: 1 } },
  mastArea: 0.4,
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 4.5, lp: 1.1 },
  ],
  boomBlock: 0.55,
  fit: { sheetS: 1.7, sheetY: 0.4, track: 0, roll: 0.55 },
  // deck and cockpit
  cockpit: { flush: true, open: true, aft: 0.02, fwd: 2.8, half: 0.6, well: 0.54, sole: 0.08, rim: 0.2 },
  trunk: null,
  toeRail: 'none',
  lifelines: false,
  foreHatch: false,
  straps: [-0.22, 0.22],
  tub: { step: 'deck' },
  sheetEnds: [[0, 0.2, 1.7]],
  kit: { dagger: true, traveller: { s: 0.12 }, controls: 0, jib: 'lead' },
  // colours
  colours: { boot: 0xf3f2ee, bottom: 0xf3f2ee, stripe: 0x22303f, cover: 0xf2f1ec, foil: 0xf0efe9 },
  sheerStripe: null,
};
