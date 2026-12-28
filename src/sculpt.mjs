// Signed distance functions and color functions shared by model builder and app.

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

// ---------- TORSO (pyjama top) ----------
const PYJAMA = [0x6e / 255, 0xa3 / 255, 0xdf / 255];
const CREAM = [0.97, 0.95, 0.91];
const SKIN = [0xc4 / 255, 0x94 / 255, 0x83 / 255];
const CAP_RED = [0.78, 0.14, 0.19];

export function torsoSDF(x, y, z) {
  // Cute, simple, soft Disney/Pixar-style rounded proportions
  const belly = sdEllipsoid(x, y, z, 0, 0.12, 0.008, 0.198, 0.185, 0.155);
  const chest = sdEllipsoid(x, y, z, 0, 0.325, 0.005, 0.215, 0.195, 0.152);
  const shldr = sdCapsule(x, y, z, -0.175, 0.425, 0, 0.175, 0.425, 0, 0.082);
  const neck = sdRoundConeY(x, y, z, 0.42, 0.12, 0.53, 0.086);
  let d = smin(belly, chest, 0.08);
  d = smin(d, shldr, 0.07);
  d = smin(d, neck, 0.048);
  const hem = -y - 0.04;
  d = smax(d, hem, 0.03);
  return d;
}

export function torsoColor() {
  // Keep sculpted torso clean pinstripe blue; smooth torus collar renders crisp cream trim with zero voxel edge
  return PYJAMA;
}

// ---------- NIGHT CAP ----------
// Dome of radius 0.32 cut by slanted plane, tail drooping to screen left (-x), white rim & pom-pom
const CAP_TAIL_PTS = [
  [0.0, 0.27, 0.0, 0.22],
  [-0.08, 0.37, -0.04, 0.145],
  [-0.21, 0.405, -0.09, 0.095],
  [-0.33, 0.34, -0.13, 0.064],
  [-0.415, 0.22, -0.14, 0.044],
];

function capRedSDF(x, y, z) {
  // Slightly tilted dome
  const dome = sdEllipsoid(x, y, z, 0, 0.08, -0.01, 0.315, 0.30, 0.295);
  let tail = 9;
  for (let i = 0; i < CAP_TAIL_PTS.length - 1; i++) {
    const a = CAP_TAIL_PTS[i];
    const b = CAP_TAIL_PTS[i + 1];
    tail = smin(tail, sdTaperedCapsule(x, y, z, a[0], a[1], a[2], b[0], b[1], b[2], a[3], b[3]), 0.05);
  }
  let d = smin(dome, tail, 0.06);
  // Slanted bottom cut so face shows clearly
  const cut = -(y - 0.06 + z * 0.16);
  d = smax(d, cut, 0.02);
  return d;
}

function capRimSDF(x, y, z) {
  // Tilted fuzzy brim around dome base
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

// ---------- HAND ----------
// Flat palm ellipsoid, 4 tapered fingers reaching y=0.147, thumb angled out (+x), rounded wrist
export function handSDF(x, y, z) {
  const wrist = sdTaperedCapsule(x, y, z, 0, -0.032, 0, 0, 0.012, 0, 0.032, 0.037);
  const palm = sdEllipsoid(x, y, z, 0, 0.048, 0, 0.047, 0.050, 0.024);
  // Four fingers across x from -0.033 to +0.033
  const f0 = sdTaperedCapsule(x, y, z, -0.034, 0.078, 0, -0.038, 0.125, 0.003, 0.0125, 0.0095); // pinky
  const f1 = sdTaperedCapsule(x, y, z, -0.012, 0.084, 0, -0.013, 0.138, 0.002, 0.0135, 0.0102); // ring
  const f2 = sdTaperedCapsule(x, y, z, 0.011, 0.086, 0, 0.011, 0.144, 0.002, 0.014, 0.0105);   // middle (tip ~0.1545 -> scaled nicely)
  const f3 = sdTaperedCapsule(x, y, z, 0.032, 0.082, 0, 0.034, 0.135, 0.003, 0.0135, 0.0102);  // index
  // Thumb angled out toward +x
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

// ---------- CAT BODY (ginger loaf + curled tail) ----------
const CAT_GINGER = [0.90, 0.52, 0.22];
const CAT_STRIPE = [0.64, 0.30, 0.10];
const CAT_CREAM = [0.97, 0.90, 0.78];
const CAT_PINK = [0.95, 0.62, 0.66];

export function catBodySDF(x, y, z) {
  // Loaf oriented along x slightly, head on +x/+z side
  const main = sdEllipsoid(x, y, z, -0.02, 0.095, -0.01, 0.185, 0.105, 0.132);
  const chest = sdEllipsoid(x, y, z, 0.11, 0.115, 0.01, 0.105, 0.10, 0.102);
  const haunchL = sdEllipsoid(x, y, z, -0.10, 0.075, 0.085, 0.09, 0.072, 0.068);
  const haunchR = sdEllipsoid(x, y, z, -0.10, 0.075, -0.09, 0.09, 0.072, 0.068);
  // Curled tail hugging front-right (+z side)
  const tail1 = sdTaperedCapsule(x, y, z, -0.16, 0.055, 0.04, -0.14, 0.045, 0.155, 0.036, 0.032);
  const tail2 = sdTaperedCapsule(x, y, z, -0.14, 0.045, 0.155, 0.02, 0.042, 0.175, 0.032, 0.028);
  const tail3 = sdTaperedCapsule(x, y, z, 0.02, 0.042, 0.175, 0.14, 0.042, 0.135, 0.028, 0.024);

  let d = smin(main, chest, 0.06);
  d = smin(d, haunchL, 0.04);
  d = smin(d, haunchR, 0.04);
  d = smin(d, tail1, 0.025);
  d = smin(d, tail2, 0.02);
  d = smin(d, tail3, 0.02);
  // Flat bottom so it sits snugly on bed/floor
  d = smax(d, -y, 0.022);
  return d;
}

export function catBodyColor(x, y, z) {
  // Cream chest bib
  if (x > 0.11 && y < 0.16 && Math.abs(z) < 0.085) {
    return CAT_CREAM;
  }
  // Tabby stripes across back and tail
  const s = Math.sin(x * 36 + Math.sin(z * 12) * 0.6);
  const t = smoothstep(0.35, 0.72, s) * smoothstep(0.05, 0.13, y);
  // Tail rings
  const onTail = z > 0.125 ? smoothstep(0.3, 0.7, Math.sin((x + z) * 42)) : 0;
  return mix3(CAT_GINGER, CAT_STRIPE, Math.max(t, onTail));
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
  // Gently carve pink inner ear
  d = smax(d, -catEarInner(x, y, z, -1), 0.008);
  d = smax(d, -catEarInner(x, y, z, 1), 0.008);
  return d;
}

export function catHeadColor(x, y, z) {
  // Pink inner ears
  const inL = catEarInner(x, y, z, -1);
  const inR = catEarInner(x, y, z, 1);
  if (Math.min(inL, inR) < 0.012 && y > 0.062 && z > -0.005) {
    return CAT_PINK;
  }
  // Cream chin & muzzle
  if (y < -0.008 && z > 0.052 && Math.abs(x) < 0.065) {
    return CAT_CREAM;
  }
  // Forehead M-stripes
  const stripe = smoothstep(0.45, 0.8, Math.sin(x * 65)) * smoothstep(0.025, 0.075, y) * smoothstep(0.0, 0.08, z);
  return mix3(CAT_GINGER, CAT_STRIPE, stripe);
}

export const MESH_SPECS = [
  { name: 'cap', sdf: capSDF, color: capColor, step: 0.014, min: [-0.55, 0, -0.43], max: [0.37, 0.56, 0.3] },
  { name: 'torso', sdf: torsoSDF, color: torsoColor, step: 0.015, min: [-0.29, -0.12, -0.22], max: [0.29, 0.66, 0.22] },
  { name: 'hand', sdf: handSDF, color: handColor, step: 0.0068, min: [-0.08, -0.05, -0.05], max: [0.11, 0.17, 0.05] },
  { name: 'catBody', sdf: catBodySDF, color: catBodyColor, step: 0.015, min: [-0.24, -0.02, -0.2], max: [0.28, 0.26, 0.26] },
  { name: 'catHead', sdf: catHeadSDF, color: catHeadColor, step: 0.01, min: [-0.15, -0.13, -0.13], max: [0.15, 0.18, 0.14] },
];
