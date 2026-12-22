import D from './boat.js';
import { makeBoat } from '../../lib/boat.js';
import * as X from './detail.js';

export { SAILING } from './sailing.js';
export { POLARS } from './polars.js';

export const { PLACES, build } = makeBoat(D, X);
