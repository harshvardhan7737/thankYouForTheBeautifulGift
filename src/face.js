import * as THREE from 'three';
import {
  makeCanvas,
  makeGlowTexture,
  makeSparkleTexture,
  makeTextSprite,
  makeSweatDropMaterial,
  makeMiniHeartMaterial,
  makeTearStreamTexture,
  lerp,
  clamp,
} from './helpers.js';

// Mood -> photo key & overlay flags
const MOOD_TABLE = {
  asleep:   { photo: 'asleep',   blink: false, blush: 0,    wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: false },
  rubbing:  { photo: 'asleep',   blink: false, blush: 0,    wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: false },
  grumpy:   { photo: 'asleep',   blink: false, blush: 0,    wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: false },
  shocked:  { photo: 'shocked',  blink: false, blush: 0,    wet: false, well: 0,   shiver: 0,   burst: '!',  hearts: false, sparkles: false, sweat: false },
  nervous:  { photo: 'shocked',  blink: false, blush: 0,    wet: false, well: 0,   shiver: 0.3, burst: null, hearts: false, sparkles: false, sweat: true },
  amazed:   { photo: 'shocked',  blink: false, blush: 0.3,  wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: true,  sweat: false },
  hurt:     { photo: 'crying',   blink: false, blush: 0,    wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: true },
  honking:  { photo: 'crying',   blink: false, blush: 0.38, wet: true,  well: 0.35, shiver: 0.25, burst: null, hearts: false, sparkles: false, sweat: false },
  bawling:  { photo: 'sad',      blink: true,  blush: 0.42, wet: true,  well: 0.9,  shiver: 0.32, burst: null, hearts: false, sparkles: false, sweat: false },
  curious:  { photo: 'confused', blink: true,  blush: 0,    wet: false, well: 0,   shiver: 0,   burst: '?',  hearts: false, sparkles: false, sweat: false },
  reading:  { photo: 'confused', blink: true,  blush: 0,    wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: false },
  touched:  { photo: 'sad',      blink: true,  blush: 0.38, wet: true,  well: 0.5, shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: false },
  wobbling: { photo: 'sad',      blink: true,  blush: 0.6,  wet: true,  well: 0.8, shiver: 1.0, burst: null, hearts: false, sparkles: false, sweat: false },
  happy:    { photo: 'main',     blink: true,  blush: 0.32, wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: false, sweat: false },
  warm:     { photo: 'main',     blink: true,  blush: 0.42, wet: false, well: 0,   shiver: 0,   burst: null, hearts: false, sparkles: true,  sweat: false },
  joyful:   { photo: 'main',     blink: true,  blush: 0.5,  wet: false, well: 0,   shiver: 0,   burst: null, hearts: true,  sparkles: false, sweat: false },
};

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

function sampleAvgRGB(ctx, x, y, r = 6) {
  const x0 = Math.max(0, Math.round(x - r));
  const y0 = Math.max(0, Math.round(y - r));
  const sz = r * 2;
  const data = ctx.getImageData(x0, y0, sz, sz).data;
  let sr = 0, sg = 0, sb = 0, cnt = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 200) {
      sr += data[i];
      sg += data[i + 1];
      sb += data[i + 2];
      cnt++;
    }
  }
  if (!cnt) return [196, 148, 131];
  return [Math.round(sr / cnt), Math.round(sg / cnt), Math.round(sb / cnt)];
}

// Soften dark/hard alpha fringes around hair & chin cutout so face melts cleanly into 3D head shell
function featherAlphaEdges(canvas) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const alphaCopy = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) alphaCopy[i] = d[i * 4 + 3];

  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const idx = y * w + x;
      const a = alphaCopy[idx];
      if (a === 0 || a === 255) continue;
      // Clean dark edge halo via neighboring opaque average check & smooth transition
      const nMin = Math.min(
        alphaCopy[idx - 1], alphaCopy[idx + 1],
        alphaCopy[idx - w], alphaCopy[idx + w]
      );
      if (nMin < 40) {
        d[idx * 4 + 3] = Math.round(a * 0.65);
      }
    }
  }
  ctx.putImageData(img, 0, 0);
}

function buildEyeVariants(img, eyesUV, cardW, cardH) {
  const cw = img.naturalWidth || cardW;
  const ch = img.naturalHeight || cardH;
  const scaleF = ch / 640;

  const base = makeCanvas(cw, ch);
  const bg = base.getContext('2d', { willReadFrequently: true });
  bg.drawImage(img, 0, 0, cw, ch);
  featherAlphaEdges(base);

  const eL = [eyesUV.eyeL[0] * cw, eyesUV.eyeL[1] * ch];
  const eR = [eyesUV.eyeR[0] * cw, eyesUV.eyeR[1] * ch];
  const angle = Math.atan2(eR[1] - eL[1], eR[0] - eL[0]);

  const blinkC = makeCanvas(cw, ch);
  const blg = blinkC.getContext('2d');
  blg.drawImage(base, 0, 0);
  const rx = 50 * scaleF;
  const ry = 21 * scaleF;
  for (const [ex, ey] of [eL, eR]) {
    const above = sampleAvgRGB(bg, ex, ey - 28 * scaleF, 6);
    const below = sampleAvgRGB(bg, ex, ey + 28 * scaleF, 6);
    const rgb = [
      Math.round((above[0] + below[0]) * 0.5),
      Math.round((above[1] + below[1]) * 0.5),
      Math.round((above[2] + below[2]) * 0.5),
    ];
    blg.save();
    blg.translate(ex, ey);
    blg.rotate(angle);
    const grad = blg.createRadialGradient(0, 0, ry * 0.35, 0, 0, rx);
    grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},1)`);
    grad.addColorStop(0.75, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.96)`);
    grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
    blg.fillStyle = grad;
    blg.scale(1, ry / rx);
    blg.beginPath();
    blg.arc(0, 0, rx, 0, Math.PI * 2);
    blg.fill();
    blg.restore();

    blg.save();
    blg.translate(ex, ey + 3 * scaleF);
    blg.rotate(angle);
    blg.strokeStyle = 'rgba(28,18,16,0.92)';
    blg.lineWidth = Math.max(4, 10 * scaleF);
    blg.lineCap = 'round';
    blg.beginPath();
    blg.moveTo(-34 * scaleF, -2 * scaleF);
    blg.quadraticCurveTo(0, 12 * scaleF, 34 * scaleF, -2 * scaleF);
    blg.stroke();
    blg.restore();
  }

  const wetC = makeCanvas(cw, ch);
  const wg = wetC.getContext('2d');
  wg.drawImage(base, 0, 0);
  for (const [ex, ey] of [eL, eR]) {
    wg.save();
    wg.translate(ex, ey);
    wg.rotate(angle);
    wg.strokeStyle = 'rgba(165,220,255,0.72)';
    wg.lineWidth = Math.max(3, 5.5 * scaleF);
    wg.lineCap = 'round';
    wg.beginPath();
    wg.moveTo(-26 * scaleF, 13 * scaleF);
    wg.quadraticCurveTo(0, 21 * scaleF, 26 * scaleF, 13 * scaleF);
    wg.stroke();
    wg.fillStyle = 'rgba(255,255,255,0.92)';
    wg.beginPath();
    wg.arc(-9 * scaleF, -5 * scaleF, 4.6 * scaleF, 0, Math.PI * 2);
    wg.arc(8 * scaleF, 4 * scaleF, 2.9 * scaleF, 0, Math.PI * 2);
    wg.fill();
    wg.restore();
  }

  const mkTex = (canvas) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  return { open: mkTex(base), blink: mkTex(blinkC), wet: mkTex(wetC) };
}

// Strictly forward-convex Z relief so face never recesses behind cranium/neck or gets double edges
function computeFaceReliefZ(lx, ly, cardW, cardH, noseX, noseY, centreX, centreY) {
  const rx = cardW * 0.45;
  const ry = cardH * 0.48;
  const nx = (lx - centreX) / rx;
  const ny = (ly - centreY) / ry;
  const r2 = clamp(nx * nx + ny * ny, 0, 1.0);
  const baseCurve = (1 - r2) * 0.044 + 0.008;
  const dn = Math.hypot((lx - noseX) / 0.052, (ly - noseY) / 0.072);
  const noseBump = Math.exp(-dn * dn) * 0.026;
  return baseCurve + noseBump;
}

export async function createFaceEngine(faceData, headShellGeo = null) {
  const group = new THREE.Group();
  const cardH = 0.72 * faceData.scale;
  const cardW = cardH * faceData.aspect;

  const uvToLocal = (uv) => [
    (uv[0] - 0.5) * cardW,
    (0.5 - uv[1]) * cardH,
  ];

  const [centreX, centreY] = uvToLocal(faceData.points.centre);
  const [noseX, noseY] = uvToLocal(faceData.points.nose);
  const reliefZ = (lx, ly) => computeFaceReliefZ(lx, ly, cardW, cardH, noseX, noseY, centreX, centreY);

  const keys = ['main', ...faceData.moods];
  const variants = {};
  let mainImg = null;
  try {
    mainImg = await loadImage('./face.webp');
  } catch (e) {
    console.warn('Could not load face.webp', e);
  }

  for (const k of keys) {
    let img = mainImg;
    if (k !== 'main') {
      try {
        img = await loadImage(`./face-${k}.webp`);
      } catch {
        img = mainImg;
      }
    }
    if (img) {
      const euv = faceData.moodEyes[k] || faceData.moodEyes.main;
      variants[k] = buildEyeVariants(img, euv, faceData.width, faceData.height);
    }
  }

  if (!variants.main) {
    const ph = makeCanvas(512, 640);
    const pg = ph.getContext('2d');
    pg.fillStyle = '#c49483';
    pg.beginPath();
    pg.ellipse(256, 320, 190, 250, 0, 0, Math.PI * 2);
    pg.fill();
    const tex = new THREE.CanvasTexture(ph);
    tex.colorSpace = THREE.SRGBColorSpace;
    variants.main = { open: tex, blink: tex, wet: tex };
  }

  // Sculpted tight 3D back hair crown behind photo (dark silhouette only, no ghost skin rim!)
  function addHeadShell(geo) {
    if (!geo) return;
    const shellMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.02,
    });
    const shellMesh = new THREE.Mesh(geo, shellMat);
    shellMesh.castShadow = true;
    shellMesh.receiveShadow = false;
    shellMesh.position.set(centreX, centreY, -0.006);
    group.add(shellMesh);
  }
  addHeadShell(headShellGeo);

  // 3D Contoured Face Relief Mesh with rich natural skin tone (ZERO chalky glow or Bloom blowout!)
  const cardGeo = new THREE.PlaneGeometry(cardW, cardH, 24, 28);
  const posAttr = cardGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const lx = posAttr.getX(i);
    const ly = posAttr.getY(i);
    posAttr.setZ(i, reliefZ(lx, ly));
  }
  cardGeo.computeVertexNormals();

  const cardMat = new THREE.MeshBasicMaterial({
    map: variants.main.open,
    color: 0xf4ece6,
    transparent: true,
    alphaTest: 0.44,
    side: THREE.FrontSide,
  });
  const card = new THREE.Mesh(cardGeo, cardMat);
  card.castShadow = false;
  card.receiveShadow = false;
  group.add(card);

  // Blush circles hugged to 3D cheek curve
  const blushTex = makeGlowTexture('rgba(255,105,130,1)', 'rgba(255,105,130,0)');
  const blushMat = new THREE.MeshBasicMaterial({
    map: blushTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const blushGeo = new THREE.PlaneGeometry(0.15, 0.10);
  const [cLx, cLy] = uvToLocal(faceData.points.cheekL);
  const [cRx, cRy] = uvToLocal(faceData.points.cheekR);
  const blushL = new THREE.Mesh(blushGeo, blushMat);
  blushL.position.set(cLx * 0.92, cLy, reliefZ(cLx * 0.92, cLy) + 0.012);
  blushL.rotation.y = -0.25;
  const blushR = new THREE.Mesh(blushGeo, blushMat);
  blushR.position.set(cRx * 0.92, cRy, reliefZ(cRx * 0.92, cRy) + 0.012);
  blushR.rotation.y = 0.25;
  group.add(blushL, blushR);

  // Welling teardrops placed right on the 3D eye cheek curve
  const [eLx, eLy] = uvToLocal(faceData.points.eyeL);
  const [eRx, eRy] = uvToLocal(faceData.points.eyeR);
  const [, chinY] = uvToLocal(faceData.points.chin);
  const dropTex = makeGlowTexture('rgba(160,222,255,1)', 'rgba(110,195,255,0)');
  const dropMat = new THREE.SpriteMaterial({ map: dropTex, transparent: true, opacity: 0, depthTest: false });
  const wellLZ = reliefZ(eLx - 0.032, eLy - 0.028) + 0.02;
  const wellRZ = reliefZ(eRx + 0.032, eRy - 0.028) + 0.02;
  const wellL = new THREE.Sprite(dropMat);
  wellL.position.set(eLx - 0.032, eLy - 0.028, wellLZ);
  const wellR = new THREE.Sprite(dropMat);
  wellR.position.set(eRx + 0.032, eRy - 0.028, wellRZ);
  group.add(wellL, wellR);

  const tearTex = makeTearStreamTexture();
  const tearMat = new THREE.MeshBasicMaterial({
    map: tearTex,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const makeStream = (sx, sy, dir) => {
    const endY = lerp(sy, chinY, 0.72);
    const sz = reliefZ(sx, sy) + 0.02;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, sy - 0.01, sz),
      new THREE.Vector3(sx + dir * 0.045, lerp(sy, endY, 0.35), sz + 0.01),
      new THREE.Vector3(sx + dir * 0.07, lerp(sy, endY, 0.7), sz + 0.005),
      new THREE.Vector3(sx + dir * 0.06, endY, sz - 0.01),
    ]);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.015, 6, false), tearMat);
  };
  const streamL = makeStream(eLx, eLy, -1);
  const streamR = makeStream(eRx, eRy, 1);
  group.add(streamL, streamR);

  // Comic symbols
  const bang = new THREE.Sprite(makeTextSprite('!', { burst: '#ffe36e', fg: '#c81d38', stroke: '#3a101e' }));
  bang.position.set(0.34, 0.40, 0.08);
  bang.scale.set(0.2, 0.2, 1);
  bang.visible = false;

  const quest = new THREE.Sprite(makeTextSprite('?', { burst: '#c8ecff', fg: '#1e3570', stroke: '#152042' }));
  quest.position.set(0.35, 0.37, 0.08);
  quest.scale.set(0.19, 0.19, 1);
  quest.visible = false;

  const sweat = new THREE.Sprite(makeSweatDropMaterial());
  sweat.position.set(0.31, 0.16, 0.08);
  sweat.scale.set(0.09, 0.09, 1);
  sweat.visible = false;

  const hearts = [];
  const heartOffsets = [
    [-0.36, 0.24, 0.13],
    [0.36, 0.30, 0.16],
    [0.08, 0.47, 0.11],
  ];
  for (const [hx, hy, hs] of heartOffsets) {
    const h = new THREE.Sprite(makeMiniHeartMaterial(hx < 0 ? '#ff6a8d' : '#ff3f6b'));
    h.position.set(hx, hy, 0.08);
    h.scale.set(hs, hs, 1);
    h.visible = false;
    hearts.push({ sprite: h, base: [hx, hy, hs] });
    group.add(h);
  }

  const spTex = makeSparkleTexture('#fff2ba');
  const sparkles = [];
  const spOffsets = [
    [-0.34, 0.26, 0.12],
    [0.36, 0.22, 0.14],
    [0.2, 0.44, 0.09],
  ];
  for (const [sx, sy, ss] of spOffsets) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: spTex, transparent: true, depthTest: false }));
    sp.position.set(sx, sy, 0.08);
    sp.scale.set(ss, ss, 1);
    sp.visible = false;
    sparkles.push({ sprite: sp, base: [sx, sy, ss] });
    group.add(sp);
  }

  group.add(bang, quest, sweat);

  let mood = 'asleep';
  let moodAge = 0;
  let popAmt = 0;
  let waterfallsOn = false;
  let blinkTimer = 2.6;
  let blinkTime = 0;
  let elapsed = 0;

  function setMood(next) {
    if (!MOOD_TABLE[next]) next = 'happy';
    if (next !== mood) {
      mood = next;
      moodAge = 0;
      popAmt = 1;
      blinkTimer = next === 'wobbling' ? 1.3 : 2.0 + Math.random() * 2.0;
      blinkTime = 0;
    }
  }

  function setWaterfalls(on) {
    waterfallsOn = !!on;
  }

  function getShiver(t) {
    const cfg = MOOD_TABLE[mood];
    if (!cfg || !cfg.shiver) return 0;
    return Math.sin(t * 48) * 0.045 * cfg.shiver;
  }

  function update(dt) {
    elapsed += dt;
    moodAge += dt;
    const cfg = MOOD_TABLE[mood] || MOOD_TABLE.happy;

    popAmt = Math.max(0, popAmt - dt * 5.2);
    group.scale.setScalar(1);

    let isBlink = false;
    if (cfg.blink) {
      blinkTimer -= dt;
      if (blinkTimer <= 0) {
        blinkTime = 0.125;
        blinkTimer = mood === 'wobbling' ? 1.3 : 2.0 + Math.random() * 2.0;
      }
      if (blinkTime > 0) {
        blinkTime -= dt;
        isBlink = true;
      }
    }

    const v = variants[cfg.photo] || variants.main;
    const targetMap = isBlink ? v.blink : cfg.wet ? v.wet : v.open;
    if (cardMat.map !== targetMap) {
      cardMat.map = targetMap;
      cardMat.needsUpdate = true;
    }

    blushMat.opacity = lerp(blushMat.opacity, cfg.blush * 0.55, Math.min(1, dt * 7));

    const targetWell = cfg.well;
    dropMat.opacity = lerp(dropMat.opacity, targetWell, Math.min(1, dt * 6));
    const wp = 1 + Math.sin(elapsed * 5.2) * 0.18;
    wellL.scale.set(0.036 * wp, 0.042 * wp, 1);
    wellR.scale.set(0.036 * wp, 0.042 * wp, 1);

    tearMat.opacity = 0;
    if (waterfallsOn) {
      const slide = (elapsed * 0.48) % 1;
      dropMat.opacity = Math.max(dropMat.opacity, 0.92);
      const wy = lerp(eLy - 0.024, chinY * 0.65, slide);
      wellL.position.set(eLx - 0.022, wy, reliefZ(eLx - 0.022, wy) + 0.025);
      wellL.scale.set(0.032, 0.044, 1);
      wellR.position.set(eRx + 0.022, eRy - 0.026, wellRZ);
      wellR.scale.set(0.030 * wp, 0.038 * wp, 1);
    } else {
      wellL.position.set(eLx - 0.032, eLy - 0.028, wellLZ);
      wellR.position.set(eRx + 0.032, eRy - 0.028, wellRZ);
    }

    const popIn = (delay = 0) => {
      const k = Math.max(0, Math.min(1, (moodAge - delay) / 0.22));
      return k < 1 ? k * (1.2 - 0.2 * k) : 1;
    };

    bang.visible = cfg.burst === '!';
    if (bang.visible) {
      const p = popIn(0);
      bang.scale.setScalar(0.2 * p);
      bang.position.y = 0.40 + Math.sin(elapsed * 6) * 0.02;
    }
    quest.visible = cfg.burst === '?';
    if (quest.visible) {
      const p = popIn(0);
      quest.scale.setScalar(0.19 * p);
      quest.position.y = 0.37 + Math.sin(elapsed * 4.5) * 0.02;
    }
    sweat.visible = cfg.sweat;
    if (sweat.visible) {
      const slide = (moodAge * 0.75) % 1;
      sweat.position.y = 0.20 - slide * 0.14;
      sweat.material.opacity = 1 - Math.max(0, slide - 0.75) * 4;
    }

    hearts.forEach(({ sprite, base }, i) => {
      sprite.visible = cfg.hearts;
      if (sprite.visible) {
        const p = popIn(i * 0.12);
        const bob = Math.sin(elapsed * 3.8 + i * 1.7) * 0.03;
        sprite.position.set(base[0], base[1] + bob, 0.08);
        sprite.scale.setScalar(base[2] * p * (0.95 + Math.sin(elapsed * 5 + i) * 0.1));
      }
    });

    sparkles.forEach(({ sprite, base }, i) => {
      sprite.visible = cfg.sparkles;
      if (sprite.visible) {
        const p = popIn(i * 0.1);
        const tw = 0.7 + Math.abs(Math.sin(elapsed * 4.5 + i * 2.1)) * 0.5;
        sprite.position.set(base[0], base[1] + Math.sin(elapsed * 2.6 + i) * 0.02, 0.08);
        sprite.scale.setScalar(base[2] * p * tw);
      }
    });
  }

  return {
    group,
    cardW,
    cardH,
    reliefZ,
    eyeCenterUV: [
      (faceData.points.eyeL[0] + faceData.points.eyeR[0]) * 0.5,
      (faceData.points.eyeL[1] + faceData.points.eyeR[1]) * 0.5,
    ],
    eyeLUV: faceData.points.eyeL,
    eyeRUV: faceData.points.eyeR,
    noseUV: faceData.points.nose,
    mouthUV: faceData.points.mouth,
    uvToLocal,
    addHeadShell,
    setMood,
    setWaterfalls,
    getShiver,
    update,
    getMood: () => mood,
    getShiverTime: () => elapsed,
  };
}
