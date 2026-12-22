// The materials a boat is painted in: her own colours over the simulator's shared ones.

import { paint } from './parts.js';

/** The boat's own colours, over the shared materials M. */
export function colours(D, M) {
  const c = D.colours || {}, id = D.id;
  return {
    ...M,
    hull: c.hull == null ? M.gel2 : paint(`${id}-hull`, c.hull, 0.28), stripe: paint(`${id}-stripe`, c.stripe ?? 0x23406b), boot: paint(`${id}-boot`, c.boot ?? c.stripe ?? 0x23406b),
    bottom: paint(`${id}-bottom`, c.bottom ?? 0x1d2a3a, 0.75), deck: paint(`${id}-deck`, c.deck ?? 0xf0eee6, 0.45), grip: paint(`${id}-nonskid`, c.grip ?? 0xdedbd0, 0.95),
    cover: paint(`${id}-cover`, c.cover ?? 0x27456e, 0.95), cushion: paint(`${id}-cushion`, c.cushion ?? 0x6d7f93, 1), stripe2: paint(`${id}-stripe2`, c.stripe2 ?? c.boot ?? c.stripe ?? 0x23406b), foil: paint(`${id}-foil`, c.foil ?? c.bottom ?? 0x1d2a3a, 0.5), wood: M.oak2, spar: c.spar == null ? M.alu : paint(`${id}-spar`, c.spar, 0.3), sheet: M.rope, bronze: paint(`${id}-bronze`, 0x9a7a45, 0.45, { metalness: 0.75 }), red: paint(`${id}-line`, 0xb23a32, 0.9),
  };
}
