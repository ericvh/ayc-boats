// Catalina 27 (Frank Butler, 1971), standard rig, an early boat with the outboard in its well.
// Published dimensions: LOA 26 ft 10 in, LWL 21 ft 9 in, beam 8 ft 10 in, draft 4 ft, 6,850 lb with 2,700 lb of ballast; I 34.5, J 11.25, P 28.67, E 10.5 ft.
// Published in reviews (Practical Sailor, Sailing Magazine, Wikipedia): the outboard in a well in the after locker; a spade rudder and a
// tiller; the mainsheet led aft to a traveller at the after end of the cockpit; a locker under the port seat only; no bridge deck; no
// sea hood, anchor well or roller on the early boats; handrails on the cabin top; the dinette layout with the galley alongside to port
// and the dinette to starboard, quarter berths, the head forward; about six feet of headroom.
// Estimated: hull sections, freeboard, the transom's rake, the well's size and that it is cut through the transom (as remembered, not
// from a drawing), the windows' sizes, the rub rail, and all positions. Only one quarter berth is modelled.

export default {
  // what she is
  id: 'catalina27',
  name: 'Catalina 27',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel and spade rudder, outboard in a well, dinette interior',
  // hull and weights
  loa: 8.18,
  lwl: 6.63,
  beam: 2.69,
  draft: 1.22,
  weight: 3107,
  ballast: 1225,
  crew: { n: 3, kg: 80 },
  phrf: { rating: 204, src: "Austin Yacht Club; the club's run from 195 to 219" },
  sections: 'cruiser',
  overhang: 0.55,
  widest: 0.45,
  transom: 0.7,
  freeboard: [0.94, 0.95, 1.2],
  reverse: 0.05,
  // keel, rudder and steering
  keel: { centre: 4.05, chord: 1.2, root: 1.5, tip: 0.92, sweep: 0.46 },
  rudder: { s: 0.78, chord: 0.46, draft: 1 },
  outboard: { well: [0.2, 0.44, 0.3] },
  // rig and sails
  rig: { I: 10.52, J: 3.43, P: 8.74, E: 3.2, spreaders: 1, forwardLowers: true },
  sails: [
    { id: 'jib', name: '110% jib', kind: 'jib', lp: 1.1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  // deck and cockpit
  cockpit: { fwd: 2.8, bridge: 0, lockerSide: -1 },
  trunk: { fwd: 6.05, half: 0.88, windows: [[3.12, 4.2], [4.35, 5.1]] },
  toeRail: 'low',
  rubRail: 'alu',
  anchorLocker: false,
  anchor: false,
  lifelines: 2,
  fit: { bar: 0.975 },
  // below
  cabin: { headroom: 1.85, sole: -0.33, galley: 'port', galleyTo: 4.66, saloon: 'dinette', nav: false },
  placeAt: { saloon: { s: 3.35 } },
  // colours
  colours: { stripe: 0x7c4a22, boot: 0x7c4a22, cover: 0x2f4d6a, cushion: 0x9c7d56 },
  sheerStripe: [0.15, 0.05, 0.025, 0.018],
};
