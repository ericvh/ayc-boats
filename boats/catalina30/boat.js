// Catalina 30 (Frank Butler, 1974), standard rig and fin keel.
// Published: LOA 29 ft 11 in, LWL 25 ft, beam 10 ft 10 in, 10,200 lb with 4,200 lb of ballast; I 41, J 11.5, P 35, E 11.5 ft. Draft 5 ft 3 in.
// Estimated: hull sections, freeboard, the layout inside and all positions.
// Below (estimated from the usual description of her): galley to starboard, chart table and quarter berth to port, a U-shaped dinette, the head forward.

export default {
  // what she is
  id: 'catalina30',
  name: 'Catalina 30',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel, wheel steering, big saloon',
  // hull and weights
  loa: 9.12,
  lwl: 7.62,
  beam: 3.28,
  draft: 1.6,
  weight: 4627,
  ballast: 1905,
  crew: { n: 4, kg: 80 },
  sections: 'cruiser',
  overhang: 0.62,
  widest: 0.46,
  transom: 0.72,
  freeboard: [1.04, 1.05, 1.34],
  reverse: 0.16,
  engine: { n: 1, kw: 13, sep: 0 },
  // keel, rudder and steering
  keel: { centre: 4.55, chord: 1.4, root: 1.75, tip: 1.05, sweep: 0.55 },
  rudder: { s: 0.95, chord: 0.54, draft: 1.3 },
  wheels: [0],
  // rig and sails
  rig: { I: 12.5, J: 3.5, P: 10.67, E: 3.5, spreaders: 1, forwardLowers: true, furler: true },
  sails: [
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.42, sheetY: 1.2, track: 0.55 },
  // deck and cockpit
  cockpit: { fwd: 3.05, half: 1.12 },
  trunk: { fwd: 6.75, half: 1.08 },
  toeRail: 'alu',
  // below
  cabin: { type: 'cruiser', headroom: 1.93, sole: -0.36, fore: 6.55, galley: 'starboard', saloon: 'u' },
  // colours
  colours: { stripe: 0x1f4f8f, boot: 0x1f4f8f, cover: 0x1f4f8f, cushion: 0x55708f },
  sheerStripe: [0.15, 0.05, 0.025, 0.018],
};
