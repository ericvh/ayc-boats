// Decks, cockpits and cabin trunks of the keelboats (and of the trimarans and dinghies with a cockpit).
//
// Keys of boat.js read here (group "deck and cockpit"). Each has a default worked out from the boat; false or null leaves the thing off.
//   style              what kind of boat she is, which picks most defaults below and in fittings.js: 'classic' (wooden coamings and seats),
//                      'cruiser' (1970s and 80s, closed cockpit), 'racer', 'modern' (open transom and wheel), 'pocket' (under 7 m), 'tri'.
//                      Default: from cockpit.wood, cockpit.flush, cockpit.open with wheels, loa, amas.
//   cockpit.wood       true: wooden coamings and seats. 'coaming': the coaming boards only, on moulded seats.
//   cockpit.lean       how far the seat back leans out on its way up (m). 0.03; 0.015 for a wooden coaming.
//   cockpit.coamW      width of the coaming's top (m). 0.17 moulded, 0.022 for a wooden board. It narrows where the deck's edge is near.
//   cockpit.lip        the least the cockpit's rim stands above the deck (m). 0.015.
//   cockpit.seatAft    where the seats end aft (s). Default: the after end; ahead of the wheel on an open-transom boat whose wheel is wider than the well.
//   cockpit.lockers    seat lockers, [[from, to], ...] as shares of the seats' length, both sides. [[0.2, 0.66]]; none on wooden seats.
//   cockpit.lockerSide -1 or 1: the seat lockers are on the port or the starboard side only. Both.
//   cockpit.bridge     length of a bridge deck at seat height before the companionway (m). 0.26 on a 'cruiser', else 0.
//   cockpit.footrest   a moulded rest down the middle of a flush cockpit's sole. true on a 'racer'.
//   cockpit.helmSeat   a raised seat on the after deck behind the wheel of a boat with a closed transom. true where no traveller is in its way.
//   cockpit.drains     scuppers in the after corners of the sole. true unless the transom is open.
//   cockpit.counter    true where the hull under the after end of the cockpit is narrower than the seats (a counter stern): the cockpit's
//                      after wall is then cut to the well below the seats, so that its corners do not come through the hull. Default false.
//   trunk.frames       window frames: 'wood', 'alu', 'black' (a gasket), 'long' (a wide dark surround, modern). By style.
//   trunk.windows      [[from s, to s, bottom, top, kind], ...]; bottom and top as shares of the side's height (top at most 0.8); kind 'port' makes an opening port with dogs.
//   trunk.garage       a sea hood the hatch slides under. true on 'modern' and on a 'cruiser' over 8.5 m.
//   trunk.trim         'teak' or 'alu': the companionway's slides, sill and jambs. Teak on classic, cruiser and pocket.
//   trunk.boards       how many drop boards. 2, or 3 in a tall doorway.
//   trunk.rails        grab rails on the roof: 'teak', 'steel' or false. Teak on classic, cruiser and pocket.
//   trunk.instruments  displays on the after bulkhead, to port of the door beside the compass: a list of 'num', 'data', 'wind'. By style; [] at a wheel.
//   trunk.compass      a bulkhead compass. true on a tiller boat.
//   trunk.popTop       [from s, to s] of a lifting roof (shown down). None.
//   trunk.openUnder    true: outside the doorway the after bulkhead stops at the cockpit's seats, so that a counter or a berth that runs back under them can be
//                      seen from the cabin (for a doorway as wide as the well). false.
//   trunk.step         [s, drop, length]: the roof steps down by `drop` there, over `length` (0.08), going forward: a doghouse. fwdH is the height ahead of it. None.
//   outboard.well      [half-width, depth, length]: a well in the after deck on the centreline, open through the transom, for the motor. None.
//   anchorLocker       [from s, to s] of a locker lid in the foredeck. On 'cruiser', 'pocket' and 'modern' over 6.4 m; false for none.
//   toeRail            'wood', 'alu' (slotted), 'low' (moulded), 'bulwark' (moulded, 7 cm) or 'none'.
//   toeRailFrom        where the toe rail begins (s), on a boat that has one on her foredeck only. Default: the stern.

import { tex } from 'boats/materials.js';
import { V, UP, WALK, THREE, fillet, loft, slab, rrect, beam, plate, clamp, mix, range, spline } from './parts.js';

let skid;
/** Moulded nonskid: a fine pattern of raised diamonds, a colour and bump map for the boat's nonskid paint. UVs are in metres. */
const diamonds = () => (skid ||= tex(128, 0.08, 0.08, (g, n) => { g.fillStyle = '#d6d6d6'; g.fillRect(0, 0, n, n); g.fillStyle = '#fff'; const w = n / 8, h = w * 0.36; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = (i + 0.5) * w, y = (j + 0.5) * w; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + h, y); g.lineTo(x, y + h); g.lineTo(x - h, y); g.fill(); } }));

export const kindOf = (D) => D.style ?? (D.dinghy || !D.trunk ? 'open' : D.amas ? 'tri' : D.cockpit.wood ? 'classic' : D.cockpit.flush ? 'racer' : D.cockpit.open && D.wheels ? 'modern' : D.loa < 7 ? 'pocket' : 'cruiser');

/** The shapes the deck and the cabin are built to. */
export function layout(D, L) {
  const c = D.cockpit, T = D.trunk, kind = kindOf(D), ch = (s) => Math.min(c.half, L.De(s) - (c.rim ?? 0.12));
  if (!T) return { c, ch, inner: ch, fwd: c.fwd, kind };
  const half = spline([[c.fwd, T.half], [mix(c.fwd, T.fwd, 0.45), T.half * (T.belly ?? 1)], [T.fwd, T.halfFwd ?? T.half * 0.55]]), rake = T.rake ?? 0.35, k = T.fwd - rake;
  const sp = T.step, rise = (s) => (s <= k ? mix(T.aftH, (T.fwdH ?? T.aftH * 0.75) + (sp ? sp[1] : 0), ((s - c.fwd) / (k - c.fwd)) ** 1.3) - (sp ? sp[1] * clamp((s - sp[0]) / (sp[2] ?? 0.08), 0, 1) : 0) : mix(T.fwdH ?? T.aftH * 0.75, 0.015, (s - k) / rake));
  const base = (s) => L.deckY(s, half(s)), edge = (s) => base(s) + rise(s), top = (s) => half(s) - (T.lean ?? 0.22) * rise(s), crown = T.crown ?? 0.09;
  const roofY = (s, t) => edge(s) + crown * clamp(rise(s) / 0.15, 0, 1) * (1 - Math.min(1, (t / top(s)) ** 2));
  // the cockpit's moulding: where the seats end aft, the footwell's half-width, the coaming's top (inner edge, outer edge, height)
  const from = c.open ? L.aft : c.aft, W = D.wheels && D.wheel, twin = D.wheels?.length > 1, big = W && W.r > c.well - 0.03;
  const sa = c.flush ? from : c.seatAft ?? (c.open && W && (twin || big) ? W.s + (twin ? 0.45 : 0.1) : from), notch = !c.flush && big && !twin && W.s > sa + 0.15 ? W : null;
  const wf = (s) => (s < sa - 1e-3 ? ch(s) - 0.004 : Math.max(Math.min(c.well, ch(s) - 0.02), notch ? Math.min(ch(s) - 0.06, notch.r + 0.04) * clamp(1 - (Math.abs(s - notch.s) - 0.07) / 0.04, 0, 1) : 0));
  const wood = !!c.wood, lean = c.lean ??= wood ? 0.015 : 0.03, cw = c.coamW ?? (wood ? 0.022 : 0.17);
  const co = (s) => { const a = ch(s) + lean, b = Math.max(a + 0.02, Math.min(a + cw, L.De(s) - 0.045)); return [a, b, Math.max(c.coaming, L.deckY(s, b) + (c.lip ?? 0.015))]; };
  const lk = D.anchorLocker ?? (['cruiser', 'pocket', 'modern'].includes(kind) && D.loa > 6.4 ? [Math.max(T.fwd + 0.3, D.loa - 0.4 - clamp(0.11 * D.loa, 0.6, 1.1)), D.loa - 0.4] : null);
  const F = D.fit || {}, hatch = c.fwd + (T.hatch ?? 0.62), low = F.track > 0.05 && F.sheetS > c.fwd && F.sheetS < 2 * hatch - c.fwd + 0.2;      // a traveller over the hatch's slides: the hatch must pass under it
  /** Height of whatever is uppermost at a point of the deck, cockpit or roof: where a fitting stands. */
  const surf = (s, t) => { t = Math.abs(t); if (s > c.fwd && s < T.fwd && t < top(s)) return roofY(s, t); if (s > from && s < c.fwd) { if (c.flush) return t < c.well ? c.sole : L.deckY(s, t); const [a, b, h] = co(s); if (t < b + 0.01) return t > a - 0.02 ? h : t < wf(s) ? c.sole : c.seat; } return L.deckY(s, t); };
  return { c, T, ch, half, rise, base, edge, top, roofY, k, hatch, door: T.door ?? 0.29, sill: T.sill ?? (c.flush ? c.sole + 0.25 : c.seat - 0.08), fwd: T.fwd, inner: (s) => (s < c.fwd ? (c.flush ? c.well : ch(s)) : half(s)),
    kind, from, sa, wf, co, surf, notch, locker: lk || null, bridge: c.flush ? 0 : c.bridge ?? (kind === 'cruiser' ? 0.26 : 0), garage: T.garage ?? ((kind === 'modern' || (kind === 'cruiser' && D.loa > 8.5)) && !(low && F.sheetY - roofY(F.sheetS, 0) < 0.17)), low };
}

/** A nonskid panel laid on a deck between two edges a(s) and b(s) (t, of either sign), a little proud of it, its corners rounded. It stops short where there is no room. */
export function panel(K, mat, s0, s1, a, b, y, r = 0.04, lift = 0.003) {
  const ok = (s) => Math.abs(b(s) - a(s)) > 2 * r + 0.04; while (s0 < s1 && !ok(s0)) s0 += 0.05; while (s1 > s0 && !ok(s1)) s1 -= 0.05; if (s1 - s0 < 4 * r) return;
  const ss = [s0, s0 + r * 0.3, ...range(s0 + r, s1 - r, 0.22), s1 - r * 0.3, s1], n = clamp(Math.ceil(Math.max(...ss.map((s) => Math.abs(b(s) - a(s)))) / 0.13), 2, 8);
  K.grid(ss.map((s) => { const d = Math.min(s - s0, s1 - s), A = a(s), B = b(s), g = Math.sign(B - A) * Math.max(0, Math.min(d >= r ? 0 : r - Math.sqrt(r * r - (r - d) ** 2), Math.abs(B - A) / 2 - 0.01)); return range(0, 1, 1 / n).map((f) => { const t = mix(A + g, B - g, f); return V(t, y(s, t) + lift, s); }); }), mat, UP);
}

export function buildDeck(K, L, C, D, G) {
  if (!G.T || D.dinghy) return openDeck(K, L, C, D, G);
  if (!C.grip.map) { C.grip.map = C.grip.bumpMap = diamonds(); C.grip.bumpScale = 0.8; }
  const { c, T, ch, kind, from, sa, wf, co } = G, F = D.fit || {}, edge = (s) => L.De(s) - 0.015, y = (s, t) => L.deckY(s, t), open = c.open, rail = D.toeRail ?? 'wood', wood = !!c.wood, flat = (h) => () => h;
  const inn = c.flush ? (s) => wf(s) + 0.03 : (s) => co(s)[1] + 0.012, wb = (s) => (s < sa - 1e-3 ? ch(s) - 0.004 : Math.min(c.well, ch(s) - 0.02));
  const across = (a, b) => { if (b - a > 0.02) K.grid(range(a, b, 0.22).map((s) => range(-1, 1, 0.125).map((f) => V(f * edge(s), y(s, f * edge(s)), s))), C.deck, WALK); };
  const beside = (a, b, inner) => { for (const sd of [-1, 1]) K.grid(range(a, b, 0.2).map((s) => range(0, 1, 0.34).map((f) => { const t = mix(Math.min(inner(s), edge(s) - 0.03), edge(s), f); return V(sd * t, y(s, t), s); })), C.deck, WALK); };
  const ow = !open && D.outboard?.well, ws = ow ? L.aft + ow[2] : 0;
  if (ow) { const [w, d] = ow, yf = L.sheer(0) - d, s0 = L.lean(0, L.frac(0, yf)) - 0.01, top = (t, s) => [t, y(s, t), s];      // the motor's well: the deck each side of it, its floor and three walls, a drain
    beside(L.aft + 0.005, ws, () => w); across(ws, c.aft); K.quad([[-w, yf, s0], [w, yf, s0], [w, yf, ws], [-w, yf, ws]], C.deck, UP); K.quad([[-w, yf, ws], [w, yf, ws], top(w, ws), top(-w, ws)], C.deck, { face: [0, 0, 1] });
    for (const sd of [-1, 1]) K.quad([[sd * w, yf, s0], [sd * w, yf, ws], top(sd * w, ws), top(sd * w, L.aft + 0.005)], C.deck, { face: [-sd, 0, 0] }); plate(K, C, w - 0.06, yf, ws - 0.06, 0.02); }
  else if (!open) across(L.aft + 0.005, c.aft);
  beside(from, c.fwd, inn); beside(c.fwd, T.fwd, G.half); across(T.fwd, L.loa - 0.1);
  // nonskid panels, with the smooth waterways left between them
  const ro = (s) => L.De(s) - (rail === 'none' ? 0.04 : 0.07), lk = G.locker, lay = (a, b, p, q) => panel(K, C.grip, a, b, p, q, y);
  for (const sd of [-1, 1]) {
    lay(from + 0.07, c.fwd - 0.04, (s) => sd * (inn(s) + 0.03), (s) => sd * ro(s));
    const n = Math.max(1, Math.round((T.fwd - c.fwd) / 1.5)); for (let i = 0; i < n; i++) lay(mix(c.fwd, T.fwd, i / n) + 0.03, mix(c.fwd, T.fwd, (i + 1) / n) - 0.03, (s) => sd * (G.half(s) + 0.04), (s) => sd * ro(s));
    lay(T.fwd + 0.07, (lk ? lk[0] : L.loa - 0.2) - 0.06, () => sd * 0.03, (s) => sd * ro(s));
    if (!open) lay(L.aft + 0.06, c.aft - 0.05, () => sd * (ow ? ow[0] + 0.04 : 0.03), (s) => sd * ro(s));
  }
  if (lk) { // the anchor locker's lid: a gap, the lid, its nonskid, hinges and a catch
    const w = (d) => (s) => Math.min(0.5, L.De(s) - 0.13) - d, lid = (m, d, lift) => panel(K, m, lk[0] + d, lk[1] - d, (s) => -w(d)(s), w(d), y, 0.05, lift);
    lid(C.black, -0.006, 0.0015); lid(C.deck, 0, 0.005); lid(C.grip, 0.035, 0.0075);
    for (const sd of [-1, 1]) K.box(sd * 0.12 - 0.02, sd * 0.12 + 0.02, lk[1] - 0.012, lk[1] + 0.014, y(lk[1], 0) + 0.002, y(lk[1], 0) + 0.016, C.steel); K.box(-0.02, 0.02, lk[0] - 0.012, lk[0] + 0.03, y(lk[0], 0) + 0.004, y(lk[0], 0) + 0.014, C.steel);
  }

  // ---- cockpit: the sole, then one moulding a side from the footwell up over the seat and the coaming and down to the deck
  const st = [...new Set([...range(from, c.fwd, 0.25), sa - 0.03, sa - 0.002, sa, sa + 0.03, ...(G.notch ? [-0.14, -0.11, -0.07, 0.07, 0.11, 0.14].map((d) => G.notch.s + d) : [])].map((s) => +clamp(s, from, c.fwd).toFixed(3)))].sort((a, b) => a - b);
  K.band(st.map((s) => [-wf(s), c.sole, s]), st.map((s) => [wf(s), c.sole, s]), C.deck, WALK);
  if (open && L.aft > 0.02) { const q = L.aft * L.frac(0, c.sole) - 0.01, w = (s) => Math.min(wf(L.aft), L.hb(s, c.sole) - 0.01); K.band([q, L.aft].map((s) => [-w(s), c.sole, s]), [q, L.aft].map((s) => [w(s), c.sole, s]), C.deck, WALK); }      // a leaning transom: the sole runs aft to it
  for (const [a, b] of sa > from + 0.3 ? [[from + 0.05, sa - 0.05], [sa + 0.05, c.fwd - G.bridge - 0.05]] : [[from + 0.05, c.fwd - G.bridge - 0.05]]) panel(K, C.grip, a, b, (s) => 0.04 - wb(s), (s) => wb(s) - 0.04, flat(c.sole));
  if ((c.drains ?? !open) && c.well > 0.2) for (const sd of [-1, 1]) { const p = [sd * (wb(c.aft + 0.06) - 0.06), c.sole, c.aft + 0.06]; plate(K, C, ...p, 0.024); K.rod(p, [p[0], p[1] + 0.0095, p[2]], 0.013, C.black, { seg: 8 }); }
  if (c.flush) {
    for (const sd of [-1, 1]) loft(K, C.deck, st.map((s) => fillet([[wf(s), c.sole], [wf(s), y(s, wf(s)) - 0.002, 0.022], [wf(s) + 0.031, y(s, wf(s) + 0.031)]]).map(([t, h]) => [sd * t, h, s])), { walk: true });
    if (c.footrest ?? kind === 'racer') K.rbox(-0.075, 0.075, mix(from, c.fwd, 0.3), c.fwd - 0.55, c.sole - 0.02, c.sole + 0.075, C.deck, 0.03, { walk: true });
  } else {
    const sect = (s) => { const w = wf(s), [a, b, h] = co(s), o = b + 0.012, rt = clamp((b - a) / 2 - 0.004, 0.004, 0.022); return fillet([[w, c.sole], [w, c.seat, 0.028], [ch(s), c.seat, wood ? 0 : 0.02], [a, h, rt], [b, h, rt], [o, y(s, o) - 0.012]]); };
    const w0 = c.wood === 'coaming' ? 7 : 6, mats = wood ? [[C.deck, (i, j) => j < w0], [C.teak, (i, j) => j >= w0]] : c.teak ? [[C.deck, (i, j) => j !== 6], [C.teak, (i, j) => j === 6]] : [[C.deck]];
    const s0 = Math.max(sa, from) + 0.05, s1 = c.fwd - G.bridge - 0.05, lids = wood || c.teak ? [] : (c.lockers ?? [[0.2, 0.66]]).map(([f, g]) => [mix(s0, s1, f), mix(s0, s1, g)]);
    for (const sd of [-1, 1]) {
      const rows = st.map((s) => sect(s).map(([t, h]) => [sd * t, h, s])); for (const [m, only] of mats) loft(K, m, rows, { walk: true, only });
      for (const s of [from + 0.002, c.fwd - 0.002]) { const p = sect(s), q = s < c.fwd - 0.1 && open ? p : p.slice(wood ? 7 : 8); K.sheet(s, [...q, [Math.min(q.at(-1)[0], Math.max(q[0][0], L.hb(s, q[0][1]) - 0.03)), q[0][1]]].map(([t, h]) => [sd * t, h]), wood ? C.teak : C.deck); }      // its lower outer corner kept inside a flared hull
      // the seat: nonskid, and the locker lids let into it with their gaps, hinges and hasps
      if (wood || c.teak) continue;
      const pad = (a, b) => panel(K, C.grip, a, b, (s) => sd * (wb(s) + 0.05), (s) => sd * (ch(s) - 0.045), flat(c.seat), 0.03); let p = s0;
      for (const [a, b] of c.lockerSide && sd !== c.lockerSide ? [] : lids) {
        const t0 = Math.max(wb(a), wb(b)) + 0.05, t1 = Math.min(ch(a), ch(b)) - 0.045, w = t1 - t0, l = b - a, at = [sd * (t0 + t1) / 2, c.seat, (a + b) / 2]; if (w < 0.14) continue;
        pad(p, a - 0.045); p = b + 0.045;
        slab(K, C.black, at, rrect(w + 0.014, l + 0.014, 0.036), -0.004, 0.0015); slab(K, C.deck, at, rrect(w, l, 0.03), 0, 0.007); slab(K, C.grip, at, rrect(w - 0.06, l - 0.06, 0.03), 0.007, 0.0095);
        for (const f of [0.25, 0.75]) K.box(sd * (t1 - 0.012), sd * (t1 + 0.022), mix(a, b, f) - 0.025, mix(a, b, f) + 0.025, c.seat + 0.001, c.seat + 0.011, C.steel);
        K.box(sd * (t0 - 0.05) , sd * (t0 - 0.02), at[2] - 0.016, at[2] + 0.016, c.seat - 0.05, c.seat + 0.009, C.steel);
      }
      pad(p, s1);
    }
    if (!open && D.wheels && (c.helmSeat ?? (c.aft > 0.45 && !(F.track > 0.05 && Math.abs(F.sheetS - c.aft + 0.19) < 0.32)))) { const h = y(c.aft - 0.2, 0); K.rbox(-0.34, 0.34, c.aft - 0.36, c.aft - 0.015, h - 0.03, h + 0.055, C.deck, 0.04, { walk: true }); }
    if (!open) { const w = ch(c.aft), u = wf(c.aft), in_ = c.counter && L.hb(c.aft, c.sole) < w, wl = Math.min(w, Math.max(u, L.hb(c.aft, c.sole) - 0.03));      // under a counter the wall below the seats is only as wide as the well; otherwise its foot stays inside the hull
      K.sheet(c.aft, [...(in_ ? [[-w, c.seat], [-u, c.seat], [-u, c.sole], [u, c.sole], [u, c.seat], [w, c.seat]] : [[-wl, c.sole], [wl, c.sole]]), [w, y(c.aft, w)], ...range(-1, 1, 0.25).reverse().map((f) => [f * w, y(c.aft, f * w)]), [-w, y(c.aft, w)]], C.deck); }
    if (G.bridge) { const b = c.fwd - G.bridge, w = wb(b); loft(K, C.deck, [-w, w].map((t) => fillet([[b, c.sole], [b, c.seat, 0.028], [c.fwd, c.seat]]).map(([s, h]) => [t, h, s])), { walk: true }); panel(K, C.grip, b + 0.05, c.fwd - 0.035, flat(0.04 - w), flat(w - 0.04), flat(c.seat), 0.03); }
  }
  if (c.flush && !open) { const w = wf(c.aft); K.sheet(c.aft, [[-w, c.sole], [w, c.sole], [w, y(c.aft, w)], ...range(-1, 1, 0.25).reverse().map((f) => [f * w, y(c.aft, f * w)]), [-w, y(c.aft, w)]], C.deck); }
  trunk(K, L, C, D, G);
  // toe rail: a rounded wooden or moulded one, or slotted aluminium
  if (rail !== 'none') {
    const rs = range(D.toeRailFrom ?? L.aft + 0.05, L.loa - 0.12, 0.22), h = { low: 0.02, wood: 0.035, bulwark: 0.07 }[rail] ?? 0.04, m = rail === 'wood' ? C.teak : rail === 'alu' ? C.alu : C.deck, r = rail === 'alu' ? 0.004 : 0.012;
    for (const sd of [-1, 1]) {
      loft(K, m, rs.map((s) => fillet([[L.De(s) - 0.033, L.sheer(s) - 0.004], [L.De(s) - 0.03, L.sheer(s) + h, r], [L.De(s) - 0.005, L.sheer(s) + h, r], [L.De(s) - 0.003, L.sheer(s) - 0.02]]).map(([t, q]) => [sd * t, q, s])));
      if (rail === 'alu') for (const s of range((D.toeRailFrom ?? L.aft) + 0.12, L.loa - 0.2, 0.11)) for (const [d, f] of [[0.0315, -sd], [0.0035, sd]]) { const p = (e, q) => [sd * (L.De(s + e) - d), L.sheer(s + e) + q, s + e]; K.quad([p(-0.03, 0.014), p(0.03, 0.014), p(0.03, 0.028), p(-0.03, 0.028)], C.black, { face: [f, 0, 0] }); }
    }
  }
}

function trunk(K, L, C, D, G) {
  const { c, T, half, base, edge, top, roofY, hatch, door, sill, co, kind } = G, fk = T.frames ?? { classic: 'wood', cruiser: 'alu', pocket: 'alu', modern: 'long' }[kind] ?? 'black';
  const wins = (T.windows || []).map((w) => [w[0], w[1], w[2] ?? 0.3, Math.min(w[3] ?? 0.78, 0.8), w[4]]);
  const cuts = [...new Set([...range(c.fwd, T.fwd, 0.2), ...wins.flatMap((w) => [w[0], w[1]]), hatch, G.k, ...(T.step ? [T.step[0], T.step[0] + (T.step[2] ?? 0.08)] : [])])].sort((a, b) => a - b).filter((s, i, a) => !i || s - a[i - 1] > 1e-4);
  const at = (sd, s, v, d = 0) => [sd * (mix(half(s), top(s), v) - d), mix(base(s) - 0.01, edge(s), v), s];
  // inside, the liner; in the windows, the glass
  const bays = (fn) => { for (const sd of [-1, 1]) for (let i = 1; i < cuts.length; i++) { const a = cuts[i - 1], b = cuts[i], m = (a + b) / 2; fn(sd, a, b, wins.find((q) => m > q[0] && m < q[1])); } };
  const q = (sd, a, b, v0, v1, mt, d, f) => K.quad([at(sd, a, v0, d), at(sd, b, v0, d), at(sd, b, v1, d), at(sd, a, v1, d)], mt, { face: [sd * f, 0, 0] });
  K.below(() => bays((sd, a, b, w) => { if (!w) q(sd, a, b, 0, 1, C.liner2, 0.03, -1); else { q(sd, a, b, 0, w[2], C.liner2, 0.03, -1); q(sd, a, b, w[3], 1, C.liner2, 0.03, -1); } }));
  K.window(() => bays((sd, a, b, w) => { if (w) q(sd, a, b, w[2], w[3], C.glass, 0.004, 1); }));
  // the shell: each side from the deck up, round the edge and over the crowned roof to the middle (or to the companionway's opening)
  const vs = [...new Set([0, ...wins.flatMap((w) => [w[2], w[3]])])].sort((a, b) => a - b);
  const row = (sd, s, cut) => {
    const len = Math.hypot(half(s) - top(s), edge(s) - base(s) + 0.01), tp = top(s), r = Math.min(0.035, 0.11 * len, 0.4 * tp), P = [tp, edge(s)], A = at(1, s, 1 - r / len), B = [tp - r, roofY(s, tp - r)], g = tp - 1.7 * r;
    return [...vs.map((v) => at(1, s, v)), at(1, s, 1 - (1.7 * r) / len), ...[0, 1, 2, 3].map((k) => { const f = k / 3, e = 1 - f; return [e * e * A[0] + 2 * e * f * P[0] + f * f * B[0], e * e * A[1] + 2 * e * f * P[1] + f * f * B[1]]; }), ...range(0, 1, 0.2).map((f) => { const t = mix(g, Math.min(cut, g - 0.01), f); return [t, roofY(s, t)]; })].map(([t, h]) => [sd * t, h, s]);
  };
  const rw = cuts.flatMap((s) => (Math.abs(s - hatch) < 1e-6 ? [[s, door], [s, 0]] : [[s, s < hatch ? door : 0]]));
  const solid = (i, j) => { const m = (rw[i][0] + rw[i + 1][0]) / 2, w = wins.find((p) => m > p[0] && m < p[1]); return !(w && vs[j] >= w[2] - 1e-6 && vs[j + 1] <= w[3] + 1e-6); };
  for (const sd of [-1, 1]) { const rows = rw.map(([s, cut]) => row(sd, s, cut)); rows.push(rows.at(-1).map(([t]) => [t, L.deckY(T.fwd + 0.03, t) - 0.004, T.fwd + 0.03])); loft(K, C.deck, rows, { walk: true, only: (i, j) => i >= rw.length - 1 || solid(i, j) }); }
  // window frames, their corners rounded over the square openings: wood, bright aluminium, a black gasket or a wide dark surround
  const [fw, fm] = { wood: [0.03, C.teak], alu: [0.022, C.alu], long: [0.045, C.black] }[fk] ?? [0.014, C.black];
  for (const sd of [-1, 1]) for (const w of wins) {
    const port = w[4] === 'port', b = port ? 0.032 : fw, m = port ? C.steel : fm, hgt = (s) => Math.hypot(half(s) - top(s), edge(s) - base(s) + 0.01), mid = (w[0] + w[1]) / 2, kv = 1 / hgt(mid), r = Math.min(0.045, (w[1] - w[0]) * 0.3, (w[3] - w[2]) / kv * 0.4);
    const ring = (d) => rrect(w[1] - w[0] + 2 * d, (w[3] - w[2]) / kv + 2 * d, r + d, 3).map(([ds, dv]) => at(sd, mid + ds, (w[2] + w[3]) / 2 + dv * kv, -0.006)), a = ring(-0.012), o = ring(b - 0.012);
    K.band([...a, a[0]], [...o, o[0]], m, { face: [sd, 0, 0] });
    if (port) for (const f of [0.3, 0.7]) { const p = at(sd, mix(w[0], w[1], f), w[2], -0.008); K.rod(p, [p[0] + sd * 0.012, p[1], p[2]], 0.011, C.steel, { seg: 6 }); }
  }
  const hl = hatch - c.fwd + 0.05, gar = G.garage, he = hatch + hl + (gar ? 0.12 : 0.03), pop = T.popTop;
  for (const sd of [-1, 1]) { if (!pop) panel(K, C.grip, c.fwd + 0.05, Math.min(he, G.k) - 0.03, () => sd * (door + 0.17), (s) => sd * (top(s) - 0.075), roofY, 0.04, 0.004); for (const [p0, p1] of T.step ? [[0, T.step[0] - 0.04], [T.step[0] + (T.step[2] ?? 0.08), 99]] : [[0, 99]]) panel(K, C.grip, Math.max(he, pop ? pop[1] : 0, p0) + 0.04, Math.min(G.k - 0.06, p1), () => sd * 0.035, (s) => sd * (top(s) - 0.075), roofY, 0.04, 0.004); }
  // after bulkhead, one half to each side of the companionway, and the bridge under its sill
  const w = c.flush ? Math.max(c.well, half(c.fwd)) : co(c.fwd)[0], d = L.deckY(c.fwd, w), foot = c.sole, side = T.openUnder ? c.seat - 0.012 : foot, r0 = row(1, c.fwd, door), bm = D.wood ? C.wood : C.deck, jy = roofY(c.fwd, door);
  for (const sd of [-1, 1]) K.sheet(c.fwd, [[door, side], [Math.min(w, Math.max(door + 0.05, L.hb(c.fwd, side) - 0.03)), side], [w, Math.max(d, c.flush ? 0 : co(c.fwd)[2])], ...r0].map(([t, h]) => [sd * t, h]), bm);      // inside a flared hull
  const tm = (T.trim ?? (['classic', 'cruiser', 'pocket'].includes(kind) ? 'teak' : 'alu')) === 'teak' ? C.teak : C.alu;
  K.quad([[-door, foot, c.fwd], [door, foot, c.fwd], [door, sill, c.fwd], [-door, sill, c.fwd]], bm); K.box(-door - 0.03, door + 0.03, c.fwd - 0.035, c.fwd + 0.05, sill - 0.02, Math.max(sill, G.bridge ? c.seat : 0) + 0.012, tm);
  for (const sd of [-1, 1]) K.box(sd * door, sd * (door + 0.035), c.fwd - 0.022, c.fwd + 0.015, sill, jy - 0.01, tm);
  // the opening's rim, the slides, the hatch on them (pushed forward when she is open), the garage it slides under, the drop boards
  K.quad([[-door, jy, hatch], [door, jy, hatch], [door, roofY(hatch, door) - 0.05, hatch], [-door, roofY(hatch, door) - 0.05, hatch]], C.deck);
  for (const sd of [-1, 1]) K.band(range(c.fwd, hatch, 0.2).map((s) => [sd * door, roofY(s, door), s]), range(c.fwd, hatch, 0.2).map((s) => [sd * door, roofY(s, door) - 0.05, s]), C.deck);
  const hw = door + 0.055, e = Math.min(T.fwd - 0.3, hatch + hl), ry = (s) => roofY(s, 0) + (pop ? 0.045 : 0.014), hm = kind === 'modern' ? C.darkGlass : C.deck;
  for (const sd of [-1, 1]) beam(K, tm, [sd * (hw + 0.02), roofY(c.fwd, hw) - 0.012, c.fwd], [sd * (hw + 0.02), roofY(e, hw) - 0.012, e], 0.03, 0.045);
  const lid = (a, b, mat, w = hw, h = G.low ? 0.02 : 0.04, sit = false) => loft(K, mat, [[a, 0], [a, 0.8], [a + 0.03, 1], [b - 0.03, 1], [b, 0.8], [b, 0]].map(([s, f]) => { const y0 = mix(ry(Math.max(a, c.fwd)), ry(b), (s - a) / (b - a)); return [[-1, 0], [-1, 0.75], [-0.9, 1], [-0.45, 1], [0, 1], [0.45, 1], [0.9, 1], [1, 0.75], [1, 0]].map(([u, k]) => [u * w, sit && !(f * k) ? roofY(s, u * w) - 0.004 : y0 + f * k * h * (1.5 - 0.5 * u * u), s]); }));
  const grab = (s) => beam(K, tm, [-0.11, ry(s) + (G.low ? 0.028 : 0.058), s], [0.11, ry(s) + (G.low ? 0.028 : 0.058), s], 0.025, 0.02);
  if (gar) lid(hatch + 0.03, Math.min(T.fwd - 0.25, hatch + hl + 0.09), C.deck, hw + 0.065, 0.075, true);
  K.ajar(() => { lid(hatch - (gar ? 0.12 : 0), hatch + hl * 0.95, hm); grab(hatch - (gar ? 0.12 : 0) + 0.05); });
  K.shut(() => { lid(c.fwd - 0.03, hatch + 0.02, hm); grab(c.fwd + 0.03); const n = T.boards ?? (roofY(c.fwd, 0) - sill > 0.75 ? 3 : 2), h = (roofY(c.fwd, 0) - sill) / n; for (let i = 0; i < n; i++) K.box(-door, door, c.fwd - 0.012, c.fwd + 0.012, sill + i * h + 0.003, sill + (i + 1) * h - 0.003, tm === C.teak ? C.teak : C.darkGlass); K.box(-0.025, 0.025, c.fwd - 0.02, c.fwd - 0.012, sill + n * h - 0.09, sill + n * h - 0.02, C.steel); }, [0, sill, c.fwd]);
  // a lifting roof, shown down: a lid over the after part of the roof, its edge and four catches
  if (pop) { const pw = (s) => top(s) - 0.07, us = [0, 0.001, 0.04, 0.2, 0.35, 0.5, 0.65, 0.8, 0.96, 0.999, 1], mid = Math.min(he, pop[1] - 0.2);
    const part = (a, b, ta, tb) => { const ss = [a, a + 0.004, ...range(a + 0.03, b - 0.03, 0.2), b - 0.004, b], g = Math.sign(tb(a) - ta(a)) * 0.05; loft(K, C.deck, ss.map((s, i) => us.map((u, j) => { const t = mix(ta(s), tb(s), u); return [t, roofY(s, t) + (!i || i === ss.length - 1 || !j || j === us.length - 1 ? 0.002 : 0.03), s]; })), { walk: true }); panel(K, C.grip, a + 0.05, b - 0.05, (s) => ta(s) + g, (s) => tb(s) - g, roofY, 0.04, 0.034); };
    for (const sd of [-1, 1]) { part(pop[0], mid, () => sd * (door + 0.11), (s) => sd * pw(s)); for (const s of [pop[0] + 0.15, pop[1] - 0.15]) K.box(sd * pw(s) - 0.012, sd * pw(s) + 0.012, s - 0.03, s + 0.03, roofY(s, pw(s)) - 0.01, roofY(s, pw(s)) + 0.035, C.steel); }
    part(mid, pop[1], (s) => -pw(s), pw); }
  // grab rails on the roof, on their feet
  const g0 = mix(c.fwd, T.fwd, 0.3), g1 = Math.min(G.k - 0.1, mix(c.fwd, T.fwd, 0.78), T.step ? T.step[0] - 0.1 : 99), rl = T.rails ?? (['classic', 'cruiser', 'pocket'].includes(kind) ? 'teak' : 'steel');
  if (T.fwd - c.fwd > 1.6 && rl) for (const sd of [-1, 1]) { const f = (s) => sd * Math.max(door + 0.16, top(s) - 0.1), pts = range(g0, g1, 0.35), m = rl === 'steel' ? C.steel : C.teak; K.pipe(pts.map((s) => [f(s), roofY(s, f(s)) + 0.058, s]), 0.012, m, { seg: 7 }); for (const s of pts) K.rod([f(s), roofY(s, f(s)) - 0.004, s], [f(s), roofY(s, f(s)) + 0.058, s], 0.014, m, { seg: 6, r2: 0.01 }); }
  // on the bulkhead, to port of the door: a compass and the instruments
  const things = [...(T.compass ?? !D.wheels ? ['compass'] : []), ...(T.instruments ?? (D.wheels || kind === 'classic' ? [] : kind === 'pocket' ? ['num'] : ['num', 'data']))], s = c.fwd - 0.013;
  if (edge(c.fwd) - base(c.fwd) > 0.2) things.forEach((kd, i) => { const t = -(door + 0.14 + i * 0.16), yc = mix(Math.max(L.deckY(c.fwd, t), c.flush ? 0 : c.coaming), roofY(c.fwd, t), 0.5); if (-t > top(c.fwd) - 0.08) return;
    if (kd === 'compass') { K.rod([t, yc, c.fwd], [t, yc, s], 0.062, C.black, { seg: 14 }); K.add(new THREE.SphereGeometry(0.05, 12, 8).scale(1, 1, 0.55).translate(t, yc, -s), C.darkGlass); }
    else { K.box(t - 0.064, t + 0.064, s, c.fwd, yc - 0.064, yc + 0.064, C.black); K.quad([[t - 0.055, yc - 0.055, s - 0.001], [t + 0.055, yc - 0.055, s - 0.001], [t + 0.055, yc + 0.055, s - 0.001], [t - 0.055, yc + 0.055, s - 0.001]], C.darkGlass, { face: [0, 0, 1], screen: kd }); } });
}

/** A dinghy's deck and well, or an open trimaran's: all of it nonskid, as it was before the keelboats got their mouldings. */
function openDeck(K, L, C, D, G) {
  const { c, ch } = G, edge = (s) => L.De(s) - 0.015, y = (s, t) => L.deckY(s, t);
  const across = (a, b) => { if (b - a > 0.02) K.grid(range(a, b, 0.22).map((s) => range(-1, 1, 0.125).map((f) => V(f * edge(s), y(s, f * edge(s)), s))), C.grip, WALK); };
  const beside = (a, b, inner) => { for (const sd of [-1, 1]) K.grid(range(a, b, 0.2).map((s) => range(0, 1, 0.34).map((f) => { const t = mix(Math.min(inner(s), edge(s) - 0.03), edge(s), f); return V(sd * t, y(s, t), s); })), C.grip, WALK); };
  const open = c.open, from = open ? L.aft : c.aft, inn = c.flush ? () => c.well : ch;
  const ow = !open && D.outboard?.well, ws = ow ? L.aft + ow[2] : 0;
  if (ow) { const [w, d] = ow, yf = L.sheer(0) - d, s0 = L.lean(0, L.frac(0, yf)) - 0.01, top = (t, s) => [t, y(s, t), s];      // the motor's well: the deck each side of it, its floor and three walls, a drain
    beside(L.aft + 0.005, ws, () => w); across(ws, c.aft); K.quad([[-w, yf, s0], [w, yf, s0], [w, yf, ws], [-w, yf, ws]], C.deck, UP); K.quad([[-w, yf, ws], [w, yf, ws], top(w, ws), top(-w, ws)], C.deck, { face: [0, 0, 1] });
    for (const sd of [-1, 1]) K.quad([[sd * w, yf, s0], [sd * w, yf, ws], top(sd * w, ws), top(sd * w, L.aft + 0.005)], C.deck, { face: [-sd, 0, 0] }); plate(K, C, w - 0.06, yf, ws - 0.06, 0.02); }
  else if (!open) across(L.aft + 0.005, c.aft);
  beside(from, c.fwd, inn); across(c.fwd, L.loa - (D.bowWidth ? 0.03 : 0.1));
  const ss = range(from, c.fwd, 0.25), seatT = (s) => ch(s);
  K.band(ss.map((s) => [-Math.min(c.well, seatT(s) - 0.02), c.sole, s]), ss.map((s) => [Math.min(c.well, seatT(s) - 0.02), c.sole, s]), C.grip, WALK);
  for (const sd of [-1, 1]) {
    const w = (s) => Math.min(c.well, ch(s) - 0.02), hy = c.flush ? (s) => y(s, w(s)) : () => c.seat;
    K.band(ss.map((s) => [sd * w(s), c.sole, s]), ss.map((s) => [sd * w(s), hy(s), s]), C.deck, { face: [-sd, 0, 0] });
    if (c.flush) continue;
    K.band(ss.map((s) => [sd * w(s), c.seat, s]), ss.map((s) => [sd * ch(s), c.seat, s]), c.teak ? C.teak : C.grip, WALK);
    K.band(ss.map((s) => [sd * ch(s), c.seat, s]), ss.map((s) => [sd * (ch(s) + 0.04), c.coaming, s]), C.deck, { face: [-sd, 0, 0] });
    if (c.coaming > y(mix(from, c.fwd, 0.5), c.half) + 0.03) {
      K.band(ss.map((s) => [sd * (ch(s) + 0.04), c.coaming, s]), ss.map((s) => [sd * (ch(s) + 0.13), c.coaming - 0.005, s]), c.wood ? C.teak : C.deck, WALK);
      K.band(ss.map((s) => [sd * (ch(s) + 0.13), c.coaming - 0.005, s]), ss.map((s) => { const t = Math.min(ch(s) + 0.19, edge(s)); return [sd * t, y(s, t) - 0.01, s]; }), C.deck, { face: [sd, 0, 0] });
    }
    for (const s of [from + 0.02, c.fwd - 0.02]) K.quad([[sd * (ch(s) + 0.04), y(s, ch(s)) - 0.05, s], [sd * (ch(s) + 0.13), y(s, ch(s)) - 0.05, s], [sd * (ch(s) + 0.13), c.coaming, s], [sd * (ch(s) + 0.04), c.coaming, s]], C.deck);
  }
  if (!open) { const w = c.flush ? Math.min(c.well, ch(c.aft) - 0.02) : ch(c.aft); K.sheet(c.aft, [[-w, c.sole], [w, c.sole], [w, y(c.aft, w)], ...range(-1, 1, 0.25).reverse().map((f) => [f * w, y(c.aft, f * w)]), [-w, y(c.aft, w)]], C.deck); }
  { const w = c.flush ? Math.min(c.well, ch(c.fwd) - 0.02) : ch(c.fwd); K.sheet(c.fwd, [[-w, c.sole], [w, c.sole], ...range(-1, 1, 0.25).reverse().map((f) => [f * w, y(c.fwd, f * w)])], C.deck); }
  const rs = range(L.aft + 0.05, L.loa - 0.12, 0.22), rail = D.toeRail ?? 'wood';
  if (rail !== 'none') for (const sd of [-1, 1]) for (const [a, b, f] of [[0.005, 0.005, sd], [0.03, 0.03, -sd]]) K.band(rs.map((s) => [sd * (L.De(s) - a), L.sheer(s) - (f === sd ? 0.02 : 0), s]), rs.map((s) => [sd * (L.De(s) - b), L.sheer(s) + (rail === 'low' ? 0.02 : 0.04), s]), rail === 'wood' ? C.teak : rail === 'alu' ? C.alu : C.deck, { face: [f, 0, 0] });
  if (rail !== 'none') for (const sd of [-1, 1]) { const h = rail === 'low' ? 0.02 : 0.04; K.band(rs.map((s) => [sd * (L.De(s) - 0.005), L.sheer(s) + h, s]), rs.map((s) => [sd * (L.De(s) - 0.03), L.sheer(s) + h, s]), rail === 'wood' ? C.teak : rail === 'alu' ? C.alu : C.deck, UP); }
}
