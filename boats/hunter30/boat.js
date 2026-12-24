// Hunter 30 (John Cherubini, 1973 to 1983). The club's results do not give the year; this is the first Hunter 30, as built before 1980.
// Published (the builder's figures as the registers give them): LOA 30 ft 5 in, LWL 25 ft 9 in, beam 10 ft 2 in, 9,700 lb with 4,100 lb
//   of ballast; I 40, J 12.8, P 34.2, E 11.5 ft; the deep keel's draft, 5 ft 3 in; a rudder on a full skeg; a masthead rig; a Yanmar diesel.
// Published (Practical Sailor's review, Wikipedia): a wheel as standard, bench seats in a straight cockpit until 1980, a cabin house that
//   runs far forward and leaves a small foredeck and narrow side decks, an anchor well from 1978, nine opening ports, halyard winches at
//   the mast, jib leads on the toe rail; below, a V-berth, the head with a locker opposite, a settee each side of a drop-leaf table,
//   an L-shaped galley by the companionway, a quarter berth with a small chart table at its head, teak veneer and a teak and holly sole.
// Estimated: hull sections, freeboard, all positions; which side the galley is on; that the toe rail is slotted aluminium; where the
//   nine ports are (four a side here, and one in the cockpit well for the quarter berth).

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
  phrf: { rating: 192, src: 'Austin Yacht Club' },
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
  wheel: { s: 1.2, y: 1.3, stand: 0.42, standT: 0.36 },
  // rig and sails
  rig: { I: 12.19, J: 3.9, P: 10.42, E: 3.5, spreaders: 1, forwardLowers: true, furler: true, halyards: 'internal' },
  sails: [
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  fit: { sheetS: 0.42, sheetY: 1.22, track: 0.55 },
  // deck and cockpit
  cockpit: { fwd: 3.05 },
  trunk: { fwd: 7.6, half: 1.16, halfFwd: 0.55, rake: 0.6, windows: [[3.5, 3.95, 0.42, 0.76, 'port'], [4.4, 4.85, 0.42, 0.76, 'port'], [5.55, 6, 0.42, 0.76, 'port'], [6.35, 6.75, 0.42, 0.74, 'port']] },
  toeRail: 'alu',
  ledAft: 0,
  vents: [],
  foreHatch: 7.0,
  // below
  cabin: { type: 'cruiser', headroom: 1.9, sole: -0.36, fore: 6.45, galley: 'starboard' },
  // colours
  colours: { stripe: 0x8a2f2a, boot: 0x8a2f2a, cover: 0x7a2b2b, cushion: 0x8a6d5a },
};
