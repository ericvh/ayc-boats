// Beneteau First 36s7 (Jean Berret, 1990s).
// Published: LOA 35 ft 9 in, LWL 31 ft 1 in, beam 12 ft 5 in, draft 6 ft 1 in, 11,684 lb with 3,650 lb of ballast; I 44.6, J 12.9, P 42, E 15.1 ft.
// Estimated: hull sections, freeboard, the layout inside and all positions.
// Below (estimated): one after cabin, the head aft to starboard, the galley to port, a table round the mast's post, warm mahogany-coloured joinery.

export default {
  // what she is
  id: 'first36s7',
  name: 'Beneteau First 36s7',
  type: 'keelboat',
  layout: 'masthead cruiser-racer, fin keel, one wheel, open transom',
  // hull and weights
  loa: 10.9,
  lwl: 9.47,
  beam: 3.79,
  draft: 1.85,
  weight: 5300,
  ballast: 1656,
  crew: { n: 5, kg: 80 },
  sections: 'wide',
  overhang: 0.42,
  widest: 0.42,
  transom: 0.76,
  freeboard: [1.1, 1.14, 1.4],
  reverse: 0.5,
  residuary: ['surfer', 1],
  engine: { n: 1, kw: 20, sep: 0 },
  // keel, rudder and steering
  keel: { centre: 5.4, chord: 1.4, root: 1.7, tip: 1.1, sweep: 0.45 },
  rudder: { s: 1.05, chord: 0.5, draft: 1.65 },
  propBlades: 2,
  wheels: [0],
  wheel: { r: 0.55 },
  // rig and sails
  rig: { I: 13.59, J: 3.94, P: 12.8, E: 4.6, boom: 2.25, spreaders: 2, sweep: 0.35, furler: true, vang: 'rod' },
  sails: [
    { id: 'genoa', name: '140% genoa', kind: 'genoa', lp: 1.4 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  fit: { sheetS: 1.95, sheetY: 0.98, track: 0.7, bar: 0.86 },
  // deck and cockpit
  cockpit: { aft: 0.55, fwd: 3.7, half: 1.22, open: true },
  trunk: { fwd: 8, half: 1.1, fwdH: 0.2, rake: 0.9 },
  toeRail: 'alu',
  // below
  cabin: { type: 'cruiser', wood: 0xa2643c, headroom: 1.9, sole: -0.38, aft: 1, head: 'aft', galleyTo: 5.7, main: 7.5, fore: 7.85, end: 9.8 },
  // colours
  colours: { stripe: 0x18407c, boot: 0x18407c, cover: 0x18407c, cushion: 0x39577c },
};
