// South Coast 21 (Carl Alberg, 1965; about 300 built by South Coast Seacraft to 1979).
// Published dimensions: LOA 21 ft 4 in, LWL 14 ft 4 in, beam 6 ft 11 in, draft 3 ft, 2,000 lb with 625 lb of ballast; I 22, J 7.3, P 24, E 10.5 ft; mainsail 126 and jib 80.3 sq ft.
// Published (Wikipedia, Good Old Boat, the club's fleet page): a fin keel and a spade rudder with a tiller; a fractional rig; a spoon bow
// and a counter; glass fibre with wood trim; two berths and no galley or head; 39 in of headroom; a small outboard.
// Estimated: hull sections, freeboard, the keel's and rudder's outlines, the wooden coaming boards on moulded seats, two oblong ports a
// side, no lifelines, the cabin's height, and all positions.

export default {
  // what she is
  id: 'southcoast21',
  name: 'South Coast 21',
  type: 'keelboat',
  layout: 'small fractional sloop with long overhangs, a fin keel, a spade rudder and a cuddy cabin',
  // hull and weights
  loa: 6.5,
  lwl: 4.37,
  beam: 2.11,
  draft: 0.91,
  weight: 907,
  ballast: 283,
  crew: { n: 2, kg: 80 },
  phrf: { rating: 246, src: 'Austin Yacht Club' },
  sections: 'classic',
  overhang: 0.95,
  widest: 0.47,
  transom: 0.6,
  freeboard: [0.66, 0.62, 0.84],
  reverse: -0.12,
  counter: 0.28,
  stem: 1.6,
  // keel, rudder and steering
  keel: { centre: 3.2, chord: 1.02, root: 1.3, tip: 0.74, sweep: 0.5 },
  rudder: { s: 1.12, chord: 0.36, draft: 0.72 },
  tiller: { y: 0.86, length: 0.95 },
  outboard: { t: -0.4, y: 0.3 },
  // rig and sails
  rig: { I: 6.71, J: 2.22, P: 7.32, E: 3.2, boom: 1.32, tack: 6.35, spreaders: 1 },
  main: { area: 11.7, roach: 1 },
  sails: [
    { id: 'jib', name: 'Jib', kind: 'jib', area: 7.46, lp: 1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.25, sheetY: 0.8, track: 0.3 },
  // deck and cockpit
  cockpit: { aft: 0.55, fwd: 2.55, half: 0.72, well: 0.3, sole: 0.2, seat: 0.5, coaming: 0.76, wood: 'coaming' },
  trunk: { half: 0.66, fwd: 4.85, aftH: 0.27, fwdH: 0.18, windows: [[2.95, 3.5, 0.3, 0.74], [3.72, 4.22, 0.3, 0.74]], hatch: 0.55 },
  lifelines: false,
  rubRail: 'wood',
  // below
  cabin: { type: 'cuddy', sole: -0.08, vee: 4.2, seat: 0.26, end: 5.4, head: false },
  placeAt: { saloon: { y: -0.35, t: 0.17, s: 3.25 }, vberth: { y: -0.35, t: 0.2, s: 3.75 } },
  // colours
  colours: { stripe: 0xa3342c, boot: 0xa3342c, cover: 0xa3342c, bottom: 0x27323d },
};
