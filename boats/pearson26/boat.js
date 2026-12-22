// Pearson 26 (Bill Shaw, 1970 to 1983), the standard boat with the long cabin.
// Published: LOA 26 ft 1 in, LWL 21 ft 8 in, beam 8 ft 8 in, draft 4 ft, 5,400 lb with 2,200 lb of ballast; I 31.5, J 11.7, P 27.5, E 10 ft.
// Published in reviews and the class's pages (Practical Sailor, Wikipedia, the owners' association): a two-level cabin top, two large fixed
// ports in the main cabin and two small ones forward (one of each a side); the mast stepped on deck; an outboard in a well with its drain;
// a spade rudder and a tiller that reaches past the jib winches on the coamings; the mainsheet from the boom's end to the stern; a low
// bridge deck; seat lockers both sides; halyards to cleats on the mast; a short track on the toe rail; a vinyl rail over the joint of hull
// and deck; a hatch over the V-berth. Below: the V-berth, an enclosed head between the cabins with a hanging locker opposite, a dinette,
// a long starboard settee, the sink aft to port, 5 ft 8 in of headroom.
// Estimated: hull sections, freeboard, the transom's rake, where the roof steps and how much, the well's size (cut through the transom on the
// centreline, as remembered, not from a drawing), the sides the head and locker are on, and all positions.

export default {
  // what she is
  id: 'pearson26',
  name: 'Pearson 26',
  type: 'keelboat',
  layout: 'masthead sloop, fin keel and spade rudder, outboard in a well, dinette and an enclosed head',
  // hull and weights
  loa: 7.96,
  lwl: 6.6,
  beam: 2.65,
  draft: 1.22,
  weight: 2449,
  ballast: 998,
  crew: { n: 3, kg: 80 },
  sections: 'cruiser',
  overhang: 0.42,
  widest: 0.45,
  transom: 0.66,
  freeboard: [0.9, 0.93, 1.16],
  reverse: 0.05,
  // keel, rudder and steering
  keel: { centre: 4, chord: 1.12, root: 1.42, tip: 0.84, sweep: 0.5 },
  rudder: { s: 0.72, chord: 0.44, draft: 0.98 },
  outboard: { well: [0.2, 0.42, 0.3] },
  // rig and sails
  rig: { I: 9.6, J: 3.57, P: 8.38, E: 3.05, spreaders: 1, forwardLowers: true },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  // deck and cockpit
  cockpit: { fwd: 2.75 },
  trunk: { fwd: 6.2, fwdH: 0.19, step: [4.62, 0.16], windows: [[3.02, 4.36, 0.3, 0.76], [5.2, 5.7, 0.24, 0.72]] },
  toeRail: 'low',
  rubRail: 'rubber',
  anchorLocker: false,
  anchor: false,
  fit: { bar: 0.93 },
  // below
  cabin: { headroom: 1.73, sole: -0.3, galley: 'port', galleyTo: 3.4, saloon: 'dinette', dinette: 'port', main: 4.55, fore: 5.25, end: 7.05, post: false },
  // colours
  colours: { stripe: 0x2a4a7f, boot: 0x2a4a7f, cover: 0x2a4a7f, cushion: 0x7b6a55 },
};
