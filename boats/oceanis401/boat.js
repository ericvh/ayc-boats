// Beneteau Oceanis 40.1 (Marc Lombard, 2019), as the standard boat is rigged: a mainsail that rolls up in the mast, no arch.
// Published (the builder's figures): hull 39 ft 4 in (42 ft 3 in over the bowsprit), LWL 38 ft 5 in, beam 13 ft 9 in, draft 7 ft 1 in,
//   17,604 lb with 4,425 lb of ballast; I 49.6, J 15.7, P 48.2, E 16.7 ft; twin rudders.
// Published (Yachting Monthly's test): twin wheels 59 cm from a transom that folds down; the mainsheet from a bridle on the coachroof
//   ahead of the sprayhood to a winch by the companionway; a split backstay; a low coachroof with narrow windows and three hatches,
//   big windows in the topsides; a cockpit table; a single bow roller to port of the bowsprit; a chine the length of the hull.
//   Below: after cabins that mirror each other, the head to starboard by the steps, a C-shaped galley, C-shaped seating round a fixed
//   table, a chart table that faces aft, pale oak.
// Estimated: hull sections, freeboard, every position and size; the keel's L shape; the saildrive (one test says a shaft);
//   the second head forward and the galley to port. Not modelled: the chine and the step in her topsides forward.
// The sailing specification still has the mainsheet's foot where an arch would hold it (fit.sheetS, fit.sheetY): her polars were made
//   so. The sheet that is drawn goes to the coachroof (sheetEnds, boomBlock).

export default {
  // what she is
  id: 'oceanis401',
  name: 'Beneteau Oceanis 40.1',
  type: 'keelboat',
  layout: 'cruising sloop, twin wheels and rudders, mainsheet on the coachroof, full bow',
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
  hatches: [[-0.62, 5.9], [0.62, 5.9], [0, 7.75, 0.44]],
  hullPorts: [[4.9, 6.8, 0.38, 0.21], [8.0, 8.9, 0.38, 0.18]],
  // keel, rudder and steering
  keel: { centre: 5.95, chord: 1.2, root: 1.4, tip: 1.05, sweep: 0.3, bulb: [2, 0.18, -0.32], ballastY: -1.72 },
  rudder: { s: 0.95, chord: 0.42, draft: 1.55, twin: { x: 1.15, cant: 14 } },
  drive: 'saildrive',
  wheels: [-1, 1],
  wheel: { s: 0.78, r: 0.42, y: 1.5, stand: 0.48 },
  // rig and sails
  rig: { I: 15.13, J: 4.77, P: 14.69, E: 5.08, boom: 3, spreaders: 2, sweep: 0.55, furler: true, vang: 'rod', backstay: 'split', stow: false },
  sails: [
    { id: 'genoa', name: '105% genoa', kind: 'genoa', lp: 1.05 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.44,
  sheetEnds: [[-0.5, 1.69, 4.95], [0.5, 1.69, 4.95]],
  fit: { sheetS: 3.7, sheetY: 3.06, track: 0 },
  // deck and cockpit
  cockpit: { aft: 0.3, fwd: 4.2, half: 1.5, well: 0.68, open: true, teak: true },
  trunk: { fwd: 8.9, half: 1.3, fwdH: 0.24, rake: 0.9, windows: [[4.6, 6.6, 0.3, 0.76], [6.8, 7.85, 0.34, 0.74]] },
  toeRail: 'alu',
  // below
  cabin: { type: 'cruiser', headroom: 2, sole: -0.44, aft: 2, head: 'aft', head2: true, saloonT: -0.25, saloon: 'u', galleyTo: 6.5, main: 8.2, fore: 9.1 },
  // colours
  colours: { stripe: 0x4a4f55, boot: 0x4a4f55, cover: 0x9aa0a6, cushion: 0xc4bdb0 },
};
