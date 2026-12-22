// Beneteau Oceanis 38 (Finot-Conq, 2013). The club's results say only "Beneteau 38"; this is the closest current model.
// Published: LOA 37 ft 9 in, LWL 35 ft 2 in, beam 13 ft 1 in, draft 6 ft 10 in, 15,102 lb with 3,946 lb of ballast; I 46, J 15.7, P 43.5, E 13.8 ft.
// Estimated: hull sections, freeboard, the layout inside and all positions.
// Estimated too: the cast iron keel's L shape (its bulb runs aft), the saildrive, and where the windows in the topsides are.
// Below (estimated): two after cabins, the head aft to starboard, the galley to port, a U-shaped settee, light oak.

export default {
  // what she is
  id: 'oceanis38',
  name: 'Beneteau Oceanis 38',
  type: 'keelboat',
  layout: 'cruising sloop, twin wheels, mainsheet arch, wide stern',
  // hull and weights
  loa: 11.5,
  lwl: 10.72,
  beam: 3.99,
  draft: 2.08,
  weight: 6850,
  ballast: 1790,
  crew: { n: 4, kg: 80 },
  sections: 'wide',
  overhang: 0.3,
  widest: 0.38,
  transom: 0.92,
  freeboard: [1.24, 1.28, 1.5],
  reverse: 0.1,
  residuary: ['surfer', 1],
  engine: { n: 1, kw: 22, sep: 0 },
  hullPorts: [[4.7, 6.4, 0.36, 0.2], [7.7, 8.4, 0.36, 0.17]],
  // keel, rudder and steering
  keel: { centre: 5.7, chord: 1.2, root: 1.4, tip: 1.05, sweep: 0.3, bulb: [1.9, 0.17, -0.3], ballastY: -1.65 },
  rudder: { s: 1, chord: 0.5, draft: 1.75 },
  drive: 'saildrive',
  wheels: [-0.92, 0.92],
  wheel: { r: 0.42, y: 1.52 },
  // rig and sails
  rig: { I: 14, J: 4.79, P: 13.25, E: 4.21, boom: 2.9, spreaders: 2, sweep: 0.5, furler: true, vang: 'rod', backstay: 'split' },
  sails: [
    { id: 'genoa', name: '105% genoa', kind: 'genoa', lp: 1.05 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.62,
  sheetEnds: [[-0.22, 2.96, 3.55], [0.22, 2.96, 3.55]],
  fit: { sheetS: 3.55, sheetY: 2.96, track: 0 },
  // deck and cockpit
  cockpit: { aft: 0.3, fwd: 4, half: 1.45, well: 0.62, open: true },
  trunk: { fwd: 8.4, half: 1.25, fwdH: 0.24, rake: 0.9 },
  toeRail: 'alu',
  arch: { s: 3.55, y: 3 },
  // below
  cabin: { type: 'cruiser', headroom: 1.98, sole: -0.42, aft: 2, head: 'aft', saloon: 'u', galleyTo: 6.1, main: 7.9, fore: 8.3 },
  // colours
  colours: { stripe: 0x3a3f46, boot: 0x3a3f46, cover: 0x8d949c, cushion: 0xb8b1a4 },
};
