// The materials a boat is painted in: her own colours over the simulator's shared ones.
//
// colours in boat.js, all optional: hull (the topsides' gelcoat, white), stripe (the cove stripe), stripe2 (the fine line under
// it, when sheerStripe has one: the stripe's colour), boot (the boot stripe: the stripe's colour), bottom (antifouling, or the
// same as the hull on a dinghy), deck (smooth gelcoat on deck), grip (non-skid), cover (sail covers), cushion, foil (boards and
// lifting rudders: the bottom's colour), spar (aluminium). Two of them given the same colour share one material.

import { paint } from './parts.js';

/** The boat's own colours, over the shared materials M. */
export function colours(D, M) {
  const c = D.colours || {}, id = D.id, hull = c.hull ?? 0xf3f2ee, stripe = c.stripe ?? 0x23406b, C = { ...M };
  C.hull = paint(`${id}-hull`, hull, 0.24); C.stripe = paint(`${id}-stripe`, stripe, 0.3);
  const like = (name, col, rough) => (col === hull ? C.hull : col === stripe ? C.stripe : paint(`${id}-${name}`, col, rough));
  return Object.assign(C, {
    boot: like('boot', c.boot ?? stripe, 0.3), stripe2: like('stripe2', c.stripe2 ?? stripe, 0.3), bottom: like('bottom', c.bottom ?? 0x1d2a3a, 0.82),
    deck: paint(`${id}-deck`, c.deck ?? 0xf0eee6, 0.45), grip: paint(`${id}-nonskid`, c.grip ?? 0xdedbd0, 0.95), cover: paint(`${id}-cover`, c.cover ?? 0x27456e, 0.95), cushion: paint(`${id}-cushion`, c.cushion ?? 0x6d7f93, 1),
    foil: paint(`${id}-foil`, c.foil ?? c.bottom ?? 0x1d2a3a, 0.5), wood: M.oak2, spar: c.spar == null ? M.alu : paint(`${id}-spar`, c.spar, 0.3), sheet: M.rope, red: paint(`${id}-line`, 0xb23a32, 0.9), bronze: paint(`${id}-bronze`, 0x9a7a45, 0.45, { metalness: 0.75 }),
  });
}
