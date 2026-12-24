// Islander Bahama 30 (Robert Finch, 1973 to 1986), the fin keel and the wheel.
// Published (Practical Sailor's review with its table from sailboatdata.com, Wikipedia): LOA 29 ft 11 in, LWL 24 ft 7 in, beam 10 ft,
//   draft 5 ft, 8,230 lb with 3,130 lb of lead inside the keel; I 40, J 12.75, P 33.75, E 11.5 ft; a masthead rig with one pair of
//   spreaders on deck, external halyards to winches on the mast; a Volvo MD7A of 13 hp; 6 ft 3 in of headroom.
// Measured on the builder's profile and plan (as that review prints them, a small picture: good to about 3 cm): the keel, the rudder, the
//   depth of the hull along her length, the sheer, the cabin trunk and its windows, the traveller on a bridge ahead of the companionway,
//   the boom, the forward lower shrouds, the T-shaped cockpit, and below, every bulkhead, berth, settee and the three sides of the galley.
// From that review's text and photographs: a slotted aluminium toe rail; the genoa's track in a moulded channel close to the cabin and the
//   chainplates beside it; teak handrails and a half-round above the windows; no hood over the hatch, no roller at the stem, a shallow anchor
//   locker; the port seat's locker in two, the forward one over the icebox; the seat over the lazarette; a companionway that narrows
//   downwards; the counter that runs back under the cockpit seat; the wide quarter berth; the table stowed on the bulkhead; the doorway to
//   starboard of the mast's post; the head from side to side with the hatch over it; two low lockers and a folding door by the V-berth;
//   gold stripes and "B|30" on the quarters; mahogany below.
// Estimated: hull sections, the trunk's width, every height below but the headroom, the size of the winches and the wheel, colours of the
//   cushions. The four small ports open, as on the later boats; the furler is an owner's addition, as most have.
// Not modelled: the slope of the cabin's after bulkhead, the solid door of the head (it would stand open across the vanity), the fuel tank.
// The quarter berth is 1.3 m long here, to where the cockpit widens; hers is over 2 m.

export default {
  // what she is
  id: 'bahama30',
  name: 'Islander Bahama 30',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel and spade rudder, wheel steering, U-shaped galley and a head across the boat',
  // hull and weights
  loa: 9.12,
  lwl: 7.49,
  beam: 3.05,
  draft: 1.52,
  weight: 3733,
  ballast: 1420,
  crew: { n: 4, kg: 80 },
  phrf: { rating: 180, src: 'Austin Yacht Club' },
  sections: 'cruiser',
  overhang: 0.2,
  widest: 0.4,
  transom: 0.7,
  bowFull: 1.95,
  forefoot: 0.5,
  freeboard: [0.93, 0.95, 1.31],
  reverse: 0.16,
  engine: { n: 1, kw: 10, sep: 0 },
  // keel, rudder and steering
  keel: { centre: 3.9, chord: 1.57, le: 5.18, root: 2.03, tip: 1.12, sweep: 1.01 },
  rudder: { s: 0.36, chord: 0.46, draft: 1.08, rows: [[-0.02, 0.64, 0.46, 0.11], [-0.55, 0.52, 0.46, 0.11], [-0.98, 0.42, 0.46, 0.11], [-1.08, 0.36, 0.42, 0.11]] },
  wheels: [0],
  wheel: { s: 1.1, r: 0.38, y: 1.24, stand: 0.36, standT: 0.34 },
  // rig and sails
  rig: { I: 12.19, J: 3.89, P: 10.29, E: 3.51, tack: 9.07, boom: 2.42, spreaders: 1, sweep: 0.02, chainAt: [0.98, 1.02, 5.16], forwardLowers: true, furler: true, halyards: 'external' },
  sails: [
    { id: 'genoa', name: '130% genoa', kind: 'genoa', lp: 1.3 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.56,
  fit: { sheetS: 3.42, sheetY: 1.68, track: 0.5, bar: 1.5, lead: 1.08, carT: 1.08, shroudT: 0.98 },
  // deck and cockpit
  cockpit: { aft: 0.22, fwd: 2.46, half: 0.86, well: 0.32, seatAft: 1.12, bridge: 0, helmSeat: false, lockerSide: -1, lockers: [[0.04, 0.5], [0.58, 0.96]] },
  trunk: {
    fwd: 7.1, half: 0.98, halfFwd: 0.5, fwdH: 0.33, rake: 0.5, door: 0.33, garage: false, openUnder: true,
    windows: [[2.7, 3.61, 0.2, 0.64], [3.78, 4.93, 0.2, 0.64], [5.32, 5.67, 0.24, 0.56, 'port'], [6.12, 6.43, 0.24, 0.56, 'port']],
  },
  ledAft: 0,
  vents: [],
  hatches: [],
  foreHatch: 5.5,
  toeRail: 'alu',
  lifelines: 2,
  anchor: false,
  winchR: 0.056,
  // below
  cabin: {
    type: 'cruiser', headroom: 1.95, sole: -0.39, aisle: 0.5, main: 5.09, fore: 5.76, vee: 6.05, veeUp: 0.3, end: 7.85,
    galley: 'port', galleyTo: 3.57, galleyU: { aft: 2.0, t: 0.8, arm: 0.46, armT: 0.31 },
    quarterT: 0.37, navAt: { from: 2.76, to: 3.1, t: 0.42 }, table: 'fold', door: [0.05, 0.56], bulkheadT: 0.3, head: 'across', foreArch: 0.38, wood: 0xa8672f,
  },
  placeAt: { saloon: { t: 0.1 }, galley: { s: 3.0, t: 0.25 }, head: { t: 0.3, heading: -90, label: 'The head, looking to port' } },
  // colours
  colours: { stripe: 0x9a6a2c, boot: 0x9a6a2c, cover: 0xc9b48f, cushion: 0xa58d70 },
  sheerStripe: [0.13, 0.025],
  stripeEnds: [0.98, 8.3],
};
