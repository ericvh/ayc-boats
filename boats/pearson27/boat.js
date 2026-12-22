// Pearson 27 (the 1980s boat with the wing keel, not the 1960s Renegade or Tillotson).
// Published: LOA 26 ft 11 in, LWL 22 ft 6 in, beam 9 ft 2 in, draft 3 ft 4 in, 5,800 lb with 2,175 lb of ballast; I 34.3, J 10.8, P 28.5, E 10.3 ft;
// outboard rudder and tiller, split backstay, swept spreaders, the traveller on the coachroof.
// Estimated: hull sections, freeboard, the layout inside and all positions.

export default {
  // what she is
  id: 'pearson27',
  name: 'Pearson 27',
  type: 'keelboat',
  layout: 'masthead sloop, shoal wing keel, outboard rudder, head aft',
  // hull and weights
  loa: 8.21,
  lwl: 6.86,
  beam: 2.79,
  draft: 1.01,
  weight: 2631,
  ballast: 987,
  crew: { n: 3, kg: 80 },
  sections: 'wide',
  overhang: 0.3,
  widest: 0.42,
  transom: 0.74,
  freeboard: [0.98, 1, 1.24],
  reverse: -0.08,
  // keel, rudder and steering
  keel: { centre: 4.15, chord: 1.3, root: 1.5, tip: 1.1, sweep: 0.42, wing: 0.46, plate: 1.3 },
  rudder: { hung: true, s: -0.16, chord: 0.42, draft: 0.92, head: 1.12, top: 0.72 },
  tiller: { y: 1.26 },
  outboard: { t: -0.62, y: 0.5 },
  // rig and sails
  rig: { I: 10.45, J: 3.29, P: 8.69, E: 3.14, spreaders: 1, sweep: 0.35, backstay: 'split', furler: true, halyards: 'aft' },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.5,
  fit: { track: 0.55, sheetS: 3.75, sheetY: 1.66, bar: 1.5 },
  // deck and cockpit
  cockpit: { fwd: 2.85 },
  trunk: { fwd: 6.1, frames: 'long', windows: [[3.25, 4.62, 0.34, 0.74], [5.02, 5.36, 0.3, 0.72, 'port']] },
  ledAft: 2,
  toeRail: 'alu',
  // below
  cabin: { headroom: 1.83, sole: -0.27, head: 'aft' },
  // colours
  colours: { stripe: 0x1c5a66, boot: 0x1c5a66, cover: 0x1c5a66, cushion: 0x557a86 },
};
