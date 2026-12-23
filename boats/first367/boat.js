// Beneteau First 36.7 (Farr Yacht Design, 2001), deep keel, as raced one-design with a wheel.
// Published (the builder's figures as the registers give them): LOA 35 ft 9 in, LWL 30 ft 3 in, beam 11 ft 4 in, draft 7 ft 3 in,
//   12,941 lb with 3,847 lb of ballast; I 46.4, J 13.0, P 45.4, E 15.6 ft.
// Published (Practical Sailor's review and the builder's list of equipment in a magazine's): a fractional rig with two pairs of swept
//   spreaders and a rigid vang; a fin keel with a bulb, a spade rudder, a saildrive with a two-bladed folding propeller; a large
//   wheel; the mainsheet at the boom's end on a traveller right across the cockpit ahead of the wheel; teak on the cockpit seats and a
//   teak toe rail; removable lockers and a helm seat aft; two sheet winches and two on the cabin top with the clutches; an anchor
//   locker. Below: three cabins, an L-shaped galley to port, the chart table to starboard, cherry-coloured joinery, 6 ft 2 in headroom.
// From class knowledge (not looked up): the mast stands on the keel; the open stern; the wheel's rim runs in a slot in the sole.
// Estimated: hull sections, freeboard, every position and size; the head aft to starboard.

export default {
  // what she is
  id: 'first367',
  name: 'Beneteau First 36.7',
  type: 'keelboat',
  layout: 'fractional cruiser-racer, bulb keel, one large wheel, open transom',
  // hull and weights
  loa: 10.9,
  lwl: 9.22,
  beam: 3.45,
  draft: 2.2,
  weight: 5870,
  ballast: 1745,
  crew: { n: 7, kg: 80 },
  phrf: { rating: 78, src: 'Austin Yacht Club' },
  sections: 'wide',
  overhang: 0.5,
  widest: 0.42,
  transom: 0.74,
  freeboard: [1.1, 1.13, 1.36],
  reverse: 0.42,
  residuary: ['surfer', 0.95],
  engine: { n: 1, kw: 21, sep: 0 },
  // keel, rudder and steering
  keel: { centre: 5.45, chord: 1.15, root: 1.35, tip: 1, sweep: 0.3, bulb: [1.9, 0.17], ballastY: -1.75 },
  rudder: { s: 1.05, chord: 0.5, draft: 1.85 },
  propBlades: 2,
  wheels: [0],
  wheel: { s: 1.3, r: 0.76, y: 1.14, stand: 0.5, standT: 0.4 },
  // rig and sails
  rig: { I: 14.15, J: 3.97, P: 13.85, E: 4.75, boom: 2.2, spreaders: 2, sweep: 0.4, keelStepped: true, vang: 'rod' },
  sails: [
    { id: 'jib', name: '105% jib', kind: 'jib', lp: 1.05 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.95, sheetY: 0.98, track: 0.75, bar: 0.86 },
  // deck and cockpit
  cockpit: { aft: 0.5, fwd: 3.75, half: 1.18, open: true, seatAft: 2.01, teak: true },
  trunk: { fwd: 8, half: 1.02, fwdH: 0.16, rake: 1 },
  toeRail: 'wood',
  hatches: [[0, 7.45, 0.5], [0.55, 4.7, 0.3]],
  sternSeats: false,
  // below
  cabin: { type: 'cruiser', wood: 0xb5804f, headroom: 1.88, bulkheadT: 0.34, saloonT: 0.3, sole: -0.38, aft: 2, head: 'aft', navSide: 'starboard', galleyTo: 5.75, main: 7.5, fore: 7.85, end: 9.7 },
  // colours
  colours: { stripe: 0xb42b2b, boot: 0xb42b2b, cover: 0x2b2f36, cushion: 0x3b5575 },
};
