// Sunfish (Alex Bryan and Cortlandt Heyniger, 1951).
// Published: 13 ft 10 in long, LWL 13 ft, beam 4 ft 1 in, 129 lb; sail 75 sq ft (luff and foot 13 ft 4 in, leech 14 ft 4 in).
// From the builder's rigging guide: the halyard through the mast's cap and a fairlead on deck to a cleat, a wire bridle over the
// tiller, the mainsheet's block on an eye strap on the deck between the daggerboard well and the cockpit, a bailer in the cockpit.
// From what the class is known for: a hard chine, an aluminium trim round the gunwale, a footwell with a locker aft, a splash rail.
// Estimated: 9 kg of rig and foils, the sections (her bottom is drawn flat between the chines), where the mast stands, all
// positions, and her paint: a white deck with one stripe down the middle is one of many the class has carried.
// Her own pieces are in detail.js.

export default {
  // what she is
  id: 'sunfish',
  name: 'Sunfish',
  type: 'dinghy',
  dinghy: true,
  layout: 'board boat with a lateen sail',
  // hull and weights
  loa: 4.22,
  lwl: 3.96,
  beam: 1.24,
  draft: 0.81,
  weight: 59,
  extra: 9,
  crew: { n: 1, kg: 78 },
  phrf: { rating: 264, est: true, src: "US Sailing's Portsmouth number 99.2 (2021), by its conversion 6 x D-PN - 330" },
  unballasted: true,
  kg: -0.4,
  sections: 'pram',
  overhang: 0.08,
  widest: 0.45,
  transom: 0.7,
  bowFull: 2.5,
  forefoot: 0.8,
  freeboard: [0.24, 0.23, 0.32],
  counter: 0.03,
  stem: 1.1,
  camber: 0.07,
  residuary: 'dinghy',
  chine: true,
  windage: { front: 0.4, side: 1, y: 0.42 },
  engine: { n: 1, kw: 0, sep: 0 },
  wet: { drain: 5 },
  rubRail: 'trim',
  // keel, rudder and steering
  keel: { kind: 'board', up: 0.14, centre: 2.32, chord: 0.36, sweep: 0.03, top: 0.5, deckY: 0.3 },
  rudder: { hung: true, s: -0.11, chord: 0.26, draft: 0.5, head: 0.32, top: 0.2 },
  tiller: { y: 0.38, length: 0.9 },
  // rig and sails
  rig: { kind: 'lateen', I: 3, J: 0.7, P: 3.7, E: 4, mast: 2.95, tack: 3.9, boom: 0.85 },
  main: { area: 6.97, neck: [0.85, 3.7], clew: [1, -0.3], head: [4.6, 2.03], pivot: 2.95, mast: [3.1, 2.95], boomMax: 88, battens: { n: 0 } },
  mastArea: 0.2,
  sails: [
  ],
  boomBlock: 0.5,
  fit: { sheetS: 1.9, sheetY: 0.32, track: 0, roll: 0.42, shroudT: 0.4 },
  // deck and cockpit
  cockpit: { flush: true, aft: 1.05, fwd: 1.85, half: 0.34, well: 0.26, sole: 0.06, rim: 0.2 },
  trunk: null,
  toeRail: 'alu',
  lifelines: false,
  foreHatch: false,
  tub: { stripe: 2, grip: 'floor' },
  kit: { traveller: { s: 0.22, t: 0.33, wire: true } },
  // colours
  colours: { hull: 0xf3f2ee, boot: 0xf3f2ee, bottom: 0xf3f2ee, deck: 0xf2f1ec, grip: 0xeceae3, stripe: 0xd23a2e, foil: 0xb98a4e },
  sheerStripe: null,
};
