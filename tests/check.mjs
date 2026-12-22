// Before a push: node tests/check.mjs   (the simulator's repository beside this one, or SIM=/path/to/it)
// Every boat's specification is one the simulator takes, she has polars, and fleet.json lists every file.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), sim = path.resolve(process.env.SIM || path.join(root, '../boats'));
const load = async (f) => { try { return await import(f); } catch (e) { return import(`data:text/javascript,${encodeURIComponent(readFileSync(f, 'utf8'))}`); } };       // the simulator's files are modules without a package.json saying so
const { checkSailing } = await load(path.join(sim, 'src/boats/imported.js'));
const fleet = JSON.parse(readFileSync(path.join(root, 'fleet.json'))), js = (dir) => readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.js')).sort(), bad = [];
if (js('lib').join() !== fleet.shared.map((f) => path.basename(f)).sort().join()) bad.push('fleet.json "shared" does not match lib/');
if (readdirSync(path.join(root, 'boats')).length !== fleet.boats.length) bad.push('fleet.json does not have every folder of boats/');
for (const b of fleet.boats) {
  if (js(b.dir).filter((f) => f !== 'index.js').join() !== [...b.files].sort().join()) bad.push(`${b.id}: fleet.json does not list her files`);
  const { SAILING } = await import(path.join(root, b.dir, 'sailing.js')), { POLARS: P } = await import(path.join(root, b.dir, 'polars.js')), problem = checkSailing(SAILING);
  if (problem) bad.push(`${b.id}: ${problem}`);
  if (!P || P.speed.length !== 7 || P.speed.some((r) => r.length !== 11) || !P.speed[3].every((v) => v > 1)) bad.push(`${b.id}: no polars, or she does not sail in 12 knots`);
  for (const V of Object.values(SAILING.variants || {})) for (const v of Object.values(V)) if (v.polar && !P.versions?.[v.polar]) bad.push(`${b.id}: no polars for ${v.polar}`);
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`${fleet.boats.length} boats are in order`);
