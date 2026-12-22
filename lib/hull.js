// Hulls: the skin in its paints, the transom and the stem, the joint between hull and deck; and what hangs under them
// (keels, boards and rudders are in foils.js, engines and skin fittings in hullgear.js).
//
// Keys of boat.js read here, all optional:
//   sheerStripe    [drop of its lower edge below the sheer, width] of the cove stripe, or [drop, width, gap, width2] with a second line under it
//                  in colours.stripe2; null for none. Default [0.17, 0.05].
//   stripeEnds     [from, to]: where the cove stripe starts and stops, metres from the stern. Default: just short of both ends.
//   bootTop        width of the boot stripe (0.05). waterline: height of the bottom paint's edge above the water (0.04).
//   bootRise       how much wider the boot stripe is at the bow than amidships, as a share (0.5).
//   transomRadius  the radius between transom and topsides (5% of the transom's depth, at most 0.04).
//   rubRail        what covers the joint of hull and deck: 'alu' (an extrusion with a black insert), 'lip' (the lower lip of an
//                  aluminium toe rail), 'rubber' (a black D section), 'wood', 'moulded' (a rolled flange in the hull's colour),
//                  'trim' (a thin aluminium channel), false. Default: from toeRail and the kind of boat.
//   transomGate    'platform': a bathing platform folded up across an open transom (default on an open transom over 11 m); false.
//   hullPorts      [[from, to, drop of its top below the sheer, height], ...]: fixed windows in the topsides.
//   chute          true, or [t, s]: the mouth of a spinnaker chute in the foredeck.
//   stemHead       false to leave the deck's last 0.1 m, at the stem, to the deck's own code.
//   stemBand       true for a stainless band up the stem (default where sections are 'classic').
//   chine          true for a hard chine: the skin is drawn with the turn of the bilge squared off to a corner where the bottom's and the
//                  side's lines meet, and a crease in its shading there (the lines the physics takes are not changed). The bottom paint
//                  goes up to the chine where the chine is above the water. A number instead, in degrees, leaves the skin's shape alone
//                  and only shades it as an edge where it turns more sharply than that between neighbouring strips. Default off.

import { V, THREE, clamp, mix, range } from './parts.js';
import { loft, foil as lofted, bulb as lead, keel, rudders } from './foils.js';
import { hullGear } from './hullgear.js';

export const foil = lofted, bulb = lead;

/** Heights from a to b at station s, n + 1 of them, closer together where the section turns. */
function spread(L, s, a, b, n) {
  if (b - a < 1e-4) return Array(n + 1).fill(b);
  const M = n * 4, low = a < L.keelLine(s) + 1e-3, ys = Array.from({ length: M + 1 }, (_, i) => a + (b - a) * (low ? (i / M) ** 2.6 : i / M)), m = [0]; let was = null, p = [L.hb(s, a), a];
  for (let i = 1; i <= M; i++) { const q = [L.hb(s, ys[i]), ys[i]], d = Math.hypot(q[0] - p[0], q[1] - p[1]), ang = Math.atan2(q[1] - p[1], q[0] - p[0]); m.push(m[i - 1] + d + (was == null ? 0 : Math.abs(ang - was) * 0.22)); was = ang; p = q; }
  const out = [a]; let i = 1;
  for (let j = 1; j < n; j++) { const want = (m[M] * j) / n; while (m[i] < want) i++; out.push(mix(ys[i - 1], ys[i], (want - m[i - 1]) / Math.max(1e-9, m[i] - m[i - 1]))); }
  return [...out, b];
}

/** A hard chine at s (boat.js `chine`): [t, y] of the corner where the bottom's and the side's lines meet, then [t, y] of a point on the side above it. */
export function chine(L, s) {
  const k = L.keelLine(s), h = L.sheer(s) - k, w = L.hb(s, k + h); let lo = k, hi = k + 0.5 * h;
  for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (L.hb(s, m) < 0.5 * w) lo = m; else hi = m; }
  const y1 = k + 0.45 * h, t1 = L.hb(s, y1), ss = (L.hb(s, k + 0.8 * h) - t1) / (0.35 * h), sb = (lo - k) / Math.max(1e-4, 0.5 * w), yc = (k + sb * (t1 - ss * y1)) / (1 - sb * ss);
  return [t1 + ss * (yc - y1), yc, t1, y1];
}
/** The skin's half-breadth at s and y as it is drawn: the lines' own, or squared off at a hard chine. */
export function half(L, s, y) {
  if (L.D.chine !== true) return L.hb(s, y); const [tc, yc, t1, y1] = chine(L, s), k = L.keelLine(s);
  return y <= yc ? tc * clamp((y - k) / Math.max(1e-5, yc - k), 0, 1) : Math.max(L.hb(s, y), mix(tc, t1, Math.min(1, (y - yc) / (y1 - yc))));
}

/** A section's outline moved in by e along its own normal, less so at the deck: [t, y] from the keel up. */
function inset(P, e) {
  const far = (j, d) => { let i = j; while (P[i + d] && Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 1e-4) i += d; return P[i]; }, top = P.at(-1)[1], h = Math.max(0.01, top - P[0][1]);
  return P.map((p, j) => { const a = far(j, -1), b = far(j, 1), tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1, k = e * clamp((top - p[1]) / (0.12 * h) + 0.3, 0.3, 1); return p[0] < 1e-4 ? [0, p[1] + k] : [Math.max(0, p[0] - (k * ty) / l), p[1] + (k * tx) / l]; });
}

/** Bottom paint, boot stripe, topsides, a cove stripe, the transom and the stem, in one fair surface. notch: [half-width, height] cut out of the transom's middle, down to that height. */
export function hullSkin(K, L, C, { stripe = [0.17, 0.05], notch = null, boot = 0.05, water = 0.04 } = {}) {
  const D = L.D, n = L.loa, small = !!D.dinghy || n < 5, top = L.sheer, depth = top(0) - L.keelLine(0), r = D.transomRadius ?? clamp(0.05 * depth, 0.006, 0.04);
  water = D.waterline ?? water;
  const f = (s) => clamp((s - L.a) / (L.b - L.a), 0, 1), w1 = (s) => water + boot * (1 + (D.bootRise ?? 0.5) * (2 * f(s) - 1) ** 2 * (f(s) > 0.5 ? 1 : 0.5));
  const [sA, sB] = D.stripeEnds ?? [Math.max(r + 0.08, 0.022 * n), n - Math.max(0.22, 0.04 * n)], only = [sA, sB];
  const CH = D.chine === true ? (s) => chine(L, s) : null, nc = 3;      // a hard chine: the bottom in nc strips out to the corner, then a hair's breadth of a strip that parts the shading
  const bands = [...(CH ? [{ top: (s) => CH(s)[1], mat: C.bottom, n: nc }, { top: (s) => CH(s)[1] + 4e-4, mat: C.bottom, n: 1 }] : []), { top: () => water, mat: C.bottom, n: small ? (CH ? 4 : 7) : 10 }, { top: w1, mat: C.boot, n: D.sections === 'pram' ? 4 : 3 }];
  if (stripe) {
    const [d, w0, g, w2] = stripe, w = (s) => w0 * clamp((sB - s) / (5 * w0), 0, 1) ** 0.7;      // it runs out to a point forward
    if (w2) bands.push({ top: (s) => top(s) - d - g - w2, mat: C.hull, n: 7 }, { top: (s) => top(s) - d - g - w2 * (1 - w(s) / w0), mat: C.stripe2, n: 1, only }, { top: (s) => top(s) - d, mat: C.hull, n: 1 }); else bands.push({ top: (s) => top(s) - d, mat: C.hull, n: small ? 5 : 8 });
    bands.push({ top: (s) => top(s) - d + w(s), mat: C.stripe, n: 1, only });
  } else bands.push({ top: (s) => top(s) - 0.05, mat: C.hull, n: small ? 6 : 8 });
  bands.push({ top, mat: C.hull, n: 1 });
  const of = bands.flatMap((b, i) => Array(b.n).fill(i)), N = of.length;
  // the boot stripe has a few strips to its width: under a counter the keel is above the water, and the stripe is then the whole
  // of the bottom's middle, round the turn of the bilge
  const section = (s) => { const ys = [L.keelLine(s)]; for (const b of bands) ys.push(...spread(L, s, ys.at(-1), clamp(b.top(s), ys.at(-1), top(s)), b.n).slice(1)); return ys; };
  const row = (P) => [...P.slice().reverse().map(([t, y, s]) => V(-t, y, s)), ...P.slice(1).map(([t, y, s]) => V(t, y, s))];

  // stations: closer at the stern and in the bow, and one where each line of paint starts or stops
  const step = clamp(n / 46, 0.09, 0.2), end = n - (D.bowWidth ? 0.03 : 0.02), st = [r];
  while (st.at(-1) < end - 0.01) { const s = st.at(-1); st.push(Math.min(end, s + step * (s < 0.07 * n ? 0.4 : s > 0.8 * n ? 0.45 : 1))); }
  const marks = stripe ? [...only] : [];
  for (const line of [() => water, w1]) for (let a = r; a < end - 0.05; a += 0.05) { const g = (q) => L.keelLine(q) - line(q); if (g(a) * g(a + 0.05) < 0) { let lo = a, hi = a + 0.05; for (let i = 0; i < 16; i++) { const m = (lo + hi) / 2; if (g(m) * g(lo) > 0) lo = m; else hi = m; } marks.push(lo); } }
  for (const m of marks) if (m > r + 0.02 && m < end - 0.02) { const i = st.reduce((b, s, j) => (Math.abs(s - m) < Math.abs(st[b] - m) ? j : b), 0); if (i && i < st.length - 1 && Math.abs(st[i] - m) < step * 0.3) st[i] = m; else { st.push(m); st.sort((a, b) => a - b); } }

  // rows of the surface from the stern forward: round the corner of the transom, along the hull, round the stem
  const P = [], at = [], ring = (s, e) => { const ys = section(s), c = CH?.(s), o = ys.map((y, j) => (c && j <= nc ? [(c[0] * j) / nc, mix(ys[0], c[1], j / nc)] : [half(L, s, y), y])); return (e ? inset(o, e) : o).map(([t, y], j) => [t, y, L.lean(s, L.frac(s, ys[j]))]); };
  for (const q of [90, 55, 25]) { const a = (q * Math.PI) / 180, s = r * (1 - Math.sin(a)); P.push(ring(s, r * (1 - Math.cos(a)))); at.push(s); }
  for (const s of st) { P.push(ring(s)); at.push(s); }
  const bow = P.at(-1);
  if (D.bowWidth) { const o = bow.map(([t, y]) => [t, y]); for (const [e, d] of [[0.004, 0.012], [0.014, 0.018]]) { P.push(inset(o, e).map(([t, y]) => [t, y, end + d])); at.push(n); } }
  else for (const [c, d] of [[0.72, 0.7], [0, 1]]) { P.push(bow.map(([t, y, s]) => [t * c, y, s + Math.max(0.004, t) * d])); at.push(n); }
  loft(K, P.map(row), (i, j) => { const b = bands[of[j < N ? N - 1 - j : j - N]]; return b.only && (at[i] < b.only[0] - 1e-6 || at[i + 1] > b.only[1] + 1e-6) ? C.hull : b.mat; }, { weld: true, crease: D.chine === true ? 0 : D.chine });

  // the transom, in the same bands of paint, and a pram's bow
  const face = (O, way, cut) => {
    let j0 = 0;
    for (const [i, b] of bands.entries()) {
      let o = O.slice(j0, j0 + b.n + 1); j0 += b.n; if (o.at(-1)[1] - o[0][1] < 1e-4) continue; const mat = b.only ? C.hull : b.mat, low = cut ? Math.max(cut[1], O[0][1] + 0.02) : 9;
      const whole = (q) => q.length > 1 && K.band(q.map(([t, y, s]) => [-t, y, s]), q, mat, { face: [0, 0, way] }), sides = (q) => { if (q.length > 1) for (const sd of [-1, 1]) K.band(q.map(([t, y, s]) => [sd * Math.min(cut[0], t - 0.01), y, s]), q.map(([t, y, s]) => [sd * t, y, s]), mat, { face: [0, 0, way] }); };
      if (o.at(-1)[1] <= low) { whole(o); continue; }
      const k = o.findIndex((p) => p[1] > low);
      if (k > 0) { const a = o[k - 1], b2 = o[k], g = (low - a[1]) / (b2[1] - a[1]), m = a.map((v, q) => mix(v, b2[q], g)); whole([...o.slice(0, k), m]); o = [m, ...o.slice(k)]; }
      sides(o);
    }
  };
  face(P[0], 1, notch);
  if (D.bowWidth) face(P.at(-1), -1);
  const crown = D.camber ?? 0.04, T = P[0].at(-1);                           // the deck is crowned: fill in under it
  if (crown > 0.005) for (const [a, b] of notch ? [[-1, -notch[0] / T[0]], [notch[0] / T[0], 1]] : [[-1, 1]]) if (b - a > 0.05) { const fs = range(a, b, 0.125); K.band(fs.map((q) => [q * T[0], T[1], T[2]]), fs.map((q) => [q * T[0], T[1] + crown * (1 - q * q) + 0.001, T[2]]), C.hull, { face: [0, 0, 1] }); }

  if (!D.bowWidth && D.stemHead !== false) { const ss = [n - 0.1, n - 0.06, end], w = bow.at(-1)[0]; K.grid([...ss.map((q) => range(-1, 1, 0.25).map((g) => { const t = g * (L.hb(q, top(q)) + 0.003); return V(t, L.deckY(q, t) - 0.002, q); })), range(-1, 1, 0.25).map((g) => V(g * w * 0.5, top(n) + crown * 0.6 * (1 - g * g), end + w * (1 - 0.3 * g * g)))], C.deck, { flip: true }); }      // the deck stops short of the stem: close it
  if (D.chute) { const [t, q] = D.chute === true ? [-Math.min(0.11, L.hb(n - 0.42, top(n - 0.42)) * 0.45), n - 0.42] : D.chute, y = L.deckY(q, t) + 0.006, p = V(t, y, q); K.add(new THREE.TorusGeometry(0.07, 0.011, 6, 18).rotateX(Math.PI / 2).scale(1, 1, 1.35).translate(p.x, p.y, p.z), C.deck); K.add(new THREE.CircleGeometry(0.07, 18).rotateX(-Math.PI / 2).scale(1, 1, 1.35).translate(p.x, p.y + 0.001, p.z), C.black); }
  for (const [a, b, drop, h] of D.hullPorts || []) for (const sd of [-1, 1]) {      // fixed windows let into the topsides, flush
    const e = Math.min(0.05, h / 3), ss = [a, ...range(a + e, b - e, 0.25), b], pt = (q, y) => { const p0 = (u, v) => V(sd * L.hb(u, v), v, L.lean(u, L.frac(u, v))), o = p0(q, y); return o.addScaledVector(p0(q + 0.05, y).sub(p0(q - 0.05, y)).cross(p0(q, y + 0.02).sub(p0(q, y - 0.02))).normalize(), sd * 0.004); };
    K.grid(ss.map((q, i) => { const y1 = top(q) - drop, c = i === 0 || i === ss.length - 1 ? e : 0; return [y1 - h + c, y1 - h / 2, y1 - c].map((y) => pt(q, y)); }), C.darkGlass, { flip: sd < 0 });
  }
  rubRail(K, L, C, D, st);
  if (D.stemBand ?? D.sections === 'classic') { const ss = range(L.b - 0.05, n - 0.02, 0.06); K.grid([-1, 0, 1].map((q) => ss.map((s) => V(q * 0.011, L.keelLine(s) + 0.012 - Math.abs(q) * 0.012, s + 0.004 + (1 - Math.abs(q)) * 0.006))), C.steel, { flip: true }); }
  if ((D.transomGate ?? (notch && n > 11 ? 'platform' : false)) === 'platform' && notch) gate(K, L, C, notch, P[0]);
}

/** A bathing platform folded up across an open transom: a moulded panel on two hinges, teak on what is its top when down. */
function gate(K, L, C, [w, low], O) {
  const s = (y) => { const i = Math.max(1, O.findIndex((p) => p[1] >= y)), a = O[i - 1], b = O[i] || a; return mix(a[2], b[2], clamp((y - a[1]) / Math.max(1e-4, b[1] - a[1]), 0, 1)); }, y1 = O.at(-1)[1] - 0.02, e = 0.035, at = (t, y, d) => [t, y, s(y) - d];
  const ys = range(low - 0.04, y1, (y1 - low + 0.04) / 4), panel = (d, mat, way, g = 0) => K.band(ys.map((y) => at(-w - 0.02 + g, y, d)), ys.map((y) => at(w + 0.02 - g, y, d)), mat, { face: [0, 0, way] });
  panel(e, C.deck, 1); panel(-0.004, C.deck, -1); panel(-0.008, C.teak, -1, 0.07);
  for (const sd of [-1, 1]) K.band(ys.map((y) => at(sd * (w + 0.02), y, e)), ys.map((y) => at(sd * (w + 0.02), y, -0.004)), C.deck, { face: [sd, 0, 0] });
  K.quad([at(-w - 0.02, y1, e), at(w + 0.02, y1, e), at(w + 0.02, y1, -0.004), at(-w - 0.02, y1, -0.004)], C.deck, { face: [0, 1, 0] });
  for (const sd of [-1, 1]) { const t = sd * w * 0.6; K.rod(at(t - 0.05, low - 0.03, e + 0.008), at(t + 0.05, low - 0.03, e + 0.008), 0.012, C.steel, { seg: 6 }); K.box(t - 0.04, t + 0.04, s(y1 - 0.08) - e - 0.012, s(y1 - 0.08) - e, y1 - 0.11, y1 - 0.05, C.steel); }
}

const RAILS = {      // [how far proud of the skin, height from the sheer, material] ..., from the bottom edge up
  alu: [[0, -0.078, 'alu'], [0.012, -0.078, 'alu'], [0.016, -0.072, 'alu'], [0.016, -0.06, 'black'], [0.02, -0.056, 'black'], [0.02, -0.038, 'black'], [0.016, -0.034, 'alu'], [0.016, -0.022, 'alu'], [0.008, -0.014, 'alu'], [0, -0.014]],
  lip: [[0, -0.062, 'alu'], [0.013, -0.062, 'alu'], [0.017, -0.056, 'alu'], [0.017, -0.016, 'alu'], [0.012, -0.01]],
  rubber: [[0, -0.05, 'black'], [0.014, -0.048, 'black'], [0.022, -0.038, 'black'], [0.025, -0.026, 'black'], [0.022, -0.014, 'black'], [0.014, -0.004, 'black'], [0, -0.002]],
  wood: [[0, -0.07, 'teak'], [0.02, -0.068, 'teak'], [0.025, -0.06, 'teak'], [0.025, -0.03, 'teak'], [0.02, -0.022, 'teak'], [0, -0.02]],
  moulded: [[0, -0.03, 'hull'], [0.008, -0.026, 'hull'], [0.013, -0.016, 'hull'], [0.012, -0.004, 'hull'], [0.006, 0.003, 'hull'], [-0.004, 0.004]],
  trim: [[0, -0.02, 'alu'], [0.005, -0.02, 'alu'], [0.007, -0.016, 'alu'], [0.007, 0.004, 'alu'], [0.004, 0.007, 'alu'], [-0.012, 0.007]],
};

/** The joint of hull and deck, covered: one strip from the port quarter round the stem to the starboard quarter, at the skin's own stations ss. */
function rubRail(K, L, C, D, ss) {
  const kind = D.rubRail ?? (D.dinghy ? 'moulded' : D.toeRail === 'alu' ? 'lip' : D.toeRail === 'low' ? 'rubber' : D.toeRail === 'none' ? 'moulded' : D.wood ? 'wood' : 'alu'), F = RAILS[kind]; if (!F) return;
  const n = L.loa, end = n - (D.bowWidth ? 0.03 : 0.02), k = (D.dinghy || n < 5 ? 0.7 : 1), half = (s, dy) => L.hb(s, L.sheer(s) + Math.min(0, dy));
  const path = [];      // [t of the skin, its outward direction in plan (t, s), y of the sheer, s]
  for (const s of ss) path.push([-1, s]);
  if (!D.bowWidth) for (const a of [-60, -30, 0, 30, 60]) path.push([a]); else path.push([-1, end + 0.02, 1], [1, end + 0.02, 1]);
  for (const s of ss.slice().reverse()) path.push([1, s]);
  const pt = ([sd, s, corner], [out, dy]) => {
    if (s == null) { const a = (sd * Math.PI) / 180, w = half(end, dy) + out * k; return V(Math.sin(a) * w, L.sheer(n) + dy * k, end + Math.cos(a) * w); }
    return V(sd * (half(Math.min(s, end), dy) + out * k - (corner ? 0.012 : 0)), L.sheer(Math.min(s, n)) + dy * k, L.lean(Math.min(s, end), 1) + (s > end ? s - end + out * k - 0.02 : 0));
  };
  const mats = [...new Set(F.map((p) => p[2]).filter(Boolean))];
  for (const m of mats) K.grid(path.map((p) => F.map((q) => pt(p, q))), C[m], { flip: true, only: (i, j) => F[j][2] === m });
  for (const p of [path[0], path.at(-1)]) { const c = pt(p, [0, F[0][1] / 2]); K.grid([F.map((q) => pt(p, q)), F.map(() => c)], C[F[0][2]], { flip: p[0] > 0 }); }      // closed at the quarters
}

/** Keel or board, rudder, and what is bolted to the hull under and behind her. */
export function appendages(K, L, C, D) { keel(K, L, C, D); rudders(K, L, C, D); hullGear(K, L, C, D); }
