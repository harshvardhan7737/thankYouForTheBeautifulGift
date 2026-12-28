import * as THREE from 'three';

export const FLOOR_Y = -0.027;
export const HIP_STAND_Y = 0.55;

export function clamp(x, a, b) {
  return x < a ? a : x > b ? b : x;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function damp(cur, target, lambda, dt) {
  return lerp(cur, target, 1 - Math.exp(-lambda * dt));
}

export function easeSmooth(t) {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t) {
  t = clamp(t, 0, 1);
  return 1 - Math.pow(1 - t, 3);
}

export function easeInQuad(t) {
  t = clamp(t, 0, 1);
  return t * t;
}

export function easeBack(t, s = 1.70158) {
  t = clamp(t, 0, 1);
  const c3 = s + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
}

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

// Decode packed models.bin built by tools/build-models.mjs
export async function loadModels(url = './models.bin') {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load models: ${res.status}`);
  const buf = await res.arrayBuffer();
  const view = new DataView(buf);
  const headerLen = view.getUint32(0, true);
  const headerBytes = new Uint8Array(buf, 4, headerLen);
  const header = JSON.parse(new TextDecoder().decode(headerBytes));

  let offset = 4 + headerLen;
  const out = {};

  for (const meta of header.meshes) {
    const vc = meta.vertices;
    const ic = meta.indices;

    const pos = new Float32Array(vc * 3);
    for (let i = 0; i < vc * 3; i++) {
      pos[i] = view.getInt16(offset, true) / 20000;
      offset += 2;
    }

    const norm = new Float32Array(vc * 3);
    for (let i = 0; i < vc * 3; i++) {
      norm[i] = view.getInt8(offset) / 127;
      offset += 1;
    }

    const col = new Float32Array(vc * 3);
    for (let i = 0; i < vc * 3; i++) {
      col[i] = srgbToLinear(view.getUint8(offset) / 255);
      offset += 1;
    }

    const idx = new Uint32Array(ic);
    let prev = 0;
    for (let i = 0; i < ic; i++) {
      const d = view.getInt32(offset, true);
      offset += 4;
      prev += d;
      idx[i] = prev;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    out[meta.name] = geo;
  }

  return out;
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function texFromCanvas(canvas, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
  }
  return t;
}

// Soft glowing radial sprite texture
export function makeGlowTexture(inner = 'rgba(255,235,190,1)', outer = 'rgba(255,190,120,0)') {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.45, inner.replace(/,\s*1\)$/, ',0.45)'));
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// 4-point twinkle sparkle sprite
export function makeSparkleTexture(color = '#fff4c8') {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 52);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.28, color);
  grad.addColorStop(1, 'rgba(255,240,180,0)');
  g.fillStyle = grad;
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? 58 : 11;
    const x = 64 + Math.cos(a) * r;
    const y = 64 + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makePlankTexture() {
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  g.fillStyle = '#6f462f';
  g.fillRect(0, 0, 512, 512);
  const rows = 8;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const shade = (r % 2 === 0 ? 1 : -1) * 6 + Math.sin(r * 2.1) * 8;
    const br = clamp(114 + shade, 85, 140);
    const bg = clamp(72 + shade * 0.7, 50, 98);
    const bb = clamp(47 + shade * 0.5, 32, 68);
    g.fillStyle = `rgb(${br | 0},${bg | 0},${bb | 0})`;
    g.fillRect(0, r * rh, 512, rh - 2);
    // Subtle wood grain
    g.strokeStyle = 'rgba(42,22,12,0.16)';
    g.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) {
      const y = r * rh + 4 + (i / 14) * (rh - 8);
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 512; x += 64) {
        g.lineTo(x, y + Math.sin(x * 0.02 + r + i) * 2.5);
      }
      g.stroke();
    }
    // Seam line
    g.fillStyle = '#3b2114';
    g.fillRect(0, (r + 1) * rh - 2, 512, 2);
    const jointX = ((r * 173 + 90) % 440) + 36;
    g.fillRect(jointX, r * rh, 2, rh);
  }
  return texFromCanvas(c, 2, 2);
}

export function makeWallpaperTexture() {
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = '#252659';
  g.fillRect(0, 0, 256, 256);
  // Soft vertical stripes
  for (let x = 0; x < 256; x += 32) {
    g.fillStyle = 'rgba(72,76,146,0.22)';
    g.fillRect(x, 0, 14, 256);
  }
  // Small warm dots
  g.fillStyle = 'rgba(255,222,165,0.26)';
  for (let y = 16; y < 256; y += 32) {
    for (let x = 7; x < 256; x += 32) {
      g.beginPath();
      g.arc(x + ((y / 32) % 2) * 16, y, 2.2, 0, Math.PI * 2);
      g.fill();
    }
  }
  return texFromCanvas(c, 3, 2);
}

export function makeQuiltTexture() {
  // Cozy blue space-themed bedsheet with soft nebulas, stars, constellations, moon & tiny ringed planet!
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#17234f');
  grad.addColorStop(0.5, '#1e3270');
  grad.addColorStop(1, '#152047');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);

  // Soft nebula clouds
  const nebs = [
    [120, 140, 110, 'rgba(92,126,235,0.18)'],
    [390, 290, 130, 'rgba(130,100,220,0.16)'],
    [180, 410, 100, 'rgba(80,180,225,0.15)'],
  ];
  for (const [nx, ny, nr, col] of nebs) {
    const ng = g.createRadialGradient(nx, ny, 8, nx, ny, nr);
    ng.addColorStop(0, col);
    ng.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = ng;
    g.fillRect(0, 0, 512, 512);
  }

  // Soft tiny constellation lines
  g.strokeStyle = 'rgba(255,236,185,0.22)';
  g.lineWidth = 1.5;
  const const1 = [[72, 95], [118, 68], [164, 108], [210, 82]];
  g.beginPath();
  const1.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();

  // Scattered twinkling stars
  for (let i = 0; i < 62; i++) {
    const sx = (i * 197 + 31) % 512;
    const sy = (i * 131 + 53) % 512;
    const sr = i % 7 === 0 ? 3.8 : i % 3 === 0 ? 2.4 : 1.5;
    g.fillStyle = i % 5 === 0 ? '#ffe6a3' : '#e8f1ff';
    g.beginPath();
    g.arc(sx, sy, sr, 0, Math.PI * 2);
    g.fill();
  }

  // Cute ringed Saturn planet #1
  const drawPlanet = (px, py, r, bodyCol, ringCol, tilt) => {
    g.save();
    g.translate(px, py);
    g.rotate(tilt);
    g.fillStyle = bodyCol;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = ringCol;
    g.lineWidth = 4;
    g.beginPath();
    g.ellipse(0, 0, r * 1.9, r * 0.48, 0, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  };
  drawPlanet(355, 130, 22, '#f0b86e', '#ffe4ad', -0.35);
  drawPlanet(140, 345, 16, '#89b8f5', '#cfe4ff', 0.28);

  // Cute crescent moon
  g.save();
  g.translate(390, 395);
  g.fillStyle = '#fff2be';
  g.beginPath();
  g.arc(0, 0, 22, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#1b2b61';
  g.beginPath();
  g.arc(9, -6, 19, 0, Math.PI * 2);
  g.fill();
  g.restore();

  return texFromCanvas(c, 1, 1);
}

export function makeSkyTexture() {
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#0a1230');
  grad.addColorStop(0.55, '#1b2c5c');
  grad.addColorStop(1, '#314b80');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  // Stars
  for (let i = 0; i < 65; i++) {
    const sx = (i * 197 + 43) % 512;
    const sy = (i * 131 + 29) % 340;
    const sr = (i % 5 === 0 ? 2.5 : 1.3);
    g.fillStyle = `rgba(255,248,225,${0.55 + (i % 4) * 0.12})`;
    g.beginPath();
    g.arc(sx, sy, sr, 0, Math.PI * 2);
    g.fill();
  }
  // Glowing full moon
  const mg = g.createRadialGradient(365, 130, 18, 365, 130, 92);
  mg.addColorStop(0, 'rgba(255,250,226,1)');
  mg.addColorStop(0.42, 'rgba(255,242,195,0.45)');
  mg.addColorStop(1, 'rgba(255,242,195,0)');
  g.fillStyle = mg;
  g.beginPath();
  g.arc(365, 130, 92, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#fff9e6';
  g.beginPath();
  g.arc(365, 130, 38, 0, Math.PI * 2);
  g.fill();
  // Snowy hills
  g.fillStyle = '#b9cbe3';
  g.beginPath();
  g.moveTo(0, 512);
  g.lineTo(0, 415);
  g.quadraticCurveTo(140, 345, 290, 415);
  g.quadraticCurveTo(420, 360, 512, 410);
  g.lineTo(512, 512);
  g.closePath();
  g.fill();
  g.fillStyle = '#eef4fc';
  g.beginPath();
  g.moveTo(0, 512);
  g.lineTo(0, 445);
  g.quadraticCurveTo(160, 390, 315, 448);
  g.quadraticCurveTo(435, 412, 512, 445);
  g.lineTo(512, 512);
  g.closePath();
  g.fill();
  return texFromCanvas(c);
}

export function makeRugTexture() {
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  const cx = 256, cy = 256;
  const rings = [
    [252, '#f0e2ca'],
    [232, '#b9445b'],
    [192, '#3d588f'],
    [152, '#e2b45c'],
    [116, '#f0e2ca'],
    [82, '#c85a6f'],
    [42, '#4a6b9e'],
  ];
  for (const [r, col] of rings) {
    g.fillStyle = col;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }
  return texFromCanvas(c);
}

export function makePictureTexture(kind) {
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  if (kind === 'heart') {
    g.fillStyle = '#f8eae4';
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#ea6c87';
    g.beginPath();
    g.moveTo(128, 198);
    g.bezierCurveTo(44, 138, 42, 68, 92, 68);
    g.bezierCurveTo(116, 68, 128, 86, 128, 98);
    g.bezierCurveTo(128, 86, 140, 68, 164, 68);
    g.bezierCurveTo(214, 68, 212, 138, 128, 198);
    g.fill();
  } else {
    // Moon over mountains
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#182452');
    grad.addColorStop(1, '#3b4e86');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#ffe9b2';
    g.beginPath();
    g.arc(178, 72, 28, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#242950';
    g.beginPath();
    g.moveTo(0, 256);
    g.lineTo(0, 175);
    g.lineTo(80, 108);
    g.lineTo(155, 185);
    g.lineTo(205, 132);
    g.lineTo(256, 195);
    g.lineTo(256, 256);
    g.closePath();
    g.fill();
    g.fillStyle = '#f4f7fc';
    g.beginPath();
    g.moveTo(80, 108);
    g.lineTo(54, 131);
    g.lineTo(80, 126);
    g.lineTo(106, 134);
    g.closePath();
    g.fill();
  }
  return texFromCanvas(c);
}

export function makeGiftTagTexture(name) {
  const c = makeCanvas(256, 160);
  const g = c.getContext('2d');
  g.fillStyle = '#f6ecd7';
  g.fillRect(0, 0, 256, 160);
  g.strokeStyle = '#c59c54';
  g.lineWidth = 5;
  g.strokeRect(8, 8, 240, 144);
  g.fillStyle = '#8b5e34';
  g.font = '600 22px Manrope, sans-serif';
  g.textAlign = 'center';
  g.fillText('F  R  O  M', 128, 52);

  const label = String(name || 'You').trim();
  let fs = 54;
  while (fs > 22) {
    g.font = `italic 600 ${fs}px Fraunces, serif`;
    if (g.measureText(label).width <= 212) break;
    fs -= 3;
  }
  g.fillStyle = '#3f221f';
  g.fillText(label, 128, 114);
  return texFromCanvas(c);
}

export function makeScrollTexture(friendName = '', message = '') {
  const c = makeCanvas(320, 560);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 320, 0);
  grad.addColorStop(0, '#c89e69');
  grad.addColorStop(0.11, '#f3dfb6');
  grad.addColorStop(0.89, '#f3dfb6');
  grad.addColorStop(1, '#c89e69');
  g.fillStyle = grad;
  g.fillRect(0, 0, 320, 560);

  if (message) {
    g.fillStyle = '#6b4528';
    g.font = 'italic 600 20px Fraunces, Georgia, serif';
    g.textAlign = 'center';
    g.fillText(`From ${friendName}`, 160, 56);
    g.strokeStyle = 'rgba(130,86,40,0.45)';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(58, 72); g.lineTo(262, 72); g.stroke();

    // Word-wrap the real message crisply onto the 3D scroll!
    g.fillStyle = '#3a2415';
    g.font = '19px Georgia, serif';
    g.textAlign = 'left';
    const words = String(message).trim().split(/\s+/);
    let line = '';
    let y = 110;
    const maxW = 240;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (g.measureText(test).width > maxW && line) {
        g.fillText(line, 40, y);
        line = w;
        y += 30;
        if (y > 430) break;
      } else {
        line = test;
      }
    }
    if (line && y <= 430) g.fillText(line, 40, y);
  } else {
    g.strokeStyle = 'rgba(92,56,28,0.45)';
    g.lineWidth = 4;
    g.lineCap = 'round';
    for (let y = 52; y < 430; y += 30) {
      g.beginPath();
      const len = 180 + Math.sin(y * 0.13) * 35;
      g.moveTo(40, y);
      for (let x = 55; x <= 40 + len; x += 18) {
        g.lineTo(x, y + Math.sin(x * 0.2 + y) * 3.5);
      }
      g.stroke();
    }
  }
  // Red wax seal near bottom
  g.fillStyle = '#b42336';
  g.beginPath();
  g.arc(245, 492, 26, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#8b1626';
  g.beginPath();
  g.arc(245, 492, 17, 0, Math.PI * 2);
  g.fill();
  return texFromCanvas(c);
}

export function makeTissueBoxTexture() {
  const c = makeCanvas(256, 160);
  const g = c.getContext('2d');
  g.fillStyle = '#8fd0d6';
  g.fillRect(0, 0, 256, 160);
  g.fillStyle = 'rgba(255,255,255,0.4)';
  g.fillRect(0, 0, 256, 18);
  g.fillRect(0, 142, 256, 18);
  // Little pink hearts print
  g.fillStyle = '#e56f89';
  const spots = [[48, 56], [128, 92], [206, 58], [76, 118], [182, 116]];
  for (const [hx, hy] of spots) {
    g.beginPath();
    g.moveTo(hx, hy + 14);
    g.bezierCurveTo(hx - 18, hy + 2, hx - 16, hy - 14, hx - 5, hy - 12);
    g.bezierCurveTo(hx - 1, hy - 11, hx, hy - 6, hx, hy - 5);
    g.bezierCurveTo(hx, hy - 6, hx + 1, hy - 11, hx + 5, hy - 12);
    g.bezierCurveTo(hx + 16, hy - 14, hx + 18, hy + 2, hx, hy + 14);
    g.fill();
  }
  return texFromCanvas(c);
}

export function makeTearStreamTexture() {
  const c = makeCanvas(64, 256);
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(130,205,255,0.88)';
  g.fillRect(0, 0, 64, 256);
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = 'rgba(225,245,255,0.75)';
    g.fillRect(10, y, 14, 18);
    g.fillStyle = 'rgba(72,155,235,0.55)';
    g.fillRect(36, (y + 12) % 256, 12, 16);
  }
  const t = texFromCanvas(c, 1, 2);
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function makePyjamaPatternTexture(baseHex = '#6ea3df') {
  // Cute soft light-blue cotton night suit with tiny gold stars, crescent moons & warm dots
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = baseHex;
  g.fillRect(0, 0, 256, 256);

  // Subtle soft cotton weave sheen
  g.fillStyle = 'rgba(255,255,255,0.06)';
  for (let y = 0; y < 256; y += 8) g.fillRect(0, y, 256, 2);

  // Scattered soft tiny dots
  g.fillStyle = 'rgba(255,250,235,0.65)';
  const dots = [[24, 30], [92, 58], [160, 24], [228, 72], [58, 134], [132, 162], [204, 128], [40, 212], [110, 232], [192, 218]];
  for (const [dx, dy] of dots) {
    g.beginPath();
    g.arc(dx, dy, 3.2, 0, Math.PI * 2);
    g.fill();
  }

  // Tiny warm gold 4-point sparkles/stars
  g.fillStyle = '#ffe599';
  const stars = [[62, 34, 9], [196, 44, 10], [28, 106, 8], [148, 100, 9], [92, 194, 10], [226, 178, 8], [164, 236, 7]];
  for (const [sx, sy, sr] of stars) {
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? sr : sr * 0.34;
      const x = sx + Math.cos(a) * r;
      const y = sy + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
  }

  // Cute miniature crescent moons
  const drawMoon = (mx, my, r) => {
    g.save();
    g.translate(mx, my);
    g.rotate(-0.35);
    g.fillStyle = '#fff3c4';
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = baseHex;
    g.beginPath(); g.arc(r * 0.42, -r * 0.25, r * 0.85, 0, Math.PI * 2); g.fill();
    g.restore();
  };
  drawMoon(122, 42, 9);
  drawMoon(214, 122, 9);
  drawMoon(54, 176, 8);

  return texFromCanvas(c, 1, 1);
}

// Inject crisp procedural pinstripes into a MeshStandardMaterial
export function applyPinstripeShader(material, { scale = 26, axis = 'x', color = [0.78, 0.82, 0.93], mixAmt = 0.6 } = {}) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uStripeScale = { value: scale };
    shader.uniforms.uStripeMix = { value: mixAmt };
    shader.uniforms.uStripeCol = { value: new THREE.Color(...color) };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocalPosStripe;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocalPosStripe = position;');
    const coord = axis === 'x' ? 'vLocalPosStripe.x' : 'atan(vLocalPosStripe.z, vLocalPosStripe.x) / 6.2831853';
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vLocalPosStripe;\nuniform float uStripeScale;\nuniform float uStripeMix;\nuniform vec3 uStripeCol;'
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float sp = fract(${coord} * uStripeScale);
        float st = smoothstep(0.0, 0.08, sp) * (1.0 - smoothstep(0.14, 0.22, sp));
        diffuseColor.rgb = mix(diffuseColor.rgb, uStripeCol, st * uStripeMix);`
      );
  };
  return material;
}

export function makeTextSprite(text, { bg = null, fg = '#fff', stroke = '#1c1230', size = 128, font = '900 84px Manrope, sans-serif', burst = null } = {}) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  if (burst) {
    g.fillStyle = burst;
    g.strokeStyle = stroke;
    g.lineWidth = 5;
    g.beginPath();
    const spikes = 10;
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const r = i % 2 === 0 ? size * 0.46 : size * 0.30;
      const x = size / 2 + Math.cos(a) * r;
      const y = size / 2 + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
    g.stroke();
  } else if (bg) {
    g.fillStyle = bg;
    g.beginPath();
    g.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
    g.fill();
  }
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (stroke && !burst) {
    g.lineWidth = 8;
    g.strokeStyle = stroke;
    g.strokeText(text, size / 2, size / 2 + 4);
  }
  g.fillStyle = fg;
  g.fillText(text, size / 2, size / 2 + 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false });
}

export function makeSweatDropMaterial() {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  g.fillStyle = '#73c6ff';
  g.strokeStyle = '#1b5f99';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(64, 14);
  g.bezierCurveTo(106, 62, 102, 112, 64, 112);
  g.bezierCurveTo(26, 112, 22, 62, 64, 14);
  g.fill();
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.beginPath();
  g.ellipse(48, 72, 7, 16, 0.25, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false });
}

export function makeMiniHeartMaterial(color = '#ff4b72') {
  const c = makeCanvas(128, 128);
  const g = c.getContext('2d');
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(64, 106);
  g.bezierCurveTo(16, 72, 16, 28, 44, 28);
  g.bezierCurveTo(56, 28, 64, 38, 64, 46);
  g.bezierCurveTo(64, 38, 72, 28, 84, 28);
  g.bezierCurveTo(112, 28, 112, 72, 64, 106);
  g.fill();
  g.fillStyle = 'rgba(255,220,230,0.65)';
  g.beginPath();
  g.ellipse(44, 46, 8, 5, -0.5, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false });
}

export function makeHeartGeometry(depth = 0.28) {
  const s = new THREE.Shape();
  s.moveTo(0, -0.55);
  s.bezierCurveTo(-0.72, -0.05, -0.76, 0.58, -0.34, 0.62);
  s.bezierCurveTo(-0.1, 0.64, 0, 0.44, 0, 0.34);
  s.bezierCurveTo(0, 0.44, 0.1, 0.64, 0.34, 0.62);
  s.bezierCurveTo(0.76, 0.58, 0.72, -0.05, 0, -0.55);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 2,
    bevelSize: 0.11,
    bevelThickness: 0.11,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}
