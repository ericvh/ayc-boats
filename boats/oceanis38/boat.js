// Beneteau Oceanis 38 (Finot-Conq and Nauta, 2013). The club's results say only "Beneteau 38"; this is the closest current model.
// Published (the builder's figures): LOA 37 ft 9 in, LWL 35 ft 2 in, beam 13 ft 1 in, draft 6 ft 10 in, 15,102 lb with 3,946 lb of
//   ballast; I 46, J 15.7, P 43.5, E 13.8 ft.
// Published (Yachting Monthly's test): twin wheels and twin rudders; an arch that carries the mainsheet clear of the cockpit, the
//   sheet led to a winch on the coachroof; a transom that drops to make a bathing platform; a fixed cockpit table; a fractional rig
//   stepped on deck with two pairs of swept spreaders and a split backstay; cast iron ballast in a trailing bulb; hull ports in the
//   saloon and the forward cabin, small hatches in the coachroof windows. Below, the three-cabin boat: the head to starboard by the
//   steps, a galley in a line along the starboard side, a settee to port with a fixed table and two stools bolted to the sole,
//   a small chart table, a post under the mast.
// Estimated: hull sections, freeboard, every position and size; the saildrive; pale oak.
// Not modelled: the hard chine aft. The sailing specification has one rudder (rudder.s, chord, draft): her polars were made so, and it
//   is left. The two that are drawn come from rudder.pair.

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
  rudder: { s: 1, chord: 0.5, draft: 1.75, pair: { x: 1.05, cant: 14, chord: 0.42, draft: 1.5 } },
  drive: 'saildrive',
  wheels: [-0.92, 0.92],
  wheel: { r: 0.42, y: 1.44, stand: 0.52 },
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
  cockpit: { aft: 0.3, fwd: 4, half: 1.45, well: 0.62, open: true, teak: true },
  trunk: { fwd: 8.4, half: 1.25, fwdH: 0.24, rake: 0.9, windows: [[4.35, 6.3, 0.3, 0.76], [6.45, 7.4, 0.34, 0.74]] },
  toeRail: 'alu',
  arch: { s: 3.55, y: 3 },
  // below
  cabin: { type: 'cruiser', headroom: 1.98, sole: -0.42, aft: 2, head: 'aft', galleyLine: true, saloonT: 0.26, navSide: 'port', table: false, galleyTo: 5.8, main: 7.9, fore: 8.3 },
  // colours
  colours: { stripe: 0x3a3f46, boot: 0x3a3f46, cover: 0x8d949c, cushion: 0xb8b1a4 },
};
