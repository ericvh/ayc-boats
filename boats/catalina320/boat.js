// Catalina 320 (Gerry Douglas, 1993), fin keel.
// Published (the builder's figures as the registers give them): LOA 32 ft 6 in, LWL 28 ft, beam 11 ft 9 in, draft 6 ft, 11,300 lb with
//   4,000 lb of ballast; I 43.6, J 12.3, P 38, E 13.25 ft; a masthead rig with two pairs of spreaders, a spade rudder.
// Published (Practical Sailor's and Bob Perry's reviews): a 40 in wheel; a helm seat that lifts out for a way through the stern to the
//   bathing step and its ladder; two seats in the stern rail; the mainsheet at mid-boom with its traveller on the cabin top ahead of
//   the companionway; halyards to stoppers on the cabin top; two winches on the coamings and two on the cabin top; forward and after
//   lower shrouds; two hatches and a bigger one forward; ten ports, four of them opening; a rigid vang. Below: the galley to port,
//   the head to starboard opposite it, the after cabin entered to starboard at the foot of the steps, a table on a post with seating
//   round it to starboard and a settee to port, a chart table, teak bulkheads and a teak and holly sole.
// Estimated: hull sections, freeboard, every position and size; which ports are the opening ones.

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
  phrf: { rating: 159, src: 'Austin Yacht Club' },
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
  wheel: { s: 1.36, r: 0.51, y: 1.2, stand: 0.5, standT: 0.34 },
  // rig and sails
  rig: { I: 13.28, J: 3.76, P: 11.58, E: 4.04, spreaders: 2, sweep: 0.3, forwardLowers: true, furler: true, vang: 'rod' },
  sails: [
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.55,
  fit: { sheetS: 3.95, sheetY: 1.98, track: 0.6, bar: 1.72 },
  // deck and cockpit
  cockpit: { aft: 0.45, fwd: 3.35, half: 1.24, open: true, seatAft: 0.46 },
  trunk: { fwd: 7.3, half: 1.15, windows: [[3.75, 5.05, 0.34, 0.76], [5.3, 6.1, 0.36, 0.74], [6.35, 6.7, 0.4, 0.72, 'port']] },
  toeRail: 'alu',
  hatches: [[0, 6.72, 0.5], [0.62, 4.85, 0.32]],
  // below
  cabin: { type: 'cruiser', style: 'trad', headroom: 1.95, sole: -0.36, aft: 1, head: 'aft', saloonT: -0.22, saloon: 'u', dinette: 'starboard', navSide: 'port', galleyTo: 5.3, main: 6.6, fore: 6.95, end: 8.9 },
  // colours
  colours: { stripe: 0x24426c, boot: 0x24426c, cover: 0x24426c, cushion: 0x4d6a86 },
};
