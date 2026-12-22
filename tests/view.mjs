// Draws a contact sheet of a boat: node tests/view.mjs <id>[,<id>...] <folder for the pictures> [view;view;...]
// Views: rig, side, below, quarter, bow, top, any of her places' ids, or cam:t,y,s:t,y,s[:fov] (eye, target; boat coordinates).
// An id like sim:mono26 draws one of the simulator's own boats, to compare with.
// The simulator's repository is taken to be beside this one (../boats); say SIM=/path/to/it if it is elsewhere.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), sim = path.resolve(process.env.SIM || path.join(root, '../boats'));
const [ids, dir = 'views', names] = process.argv.slice(2), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const server = createServer(async (q, a) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), base = u.startsWith('/sim/') ? sim : root, f = path.join(base, u.replace(/^\/(sim|fleet)\//, ''));
  if (!f.startsWith(base)) { a.writeHead(403).end(); return; }
  try { const d = await readFile(f); a.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }).end(d); } catch { a.writeHead(404).end(); }
}).listen(0);
await new Promise((ok) => server.once('listening', ok));
const browser = await chromium.launch(), page = await browser.newPage(); let bad = 0;
page.on('pageerror', (e) => { bad++; console.error(e.message); }); page.on('console', (m) => { if (m.type() === 'error') console.error(m.text()); });
await page.goto(`http://localhost:${server.address().port}/fleet/tests/view.html`); await page.waitForFunction(() => window.ready, null, { timeout: 20000 });
await mkdir(dir, { recursive: true });
for (const id of ids.split(',')) {
  try {
    const r = await page.evaluate(([id, n]) => window.view(id, n), [id, names ? names.split(names.includes(';') || names.includes('cam:') ? ';' : ',') : null]);
    await writeFile(path.join(dir, `${id.replace(':', '-')}.jpg`), Buffer.from(await page.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.85).split(',')[1]), 'base64')); console.log(id, JSON.stringify(r));
  } catch (e) { bad++; console.error(id, e.message.split('\n').slice(0, 4).join('\n')); }
}
await browser.close(); server.close(); process.exit(bad ? 1 : 0);
