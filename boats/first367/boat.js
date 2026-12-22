// Beneteau First 36.7 (Bruce Farr, 2001), deep keel.
// Published: LOA 35 ft 9 in, LWL 30 ft 3 in, beam 11 ft 4 in, draft 7 ft 3 in, 12,941 lb with 3,847 lb of ballast; I 46.4, J 13.0, P 45.4, E 15.6 ft.
// Estimated: hull sections, freeboard, the layout inside and all positions.
// Below (estimated): the three-cabin boat, two after cabins, the head aft to starboard, the galley to port, pale cherry-coloured joinery.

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
  wheel: { r: 0.72, y: 1.42 },
  // rig and sails
  rig: { I: 14.15, J: 3.97, P: 13.85, E: 4.75, boom: 2.2, spreaders: 2, sweep: 0.4, vang: 'rod' },
  sails: [
    { id: 'jib', name: '105% jib', kind: 'jib', lp: 1.05 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.95, sheetY: 0.98, track: 0.75, bar: 0.86 },
  // deck and cockpit
  cockpit: { aft: 0.5, fwd: 3.75, half: 1.18, open: true },
  trunk: { fwd: 8, half: 1.02, fwdH: 0.16, rake: 1 },
  toeRail: 'alu',
  // below
  cabin: { type: 'cruiser', wood: 0xb5804f, headroom: 1.88, sole: -0.38, aft: 2, head: 'aft', galleyTo: 5.75, main: 7.5, fore: 7.85, end: 9.7 },
  // colours
  colours: { stripe: 0xb42b2b, boot: 0xb42b2b, cover: 0x2b2f36, cushion: 0x3b5575 },
};
