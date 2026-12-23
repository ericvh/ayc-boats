// A fingerprint of what the physics sails each boat on: node tests/specsum.mjs > /tmp/before.txt, change things, run it again and diff.
// A boat whose line has changed needs her polars made again (README, "Changing one, or adding one").
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const b of JSON.parse(readFileSync(path.join(root, 'fleet.json'))).boats) {
  const { SAILING: S } = await import(path.join(root, b.dir, 'sailing.js')), { sheeting, name, phrf, ...physics } = S;      // where her sheets run, her name and her handicap do not change how she sails
  console.log(b.id.padEnd(14), createHash('sha1').update(JSON.stringify(physics)).digest('hex').slice(0, 10), createHash('sha1').update(JSON.stringify(sheeting || 0)).digest('hex').slice(0, 6));
}
