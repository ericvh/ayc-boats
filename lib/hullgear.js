// What is bolted to a hull: the outboard motor on its bracket, the propeller of an inboard engine on its shaft or saildrive,
// skin fittings, a bow eye, a stern light.
//
// Keys of boat.js read here, all optional:
//   drive          'shaft' (a shaft in a strut, the default with an engine of 9 kW or more and no outboard), 'saildrive', false.
//   driveAt        s of the propeller (default: ahead of the rudder; for a saildrive, under the companionway).
//   propBlades     2 or 3 (3). propR: the propeller's radius (2% of the length).
//   skinFittings   false for none; default on a boat with a cabin: seacocks' mushrooms under the head and the galley,
//                  a depth sounder ahead of the keel, cockpit drains and an exhaust in the transom.
//   bowEye         true or its height: a U bolt in the stem for the trailer's winch (default on a keelboat or trimaran
//                  under 8.3 m that has an outboard or a lifting keel).
//   sternLight     false for none (default: on a boat with lifelines). outboard.size: the motor's size, 1 for 8 hp.

import { V, THREE, tube, clamp, mix, range } from './parts.js';
import { loft, blade, bulb, hullAt } from './foils.js';

/** A propeller at p = [t, y, s], its shaft fore and aft. */
export function propeller(K, mat, [t, y, s], r, n = 3) {
  K.rod([t, y, s + r * 0.22], [t, y, s - r * 0.3], r * 0.2, mat, { seg: 10, r2: r * 0.1 });
  for (let b = 0; b < n; b++) {
    const a = (b / n) * Math.PI * 2 + 0.4, P = [[0.16, 0.2, 1.25], [0.45, 0.42, 0.85], [0.78, 0.4, 0.5], [0.96, 0.22, 0.42], [1, 0.02, 0.4]].map(([q, w, ph]) => [-1, -0.5, 0, 0.5, 1].map((u) => { const e = u * w * r * Math.cos(ph), c = q * r * (1 - 0.06 * u * u); return V(t + c * Math.cos(a) - e * Math.sin(a), y + c * Math.sin(a) + e * Math.cos(a), s - u * w * r * Math.sin(ph)); }));
    loft(K, P, mat); if (mat.side !== THREE.DoubleSide) loft(K, P, mat, { flip: true });
  }
}

/** An outboard motor on a lifting bracket: (t, y) where its clamps sit, s the transom. o.L: the hull's lines, to find a leaning transom; o.size. */
export function outboardMotor(K, C, t, y, s, o = {}) {
  const L = o.L, k = o.size ?? L?.D.outboard?.size ?? (L ? clamp(L.loa / 8, 0.72, 1.08) : 1), tr = (h) => (L ? L.lean(0, L.frac(0, h)) : s), a = (dt, dy, ds) => [t + dt * k, y + dy * k, s + ds * k], black = C.black;
  const box = (t0, t1, s0, s1, y0, y1, m, r) => (r ? K.rbox(t + t0 * k, t + t1 * k, s + s0 * k, s + s1 * k, y + y0 * k, y + y1 * k, m, r * k) : K.box(t + t0 * k, t + t1 * k, s + s0 * k, s + s1 * k, y + y0 * k, y + y1 * k, m));
  // the bracket: plates on the transom, four arms, the board the motor clamps to
  for (const sd of [-1, 1]) {
    for (const h of [-0.03, -0.2]) { const q = a(sd * 0.1, h, 0); K.rod([q[0], q[1], tr(q[1]) - 0.004], a(sd * 0.1, h + 0.01, -0.13), 0.011 * k, C.alu, { seg: 6 }); }
    const q0 = a(sd * 0.1, -0.24, 0), q1 = a(sd * 0.1, 0.01, 0); K.box(q0[0] - 0.02 * k, q0[0] + 0.02 * k, Math.min(tr(q0[1]), tr(q1[1])) - 0.006, Math.max(tr(q0[1]), tr(q1[1])) + 0.004, q0[1], q1[1], C.alu);
  }
  box(-0.13, 0.13, -0.165, -0.125, -0.24, 0.02, black, 0.008);
  // clamp bracket with its two screws, the swivel
  box(-0.095, 0.095, -0.215, -0.165, -0.16, 0.05, black, 0.012); box(-0.095, 0.095, -0.215, -0.1, 0.02, 0.05, black, 0.01);
  for (const sd of [-1, 1]) { K.rod(a(sd * 0.06, -0.06, -0.125), a(sd * 0.06, -0.06, -0.07), 0.007 * k, C.steel, { seg: 6 }); K.rod(a(sd * 0.06 - 0.03, -0.06, -0.072), a(sd * 0.06 + 0.03, -0.06, -0.072), 0.005 * k, C.steel, { seg: 5 }); }
  K.rod(a(0, -0.2, -0.245), a(0, 0.1, -0.245), 0.03 * k, black, { seg: 10 });
  // powerhead: a tray and a rounded cowl with a pale band
  const R = [[0.08, 0.085, 0.13, 0], [0.11, 0.115, 0.185, 0], [0.19, 0.128, 0.2, 0], [0.205, 0.132, 0.205, 1], [0.235, 0.132, 0.205, 0], [0.4, 0.126, 0.198, 0], [0.47, 0.11, 0.175, 0], [0.51, 0.07, 0.12, 0], [0.525, 0.002, 0.004, 0]];
  loft(K, R.map(([h, w, l]) => range(0, 1, 1 / 16).map((f) => { const q = f * Math.PI * 2, c = Math.cos(q), d = Math.sin(q), e = (x) => Math.sign(x) * Math.abs(x) ** 0.72; return V(...a(w * e(c), h, -0.37 + l * e(d) * (d > 0 ? 0.92 : 1))); })), (i) => (R[i][3] ? C.alu : black), { weld: true, flip: true });
  box(-0.03, 0.03, -0.18, -0.15, 0.3, 0.33, black, 0.008);      // the starter's handle
  // tiller arm, folded up and forward
  K.rod(a(0.07, 0.2, -0.22), a(0.09, 0.33, 0.06), 0.016 * k, black, { seg: 8 }); K.rod(a(0.09, 0.33, 0.06), a(0.094, 0.36, 0.17), 0.021 * k, black, { seg: 8 });
  // the leg, a plate over the propeller, the gearcase with its skeg
  blade(K, black, [[y + 0.1 * k, s - 0.27 * k, 0.2 * k, 0.42], [y - 0.2 * k, s - 0.28 * k, 0.16 * k, 0.4], [y - 0.52 * k, s - 0.28 * k, 0.15 * k, 0.3]], { t, n: 3, cap: false });
  K.add(new THREE.CylinderGeometry(0.11 * k, 0.11 * k, 0.012 * k, 14).scale(0.62, 1, 1.25).translate(...V(...a(0, -0.42, -0.38)).toArray()), black);
  bulb(K, black, y - 0.53 * k, s - 0.5 * k, s - 0.2 * k, 0.045 * k, 1, t);
  blade(K, black, [[y - 0.56 * k, s - 0.29 * k, 0.15 * k, 0.1], [y - 0.68 * k, s - 0.36 * k, 0.07 * k, 0.1]], { t, n: 2, cap: false, foot: 0.004 });
  propeller(K, C.alu, a(0, -0.53, -0.53), 0.1 * k, 3);
}

/** The outward normal of the skin at (s, y) on the side sd, and the point. */
function onSkin(L, sd, s, y) {
  const p = (a, b) => V(sd * L.hb(a, b), b, a), o = p(s, y), n = p(s + 0.05, y).sub(p(s - 0.05, y)).cross(p(s, y + 0.02).sub(p(s, y - 0.02))).normalize().multiplyScalar(-sd);
  return [o, n];
}
/** A round fitting let into the skin there: a flange of radius r standing h proud, a dark hole in it. */
function fitting(K, C, L, sd, s, y, r, mat, h = 0.005) {
  const [o, n] = onSkin(L, sd, s, y), q = (d) => { const v = o.clone().addScaledVector(n, d); return [v.x, v.y, -v.z]; };
  K.rod(q(-0.01), q(h), r, mat, { seg: 12, r2: r * 0.88 }); K.rod(q(h - 0.002), q(h + 0.0015), r * 0.6, C.black, { seg: 10 });
}

export function hullGear(K, L, C, D) {
  const n = L.loa, r = D.rudder, wl = D.waterline ?? 0.04, B = D.cabin, c = D.cockpit, tr = (y) => L.lean(0, L.frac(0, y)), kw = D.engine?.kw ?? 0;
  const drive = D.drive ?? (kw >= 9 && !D.outboard && !D.amas ? 'shaft' : false), R = D.propR ?? clamp(0.02 * n, 0.15, 0.24), metal = C.bronze;
  if (drive === 'shaft') {      // the shaft comes out of the hull ahead of the rudder, in a strut just before the propeller
    const sp = D.driveAt ?? r.s + r.chord * (r.skeg ? 1.1 : 0.6) + 0.3, yp = L.keelLine(sp) - R - 0.06, slope = 0.17; let se = sp + 0.3; while (se < n * 0.6 && yp + slope * (se - sp) < L.keelLine(se) + 0.02) se += 0.05;
    K.rod([0, yp - slope * 0.06, sp - 0.06], [0, yp + slope * (se - sp), se], 0.016, C.steel, { seg: 8 }); propeller(K, metal, [0, yp - slope * 0.12, sp - 0.12], R, D.propBlades ?? 3);
    const sb = sp + 0.1, yb = yp + slope * 0.1; K.rod([0, yb - slope * 0.07, sb - 0.07], [0, yb + slope * 0.07, sb + 0.07], 0.03, metal, { seg: 10 }); blade(K, metal, [[0, sb + 0.1, 0.13, 0.16], [yb, sb + 0.05, 0.1, 0.16]], { hull: L.keelLine, fillet: 0.012, n: 2 });
    K.rod([0, yp - slope * 0.01, sp - 0.01], [0, yp + slope * 0.03, sp + 0.03], 0.03, C.alu, { seg: 10, r2: 0.022 });      // an anode on the shaft
    bulb(K, C.bottom, yp + slope * (se - sp) - 0.01, se - 0.22, se + 0.18, 0.045, 0.9);      // the fairing where it leaves the hull
  }
  if (drive === 'saildrive') {
    const s = D.driveAt ?? c.fwd - 0.35, y0 = L.keelLine(s), y1 = y0 - 0.42;
    blade(K, C.bottom, [[0, s + 0.13, 0.26, 0.2], [y1 + 0.06, s + 0.1, 0.2, 0.2]], { hull: L.keelLine, fillet: 0.02, n: 3 }); bulb(K, C.bottom, y1, s - 0.2, s + 0.2, 0.055, 1);
    K.rod([0, y1, s - 0.2], [0, y1, s - 0.16], 0.05, C.alu, { seg: 12 }); propeller(K, metal, [0, y1, s - 0.26], R, D.propBlades ?? 3);
  }
  if (D.skinFittings ?? (!!D.trunk && !D.dinghy)) {
    const big = B && B.type !== 'cuddy', under = (s, t, rr = 0.024) => { const y = hullAt(L, s, Math.abs(t)); if (y < -0.03) fitting(K, C, L, Math.sign(t), s, y, rr, metal); }, ty = Math.max(L.keelLine(0) + 0.07, wl + 0.07), w = L.hb(0, ty);
    if (big) { const g = B.galley === 'starboard' ? 1 : -1; under(mix(c.fwd, B.galleyTo ?? c.fwd + 1.2, 0.6), g * 0.3, 0.02); if (B.fore) { under(mix(B.main, B.fore, 0.4), -g * 0.34); under(mix(B.main, B.fore, 0.75), -g * 0.26, 0.02); } if (drive) under(c.fwd + 0.25, g * 0.22, 0.02); }
    if (big || drive) { const le = (D.keel.le ?? D.keel.centre + D.keel.chord * 0.55) + 0.45; bulb(K, C.bottom, hullAt(L, le, 0.16) - 0.004, le - 0.07, le + 0.09, 0.034, 0.5, 0.16); }      // the depth sounder's fairing
    const hole = (t, y, rr, mat) => { K.rod([t, y, tr(y) + 0.01], [t, y, tr(y) - 0.006], rr, mat, { seg: 12 }); K.rod([t, y, tr(y) - 0.005], [t, y, tr(y) - 0.0075], rr * 0.68, C.black, { seg: 10 }); };
    if (!c.open && !c.flush && c.sole - 0.08 > ty && w > 0.3) for (const sd of [-1, 1]) hole(sd * Math.min(0.3, w - 0.12), Math.max(ty, Math.min(c.sole - 0.1, wl + 0.2)), 0.024, C.steel);      // cockpit drains
    if (drive && w > 0.3) hole(-Math.min(w - 0.1, w * 0.62), ty + 0.03, 0.03, C.steel);      // the exhaust
    if (big) fitting(K, C, L, 1, Math.max(0.5, c.aft + 0.25), L.sheer(0.6) - 0.26, 0.016, C.steel, 0.004);      // the bilge pump's outlet
  }
  const eye = D.bowEye ?? (!D.dinghy && n < 8.3 && (!!D.outboard || D.keel.kind === 'board' || D.keel.type === 'swing'));
  if (eye) { const y = eye === true ? L.sheer(n) * 0.5 : eye; let a = L.b - 0.3, b = n; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (L.keelLine(m) < y) a = m; else b = m; } tube(K, C.steel, [[0, y + 0.028, a - 0.01], [0, y + 0.028, a + 0.03], [0, y, a + 0.05], [0, y - 0.028, a + 0.03], [0, y - 0.028, a - 0.012]], 0.006, 6); }
  if (D.sternLight ?? (D.lifelines !== false && !D.dinghy)) { const t = r.hung || c.open ? Math.min(0.45, L.hb(0, L.sheer(0) - 0.1) * 0.5) : 0, y = L.sheer(0) - 0.09, s = tr(y); K.box(t - 0.02, t + 0.02, s - 0.03, s, y - 0.004, y, C.steel); K.rod([t, y, s - 0.018], [t, y + 0.03, s - 0.018], 0.014, C.black, { seg: 8 }); K.rod([t, y + 0.03, s - 0.018], [t, y + 0.05, s - 0.018], 0.014, C.steel, { seg: 8, r2: 0.01 }); }
}
