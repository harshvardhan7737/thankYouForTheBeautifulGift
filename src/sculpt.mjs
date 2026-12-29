// Signed distance functions, color functions, and skeleton bone weights shared by model builder and app.

export function clamp(x, a, b) {
  return x < a ? a : x > b ? b : x;
}

export function mix(a, b, t) {
  return a + (b - a) * t;
}

export function mix3(a, b, t) {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}

export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function smin(a, b, k) {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
  return mix(b, a, h) - k * h * (1 - h);
}

export function smax(a, b, k) {
  return -smin(-a, -b, k);
}

export function sdSphere(x, y, z, cx, cy, cz, r) {
  return Math.hypot(x - cx, y - cy, z - cz) - r;
}

export function sdEllipsoid(x, y, z, cx, cy, cz, rx, ry, rz) {
  const px = (x - cx) / rx;
  const py = (y - cy) / ry;
  const pz = (z - cz) / rz;
  const k0 = Math.hypot(px, py, pz);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const k1 = Math.hypot(px / rx, py / ry, pz / rz);
  return (k0 * (k0 - 1)) / Math.max(k1, 1e-6);
}

export function sdCapsule(x, y, z, ax, ay, az, bx, by, bz, r) {
  const pax = x - ax, pay = y - ay, paz = z - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const h = baDot > 1e-8 ? clamp((pax * bax + pay * bay + paz * baz) / baDot, 0, 1) : 0;
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
}

export function sdTaperedCapsule(x, y, z, ax, ay, az, bx, by, bz, ra, rb) {
  const pax = x - ax, pay = y - ay, paz = z - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const h = baDot > 1e-8 ? clamp((pax * bax + pay * bay + paz * baz) / baDot, 0, 1) : 0;
  const r = mix(ra, rb, h);
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
}

export function sdRoundConeY(x, y, z, y0, r0, y1, r1) {
  return sdTaperedCapsule(x, y, z, 0, y0, 0, 0, y1, 0, r0, r1);
}

export function sdTorusY(x, y, z, cx, cy, cz, R, r) {
  const qx = Math.hypot(x - cx, z - cz) - R;
  return Math.hypot(qx, y - cy) - r;
}

function distToSegmentSq(x, y, z, ax, ay, az, bx, by, bz) {
  const pax = x - ax, pay = y - ay, paz = z - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const h = baDot > 1e-8 ? clamp((pax * bax + pay * bay + paz * baz) / baDot, 0, 1) : 0;
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  return dx * dx + dy * dy + dz * dz;
}

// ---------- PALETTE (Stuart Little cozy storybook palette) ----------
const PJ_TOP_TINT = [1.0, 1.0, 1.0];
const PJ_BOT_TINT = [0.95, 0.97, 1.0];
const CREAM = [0.98, 0.96, 0.91];
const SLIPPER_PINK = [0.84, 0.27, 0.34]; // Classic cherry-red plush slippers
const SLIPPER_SOLE = [0.68, 0.19, 0.26];
const SKIN = [0xd8 / 255, 0xaa / 255, 0x97 / 255];
const CAP_RED = [0.82, 0.15, 0.21];
const HAIR_DARK = [0.10, 0.09, 0.12];

// ---------- RIGGED CONTINUOUS CHARACTER BODY (A-Pose SkinnedMesh) ----------
// Local coordinates relative to HIP_STAND_Y = 0.55 (so floor sits at y = -0.577)
export const BODY_BONES = [
  { name: 'Hips',      parent: -1, pos: [0, 0.0, 0] },
  { name: 'Spine',     parent: 0,  pos: [0, 0.14, 0] },
  { name: 'Chest',     parent: 1,  pos: [0, 0.18, 0] },
  { name: 'Neck',      parent: 2,  pos: [0, 0.18, 0] },
  // Left Arm (screen right +x) -> total world reach ~0.48
  { name: 'ShoulderL', parent: 2,  pos: [0.10, 0.10, 0] },
  { name: 'UpperArmL', parent: 4,  pos: [0.10, -0.01, 0] },
  { name: 'ForeArmL',  parent: 5,  pos: [0.21, -0.14, 0.015] },
  { name: 'HandL',     parent: 6,  pos: [0.18, -0.13, 0.015] },
  // Right Arm (screen left -x)
  { name: 'ShoulderR', parent: 2,  pos: [-0.10, 0.10, 0] },
  { name: 'UpperArmR', parent: 8,  pos: [-0.10, -0.01, 0] },
  { name: 'ForeArmR',  parent: 9,  pos: [-0.21, -0.14, 0.015] },
  { name: 'HandR',     parent: 10, pos: [-0.18, -0.13, 0.015] },
  // Left Leg (+x)
  { name: 'ThighL',    parent: 0,  pos: [0.112, -0.02, 0] },
  { name: 'ShinL',     parent: 12, pos: [0, -0.25, 0.006] },
  { name: 'FootL',     parent: 13, pos: [0, -0.24, 0] },
  // Right Leg (-x)
  { name: 'ThighR',    parent: 0,  pos: [-0.112, -0.02, 0] },
  { name: 'ShinR',     parent: 15, pos: [0, -0.25, 0.006] },
  { name: 'FootR',     parent: 16, pos: [0, -0.24, 0] },
];

export function bodySDF(x, y, z) {
  // Athletic balanced male Pixar pyjama silhouette (broad shoulders, trim waist, confident stance)
  const hips = sdEllipsoid(x, y, z, 0, 0.015, 0, 0.160, 0.115, 0.128);
  const belly = sdEllipsoid(x, y, z, 0, 0.14, 0.010, 0.168, 0.155, 0.136);
  const chest = sdEllipsoid(x, y, z, 0, 0.315, 0.004, 0.204, 0.168, 0.144);
  const shldr = sdCapsule(x, y, z, -0.204, 0.415, 0, 0.204, 0.415, 0, 0.074);
  const neck = sdRoundConeY(x, y, z, 0.425, 0.088, 0.54, 0.062);
  const collar = sdTorusY(x, y, z, 0, 0.456, 0, 0.094, 0.022);
  const hem = sdTorusY(x, y, z, 0, -0.012, 0, 0.176, 0.022);

  let d = smin(hips, belly, 0.055);
  d = smin(d, chest, 0.075);
  d = smin(d, shldr, 0.06);
  d = smin(d, neck, 0.036);
  d = smin(d, collar, 0.012);
  d = smin(d, hem, 0.016);

  // Arms in gentle A-pose (~34 deg outward/down so joints never bridge)
  for (const s of [-1, 1]) {
    const up = sdTaperedCapsule(x, y, z, s * 0.19, 0.41, 0, s * 0.41, 0.27, 0.015, 0.068, 0.056);
    const fore = sdTaperedCapsule(x, y, z, s * 0.41, 0.27, 0.015, s * 0.585, 0.142, 0.03, 0.056, 0.044);
    const cuff = sdTorusY(
      (x - s * 0.568) * 0.78 + (y - 0.155) * (s * 0.62),
      -(x - s * 0.568) * (s * 0.62) + (y - 0.155) * 0.78,
      z - 0.028,
      0, 0, 0, 0.046, 0.015
    );
    d = smin(d, up, 0.042);
    d = smin(d, fore, 0.03);
    d = smin(d, cuff, 0.01);
  }

  // Grounded shoulder-width legs + trouser cuffs + plush rounded slippers
  for (const s of [-1, 1]) {
    const lx = s * 0.122;
    const thigh = sdTaperedCapsule(x, y, z, lx, -0.01, 0, lx, -0.27, 0.006, 0.088, 0.072);
    const shin = sdTaperedCapsule(x, y, z, lx, -0.27, 0.006, lx, -0.495, 0.006, 0.072, 0.056);
    const legCuff = sdTorusY(x - lx, y + 0.486, z - 0.006, 0, 0, 0, 0.058, 0.017);

    // Slipper base (grounded at y = -0.576)
    const slip = sdTaperedCapsule(x, y, z, lx, -0.532, -0.02, lx, -0.532, 0.105, 0.056, 0.064);
    const slipFlat = smax(slip, -(y + 0.576), 0.012);
    const puff = sdSphere(x, y, z, lx, -0.494, 0.112, 0.026);

    d = smin(d, thigh, 0.038);
    d = smin(d, shin, 0.024);
    d = smin(d, legCuff, 0.01);
    d = smin(d, slipFlat, 0.012);
    d = smin(d, puff, 0.008);
  }

  return d;
}

export function bodyColor(x, y, z) {
  // Slippers (pink plush) + white bobble puff
  if (y < -0.502) {
    if (z > 0.088 && y > -0.518) return CREAM;
    return y < -0.556 ? SLIPPER_SOLE : SLIPPER_PINK;
  }
  // Strict neck ring collar (only around neck cylinder r < 0.128 so shoulder tops stay sage-teal!)
  const neckR = Math.hypot(x, z);
  if (neckR < 0.128 && y > 0.436 && y < 0.476) return CREAM;
  if (neckR < 0.115 && y >= 0.476) return SKIN;
  // Crisp trouser ankle cuffs & rolled wrist cuffs
  if (y > -0.502 && y < -0.468) return CREAM;
  if (Math.hypot(Math.abs(x) - 0.576, y - 0.148) < 0.056 && Math.abs(x) > 0.528) return CREAM;
  // Trouser shade below shirt hem
  if (y < -0.022) return PJ_BOT_TINT;
  return PJ_TOP_TINT;
}

export function bodyUV(x, y, z) {
  // Cylindrical UVs on torso/hips & along limbs so pyjama starry knit pattern wraps smoothly without stretching
  if (Math.abs(x) > 0.215 && y > 0.06 && y < 0.48) {
    // Along arm axis
    const u = Math.hypot(Math.abs(x) - 0.19, y - 0.41) * 2.1;
    const v = Math.atan2(z, y - 0.28) / (Math.PI * 2) + 0.5;
    return [u, v * 1.4];
  }
  if (y < -0.02) {
    const lx = x >= 0 ? 0.122 : -0.122;
    return [(Math.atan2(x - lx, z) / (Math.PI * 2)) * 1.6 + 0.5, y * 1.8];
  }
  return [(Math.atan2(x, z) / (Math.PI * 2)) * 2.0 + 0.5, y * 2.0];
}

export function bodySkinWeights(x, y, z) {
  // Compute smooth, side-isolated capsule weights across BODY_BONES (18 bones)
  const w = new Float32Array(BODY_BONES.length);
  const addW = (boneIdx, d2, sigma) => {
    w[boneIdx] += Math.exp(-d2 / (sigma * sigma));
  };

  // Torso core chain: Hips(0), Spine(1), Chest(2), Neck(3)
  if (y > -0.12 && Math.abs(x) < 0.24) {
    addW(0, distToSegmentSq(x, y, z, 0, -0.03, 0, 0, 0.08, 0), 0.115);
    addW(1, distToSegmentSq(x, y, z, 0, 0.09, 0, 0, 0.24, 0), 0.115);
    addW(2, distToSegmentSq(x, y, z, 0, 0.25, 0, 0, 0.43, 0), 0.125);
    if (y > 0.42) {
      addW(3, distToSegmentSq(x, y, z, 0, 0.46, 0, 0, 0.56, 0), 0.065);
    }
  }

  // Arms (+x Left: bones 4..7, -x Right: bones 8..11)
  if (y > 0.05 && Math.abs(x) > 0.14) {
    const isL = x >= 0;
    const s = isL ? 1 : -1;
    const base = isL ? 4 : 8;
    addW(base + 0, distToSegmentSq(x, y, z, s * 0.11, 0.41, 0, s * 0.20, 0.41, 0), 0.065);
    addW(base + 1, distToSegmentSq(x, y, z, s * 0.20, 0.41, 0, s * 0.41, 0.27, 0.015), 0.070);
    addW(base + 2, distToSegmentSq(x, y, z, s * 0.41, 0.27, 0.015, s * 0.585, 0.142, 0.03), 0.062);
    if (Math.abs(x) > 0.54) {
      addW(base + 3, distToSegmentSq(x, y, z, s * 0.565, 0.155, 0.03, s * 0.62, 0.12, 0.03), 0.045);
    }
  }

  // Legs (+x Left: bones 12..14, -x Right: bones 15..17), side-isolated below pelvis!
  if (y < 0.05) {
    if (y > -0.05) {
      addW(0, distToSegmentSq(x, y, z, -0.05, 0.0, 0, 0.05, 0.0, 0), 0.085);
    }
    const sides = x >= 0.004 ? [1] : x <= -0.004 ? [-1] : [-1, 1];
    for (const s of sides) {
      const base = s > 0 ? 12 : 15;
      const lx = s * 0.122;
      addW(base + 0, distToSegmentSq(x, y, z, lx, -0.02, 0, lx, -0.265, 0.006), 0.085);
      addW(base + 1, distToSegmentSq(x, y, z, lx, -0.27, 0.006, lx, -0.495, 0.006), 0.075);
      addW(base + 2, distToSegmentSq(x, y, z, lx, -0.505, -0.02, lx, -0.54, 0.12), 0.068);
    }
  }

  return pickTop4(w);
}

function pickTop4(weights) {
  const pairs = [];
  for (let i = 0; i < weights.length; i++) {
    if (weights[i] > 1e-6) pairs.push([i, weights[i]]);
  }
  pairs.sort((a, b) => b[1] - a[1]);
  const top = pairs.slice(0, 4);
  let sum = top.reduce((acc, p) => acc + p[1], 0);
  if (sum <= 1e-7) return { indices: [0, 0, 0, 0], weights: [1, 0, 0, 0] };
  const indices = [0, 0, 0, 0];
  const outW = [0, 0, 0, 0];
  for (let i = 0; i < top.length; i++) {
    indices[i] = top[i][0];
    outW[i] = top[i][1] / sum;
  }
  return { indices, weights: outW };
}

// ---------- RIGGED NIGHT CAP (3-bone floppy spring tail!) ----------
export const CAP_BONES = [
  { name: 'CapBase', parent: -1, pos: [0, 0.08, -0.01] },
  { name: 'CapMid',  parent: 0,  pos: [-0.14, 0.28, -0.05] },
  { name: 'CapTip',  parent: 1,  pos: [-0.23, -0.10, -0.08] },
];

const CAP_TAIL_PTS = [
  [0.0, 0.27, 0.0, 0.22],
  [-0.08, 0.37, -0.04, 0.145],
  [-0.21, 0.405, -0.09, 0.095],
  [-0.33, 0.34, -0.13, 0.064],
  [-0.415, 0.22, -0.14, 0.044],
];

function capRedSDF(x, y, z) {
  const dome = sdEllipsoid(x, y, z, 0, 0.08, -0.01, 0.315, 0.30, 0.295);
  let tail = 9;
  for (let i = 0; i < CAP_TAIL_PTS.length - 1; i++) {
    const a = CAP_TAIL_PTS[i];
    const b = CAP_TAIL_PTS[i + 1];
    tail = smin(tail, sdTaperedCapsule(x, y, z, a[0], a[1], a[2], b[0], b[1], b[2], a[3], b[3]), 0.05);
  }
  let d = smin(dome, tail, 0.06);
  const cut = -(y - 0.06 + z * 0.16);
  d = smax(d, cut, 0.02);
  return d;
}

function capRimSDF(x, y, z) {
  const ty = y - 0.075 + z * 0.16;
  const base = sdTorusY(x, ty, z, 0, 0, -0.01, 0.275, 0.052);
  const bump = 0.008 * Math.sin(Math.atan2(z, x) * 14) * Math.sin(y * 35);
  return base + bump;
}

function capPomSDF(x, y, z) {
  const d = sdSphere(x, y, z, -0.43, 0.185, -0.14, 0.074);
  const bump = 0.006 * (Math.sin(x * 75) + Math.sin(y * 75) + Math.sin(z * 75)) / 3;
  return d + bump;
}

export function capSDF(x, y, z) {
  return Math.min(capRedSDF(x, y, z), Math.min(capRimSDF(x, y, z), capPomSDF(x, y, z)));
}

export function capColor(x, y, z) {
  const dRim = capRimSDF(x, y, z);
  const dPom = capPomSDF(x, y, z);
  const dRed = capRedSDF(x, y, z);
  if (dRim <= dRed + 0.006 || dPom <= dRed + 0.006) return CREAM;
  return CAP_RED;
}

export function capSkinWeights(x, y, z) {
  const w = new Float32Array(3);
  // Keep brim & lower dome anchored tightly on CapBase(0)
  const dBase = distToSegmentSq(x, y, z, -0.04, 0.12, 0.0, 0.12, 0.12, 0.0);
  const dMid = distToSegmentSq(x, y, z, -0.04, 0.28, -0.03, -0.24, 0.39, -0.10);
  const dTip = distToSegmentSq(x, y, z, -0.28, 0.35, -0.11, -0.45, 0.18, -0.14);
  w[0] = Math.exp(-dBase / (0.22 * 0.22)) + (y < 0.18 && x > -0.22 ? 2.5 : 0);
  w[1] = Math.exp(-dMid / (0.14 * 0.14));
  w[2] = Math.exp(-dTip / (0.12 * 0.12)) + (x < -0.32 ? 2.0 : 0);
  return pickTop4(w);
}

// ---------- 3D HEAD SHELL (tight dark back-crown depth only — zero protruding skin edge or double face!) ----------
export function headShellSDF(x, y, z) {
  const skull = sdEllipsoid(x, y, z, 0, 0.04, -0.185, 0.142, 0.175, 0.135);
  const hairCrown = sdEllipsoid(x, y, z, 0, 0.135, -0.172, 0.154, 0.120, 0.142);
  let d = smin(skull, hairCrown, 0.036);
  // Strictly behind the convex face relief (z <= -0.045)
  d = smax(d, z - (-0.045), 0.012);
  return d;
}

export function headShellColor() {
  return HAIR_DARK;
}

// ---------- HAND (soft palm & tapered fingers) ----------
export function handSDF(x, y, z) {
  const wrist = sdTaperedCapsule(x, y, z, 0, -0.032, 0, 0, 0.012, 0, 0.032, 0.037);
  const palm = sdEllipsoid(x, y, z, 0, 0.048, 0, 0.047, 0.050, 0.024);
  const f0 = sdTaperedCapsule(x, y, z, -0.034, 0.078, 0, -0.038, 0.125, 0.003, 0.0125, 0.0095);
  const f1 = sdTaperedCapsule(x, y, z, -0.012, 0.084, 0, -0.013, 0.138, 0.002, 0.0135, 0.0102);
  const f2 = sdTaperedCapsule(x, y, z, 0.011, 0.086, 0, 0.011, 0.144, 0.002, 0.014, 0.0105);
  const f3 = sdTaperedCapsule(x, y, z, 0.032, 0.082, 0, 0.034, 0.135, 0.003, 0.0135, 0.0102);
  const thumb = sdTaperedCapsule(x, y, z, 0.034, 0.036, 0.008, 0.076, 0.078, 0.018, 0.018, 0.012);

  let d = smin(wrist, palm, 0.018);
  d = smin(d, f0, 0.01);
  d = smin(d, f1, 0.01);
  d = smin(d, f2, 0.01);
  d = smin(d, f3, 0.01);
  d = smin(d, thumb, 0.015);
  return d;
}

export function handColor() {
  return SKIN;
}

// ---------- CAT BODY + SEPARATE SWISHING TAIL ----------
const CAT_GINGER = [0.91, 0.53, 0.23];
const CAT_STRIPE = [0.64, 0.30, 0.10];
const CAT_CREAM = [0.97, 0.90, 0.78];
const CAT_PINK = [0.95, 0.62, 0.66];

export function catBodySDF(x, y, z) {
  const main = sdEllipsoid(x, y, z, -0.02, 0.095, -0.01, 0.185, 0.105, 0.132);
  const chest = sdEllipsoid(x, y, z, 0.11, 0.115, 0.01, 0.105, 0.10, 0.102);
  const haunchL = sdEllipsoid(x, y, z, -0.10, 0.075, 0.085, 0.09, 0.072, 0.068);
  const haunchR = sdEllipsoid(x, y, z, -0.10, 0.075, -0.09, 0.09, 0.072, 0.068);
  let d = smin(main, chest, 0.06);
  d = smin(d, haunchL, 0.04);
  d = smin(d, haunchR, 0.04);
  d = smax(d, -y, 0.022);
  return d;
}

export function catBodyColor(x, y, z) {
  if (x > 0.11 && y < 0.16 && Math.abs(z) < 0.085) return CAT_CREAM;
  const s = Math.sin(x * 36 + Math.sin(z * 12) * 0.6);
  const t = smoothstep(0.35, 0.72, s) * smoothstep(0.05, 0.13, y);
  return mix3(CAT_GINGER, CAT_STRIPE, t);
}

export function catTailSDF(x, y, z) {
  // Tail rooted at (0, 0, 0), curling smoothly forward & up
  const t1 = sdTaperedCapsule(x, y, z, 0, 0, 0, -0.02, 0.01, 0.12, 0.036, 0.032);
  const t2 = sdTaperedCapsule(x, y, z, -0.02, 0.01, 0.12, 0.12, 0.035, 0.16, 0.032, 0.028);
  const t3 = sdTaperedCapsule(x, y, z, 0.12, 0.035, 0.16, 0.22, 0.09, 0.11, 0.028, 0.022);
  let d = smin(t1, t2, 0.025);
  d = smin(d, t3, 0.025);
  return d;
}

export function catTailColor(x, y, z) {
  if (x > 0.17) return CAT_CREAM;
  const t = smoothstep(0.28, 0.7, Math.sin((x + z) * 44));
  return mix3(CAT_GINGER, CAT_STRIPE, t);
}

// ---------- CAT HEAD ----------
function catEarOuter(x, y, z, sign) {
  return sdTaperedCapsule(x, y, z, sign * 0.072, 0.06, -0.012, sign * 0.102, 0.148, -0.012, 0.042, 0.012);
}

function catEarInner(x, y, z, sign) {
  return sdTaperedCapsule(x, y, z, sign * 0.074, 0.068, 0.018, sign * 0.097, 0.136, 0.015, 0.022, 0.007);
}

export function catHeadSDF(x, y, z) {
  const cranium = sdEllipsoid(x, y, z, 0, 0.01, 0, 0.112, 0.098, 0.102);
  const cheekL = sdEllipsoid(x, y, z, -0.058, -0.022, 0.032, 0.060, 0.048, 0.055);
  const cheekR = sdEllipsoid(x, y, z, 0.058, -0.022, 0.032, 0.060, 0.048, 0.055);
  const muzzle = sdEllipsoid(x, y, z, 0, -0.030, 0.082, 0.046, 0.034, 0.034);
  const earL = catEarOuter(x, y, z, -1);
  const earR = catEarOuter(x, y, z, 1);

  let d = smin(cranium, cheekL, 0.025);
  d = smin(d, cheekR, 0.025);
  d = smin(d, muzzle, 0.02);
  d = smin(d, earL, 0.02);
  d = smin(d, earR, 0.02);
  d = smax(d, -catEarInner(x, y, z, -1), 0.008);
  d = smax(d, -catEarInner(x, y, z, 1), 0.008);
  return d;
}

export function catHeadColor(x, y, z) {
  const inL = catEarInner(x, y, z, -1);
  const inR = catEarInner(x, y, z, 1);
  if (Math.min(inL, inR) < 0.012 && y > 0.062 && z > -0.005) return CAT_PINK;
  if (y < -0.008 && z > 0.052 && Math.abs(x) < 0.065) return CAT_CREAM;
  const stripe = smoothstep(0.45, 0.8, Math.sin(x * 65)) * smoothstep(0.025, 0.075, y) * smoothstep(0.0, 0.08, z);
  return mix3(CAT_GINGER, CAT_STRIPE, stripe);
}

export const MESH_SPECS = [
  {
    name: 'body',
    sdf: bodySDF,
    color: bodyColor,
    uv: bodyUV,
    skin: bodySkinWeights,
    bones: BODY_BONES,
    step: 0.0145,
    min: [-0.68, -0.62, -0.22],
    max: [0.68, 0.60, 0.22],
    smoothIters: 3,
  },
  {
    name: 'cap',
    sdf: capSDF,
    color: capColor,
    skin: capSkinWeights,
    bones: CAP_BONES,
    step: 0.014,
    min: [-0.55, 0, -0.43],
    max: [0.37, 0.56, 0.3],
    smoothIters: 2,
  },
  {
    name: 'headShell',
    sdf: headShellSDF,
    color: headShellColor,
    step: 0.015,
    min: [-0.28, -0.35, -0.38],
    max: [0.28, 0.42, 0.06],
    smoothIters: 2,
  },
  {
    name: 'hand',
    sdf: handSDF,
    color: handColor,
    step: 0.0068,
    min: [-0.08, -0.05, -0.05],
    max: [0.11, 0.17, 0.05],
    smoothIters: 2,
  },
  {
    name: 'catBody',
    sdf: catBodySDF,
    color: catBodyColor,
    step: 0.014,
    min: [-0.24, -0.02, -0.18],
    max: [0.28, 0.26, 0.18],
    smoothIters: 2,
  },
  {
    name: 'catHead',
    sdf: catHeadSDF,
    color: catHeadColor,
    step: 0.01,
    min: [-0.15, -0.13, -0.13],
    max: [0.15, 0.18, 0.14],
    smoothIters: 2,
  },
  {
    name: 'catTail',
    sdf: catTailSDF,
    color: catTailColor,
    step: 0.011,
    min: [-0.08, -0.06, -0.06],
    max: [0.28, 0.15, 0.24],
    smoothIters: 2,
  },
];
