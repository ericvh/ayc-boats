// Capri 25 (Frank Butler, Catalina Yachts, 1980 to 1986).
// Published dimensions: LOA 24 ft 7 in, LWL 19 ft 2 in, beam 9 ft 2 in, draft 4 ft 2 in, 2,785 lb with 900 lb of ballast; I 30.75, J 9.83, P 26.5, E 9.5 ft.
// Published descriptions (Good Old Boat's review and the class's encyclopedia entry): a vertical transom, a spade rudder far aft whose tiller
// comes up through the after end of the cockpit sole, the traveller athwartships in the middle of the cockpit just ahead of the tiller, seats
// 8 ft long with low backs and big lockers under both, genoa winches on the coamings and halyard winches on the cabin top with the halyards led
// aft, teak handrails the length of the coachroof, single lifelines from pulpit to stern pulpit, chainplates well inboard, a rub rail, a forward
// hatch and no anchor locker; masthead rig with upper shrouds, double lowers and a split backstay; a 4 to 6 hp outboard on the transom; below,
// 4 ft of headroom, a V-berth with a portable head under its after end, settees that run under the cockpit, a sink to port and an icebox under
// the companionway step.
// Estimated: hull sections, freeboard, every position and size, the one long window a side, the wedge of the coachroof.
// The physics has her rudder on the transom (rudder.s: -0.15, an error kept so that her polars stand); she is drawn with the spade rudder she
// has (rudder.drawS).

export default {
  // what she is
  id: 'capri25',
  name: 'Capri 25',
  type: 'keelboat',
  layout: 'light masthead racer, fin keel, spade rudder and tiller, four berths under a low wedge of a coachroof',
  // hull and weights
  loa: 7.49,
  lwl: 5.84,
  beam: 2.79,
  draft: 1.28,
  weight: 1263,
  ballast: 408,
  crew: { n: 4, kg: 80 },
  sections: 'sport',
  overhang: 0.5,
  widest: 0.42,
  transom: 0.72,
  freeboard: [0.8, 0.82, 1.02],
  reverse: -0.1,
  residuary: ['sport', 1],
  // keel, rudder and steering
  keel: { centre: 3.75, chord: 0.86, root: 1.1, tip: 0.66, sweep: 0.42 },
  rudder: { s: -0.15, drawS: 0.3, chord: 0.36, draft: 0.98 },
  tiller: { y: 1.04, length: 1.15, head: 0.66 },
  // rig and sails
  rig: { I: 9.37, J: 3, P: 8.08, E: 2.9, spreaders: 1, forwardLowers: true, backstay: 'split', backstayAdj: 'tackle' },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '155% genoa', kind: 'genoa', lp: 1.55 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.55, sheetY: 0.86, track: 0.5, bar: 0.66 },
  winch: [1.08, 1, 1.98],
  // deck and cockpit
  cockpit: { aft: 0.2, fwd: 2.6, half: 0.98, well: 0.4, sole: 0.3, seat: 0.64, coaming: 0.9, bridge: 0.3, counter: true },
  trunk: { half: 0.86, fwd: 5.5, halfFwd: 0.36, aftH: 0.3, fwdH: 0.07, rake: 0.9, lean: 0.4, windows: [[2.95, 4.4, 0.28, 0.76]], rails: 'teak', trim: 'teak' },
  toeRail: 'alu',
  style: 'racer',
  pushpit: true,
  outboard: { t: -0.56, y: 0.46 },
  // below
  cabin: { type: 'cuddy', sole: -0.14, vee: 4.75, seat: 0.36, end: 6.5, galley: 'port' },
  placeAt: [{ id: 'cockpit', s: 2 }],
  // colours
  colours: { stripe: 0xb0302b, boot: 0xb0302b, cover: 0x333a44, bottom: 0x1c2733 },
};
