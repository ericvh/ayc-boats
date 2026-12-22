// Hunter 30 (John Cherubini, 1970s). The club's results do not give the year; this is the first Hunter 30.
// Published: LOA 30 ft 5 in, LWL 25 ft 9 in, beam 10 ft 2 in, 9,700 lb with 4,100 lb of ballast; I 40, J 12.8, P 34.2, E 11.5 ft.
// Estimated: draft (the deep keel, 5 ft 3 in), hull sections, freeboard, the layout inside and all positions.
// Estimated too: the skeg ahead of the rudder, as the Cherubini Hunters have.

export default {
  // what she is
  id: 'hunter30',
  name: 'Hunter 30',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel, wheel steering, family cruiser',
  // hull and weights
  loa: 9.27,
  lwl: 7.86,
  beam: 3.11,
  draft: 1.6,
  weight: 4400,
  ballast: 1860,
  crew: { n: 4, kg: 80 },
  sections: 'cruiser',
  overhang: 0.55,
  widest: 0.46,
  transom: 0.7,
  freeboard: [1.06, 1.07, 1.34],
  reverse: 0.18,
  engine: { n: 1, kw: 11, sep: 0 },
  // keel, rudder and steering
  keel: { centre: 4.6, chord: 1.35, root: 1.7, tip: 1, sweep: 0.5 },
  rudder: { s: 0.92, chord: 0.52, draft: 1.3, skeg: true },
  wheels: [0],
  // rig and sails
  rig: { I: 12.19, J: 3.9, P: 10.42, E: 3.5, spreaders: 1, forwardLowers: true, furler: true },
  sails: [
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.42, sheetY: 1.22, track: 0.55 },
  // deck and cockpit
  cockpit: { fwd: 3.05 },
  trunk: { fwd: 6.7, half: 1 },
  toeRail: 'wood',
  // below
  cabin: { type: 'cruiser', headroom: 1.9, sole: -0.36, fore: 6.45, galley: 'starboard' },
  // colours
  colours: { stripe: 0x8a2f2a, boot: 0x8a2f2a, cover: 0x7a2b2b, cushion: 0x8a6d5a },
};
