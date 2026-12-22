// Pearson 26 (Bill Shaw, 1970 to 1983).
// Published: LOA 26 ft 1 in, LWL 21 ft 8 in, beam 8 ft 8 in, draft 4 ft, 5,400 lb with 2,200 lb of ballast; I 31.5, J 11.7, P 27.5, E 10 ft.
// Estimated: hull sections, freeboard, the layout inside and all positions.

export default {
  // what she is
  id: 'pearson26',
  name: 'Pearson 26',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel and spade rudder, four berths and an enclosed head',
  // hull and weights
  loa: 7.96,
  lwl: 6.6,
  beam: 2.65,
  draft: 1.22,
  weight: 2449,
  ballast: 998,
  crew: { n: 3, kg: 80 },
  sections: 'cruiser',
  overhang: 0.42,
  widest: 0.45,
  transom: 0.66,
  freeboard: [0.9, 0.93, 1.16],
  reverse: 0.16,
  // keel, rudder and steering
  keel: { centre: 4, chord: 1.12, root: 1.42, tip: 0.84, sweep: 0.5 },
  rudder: { s: 0.72, chord: 0.44, draft: 0.98 },
  outboard: { t: -0.55, y: 0.45 },
  // rig and sails
  rig: { I: 9.6, J: 3.57, P: 8.38, E: 3.05, spreaders: 1, forwardLowers: true },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  // deck and cockpit
  cockpit: { fwd: 2.75 },
  trunk: { fwd: 5.85, windows: [[3.1, 4.05], [4.2, 4.85]] },
  // below
  cabin: { headroom: 1.73, sole: -0.3 },
  // colours
  colours: { stripe: 0x2a4a7f, boot: 0x2a4a7f, cover: 0x2a4a7f, cushion: 0x7b6a55 },
};
