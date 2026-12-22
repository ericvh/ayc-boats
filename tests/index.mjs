// Writes the small files that are the same for every boat (index.js, sailing.js), and fleet.json: node tests/index.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p);
const MAKE = { cat: ['makeCat', 'cat.js'] }, boats = [];
for (const id of JSON.parse(readFileSync(at('tests/order.json')))) {
  const dir = at('boats', id), copied = !existsSync(path.join(dir, 'boat.js'));      // the boats that came from the simulator's repository have files of their own
  let name;
  if (!copied) {
    const D = (await import(path.join(dir, 'boat.js'))).default, [fn, file] = MAKE[D.type] || ['makeBoat', 'boat.js']; name = D.name;
    writeFileSync(path.join(dir, 'sailing.js'), `import D from './boat.js';\nimport { sailingOf } from '../../lib/spec.js';\n\nexport const SAILING = sailingOf(D);\n`);
    const own = existsSync(path.join(dir, 'detail.js'));      // her own pieces, beyond what lib/ builds for every boat: export function extra(K, C, ctx)
    writeFileSync(path.join(dir, 'index.js'), `import D from './boat.js';\nimport { ${fn} } from '../../lib/${file}';\n${own ? "import * as X from './detail.js';\n" : ''}\nexport { SAILING } from './sailing.js';\nexport { POLARS } from './polars.js';\n\nexport const { PLACES, build } = ${fn}(D${own ? ', X' : ''});\n`);
    if (!existsSync(path.join(dir, 'polars.js'))) writeFileSync(path.join(dir, 'polars.js'), 'export const POLARS = null;\n');
  } else name = (await import(path.join(dir, 'sailing.js'))).SAILING.name;
  boats.push({ id, name, dir: `boats/${id}`, files: readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'index.js').sort() });
}
writeFileSync(at('fleet.json'), JSON.stringify({ name: 'Austin Yacht Club', shared: readdirSync(at('lib')).filter((f) => f.endsWith('.js')).sort().map((f) => `lib/${f}`), boats }, null, 1) + '\n');
console.log(`${boats.length} boats`);
