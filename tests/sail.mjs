// Sails the boats on the simulator's physics and sets the speeds beside published ones: node tests/sail.mjs [id ...]
// For the classes that have a table from an ORC certificate (tests/orc.json) it prints how far off each point is;
// for the rest, knots at three winds and four angles, and how she compares with the J/24 by the club's handicaps.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), sim = path.resolve(process.env.SIM || path.join(root, '../boats'));
const { settle } = await import(path.join(sim, 'src/sail/polar.js')), { fitOut } = await import(path.join(sim, 'src/sail/specs.js')), { checkSailing } = await import(path.join(sim, 'src/boats/imported.js')), { buildHull } = await import(path.join(sim, 'src/sail/hydro.js'));
const ORC = JSON.parse(readFileSync(path.join(root, 'tests/orc.json'))), ALL = JSON.parse(readFileSync(path.join(root, 'tests/order.json'))), ids = process.argv.slice(2).length ? process.argv.slice(2) : ALL;

const best = (id, S, tws, angle) => { let b = { bsp: 0 }; for (const h of S.headsails.length ? S.headsails : [{ id: 'main', kind: 'jib' }]) { if (h.kind === 'storm' || (angle < 52 && !['jib', 'genoa'].includes(h.kind)) || (h.kind === 'symmetric' && angle < 75)) continue; const r = settle(id, S, { tws, angle, set: h.id, seconds: 60 }); if (!r.capsized && Math.abs(Math.abs(r.twa) - angle) < 6 && r.bsp > b.bsp) b = { ...r, set: h.id }; } return b; };
const col = (x, n = 6) => String(x).padStart(n);
let bad = 0;
for (const id of ids) {
  const { SAILING } = await import(path.join(root, 'boats', id, 'sailing.js')), wrong = checkSailing(SAILING); if (wrong) { console.log(`${id}: ${wrong}`); bad++; continue; }
  const S = fitOut(structuredClone(SAILING)), H = buildHull(S), T = ORC[id];
  console.log(`\n${id}: ${S.displacement} kg, sections deepened x${H.depth.toFixed(2)}, wetted ${H.wetted.toFixed(1)} m2`);
  if (T) {
    let sum = 0, n = 0; console.log(col('') + T.tws.map((w) => col(w + ' kn', 15)).join(''));
    for (const [a, row] of Object.entries(T.speed)) console.log(col(a) + T.tws.map((w, i) => { const r = best(id, S, w, +a); const e = (r.bsp / row[i] - 1) * 100; sum += Math.abs(e); n++; return col(`${r.bsp.toFixed(2)} ${e >= 0 ? '+' : ''}${e.toFixed(0)}%`, 15); }).join(''));
    console.log(`      average miss ${(sum / n).toFixed(1)}%`);
  } else for (const w of [6, 12, 18]) console.log(col(w + ' kn') + [45, 60, 90, 120, 150].map((a) => { const r = best(id, S, w, a); return col(`${a}: ${r.bsp.toFixed(1)} (${r.set ?? '-'}, ${Math.abs(r.heel ?? 0).toFixed(0)}°)`, 26); }).join(''));
}
process.exit(bad ? 1 : 0);
