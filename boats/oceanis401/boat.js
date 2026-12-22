// Beneteau Oceanis 40.1 (Marc Lombard, 2019).
// Published: hull 39 ft 4 in (42 ft 3 in over the bowsprit), LWL 38 ft 5 in, beam 13 ft 9 in, draft 7 ft 1 in, 17,604 lb with 4,425 lb of ballast; I 49.6, J 15.7, P 48.2, E 16.7 ft; twin rudders.
// Estimated: hull sections, freeboard, the layout inside and all positions.
// Estimated too: the cast iron keel's L shape (its bulb runs aft), the saildrive, and where the windows in the topsides are.
// Below (estimated): three cabins and two heads: two after cabins, a head aft and one in the forward cabin, a U-shaped settee, light oak.

export default {
  // what she is
  id: 'oceanis401',
  name: 'Beneteau Oceanis 40.1',
  type: 'keelboat',
  layout: 'cruising sloop, twin wheels and rudders, mainsheet arch, full bow',
  // hull and weights
  loa: 11.99,
  lwl: 11.7,
  beam: 4.18,
  draft: 2.17,
  weight: 7985,
  ballast: 2007,
  crew: { n: 4, kg: 80 },
  sections: 'wide',
  overhang: 0.14,
  widest: 0.38,
  transom: 0.94,
  bowFull: 2.9,
  freeboard: [1.3, 1.34, 1.56],
  reverse: 0.08,
  residuary: ['surfer', 1],
  engine: { n: 1, kw: 33, sep: 0 },
  hullPorts: [[4.9, 6.8, 0.38, 0.21], [8.0, 8.9, 0.38, 0.18]],
  // keel, rudder and steering
  keel: { centre: 5.95, chord: 1.2, root: 1.4, tip: 1.05, sweep: 0.3, bulb: [2, 0.18, -0.32], ballastY: -1.72 },
  rudder: { s: 0.95, chord: 0.42, draft: 1.55, twin: { x: 1.15, cant: 14 } },
  drive: 'saildrive',
  wheels: [-1, 1],
  wheel: { r: 0.42, y: 1.58 },
  // rig and sails
  rig: { I: 15.13, J: 4.77, P: 14.69, E: 5.08, boom: 3, spreaders: 2, sweep: 0.55, furler: true, vang: 'rod', backstay: 'split' },
  sails: [
    { id: 'genoa', name: '105% genoa', kind: 'genoa', lp: 1.05 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.66,
  sheetEnds: [[-0.22, 3.06, 3.7], [0.22, 3.06, 3.7]],
  fit: { sheetS: 3.7, sheetY: 3.06, track: 0 },
  // deck and cockpit
  cockpit: { aft: 0.3, fwd: 4.2, half: 1.5, well: 0.68, open: true },
  trunk: { fwd: 8.9, half: 1.3, fwdH: 0.24, rake: 0.9 },
  toeRail: 'alu',
  arch: { s: 3.7, y: 3.1 },
  // below
  cabin: { type: 'cruiser', headroom: 2, sole: -0.44, aft: 2, head: 'aft', head2: true, saloon: 'u', galleyTo: 6.5, main: 8.2, fore: 9.1 },
  // colours
  colours: { stripe: 0x4a4f55, boot: 0x4a4f55, cover: 0x9aa0a6, cushion: 0xc4bdb0 },
};
