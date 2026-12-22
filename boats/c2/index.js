import D from './boat.js';
import { makeCat } from '../../lib/cat.js';
import * as X from './detail.js';

export { SAILING } from './sailing.js';
export { POLARS } from './polars.js';

export const { PLACES, build } = makeCat(D, X);
