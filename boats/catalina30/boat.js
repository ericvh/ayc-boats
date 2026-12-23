// Catalina 30 (Frank Butler, 1974), standard rig and fin keel, as the first series was built (to 1986) with wheel steering.
// Published (builder's figures as the sailboat registers and Wikipedia give them): LOA 29 ft 11 in, LWL 25 ft, beam 10 ft 10 in,
//   10,200 lb with 4,200 lb of ballast; I 41, J 11.5, P 35, E 11.5 ft; draft 5 ft 3 in; a fin keel and a spade rudder; a masthead rig.
// Published (Practical Sailor's review and its owners' notes): the mainsheet's traveller at the after end of the cockpit,
//   cowl vents in boxes each side of the cabin top at its after end, winches on the coamings, the engine fitted for an Atomic 4.
// From owners' descriptions (not measured): the T-shaped cockpit with a helm seat across its after end, one long window and a small
//   one a side, halyards at the mast, the teak eyebrow, handrails and companionway trim; below, the galley aft to starboard, the chart
//   table and quarter berth to port, a dinette to port and a settee to starboard, the head to port forward and a locker opposite.
// Estimated: hull sections, freeboard, every position and size of the above, the length of the cabin trunk.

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
  phrf: { rating: 189, src: "Austin Yacht Club; the club's run from 189 to 204" },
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
  wheel: { s: 1.3, r: 0.41, y: 1.28, stand: 0.42, standT: 0.36 },
  // rig and sails
  rig: { I: 12.5, J: 3.5, P: 10.67, E: 3.5, spreaders: 1, forwardLowers: true, furler: true, halyards: 'internal' },
  sails: [
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.42, sheetY: 1.2, track: 0.55 },
  // deck and cockpit
  cockpit: { fwd: 3.05, half: 1.12, seatAft: 1.44, helmSeat: false },
  trunk: { fwd: 7.25, half: 1.08, halfFwd: 0.5, rake: 0.55, windows: [[3.55, 5.3, 0.36, 0.76], [5.75, 6.3, 0.4, 0.74]] },
  ledAft: 0,
  vents: [[-0.74, 3.42, 'cowl'], [0.74, 3.42, 'cowl']],
  foreHatch: 6.72,
  toeRail: 'alu',
  // below
  cabin: { type: 'cruiser', headroom: 1.93, sole: -0.36, fore: 6.55, galley: 'starboard', saloon: 'u' },
  // colours
  colours: { stripe: 0x1f4f8f, boot: 0x1f4f8f, cover: 0x1f4f8f, cushion: 0x55708f },
  sheerStripe: [0.15, 0.05, 0.025, 0.018],
};
