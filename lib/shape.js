// Hull lines from principal dimensions. No graphics here: the sailing specifications and the physics checks read this too.
//
// Each boat's boat.js gives what is published for her (length, beam, waterline, displacement ...) and a few words about her
// shape. This file turns them into the knots that both the 3D model and the simulator's physics are built from, so the two
// can never disagree.
//
// Boat coordinates, metres: t to starboard, y above the waterline, s forward of the aftmost point of the hull.

export const RHO = 1025;
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const mix = (a, b, f) => a + (b - a) * f;
export const range = (a, b, step) => { const n = Math.max(1, Math.ceil((b - a) / step - 1e-6)); return Array.from({ length: n + 1 }, (_, i) => +(a + ((b - a) * i) / n).toFixed(4)); };
const r3 = (x) => +x.toFixed(3);

/** Smooth curve through [x, y] knots: the same one kit.js and the physics use. */
export function spline(knots) {
  const xs = knots.map((k) => k[0]), ys = knots.map((k) => k[1]), n = xs.length;
  const m = xs.map((_, i) => { const a = Math.max(i - 1, 0), b = Math.min(i + 1, n - 1); return (ys[b] - ys[a]) / (xs[b] - xs[a]); });
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], u = (x - xs[i]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * h * m[i + 1];
  };
}

/**
 * Section shapes, from the stern (0) to the bow (1), as [fraction, n, m]: half-breadth = deck half-breadth x (1 - (1 - v)^n)^(1/m),
 * v being the height from the keel (0) to the deck (1). A bigger n is a firmer bilge, a bigger m a flatter bottom.
 */
const SECTIONS = {
  classic: [[0, 2.2, 1.5], [0.2, 2.6, 1.7], [0.45, 3, 1.8], [0.65, 2.6, 1.55], [0.85, 1.7, 1.15], [1, 1.2, 1]],      // slack bilges, wineglass sections
  cruiser: [[0, 3, 2.1], [0.2, 3.9, 2.35], [0.42, 4.3, 2.4], [0.6, 3.5, 2], [0.8, 2.1, 1.35], [0.9, 1.6, 1.1], [1, 1.25, 1]],
  sport: [[0, 3.2, 2.5], [0.2, 3.6, 2.4], [0.4, 3.4, 2.1], [0.6, 2.8, 1.65], [0.78, 1.8, 1.25], [0.9, 1.4, 1.08], [1, 1.2, 1]],
  wide: [[0, 3.6, 2.7], [0.2, 4.2, 2.7], [0.42, 4.3, 2.5], [0.62, 3.4, 1.9], [0.8, 2.1, 1.3], [0.92, 1.5, 1.05], [1, 1.25, 1]],
  dinghy: [[0, 4, 3.4], [0.33, 3.6, 3], [0.6, 2.8, 2.1], [0.8, 2, 1.45], [0.93, 1.4, 1.1], [1, 1.2, 1]],
  pram: [[0, 6, 7], [0.4, 6, 7], [0.75, 5, 5], [1, 4, 4]],                                                         // a box with hard chines
  board: [[0, 2.6, 3], [0.33, 2.6, 2.8], [0.6, 2.3, 2.1], [0.8, 1.8, 1.5], [0.93, 1.4, 1.1], [1, 1.2, 1]],
  float: [[0, 1.6, 1.15], [0.3, 1.55, 1.1], [0.7, 1.5, 1.05], [1, 1.15, 1]],                                       // the middle hull of a trimaran: narrow at the water, flared above it
};

/** Volume below the water as the physics counts it (hydro.js): 14 stations between the ends of the waterline. */
function volume(H) {
  const k = spline(H.keelLine), d = spline(H.deckHalf), n = spline(H.nS), m = spline(H.mS), N = 14, [a, b] = H.ends, ds = (b - a) / N, V = [0, 0.02, 0.06, 0.12, 0.2, 0.3, 0.45, 0.7, 1];
  let v = 0;
  for (let i = 0; i < N; i++) {
    const s = a + (i + 0.5) * ds, y0 = k(s), pts = V.map((q) => [(d(s) - 0.02) * (1 - (1 - q) ** n(s)) ** (1 / m(s)), y0 + (H.deck - y0) * q]);
    for (let j = 1; j < pts.length; j++) {
      let [b0, h0] = pts[j - 1], [b1, h1] = pts[j]; if (h0 >= 0) break;
      if (h1 > 0) { b1 = b0 + ((b1 - b0) * -h0) / (h1 - h0); h1 = 0; }
      v += (b0 + b1) * (h1 - h0) * ds;
    }
  }
  return v;
}

/** A float or a catamaran's hull seen from above: half-breadths along her, fine forward. */
export const slim = (s0, s1, half, aft = 0.55, at = 0.4) => range(0, 1, 0.1).map((f) => [r3(mix(s0, s1, f)), r3(half * (f < at ? mix(aft, 1, Math.sin((f / at) * Math.PI / 2)) : Math.max(0.03, 1 - ((f - at) / (1 - at)) ** 2.2)))]);

/** All the lines of a single hull. D: see the README, "What boat.js holds". */
export function linesOf(D) {
  const half = (D.hullBeam ?? D.beam) / 2, at = D.widest ?? 0.44, tw = D.transom ?? 0.75, L = D.loa, full = D.bowFull ?? 2.2;
  const deckHalf = [...range(0, 1, 0.1), 0.95, 0.98].sort((a, b) => a - b).map((f) => {
    const h = f <= at ? mix(tw, 1, Math.sin((f / at) * Math.PI / 2) ** 0.95) : 1 - (1 - (D.bowWidth ?? 0)) * ((f - at) / (1 - at)) ** full;
    return [r3(f * L), r3(Math.max(0.03, half * h))];
  });
  const [fA, fM, fB] = D.freeboard, sheerK = [[0, fA], [L * 0.38, fM], [L * 0.7, mix(fM, fB, 0.42)], [L, fB]];
  const a = D.overhang ?? 0.35 * (L - D.lwl), b = a + D.lwl, T = SECTIONS[D.sections || 'cruiser'];
  const nS = T.map(([f, n]) => [r3(f * L), n]), mS = T.map(([f, , m]) => [r3(f * L), m]);
  const deck = D.deckY ?? r3(mix(fA, fB, 0.4) * 0.35 + fM * 0.65);
  const deepest = D.deepest ?? 0.46, stern = D.sternDepth ?? 0;           // sternDepth: how deep the transom goes in, as a share of the deepest section
  const line = (Tc) => {
    const out = [];
    if (a > 0.02) out.push([0, r3(D.counter ?? Math.min(fA * 0.55, a * 0.42))], ...(a > 0.3 ? [[r3(a * 0.5), r3((D.counter ?? Math.min(fA * 0.55, a * 0.42)) * 0.42)]] : []));
    for (const f of [0, 0.08, 0.18, 0.3, 0.42, 0.54, 0.66, 0.78, 0.88, 0.95, 1]) {
      const u = f < deepest ? f / deepest : (1 - f) / (1 - deepest), k = f < deepest ? mix(stern, 1, Math.sin((u * Math.PI) / 2) ** 0.9) : Math.sin((u * Math.PI) / 2) ** (D.forefoot ?? 1.05);
      out.push([r3(a + f * D.lwl), r3(-Tc * k)]);
    }
    const o = L - b;                                                       // up the stem: straight or a little hollowed (spoon bow)
    for (const f of o > 0.12 ? [0.35, 0.7, 1] : [1]) out.push([r3(b + o * f), r3((fB - 0.03) * f ** (D.stem ?? 1.35))]);
    return out;
  };
  const K = D.keel || {}, amas = D.amas ? { x: D.amas.x, half: slim(D.amas.s0, D.amas.s1, D.amas.half, D.amas.aft ?? 0.5), keelLine: D.amas.keelLine, deck: D.amas.deck } : null;
  let afloat = 0; if (amas) { const w = spline(amas.half), k = spline(amas.keelLine), ds = (D.amas.s1 - D.amas.s0) / 10; for (let i = 0; i < 10; i++) { const s = D.amas.s0 + (i + 0.5) * ds, y0 = k(s), h = amas.deck - y0; let p = [0, y0]; for (const v of [0.05, 0.15, 0.3, 0.5, 0.75, 1]) { let q = [w(s) * Math.sqrt(1 - (1 - v) ** 3), y0 + h * v]; if (p[1] >= 0) break; if (q[1] > 0) q = [p[0] + ((q[0] - p[0]) * -p[1]) / (q[1] - p[1]), 0]; afloat += 2 * (p[0] + q[0]) * (q[1] - p[1]) * ds; p = q; } } }
  const target = sailingWeight(D) / RHO - 0.62 * 0.09 * (K.chord || 0.5) ** 2 * Math.max(0, D.draft - 0.5) - afloat;
  let lo = 0.01, hi = 2.5; const hull = (Tc) => ({ keelLine: line(Tc), deckHalf, nS, mS, deck, ends: [r3(a), r3(b)] });
  for (let i = 0; i < 34; i++) { const m = (lo + hi) / 2; if (volume(hull(m)) < target) lo = m; else hi = m; }
  const Tc = (lo + hi) / 2, H = { c: 0, ...hull(Tc), ...(amas ? { amas } : {}) };

  // the transom leans: reverse > 0 slopes it forward at the top (a modern stern), < 0 aft at the top (a traditional one)
  const R = D.reverse ?? 0, Lb = 0.22 * L, keelLine = spline(H.keelLine), Do = spline(deckHalf), sheer = spline(sheerK), n = spline(nS), m = spline(mS);
  const lean = (s, v) => (s < Lb && R ? s + (R > 0 ? R * v : -R * (1 - v)) * (1 - s / Lb) : s);
  const frac = (s, y) => clamp((y - keelLine(s)) / Math.max(1e-3, sheer(s) - keelLine(s)), 0, 1);
  const aft = R > 0 ? R : 0, back = (s) => (s < Lb && R > 0 ? (s - R) / (1 - R / Lb) : s);
  const hb = (s, y) => (Do(s) - 0.02) * (1 - (1 - frac(s, y)) ** n(s)) ** (1 / m(s));
  return {
    D, H, Tc, a, b, loa: L, aft, sheerK, keelLine, sheer, Do, hb, lean, frac,
    lin: (s, y) => Math.max(0.004, hb(s, y) - (D.skin ?? 0.03)),
    De: (s) => Do(clamp(back(s), 0, L)),                                   // half-breadth of the deck at s, the leaning stern allowed for
    deckY: (s, t) => sheer(s) + (D.camber ?? 0.04) * (1 - Math.min(1, (t / Math.max(0.05, Do(s))) ** 2)),
  };
}

export const sailingWeight = (D) => D.weight + (D.extra || 0) + (D.crew ? D.crew.n * D.crew.kg : 0);
