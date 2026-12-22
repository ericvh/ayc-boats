// Catalina 320 (Gerry Douglas, 1993), fin keel.
// Published: LOA 32 ft 6 in, LWL 28 ft, beam 11 ft 9 in, draft 6 ft, 11,300 lb with 4,000 lb of ballast; I 43.6, J 12.3, P 38, E 13.25 ft.
// Estimated: hull sections, freeboard, the layout inside and all positions.
// Below (estimated from the usual description of her): one after cabin under the cockpit, the head aft to starboard, the galley to port, teak joinery.

export default {
  // what she is
  id: 'catalina320',
  name: 'Catalina 320',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel, walk-through transom, two cabins',
  // hull and weights
  loa: 9.91,
  lwl: 8.53,
  beam: 3.58,
  draft: 1.83,
  weight: 5126,
  ballast: 1814,
  crew: { n: 4, kg: 80 },
  sections: 'wide',
  overhang: 0.42,
  widest: 0.44,
  transom: 0.76,
  freeboard: [1.1, 1.14, 1.42],
  reverse: 0.42,
  residuary: ['surfer', 1.05],
  engine: { n: 1, kw: 20, sep: 0 },
  // keel, rudder and steering
  keel: { centre: 4.95, chord: 1.35, root: 1.65, tip: 1.05, sweep: 0.45 },
  rudder: { s: 0.98, chord: 0.52, draft: 1.5 },
  wheels: [0],
  // rig and sails
  rig: { I: 13.28, J: 3.76, P: 11.58, E: 4.04, spreaders: 2, sweep: 0.3, furler: true, vang: 'rod' },
  sails: [
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.55,
  fit: { sheetS: 3.95, sheetY: 1.98, track: 0.6, bar: 1.72 },
  // deck and cockpit
  cockpit: { aft: 0.45, fwd: 3.35, half: 1.24, open: true },
  trunk: { fwd: 7.3, half: 1.15 },
  toeRail: 'alu',
  // below
  cabin: { type: 'cruiser', style: 'trad', headroom: 1.95, sole: -0.36, aft: 1, head: 'aft', galleyTo: 5.3, main: 6.6, fore: 6.95, end: 8.9 },
  // colours
  colours: { stripe: 0x24426c, boot: 0x24426c, cover: 0x24426c, cushion: 0x4d6a86 },
};
