// South Coast 21 (Carl Alberg, 1960s).
// Published: LOA 21 ft 4 in, LWL 14 ft 4 in, beam 6 ft 11 in, draft 3 ft with the fin keel, 2,000 lb with 625 lb of ballast; I 22, J 7.3, P 24, E 10.5 ft; mainsail 126 and jib 80.3 sq ft; 39 in of headroom.
// Estimated: hull sections, freeboard, the rudder, the layout and all positions.
// Drawn, not published: the outline of the long keel with the rudder hung on it (keel.rows, rudder.rows), as Alberg's boats of those years have. The physics keeps the shorter chord.

export default {
  // what she is
  id: 'southcoast21',
  name: 'South Coast 21',
  type: 'keelboat',
  layout: 'small masthead sloop with long overhangs, fin keel and a cuddy cabin',
  // hull and weights
  loa: 6.5,
  lwl: 4.37,
  beam: 2.11,
  draft: 0.91,
  weight: 907,
  ballast: 283,
  crew: { n: 2, kg: 80 },
  sections: 'classic',
  overhang: 0.95,
  widest: 0.47,
  transom: 0.6,
  freeboard: [0.66, 0.62, 0.84],
  reverse: -0.12,
  counter: 0.28,
  stem: 1.6,
  // keel, rudder and steering
  keel: { centre: 3.2, chord: 1.02, rows: [[-0.1, 4.45, 3.2, 0.05], [-0.35, 4.1, 2.75, 0.07], [-0.62, 3.7, 2.22, 0.085], [-0.91, 3.3, 1.7, 0.085]] },
  rudder: { s: 1.12, chord: 0.36, draft: 0.72, rows: [[-0.02, 1.18, 0.3, 0.06], [-0.38, 1.34, 0.44, 0.06], [-0.72, 1.5, 0.4, 0.06]] },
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
  cockpit: { aft: 0.55, fwd: 2.55, half: 0.72, well: 0.3, sole: 0.2, seat: 0.5, coaming: 0.76 },
  trunk: { half: 0.66, fwd: 4.85, aftH: 0.34, fwdH: 0.2, windows: [[2.85, 4.1, 0.34, 0.74]], hatch: 0.55 },
  // below
  cabin: { type: 'cuddy', sole: -0.12, vee: 4.2, seat: 0.3, end: 5.4 },
  // colours
  colours: { stripe: 0xa3342c, boot: 0xa3342c, cover: 0xa3342c, bottom: 0x27323d },
};
