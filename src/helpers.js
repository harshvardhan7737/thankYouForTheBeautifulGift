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

    let uvAttr = null;
    if (meta.hasUV) {
      const uvs = new Float32Array(vc * 2);
      for (let i = 0; i < vc * 2; i++) {
        uvs[i] = view.getInt16(offset, true) / 4096;
        offset += 2;
      }
      uvAttr = new THREE.BufferAttribute(uvs, 2);
    }

    let skinIdxAttr = null;
    let skinWtAttr = null;
    if (meta.hasSkin) {
      const si = new Uint16Array(vc * 4);
      for (let i = 0; i < vc * 4; i++) {
        si[i] = view.getUint8(offset);
        offset += 1;
      }
      const sw = new Float32Array(vc * 4);
      for (let i = 0; i < vc * 4; i++) {
        sw[i] = view.getUint8(offset) / 255;
        offset += 1;
      }
      // Renormalize top-4 weights to exact sum 1.0
      for (let v = 0; v < vc; v++) {
        const b = v * 4;
        const s = sw[b] + sw[b + 1] + sw[b + 2] + sw[b + 3];
        if (s > 1e-5) {
          sw[b] /= s; sw[b + 1] /= s; sw[b + 2] /= s; sw[b + 3] /= s;
        } else {
          sw[b] = 1;
        }
      }
      skinIdxAttr = new THREE.Uint16BufferAttribute(si, 4);
      skinWtAttr = new THREE.Float32BufferAttribute(sw, 4);
    }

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
    if (uvAttr) geo.setAttribute('uv', uvAttr);
    if (skinIdxAttr) geo.setAttribute('skinIndex', skinIdxAttr);
    if (skinWtAttr) geo.setAttribute('skinWeight', skinWtAttr);
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.userData.bones = meta.bones || null;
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
  // Deep smoked walnut floorboards for a true midnight bedroom feel
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  g.fillStyle = '#442819';
  g.fillRect(0, 0, 512, 512);
  const rows = 8;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const shade = (r % 2 === 0 ? 1 : -1) * 5 + Math.sin(r * 2.1) * 6;
    const br = clamp(72 + shade, 54, 92);
    const bg = clamp(44 + shade * 0.7, 30, 60);
    const bb = clamp(28 + shade * 0.5, 18, 40);
    g.fillStyle = `rgb(${br | 0},${bg | 0},${bb | 0})`;
    g.fillRect(0, r * rh, 512, rh - 2);
    g.strokeStyle = 'rgba(20,10,4,0.24)';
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
    g.fillStyle = '#221109';
    g.fillRect(0, (r + 1) * rh - 2, 512, 2);
    const jointX = ((r * 173 + 90) % 440) + 36;
    g.fillRect(jointX, r * rh, 2, rh);
  }
  return texFromCanvas(c, 2, 2);
}

export function makeWallpaperTexture() {
  // Rich midnight-indigo striped night wallpaper + dark espresso-mahogany lower wainscot paneling
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 174);
  grad.addColorStop(0, '#12102c');
  grad.addColorStop(1, '#1c1842');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 174);
  for (let x = 0; x < 256; x += 32) {
    g.fillStyle = 'rgba(72, 66, 138, 0.16)';
    g.fillRect(x, 0, 14, 174);
  }
  g.fillStyle = 'rgba(255, 224, 165, 0.18)';
  for (let y = 20; y < 164; y += 34) {
    for (let x = 23; x < 256; x += 32) {
      g.beginPath();
      g.arc(x, y, 1.8, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.fillStyle = '#361d17';
  g.fillRect(0, 174, 256, 82);
  g.fillStyle = '#9c866c';
  g.fillRect(0, 170, 256, 5);
  g.fillStyle = 'rgba(18, 8, 6, 0.42)';
  for (let x = 14; x < 256; x += 28) g.fillRect(x, 175, 3, 81);
  return texFromCanvas(c, 3, 1);
}

export function makeQuiltTexture() {
  // Deep dark-theme midnight jewel patchwork quilt (burgundy, deep sapphire, pine, muted brass)
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  const sq = 64;
  const cols = ['#5d1725', '#1b2852', '#174231', '#855d28', '#4c1320', '#233466'];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      g.fillStyle = cols[(row * 3 + col) % cols.length];
      g.fillRect(col * sq, row * sq, sq, sq);
      g.fillStyle = 'rgba(255,244,225,0.06)';
      g.fillRect(col * sq + 8, row * sq, 10, sq);
      g.fillRect(col * sq, row * sq + 8, sq, 10);
      g.strokeStyle = 'rgba(232, 210, 175, 0.18)';
      g.lineWidth = 1.8;
      g.setLineDash([5, 5]);
      g.strokeRect(col * sq + 2, row * sq + 2, sq - 4, sq - 4);
    }
  }
  g.setLineDash([]);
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
  // Moonlit snowy hills (muted twilight silver-blue so window feels softly nocturnal)
  g.fillStyle = '#58719c';
  g.beginPath();
  g.moveTo(0, 512);
  g.lineTo(0, 415);
  g.quadraticCurveTo(140, 345, 290, 415);
  g.quadraticCurveTo(420, 360, 512, 410);
  g.lineTo(512, 512);
  g.closePath();
  g.fill();
  g.fillStyle = '#859dc4';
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
  // Rich moody night braided rug
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  const cx = 256, cy = 256;
  const rings = [
    [252, '#b9a58c'],
    [232, '#78202f'],
    [194, '#1e3159'],
    [156, '#966b2e'],
    [118, '#b9a58c'],
    [84,  '#78202f'],
    [46,  '#1e3159'],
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
    // Classic storybook sailboat frame!
    const sky = g.createLinearGradient(0, 0, 0, 180);
    sky.addColorStop(0, '#9bd0ed');
    sky.addColorStop(1, '#f4ebd4');
    g.fillStyle = sky;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#4c88b8';
    g.fillRect(0, 178, 256, 78);
    // White triangular sail & cherry red sailboat hull
    g.fillStyle = '#fbf8ef';
    g.beginPath(); g.moveTo(128, 46); g.lineTo(186, 165); g.lineTo(128, 165); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(122, 68); g.lineTo(82, 165); g.lineTo(122, 165); g.closePath(); g.fill();
    g.fillStyle = '#c83f4d';
    g.beginPath(); g.moveTo(74, 172); g.lineTo(190, 172); g.lineTo(170, 198); g.lineTo(94, 198); g.closePath(); g.fill();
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

export function makePyjamaPatternTexture(baseHex = '#324d73') {
  // Rich midnight-slate flannel pyjamas with crisp soft-cream stripes & subtle crimson piping
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = baseHex;
  g.fillRect(0, 0, 256, 256);

  // Classic crisp vertical muted-ivory flannel stripes + subtle crimson trim line
  for (let x = 0; x < 256; x += 32) {
    g.fillStyle = 'rgba(202, 214, 238, 0.56)';
    g.fillRect(x, 0, 8, 256);
    g.fillStyle = 'rgba(176, 48, 66, 0.42)';
    g.fillRect(x + 8, 0, 2.2, 256);
  }

  g.fillStyle = 'rgba(255,255,255,0.04)';
  for (let y = 0; y < 256; y += 5) g.fillRect(0, y, 256, 1.5);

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

export function makeHeartGeometry(depth = 0.16) {
  const s = new THREE.Shape();
  s.moveTo(0, -0.55);
  s.bezierCurveTo(-0.72, -0.05, -0.76, 0.58, -0.34, 0.62);
  s.bezierCurveTo(-0.1, 0.64, 0, 0.44, 0, 0.34);
  s.bezierCurveTo(0, 0.44, 0.1, 0.64, 0.34, 0.62);
  s.bezierCurveTo(0.76, 0.58, 0.72, -0.05, 0, -0.55);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelSegments: 12,
    steps: 4,
    bevelSize: 0.13,
    bevelThickness: 0.14,
    curveSegments: 32,
  });
  geo.center();
  // Smooth volumetric puff along front/back center so the heart feels sculptural and jewel-rounded instead of flat
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x * 1.05, (y - 0.08) * 1.15);
    const swell = Math.max(0, 1 - Math.min(1, r / 0.68));
    const factor = 1 + Math.pow(swell, 1.35) * 0.55;
    pos.setZ(i, z * factor);
  }
  geo.computeVertexNormals();
  return geo;
}
