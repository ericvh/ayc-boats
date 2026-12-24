// Catalina 22 (Frank Butler, 1969), the first design, with the swing keel.
// Published dimensions: LOA 21 ft 6 in, LWL 19 ft 4 in, beam 7 ft 8 in, draft 5 ft down and 2 ft up, 2,250 lb with 550 lb in the keel; I 25.83, J 8, P 21, E 9.66 ft; 150 sq ft genoa.
// Published in reviews (Practical Sailor, whichsailboat.com): the pop-top on four struts (shown down); the cast iron keel's winch under
// the companionway step; three shrouds a side and one pair of spreaders; the mainsheet to a traveller at the stern; a winch on each
// coaming; the outboard on a bracket to port and a ladder to starboard; the locker under the port seat, opened at its after end, which
// holds the fuel; the hatch in the foredeck and no anchor locker; aluminium-framed windows; three hatch boards; 4 ft 4 in of headroom.
// Below: dinette to port, settee to starboard with the galley that slides out from under the cockpit, V-berth, the mast's post.
// Estimated: hull sections, freeboard, where the pop-top begins and ends, the backstay's side, the rub rail, and all positions.

export default {
  // what she is
  id: 'catalina22',
  name: 'Catalina 22',
  type: 'keelboat',
  layout: 'masthead sloop with a swing keel, pop-top and dinette',
  // hull and weights
  loa: 6.55,
  lwl: 5.89,
  beam: 2.34,
  draft: 1.52,
  weight: 1021,
  ballast: 249,
  crew: { n: 2, kg: 80 },
  phrf: { rating: 270, src: 'Austin Yacht Club' },
  sections: 'cruiser',
  overhang: 0.12,
  widest: 0.44,
  transom: 0.8,
  freeboard: [0.76, 0.76, 0.98],
  reverse: 0,
  // keel, rudder and steering
  keel: { kind: 'swing', type: 'swing', up: 0.61, centre: 3.3, le: 3.62, chord: 0.52, sweep: 0.5, ballastY: -0.85 },
  rudder: { hung: true, s: -0.15, chord: 0.3, draft: 0.74, head: 0.86, top: 0.56 },
  tiller: { y: 0.96, length: 1 },
  outboard: { t: -0.5, y: 0.35 },
  // rig and sails
  rig: { I: 7.87, J: 2.44, P: 6.4, E: 2.94, spreaders: 1, forwardLowers: true, backstayT: 0.3 },
  sails: [
    { id: 'jib', name: '110% jib', kind: 'jib', lp: 1.1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5, area: 13.94 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.12, sheetY: 0.9, track: 0.2 },
  // deck and cockpit
  cockpit: { aft: 0.3, fwd: 2.15, half: 0.86, well: 0.32, sole: 0.24, seat: 0.62, coaming: 0.9, lockers: [[0.02, 0.34]], lockerSide: -1 },
  trunk: { half: 0.76, fwd: 4.95, aftH: 0.4, fwdH: 0.26, windows: [[2.45, 3.5, 0.3, 0.72], [3.65, 4.25, 0.3, 0.7]], popTop: [2.2, 3.72], boards: 3 },
  toeRail: 'low',
  rubRail: 'alu',
  anchorLocker: false,
  vents: [],
  ladder: 0.42,
  // below
  cabin: { type: 'cuddy', sole: -0.12, vee: 4.05, seat: 0.36, end: 5.75, aisle: 0.26, saloon: 'dinette', galley: 'starboard' },
  placeAt: { vberth: { t: 0.14, s: 3.4 } },
  // colours
  colours: { stripe: 0x2c5fa5, boot: 0x2c5fa5, cover: 0x2c5fa5, cushion: 0x8d7f63 },
  sheerStripe: [0.15, 0.05, 0.025, 0.018],
};
