// Pearson 26 (Bill Shaw, 1970 to 1983), the standard boat with the long cabin.
// Published dimensions: LOA 26 ft 1 in, LWL 21 ft 8 in, beam 8 ft 8 in, draft 4 ft, 5,400 lb with 2,200 lb of ballast; I 31.5, J 11.7, P 27.5, E 10 ft.
// Published in reviews (Good Old Boat, Practical Sailor, Wikipedia): a stepped cabin trunk whose raised after part has short grab rails;
// large fixed ports in the main cabin and small ones forward; the mast stepped on deck, one pair of spreaders, upper and single lower
// shrouds, a split backstay; the outboard in a well on the centreline with the traveller across its forward end and the rudder's tube
// just ahead of it in the cockpit sole; the mainsheet from the boom's end; a tiller; winches on the coamings; seat lockers; a small raised
// toe rail with a short genoa track; a vinyl rub rail; single lifelines; no anchor locker and no deck vents; no sea hood; a hatch over the
// V-berth. Below: dinette to port, settee to starboard, the stove to starboard of the companionway, the head to port between the two
// bulkheads with a hanging locker opposite, the V-berth, 5 ft 8 in of headroom.
// Estimated: hull sections, freeboard, the transom's rake, where the roof steps and by how much, the well's size and that it is cut through
// the transom (as remembered, not from a drawing), and all positions. Her companionway is off centre to starboard; here it is on the centreline.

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
  phrf: { rating: 210, src: 'Austin Yacht Club' },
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
  rig: { I: 9.6, J: 3.57, P: 8.38, E: 3.05, spreaders: 1, backstay: 'split' },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '150% genoa', kind: 'genoa', lp: 1.5 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  // deck and cockpit
  cockpit: { fwd: 2.75 },
  trunk: { fwd: 6.2, fwdH: 0.19, step: [4.62, 0.2], windows: [[3.02, 4.36, 0.3, 0.76], [5.2, 5.7, 0.24, 0.72]] },
  toeRail: 'low',
  rubRail: 'rubber',
  anchorLocker: false,
  anchor: false,
  vents: [],
  winch: [1.08, 1.19, 1.62],
  fit: { bar: 0.93 },
  // below
  cabin: { headroom: 1.73, sole: -0.3, galley: 'starboard', galleyTo: 3.4, saloon: 'dinette', dinette: 'port', quarter: false, main: 4.55, fore: 5.25, end: 7.05, post: false },
  // colours
  colours: { stripe: 0x2a4a7f, boot: 0x2a4a7f, cover: 0x2a4a7f, cushion: 0x7b6a55 },
};
