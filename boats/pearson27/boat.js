// Pearson 27 (Bill Shaw, the mid 1980s): the boat with the wing keel, not the 1960s Renegade nor the Tillotson boat.
// Published dimensions: LOA 26 ft 11 in, LWL 22 ft 6 in, beam 9 ft 2 in, draft 3 ft 4 in, 5,800 lb with 2,175 lb of ballast; I 34.3, J 10.8, P 28.5, E 10.3 ft.
// Published in reviews (Good Old Boat, Robert Perry's design review): the wing keel; the rudder hung outboard on the transom and a tiller;
// the backstay split to clear it; one pair of slightly swept spreaders, single lowers; the mainsheet from mid boom to a traveller on
// the coachroof; halyards led aft to a winch each side of the companionway; self-tailing primaries on high coamings; a bridge deck; no sea
// hood; teak toe rails and handrails, a black vinyl rub rail; a hatch on the sloping front of the trunk and no vents; an anchor locker and
// a roller. Below: an open saloon with no forward cabin, settees running forward round a table that the mast's post comes through, the head
// aft to starboard with the chart table ahead of it, the galley to port, six feet of headroom. She was sold with an inboard or an outboard.
// Estimated: hull sections, freeboard, the windows (one long fixed light and an opening port a side), and all positions. Not modelled:
// the double berth under the cockpit abaft the galley, the settees meeting at the bow (a locker is there instead).

export default {
  // what she is
  id: 'pearson27',
  name: 'Pearson 27',
  type: 'keelboat',
  layout: 'masthead sloop, shoal wing keel, rudder on the transom, open saloon and the head aft',
  // hull and weights
  loa: 8.21,
  lwl: 6.86,
  beam: 2.79,
  draft: 1.01,
  weight: 2631,
  ballast: 987,
  crew: { n: 3, kg: 80 },
  phrf: { rating: 210, src: 'Austin Yacht Club' },
  sections: 'wide',
  overhang: 0.3,
  widest: 0.42,
  transom: 0.74,
  freeboard: [0.98, 1, 1.24],
  reverse: -0.08,
  // keel, rudder and steering
  keel: { centre: 4.15, chord: 1.3, root: 1.5, tip: 1.1, sweep: 0.42, wing: 0.46, plate: 1.3 },
  rudder: { hung: true, s: -0.16, chord: 0.42, draft: 0.92, head: 1.12, top: 0.72 },
  tiller: { y: 1.26 },
  outboard: { t: -0.62, y: 0.5 },
  // rig and sails
  rig: { I: 10.45, J: 3.29, P: 8.69, E: 3.14, spreaders: 1, sweep: 0.35, backstay: 'split', furler: true, halyards: 'aft' },
  sails: [
    { id: 'jib', name: '100% jib', kind: 'jib', lp: 1 },
    { id: 'genoa', name: '135% genoa', kind: 'genoa', lp: 1.35 },
    { id: 'symmetric', kind: 'symmetric' },
  ],
  boomBlock: 0.5,
  fit: { track: 0.55, sheetS: 3.75, sheetY: 1.66, bar: 1.5 },
  // deck and cockpit
  cockpit: { fwd: 2.85 },
  trunk: { fwd: 6.1, frames: 'long', windows: [[3.25, 4.62, 0.34, 0.74], [5.02, 5.36, 0.3, 0.72, 'port']] },
  ledAft: 2,
  toeRail: 'wood',
  rubRail: 'rubber',
  foreHatch: 5.84,
  vents: [],
  winchR: 0.058,
  winch: [1.13, 1.26, 2.38],
  lifelines: 2,
  // below
  cabin: { headroom: 1.83, sole: -0.27, head: 'aft', galley: 'port', main: 5.9, vee: 5.92, arch: 0.3, table: 'leaf' },
  placeAt: { head: { t: -0.22 }, saloon: { s: 4.25, t: -0.12 } },
  // colours
  colours: { stripe: 0x1c5a66, boot: 0x1c5a66, cover: 0x1c5a66, cushion: 0x557a86 },
};
