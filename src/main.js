import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { gsap } from 'gsap';
import { animate as motionAnimate } from 'motion';
import faceData from './face-data.json';
import {
  FLOOR_Y,
  HIP_STAND_Y,
  loadModels,
  clamp,
  lerp,
  damp,
} from './helpers.js';
import { createFaceEngine } from './face.js';
import { createCharacter } from './character.js';
import { createRoom } from './room.js';
import { createProps } from './props.js';
import { createAudio } from './audio.js';

// Subtle Pixar cinematic film-grade + radial peripheral bokeh Depth-of-Field shader
const PixarGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(375, 812) },
    uFocusBlur: { value: 0.0 },
    uVignette: { value: 0.24 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusBlur;
    uniform float uVignette;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - vec2(0.5, 0.46);
      centered.x *= uResolution.x / max(1.0, uResolution.y);
      float dist = length(centered);
      vec4 base = texture2D(tDiffuse, vUv);

      // Gentle radial lens bokeh on close-ups while keeping central hero face razor crisp
      if (uFocusBlur > 0.01) {
        float blurMask = smoothstep(0.22, 0.68, dist) * uFocusBlur;
        if (blurMask > 0.005) {
          vec2 px = (1.0 / uResolution) * blurMask * 4.5;
          vec4 acc = base * 0.28;
          acc += texture2D(tDiffuse, vUv + vec2( px.x,  px.y)) * 0.18;
          acc += texture2D(tDiffuse, vUv + vec2(-px.x,  px.y)) * 0.18;
          acc += texture2D(tDiffuse, vUv + vec2( px.x, -px.y)) * 0.18;
          acc += texture2D(tDiffuse, vUv + vec2(-px.x, -px.y)) * 0.18;
          base = mix(base, acc, smoothstep(0.0, 1.0, blurMask));
        }
      }

      // Subtle warm center / cool edge cinema vignette
      float vig = 1.0 - smoothstep(0.36, 0.92, dist) * uVignette;
      base.rgb *= vig;
      gl_FragColor = base;
    }
  `,
};

// ---------------- DOM ----------------
const $ = (id) => document.getElementById(id);
const canvas = $('scene');
const flashEl = $('flash');
const progressEl = $('progress');
const dashes = Array.from(progressEl.querySelectorAll('.dash'));
const soundBtn = $('sound-btn');
const captionEl = $('caption');
const catchPillEl = $('catch-pill');
const tapLayer = $('tap-layer');
const tapLabelEl = $('tap-label');
const ripplesEl = $('ripples');
const introEl = $('intro');
const openBtn = $('open-btn');
const letterEl = $('letter');
const letterCardEl = $('letter-card');
const letterFromEl = $('letter-from');
const letterBodyEl = $('letter-body');
const letterProgressEl = $('letter-progress');
const replyEl = $('reply');
const replyPhotoEl = $('reply-photo');
const replyBodyEl = $('reply-body');
const replyPsEl = $('reply-ps');
const hugBtn = $('hug-btn');
const replayBtn = $('replay-btn');
const hugBurstEl = $('hug-burst');
const statusEl = $('status');
const statusTextEl = $('status-text');
const flatViewEl = $('flat-view');
const flatOpenBtn = $('flat-open');

const HUG_TEXT = '🤗 Sending you a big hug back. Your thank you made my day.';

// Closer cinematic camera shots nested warmly inside the room (zero boxy void margins!)
const SHOTS = {
  intro:      { target: [0.02, 1.12, -0.78], w: 4.10, az: 0.28,  el: 0.29, fov: 29, blur: 0.15 },
  sleep:      { target: [0.38, 1.12, -0.96], w: 2.38, az: 0.18,  el: 0.26, fov: 25, blur: 0.55 },
  giftShow:   { target: [0.05, 1.36,  1.15], w: 1.82, az: 0.02,  el: 0.12, fov: 24, blur: 0.72 },
  giftFlight: { target: [-0.08, 1.48, -0.85], w: 3.70, az: 0.15,  el: 0.22, fov: 28, blur: 0.20 },
  sittingUp:  { target: [0.34, 1.12, -0.52], w: 2.55, az: 0.10,  el: 0.20, fov: 26, blur: 0.45 },
  standing:   { target: [0.15, 0.88,  0.90], w: 2.25, az: 0.08,  el: 0.16, fov: 26, blur: 0.30 },
  pickingUp:  { target: [0.15, 0.72,  1.12], w: 2.15, az: 0.10,  el: 0.18, fov: 25, blur: 0.45 },
  letter:     { target: [0.15, 0.24,  1.18], w: 2.18, az: 0.04,  el: 0.10, fov: 25, blur: 0.50 },
  crying:     { target: [0.18, 0.85,  0.92], w: 2.35, az: 0.07,  el: 0.16, fov: 26, blur: 0.40 },
  littleDoor: { target: [0.15, 0.96,  1.10], w: 1.48, az: 0.02,  el: 0.09, fov: 24, blur: 0.70 },
  chase:      { target: [0.15, 1.24,  1.05], w: 2.58, az: 0.03,  el: 0.11, fov: 28, blur: 0.22 },
  giving:     { target: [0.15, 0.82,  1.22], w: 2.02, az: -0.04, el: 0.11, fov: 24, blur: 0.65 },
};

window.addEventListener('hashchange', () => window.location.reload());

// ---------------- Crypto / Link Loading ----------------
function fromB64url(s) {
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function loadMessageFromHash() {
  const raw = (window.location.hash || '').replace(/^#/, '');
  const dot = raw.indexOf('.');
  if (!raw || dot <= 0 || dot >= raw.length - 1) return null;
  const id = raw.slice(0, dot);
  const keyB64 = raw.slice(dot + 1);
  try {
    const res = await fetch('./data.json', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    const entry = data[id];
    if (!entry || !entry.iv || !entry.ct) return null;
    const keyBytes = fromB64url(keyB64);
    const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromB64url(entry.iv) },
      key,
      fromB64url(entry.ct)
    );
    return JSON.parse(new TextDecoder().decode(plainBuf));
  } catch {
    return null;
  }
}

// ---------------- UI helpers ----------------
function vibrate(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch {
    // ignore unsupported devices
  }
}

function showRipple(x, y) {
  const r = document.createElement('div');
  r.className = 'tap-ring';
  r.style.left = `${x}px`;
  r.style.top = `${y}px`;
  ripplesEl.appendChild(r);
  setTimeout(() => r.remove(), 650);
}

function setProgress(ch) {
  progressEl.classList.remove('hidden');
  dashes.forEach((d, i) => d.classList.toggle('active', i < ch));
}

function setCaption(text) {
  gsap.killTweensOf(captionEl);
  if (!text) {
    captionEl.classList.add('hidden');
    return;
  }
  captionEl.textContent = text;
  captionEl.classList.remove('hidden');
  gsap.fromTo(
    captionEl,
    { opacity: 0, y: 12, scale: 0.94 },
    { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'back.out(1.6)', overwrite: 'auto' }
  );
}

function renderWords(container, text, startDelayMs = 0, stepMs = 45) {
  container.innerHTML = '';
  const words = String(text || '').split(/(\s+)/);
  let idx = 0;
  for (const part of words) {
    if (/^\s+$/.test(part)) {
      container.appendChild(document.createTextNode(part));
    } else if (part) {
      const span = document.createElement('span');
      span.className = 'word-fade';
      span.textContent = part;
      span.style.animationDelay = `${startDelayMs + idx * stepMs}ms`;
      container.appendChild(span);
      idx++;
    }
  }
}

function spawnHugHearts() {
  hugBurstEl.innerHTML = '';
  const syms = ['❤', '💖', '✨', '💕', '💗', '⭐'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'hug-float';
    el.textContent = syms[i % syms.length];
    el.style.left = `${8 + Math.random() * 84}%`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 140}px`);
    el.style.setProperty('--rot', `${(Math.random() - 0.5) * 50}deg`);
    el.style.animationDelay = `${i * 0.06}s`;
    hugBurstEl.appendChild(el);
  }
  setTimeout(() => { hugBurstEl.innerHTML = ''; }, 3500);
}

function wireReplyCard(person, audio, onReplay) {
  hugBtn.onclick = async () => {
    vibrate(15);
    audio.unlock();
    audio.sfx.fanfare();
    spawnHugHearts();
    if (navigator.share) {
      try {
        await navigator.share({ text: HUG_TEXT });
      } catch {
        // cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(HUG_TEXT);
        hugBtn.textContent = 'Copied. Paste it to me';
      } catch {
        hugBtn.textContent = 'Copied. Paste it to me';
      }
    }
  };
  replayBtn.onclick = () => {
    audio.sfx.tap();
    onReplay();
  };
}

function showReplyOverlay(person) {
  if (person.photo) {
    replyPhotoEl.src = person.photo;
    replyPhotoEl.classList.remove('hidden');
  } else {
    replyPhotoEl.classList.add('hidden');
  }
  renderWords(replyBodyEl, person.reply, 600, 45);
  if (person.joke) {
    replyPsEl.textContent = `P.S. ${person.joke}`;
    replyPsEl.classList.remove('hidden');
  } else {
    replyPsEl.classList.add('hidden');
  }
  hugBtn.textContent = 'Send a hug back (our secret) ❤';
  replyEl.classList.remove('hidden');
  const card = replyEl.querySelector('.reply-card');
  if (card) {
    motionAnimate(
      card,
      { opacity: [0, 1], y: [56, 0], scale: [0.92, 1] },
      { type: 'spring', stiffness: 260, damping: 22 }
    );
  }
}

function runFlatFallback(person, audio) {
  statusEl.classList.add('hidden');
  flatViewEl.classList.remove('hidden');
  wireReplyCard(person, audio, () => {
    replyEl.classList.add('hidden');
    flatViewEl.classList.remove('hidden');
  });
  flatOpenBtn.onclick = () => {
    audio.unlock();
    audio.sfx.tap();
    flatViewEl.classList.add('hidden');
    letterFromEl.textContent = person.name;
    renderWords(letterBodyEl, person.message, 1000, 45);
    letterEl.classList.remove('hidden');
    const openedAt = performance.now();
    letterEl.onclick = () => {
      if (performance.now() - openedAt < 1500) return;
      audio.sfx.tap();
      letterEl.classList.add('hidden');
      showReplyOverlay(person);
    };
  };
}

// ---------------- Main ----------------
async function start() {
  const person = await loadMessageFromHash();
  if (!person) {
    statusTextEl.textContent = 'This link looks incomplete. Please open the full link you were sent.';
    return;
  }

  const audio = createAudio();
  gsap.ticker.lagSmoothing(0);

  let renderer, composer, bloomPass, gradePass, scene, camera, models, face, char, room, props;
  let maxPR = Math.min(window.devicePixelRatio || 1, 2);
  let slowFrames = 0;

  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    canvas.addEventListener('webglcontextlost', () => window.location.reload());

    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.14;

    camera = new THREE.PerspectiveCamera(29, window.innerWidth / window.innerHeight, 0.4, 80);

    // True dark Christmas Night lighting: deep midnight shadow fill + cool silver moon key + warm lamp/candle pool!
    const hemi = new THREE.HemisphereLight(0x4c5ba8, 0x261614, 0.48);
    scene.add(hemi);

    const moon = new THREE.DirectionalLight(0xc2d5ff, 0.92);
    moon.position.set(2.6, 5.4, 3.6);
    moon.castShadow = true;
    moon.shadow.mapSize.set(1024, 1024);
    moon.shadow.radius = 4;
    moon.shadow.camera.near = 1;
    moon.shadow.camera.far = 16;
    const sc = 3.6;
    moon.shadow.camera.left = -sc;
    moon.shadow.camera.right = sc;
    moon.shadow.camera.top = sc;
    moon.shadow.camera.bottom = -sc;
    moon.shadow.normalBias = 0.018;
    moon.shadow.bias = -0.0002;
    scene.add(moon);

    const fill = new THREE.DirectionalLight(0xdcb48c, 0.36);
    fill.position.set(-1.4, 1.8, 4.0);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0x7aa4ff, 0.68);
    rim.position.set(-2.8, 3.6, -3.2);
    scene.add(rim);

    // Fetch packed rigged models + face cutouts concurrently
    [models, face] = await Promise.all([loadModels('./models.bin'), createFaceEngine(faceData)]);
    face.addHeadShell(models.headShell);

    room = createRoom(person.name);
    char = createCharacter(models, face);
    props = createProps(models, person.name, person.message);

    // Lock chest door & glow inside Chest bone so they breathe/lean seamlessly with the torso
    props.chestDoor.position.set(0, 0.015, 0.142);
    props.chestGlow.position.set(0, 0.015, 0.165);
    char.chestBone.add(props.chestDoor, props.chestGlow);

    scene.add(room.group, char.root, props.group);
    char.reset();
    room.reset();
    props.reset();

    // Post-processing Composer (per threejs-postprocessing skill: MSAA HalfFloat -> Render -> Bloom -> PixarGrade -> OutputPass)
    renderer.setPixelRatio(maxPR);
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
      type: THREE.HalfFloatType,
      samples: 2,
    });
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(maxPR);
    composer.setSize(window.innerWidth, window.innerHeight);

    composer.addPass(new RenderPass(scene, camera));
    // High luminance threshold (1.18) so ONLY fairy lights, tree star, and heart halo bloom cleanly — zero white haze over face or bedding!
    bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.20, 0.45, 1.18);
    composer.addPass(bloomPass);
    gradePass = new ShaderPass(PixarGradeShader);
    composer.addPass(gradePass);
    composer.addPass(new OutputPass());
  } catch (err) {
    console.warn('3D init failed, using flat fallback:', err);
    runFlatFallback(person, audio);
    return;
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(maxPR);
    renderer.setSize(w, h, false);
    if (composer) {
      composer.setPixelRatio(maxPR);
      composer.setSize(w, h);
    }
    if (gradePass) gradePass.uniforms.uResolution.value.set(w * maxPR, h * maxPR);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // ---------------- GSAP-driven Camera Rig + Snow-Globe Parallax ----------------
  const camState = {
    tx: SHOTS.intro.target[0],
    ty: SHOTS.intro.target[1],
    tz: SHOTS.intro.target[2],
    w: SHOTS.intro.w,
    az: SHOTS.intro.az,
    el: SHOTS.intro.el,
    fov: SHOTS.intro.fov,
    blur: SHOTS.intro.blur,
  };
  let shakeAmp = 0;
  let camTime = 0;
  let tiltAzGoal = 0;
  let tiltElGoal = 0;
  let tiltAz = 0;
  let tiltEl = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
    tiltAzGoal = clamp(nx * 0.06, -0.04, 0.04);
    tiltElGoal = clamp(-ny * 0.05, -0.03, 0.03);
  }, { passive: true });
  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma == null || e.beta == null) return;
    tiltAzGoal = clamp((e.gamma / 45) * 0.045, -0.05, 0.05);
    tiltElGoal = clamp(((e.beta - 45) / 45) * 0.035, -0.035, 0.035);
  }, { passive: true });

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function tryRoomEasterEgg(clientX, clientY) {
    if (!clientX && !clientY) return;
    ndc.set((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    if (raycaster.intersectObject(props.cat, true).length > 0) {
      audio.sfx.meow();
      props.triggerCatHappy();
      props.spawnSparkles(props.cat.position.clone().add(new THREE.Vector3(0, 0.35, 0)), 10, 0.5, '#ff8eb6');
    } else if (raycaster.intersectObject(room.tree, true).length > 0) {
      audio.sfx.chime();
      room.triggerTreeSparkle();
      props.spawnSparkles(new THREE.Vector3(-1.55, 1.5, -1.35), 14, 0.85, '#ffe07d');
    } else if (raycaster.intersectObject(room.winGroup, true).length > 0) {
      room.triggerShootingStar();
      audio.sfx.chime();
    }
  }

  function setShot(name, instantOrDur = false) {
    const s = SHOTS[name] || SHOTS.standing;
    const goal = {
      tx: s.target[0],
      ty: s.target[1],
      tz: s.target[2],
      w: s.w,
      az: s.az,
      el: s.el,
      fov: s.fov ?? 26,
      blur: s.blur ?? 0.25,
    };
    gsap.killTweensOf(camState);
    if (instantOrDur === true) {
      Object.assign(camState, goal);
      camera.fov = camState.fov;
      camera.updateProjectionMatrix();
      if (gradePass) gradePass.uniforms.uFocusBlur.value = camState.blur;
    } else {
      const dur = typeof instantOrDur === 'number' ? instantOrDur : 1.05;
      gsap.to(camState, {
        ...goal,
        duration: dur,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (Math.abs(camera.fov - camState.fov) > 0.01) {
            camera.fov = camState.fov;
            camera.updateProjectionMatrix();
          }
          if (gradePass) gradePass.uniforms.uFocusBlur.value = camState.blur;
        },
      });
    }
  }

  function addShake(amt = 0.06) {
    shakeAmp = Math.max(shakeAmp, amt);
  }

  const _camTargetVec = new THREE.Vector3();
  function updateCamera(dt) {
    camTime += dt;
    tiltAz = damp(tiltAz, tiltAzGoal, 4.5, dt);
    tiltEl = damp(tiltEl, tiltElGoal, 4.5, dt);

    const tanHalf = Math.tan((camState.fov * 0.5 * Math.PI) / 180);
    const aspect = Math.max(0.4, camera.aspect);
    const dist = Math.max(camState.w / (2 * tanHalf * aspect), (1.28 * camState.w) / (2 * tanHalf));
    const az = camState.az + tiltAz + Math.sin(camTime * 0.38) * 0.012;
    const el = camState.el + tiltEl;

    const sx = (Math.random() - 0.5) * 2 * shakeAmp;
    const sy = (Math.random() - 0.5) * 2 * shakeAmp;
    shakeAmp = Math.max(0, shakeAmp - dt * 0.28);

    _camTargetVec.set(camState.tx, camState.ty, camState.tz);
    camera.position.set(
      camState.tx + dist * Math.sin(az) * Math.cos(el) + sx,
      camState.ty + dist * Math.sin(el) + sy,
      camState.tz + dist * Math.cos(az) * Math.cos(el)
    );
    camera.lookAt(_camTargetVec);
  }
  setShot('intro', true);
  updateCamera(0.016);

  // ---------------- Story Engine (GSAP Choreography) ----------------
  let runId = 0;
  let activeTweens = [];
  let boxInHands = false;
  let giftShakeAmt = 0;
  let giftShakeT = 0;
  let tissueInHand = false;
  let tissueNoseHold = false;
  let sleeping = false;
  let sleepPhase = 0;
  let snoreState = 0;
  let zClock = 0;
  let letterReading = false;
  let tearing = false;
  let tearSpawnClock = 0;
  let cryingShake = false;
  let chasing = false;
  let chaseTime = 0;
  let chasePos = new THREE.Vector3(0.15, 1.85, 1.25);
  let chaseVel = new THREE.Vector3();
  let chaseGoal = new THREE.Vector3(0.55, 1.92, 1.25);
  let chaseRetarget = 0;
  let chaseTrailClock = 0;
  let heartCaughtCb = null;
  let heartDodges = 0;
  let heartTapGuard = 0;

  function alive(id) { return id === runId; }

  function trackTween(tw) {
    activeTweens.push(tw);
    return tw;
  }

  function wait(ms, id) {
    return new Promise((resolve) => {
      const tid = setTimeout(() => {
        if (alive(id)) resolve(true);
      }, ms);
      trackTween({ kill: () => clearTimeout(tid) });
    });
  }

  function tween(sec, fn, id, ease = 'none') {
    return new Promise((resolve) => {
      if (!alive(id)) return;
      if (sec <= 0) {
        fn(1);
        resolve(true);
        return;
      }
      const proxy = { k: 0 };
      const tw = gsap.to(proxy, {
        k: 1,
        duration: sec,
        ease,
        onUpdate: () => {
          if (alive(id)) fn(proxy.k);
        },
        onComplete: () => {
          if (alive(id)) resolve(true);
        },
      });
      trackTween(tw);
    });
  }

  function moveObj(obj, from, to, sec, arcH, id, onStep, ease = 'power2.inOut') {
    const f = from.clone();
    const dest = to.clone();
    return tween(sec, (k) => {
      obj.position.lerpVectors(f, dest, k);
      obj.position.y += Math.sin(k * Math.PI) * arcH;
      if (onStep) onStep(k, k);
    }, id, ease);
  }

  function squashPulse(peakY = 0.80, settleY = 1.0, downSec = 0.14, upSec = 0.36) {
    const tl = gsap.timeline();
    tl.to(char.stretchState, { y: peakY, duration: downSec, ease: 'power2.out' })
      .to(char.stretchState, { y: settleY, duration: upSec, ease: 'elastic.out(1, 0.45)' });
    trackTween(tl);
    return tl;
  }

  function waitTap(label, id, guardMs = 350) {
    return new Promise((resolve) => {
      if (!alive(id)) return;
      tapLabelEl.textContent = label;
      const promptEl = tapLayer.querySelector('.tap-prompt');
      if (promptEl) promptEl.classList.toggle('hidden', !label);
      tapLayer.classList.remove('hidden');
      const openedAt = performance.now();
      const handler = (ev) => {
        if (!alive(id)) {
          tapLayer.removeEventListener('click', handler);
          return;
        }
        if (performance.now() - openedAt < guardMs) return;
        const cx = ev.clientX || window.innerWidth / 2;
        const cy = ev.clientY || window.innerHeight * 0.8;
        showRipple(cx, cy);
        tryRoomEasterEgg(cx, cy);
        vibrate(10);
        audio.sfx.tap();
        tapLayer.removeEventListener('click', handler);
        tapLayer.classList.add('hidden');
        resolve(true);
      };
      tapLayer.addEventListener('click', handler);
    });
  }

  function waitTissueDrag(label, id) {
    return new Promise((resolve) => {
      if (!alive(id)) return;
      tapLabelEl.textContent = label;
      const promptEl = tapLayer.querySelector('.tap-prompt');
      if (promptEl) promptEl.classList.toggle('hidden', !label);
      tapLayer.classList.remove('hidden');

      const openedAt = performance.now();
      let dragging = false;
      let activePointerId = null;
      let startX = 0, startY = 0;
      const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1.45);
      const hitPt = new THREE.Vector3();
      const noseScreen = new THREE.Vector3();

      const finish = (usedDrag) => {
        cleanup();
        tapLayer.classList.add('hidden');
        vibrate(12);
        resolve(usedDrag);
      };

      const updateTissueToPointer = (ev) => {
        const noseW = char.getNoseWorldPos();
        dragPlane.constant = -noseW.z;
        ndc.set((ev.clientX / window.innerWidth) * 2 - 1, -(ev.clientY / window.innerHeight) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(dragPlane, hitPt)) {
          props.flyingTissue.position.set(
            clamp(hitPt.x, -1.0, 1.0),
            clamp(hitPt.y, FLOOR_Y + 0.14, 2.15),
            noseW.z + 0.06
          );
          props.flyingTissue.scale.setScalar(1.12);
          props.flyingTissue.rotation.z = (ev.clientX - startX) * -0.004;
        }
        noseScreen.copy(noseW).project(camera);
        const nsx = (noseScreen.x * 0.5 + 0.5) * window.innerWidth;
        const nsy = (-noseScreen.y * 0.5 + 0.5) * window.innerHeight;
        const dist2D = Math.hypot(ev.clientX - nsx, ev.clientY - nsy);
        const dist3D = props.flyingTissue.position.distanceTo(noseW);
        return dist3D < 0.56 || dist2D < 92 || (startY - ev.clientY) > 135;
      };

      const onDown = (ev) => {
        if (!alive(id) || performance.now() - openedAt < 300) return;
        if (ev.cancelable) ev.preventDefault();
        dragging = true;
        activePointerId = ev.pointerId;
        try { tapLayer.setPointerCapture(ev.pointerId); } catch {}
        startX = ev.clientX;
        startY = ev.clientY;
        props.flyingTissue.visible = true;
        props.flyingTissue.scale.setScalar(1.0);
        props.flyingTissue.position.set(-0.62, FLOOR_Y + 0.34, 1.45);
        updateTissueToPointer(ev);
        audio.sfx.rustle();
      };

      const onMove = (ev) => {
        if (!dragging || !alive(id)) return;
        if (activePointerId !== null && ev.pointerId !== activePointerId) return;
        if (ev.cancelable) ev.preventDefault();
        if (updateTissueToPointer(ev)) {
          dragging = false;
          finish(true);
        }
      };

      const onUp = (ev) => {
        if (!dragging || !alive(id)) return;
        if (activePointerId !== null && ev.pointerId !== activePointerId) return;
        dragging = false;
        try { tapLayer.releasePointerCapture(ev.pointerId); } catch {}
        const moved = Math.hypot(ev.clientX - startX, ev.clientY - startY);
        const upDelta = startY - ev.clientY;
        if (upDelta > 38 || updateTissueToPointer(ev)) {
          finish(true);
        } else if (moved < 18) {
          showRipple(ev.clientX, ev.clientY);
          finish(false);
        } else {
          props.flyingTissue.visible = false;
        }
      };

      function cleanup() {
        tapLayer.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      }

      tapLayer.addEventListener('pointerdown', onDown, { passive: false });
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  }

  function waitLetterTap(id) {
    return new Promise((resolve) => {
      if (!alive(id)) return;
      letterFromEl.textContent = person.name;
      renderWords(letterBodyEl, person.message, 600, 45);
      const innerEl = letterCardEl ? letterCardEl.querySelector('.letter-inner') : null;
      if (innerEl) innerEl.scrollTop = 0;

      const words = String(person.message || '').trim().split(/\s+/);
      const fillMs = Math.max(1200, 600 + words.length * 45 + 300);
      if (letterProgressEl) {
        letterProgressEl.style.transition = 'none';
        letterProgressEl.style.transform = 'scaleX(0)';
        void letterProgressEl.offsetWidth;
        letterProgressEl.style.transition = `transform ${fillMs}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
        letterProgressEl.style.transform = 'scaleX(1)';
      }

      let autoScrollActive = true;
      const stopAutoScroll = () => { autoScrollActive = false; };
      if (innerEl) {
        innerEl.addEventListener('touchstart', stopAutoScroll, { passive: true });
        innerEl.addEventListener('wheel', stopAutoScroll, { passive: true });
      }
      const scrollTick = setInterval(() => {
        if (!alive(id) || !innerEl || !autoScrollActive) return;
        const maxS = innerEl.scrollHeight - innerEl.clientHeight;
        if (maxS > 2) innerEl.scrollTop += 0.9;
      }, 45);

      letterEl.classList.remove('hidden');
      if (letterCardEl) {
        motionAnimate(
          letterCardEl,
          { opacity: [0, 1], y: [36, 0], scale: [0.92, 1] },
          { type: 'spring', stiffness: 280, damping: 24 }
        );
        const badge = letterCardEl.querySelector('.letter-seal-badge');
        if (badge) {
          motionAnimate(
            badge,
            { scale: [0.2, 1.18, 1], rotate: [-18, 6, 0] },
            { type: 'spring', stiffness: 420, damping: 18, delay: 0.25 }
          );
        }
      }

      const openedAt = performance.now();
      let downY = 0;
      let dragged = false;
      const onDown = (ev) => {
        downY = ev.clientY || (ev.touches && ev.touches[0]?.clientY) || 0;
        dragged = false;
      };
      const onMove = (ev) => {
        const y = ev.clientY || (ev.touches && ev.touches[0]?.clientY) || 0;
        if (Math.abs(y - downY) > 10) dragged = true;
      };
      const cleanup = () => {
        clearInterval(scrollTick);
        letterEl.removeEventListener('pointerdown', onDown);
        letterEl.removeEventListener('pointermove', onMove);
        letterEl.removeEventListener('click', handler);
      };
      const handler = (ev) => {
        if (!alive(id)) { cleanup(); return; }
        if (dragged) return;
        if (performance.now() - openedAt < 1500) return;
        showRipple(ev.clientX || window.innerWidth / 2, ev.clientY || window.innerHeight * 0.8);
        vibrate(10);
        audio.sfx.tap();
        cleanup();
        resolve(true);
      };
      letterEl.addEventListener('pointerdown', onDown, { passive: true });
      letterEl.addEventListener('pointermove', onMove, { passive: true });
      letterEl.addEventListener('click', handler);
    });
  }

  function handleChaseTap(ev) {
    if (!chasing) return;
    if (performance.now() < heartTapGuard) return;
    const tx = ev.clientX;
    const ty = ev.clientY;
    showRipple(tx, ty);

    const p = props.heart.position.clone().project(camera);
    const sx = (p.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-p.y * 0.5 + 0.5) * window.innerHeight;
    const dist = Math.hypot(tx - sx, ty - sy);

    const anyMode = catchPillEl.classList.contains('hidden');
    if (anyMode || dist <= 96) {
      heartTapGuard = performance.now() + 340;
      if (!anyMode && heartDodges < 2) {
        heartDodges++;
        const nextSide = tx < window.innerWidth * 0.5 ? 1 : -1;
        chaseGoal.set(
          0.15 + nextSide * (0.58 + Math.random() * 0.28),
          1.62 + Math.random() * 0.55,
          1.28
        );
        chaseVel.set(nextSide * 3.8, 2.2, 0.4);
        chaseRetarget = 1.1;
        audio.sfx.boing();
        vibrate(14);
        props.spawnSparkles(props.heart.position, 14, 0.85, '#ff9ec2');
        setCaption(heartDodges === 1 ? 'Hey, quit running laps and come back here!' : 'Too quick! Grab it already!');
        motionAnimate(catchPillEl, { scale: [1, 1.12, 1] }, { type: 'spring', stiffness: 480, damping: 18 });
      } else {
        chasing = false;
        props.heartTargetRing.material.opacity = 0;
        catchPillEl.classList.add('hidden');
        tapLayer.classList.add('hidden');
        props.spawnConfetti(props.heart.position, 28, 1.9);
        vibrate([15, 30, 15]);
        if (heartCaughtCb) {
          const cb = heartCaughtCb;
          heartCaughtCb = null;
          cb();
        }
      }
    }
  }

  // ---------------- Reset Everything ----------------
  function resetScene() {
    runId++;
    for (const tw of activeTweens) tw.kill();
    activeTweens = [];
    gsap.killTweensOf(camState);
    gsap.killTweensOf(char.root.position);
    gsap.killTweensOf(char.body.rotation);
    gsap.killTweensOf(char.stretchState);

    boxInHands = false;
    giftShakeAmt = 0;
    tissueInHand = false;
    tissueNoseHold = false;
    sleeping = false;
    sleepPhase = 0;
    snoreState = 0;
    zClock = 0;
    letterReading = false;
    tearing = false;
    cryingShake = false;
    chasing = false;
    heartCaughtCb = null;
    heartDodges = 0;

    setCaption('');
    catchPillEl.classList.add('hidden');
    tapLayer.classList.add('hidden');
    letterEl.classList.add('hidden');
    replyEl.classList.add('hidden');
    flashEl.style.opacity = '0';

    char.reset();
    char.root.position.set(0.4, 0.72, -1.0);
    char.body.rotation.x = -1.15;
    room.reset();
    props.reset();
    props.chestDoor.position.set(0, 0.015, 0.142);
    props.chestGlow.position.set(0, 0.015, 0.165);
    char.chestBone.add(props.chestDoor, props.chestGlow);
    setShot('sleep', true);
  }

  // ---------------- The Story (GSAP + Skeletal Clips) ----------------
  async function playStory() {
    resetScene();
    const id = runId;
    const standPos = new THREE.Vector3(0.15, HIP_STAND_Y, 1.0);
    const giftLand = new THREE.Vector3(0.15, FLOOR_Y + room.giftH * 0.5, 1.50);
    const giftHover = new THREE.Vector3(0.4, 2.55, -1.42);
    const headTop = new THREE.Vector3(0.4, 1.78, -1.35);

    // CHAPTER 1 & 2: CONTINUOUS PIXAR OPENING SHORT
    setProgress(1);
    audio.playMusic('lullaby', 0.8);
    setShot('sleep', 1.15);
    sleeping = true;
    props.snotBubble.visible = true;

    await wait(650, id);
    if (!alive(id)) return;
    setCaption('Five more minutes. Zero rent. Still dreaming.');

    await wait(2400, id);
    if (!alive(id)) return;

    // Gift glides up close-up with anticipation + sparkle burst so friend sees their name!
    setCaption('');
    setShot('giftShow', 0.85);
    room.giftGlow.material.opacity = 0.95;
    room.giftSp.material.opacity = 1;
    audio.sfx.chime();
    props.spawnSparkles(room.gift.position, 16, 0.75);

    const gStart = room.gift.position.clone();
    const gShowcase = new THREE.Vector3(0.06, 1.38, 1.48);
    await moveObj(room.gift, gStart, gShowcase, 0.95, 0.55, id, (k) => {
      room.gift.rotation.set(0.06, lerp(0.32, 0.02, k), 0);
      room.gift.scale.setScalar(lerp(1.0, 1.32, k));
    }, 'back.out(1.25)');
    if (!alive(id)) return;
    setCaption('Wait, is that a gift floating in here?!');
    props.spawnSparkles(gShowcase, 14, 0.7, '#ffe69a');
    await wait(1200, id);
    if (!alive(id)) return;

    // Flies above sleeping head & BONK!
    setCaption('');
    setShot('giftFlight', 0.9);
    let trailAcc = 0;
    await moveObj(room.gift, gShowcase, giftHover, 1.2, 1.1, id, (k) => {
      room.gift.rotation.y = k * Math.PI * 4;
      room.gift.scale.setScalar(lerp(1.32, 1.0, k));
      trailAcc += 1;
      if (trailAcc % 8 === 0) props.spawnSparkles(room.gift.position, 2, 0.25);
    }, 'power2.inOut');
    if (!alive(id)) return;
    room.giftGlow.material.opacity = 0;
    room.giftSp.material.opacity = 0;

    setShot('sleep', 0.5);
    await wait(480, id);
    if (!alive(id)) return;

    // Fast accelerating drop onto head
    audio.sfx.whistle();
    await tween(0.68, (k) => {
      room.gift.position.lerpVectors(giftHover, headTop, k);
    }, id, 'power2.in');
    if (!alive(id)) return;

    // BONK! Micro compression recoil -> spring upright jolt -> dizzy wobble & flying cap!
    sleeping = false;
    props.spawnSparkles(props.snotBubble.position.clone(), 16, 0.9, '#c8f0ff');
    props.snotBubble.visible = false;
    props.zLetters.forEach((z) => { z.visible = false; });
    audio.stopMusicDead();
    audio.sfx.bonk();
    vibrate([18, 35, 22]);
    addShake(0.09);
    props.spawnSparkles(headTop, 22, 1.2, '#ffffff');
    face.setMood('shocked');
    char.setPose('startle');
    char.playClip('sit', 0.20);
    squashPulse(0.72, 1.0, 0.08, 0.48);
    room.setLampOn(true);
    props.dizzyStars.position.set(0.4, 1.65, -0.78);
    props.dizzyStars.visible = true;

    // Cat wakes, hops, and watches him wake up!
    props.setCatAwake(true);
    props.triggerCatHappy();
    props.setCatLookTarget(new THREE.Vector3(0.4, 1.3, -0.65));
    trackTween(gsap.to(props.cat.position, { y: 0.84, duration: 0.45, keyframes: { y: [0.84, 1.12, 0.84] }, ease: 'power1.out' }));

    // Nightcap flies spinning onto cat's head
    scene.add(char.capMesh);
    char.capMesh.position.set(0.4, 1.6, -1.05);
    const capStart = char.capMesh.position.clone();
    const capEnd = new THREE.Vector3(0.92, 1.09, -0.45);
    moveObj(char.capMesh, capStart, capEnd, 1.0, 1.15, id, (k) => {
      char.capMesh.rotation.z = k * Math.PI * 4;
      char.capMesh.scale.setScalar(lerp(0.94, 0.48, k));
    }, 'power1.out').then((ok) => {
      if (!ok) return;
      audio.sfx.meow();
      props.catHead.add(char.capMesh);
      char.capMesh.position.set(0, 0.08, -0.01);
      char.capMesh.rotation.set(0, Math.PI * 0.5, 0);
      char.capMesh.scale.setScalar(0.38);
    });

    // Gift bounces onto floor
    moveObj(room.gift, headTop, giftLand, 0.95, 0.9, id, (k) => {
      room.gift.rotation.x = k * Math.PI * 2;
      room.gift.rotation.z = k * Math.PI * 1.4;
    }, 'power1.out').then((ok) => {
      if (!ok) return;
      room.gift.rotation.set(0, 0.1, 0);
      audio.sfx.thud();
      addShake(0.045);
      props.spawnDustRing(new THREE.Vector3(giftLand.x, FLOOR_Y + 0.05, giftLand.z));
    });

    // Sit cleanly behind the folded duvet so blanket rests naturally across his knees!
    room.setDuvet('lap');
    trackTween(gsap.to(char.body.rotation, { x: 0.02, y: 0.06, duration: 0.58, ease: 'back.out(2.0)' }));
    trackTween(gsap.to(char.root.position, { x: 0.4, y: 0.76, z: -0.82, duration: 0.58, ease: 'power2.out' }));

    await wait(1400, id);
    if (!alive(id)) return;
    char.setPose('sore');
    char.setDizzy(true);
    face.setMood('hurt');
    char.setBump(true);
    audio.sfx.birds();

    await wait(2200, id);
    if (!alive(id)) return;
    char.setDizzy(false);
    props.dizzyStars.visible = false;
    char.setBump(false);
    char.setPose('eyes');
    char.setTilt([0.10, 0, 0.06]);
    char.setRubbing(true);
    face.setMood('rubbing');
    audio.sfx.squeak();

    await wait(1750, id);
    if (!alive(id)) return;
    char.setRubbing(false);
    char.setPose('rest');
    char.setTilt('grumpy');
    face.setMood('grumpy');
    setCaption('Ow! Okay, who airmailed a brick onto my head?!');

    await wait(1050, id);
    if (!alive(id)) return;
    setProgress(2);
    audio.playMusic('playful', 0.6);
    setShot('sittingUp', 0.9);
    // Double-take spotting the gift tag on floor!
    trackTween(gsap.to(char.body.rotation, { x: 0.14, y: 0, duration: 0.36, ease: 'power2.out' }));
    face.setMood('touched');
    char.setTilt('warm');
    char.setPose('chin');
    await wait(280, id);
    if (!alive(id)) return;
    squashPulse(0.94, 1.04, 0.14, 0.36);
    setCaption(`Wow, a gift from you, it is amazing! Thanks, ${person.name}, let us open it right now!`);

    await wait(1450, id);
    if (!alive(id)) return;

    // OUT OF BED: 4-phase physical climb -> hip pivot -> crouch anticipation -> mid-air tuck jump -> plush landing -> bouncy walk!
    face.setMood('happy');
    char.setTilt('zero');
    char.setPose('open');
    room.setDuvet('heap');
    audio.sfx.flip();

    // 1. Hip pivot & scoot to foot of mattress
    trackTween(gsap.to(char.body.rotation, { x: 0.06, y: 0.22, duration: 0.36, ease: 'power2.out' }));
    await tween(0.36, (k) => {
      char.root.position.set(lerp(0.4, 0.28, k), lerp(0.76, 0.76, k), lerp(-0.82, -0.35, k));
    }, id, 'power2.out');
    if (!alive(id)) return;

    // 2. Deep athletic crouch anticipation
    char.playClip('crouch', 0.18);
    trackTween(gsap.to(char.stretchState, { y: 0.74, duration: 0.22, ease: 'power2.in' }));
    trackTween(gsap.to(char.root.position, { y: 0.68, duration: 0.22, ease: 'power2.in' }));
    await tween(0.24, (k) => {
      char.body.rotation.x = lerp(0.06, 0.34, k);
      char.body.rotation.y = lerp(0.22, 0.04, k);
    }, id, 'power2.in');
    if (!alive(id)) return;

    // 3. Heroic tuck leap off bed
    audio.sfx.boing();
    setShot('standing', 1.0);
    trackTween(gsap.to(char.stretchState, { y: 1.22, duration: 0.32, ease: 'power2.out' }));
    char.playClip('tuck', 0.16);
    const jStart = char.root.position.clone();
    const jLand = new THREE.Vector3(0.15, HIP_STAND_Y, 0.55);
    props.setCatLookTarget(jLand);
    trackTween(gsap.to(props.cat.position, { y: 0.84, duration: 0.45, keyframes: { y: [0.84, 1.08, 0.84] } }));
    await moveObj(char.root, jStart, jLand, 0.78, 0.92, id, (k) => {
      char.body.rotation.x = lerp(0.34, 0.06, k);
      char.body.rotation.y = lerp(0.04, 0, k);
    }, 'power1.inOut');
    if (!alive(id)) return;

    // 4. Weighted plush crouch landing + rebound into confident walk!
    audio.sfx.thud();
    addShake(0.055);
    props.spawnDustRing(new THREE.Vector3(jLand.x, FLOOR_Y + 0.04, jLand.z));
    room.rugSlippers.visible = false;
    face.setMood('shocked');
    char.setPose('startle');
    char.playClip('crouch', 0.08);
    squashPulse(0.72, 1.0, 0.15, 0.40);
    await tween(0.32, (k) => {
      char.body.rotation.x = 0.06 + Math.sin(k * Math.PI) * 0.20;
    }, id);
    if (!alive(id)) return;

    // Smooth bouncy walk cycle with real arm swing & hip weight transfer
    face.setMood('curious');
    char.setArmSwing(true);
    char.playClip('walk', 0.16);
    await wait(200, id);
    if (!alive(id)) return;

    const wStart = char.root.position.clone();
    audio.sfx.step();
    trackTween(gsap.delayedCall(0.38, () => alive(id) && audio.sfx.step()));
    await tween(0.84, (k) => {
      char.root.position.lerpVectors(wStart, standPos, k);
    }, id, 'power1.inOut');
    if (!alive(id)) return;

    char.setArmSwing(false);
    char.playClip('idle', 0.30);
    char.setPose('stand');
    char.setTilt('zero');
    setCaption('');

    // PICKING IT UP: smooth knee squat -> scoop -> weighted lift heave!
    setShot('pickingUp', 0.8);
    face.setMood('happy');
    char.setTilt('zero');
    char.playClip('crouch', 0.24);
    char.setPose('reach');
    trackTween(gsap.to(char.stretchState, { y: 0.86, duration: 0.48, ease: 'power2.inOut' }));
    await tween(0.52, (k) => {
      char.root.position.y = lerp(HIP_STAND_Y, 0.42, k);
      char.body.rotation.x = lerp(0, 0.28, k);
    }, id, 'power2.inOut');
    if (!alive(id)) return;

    audio.sfx.pop();
    boxInHands = true;
    char.playClip('idle', 0.32);
    squashPulse(0.88, 1.05, 0.16, 0.38);
    await tween(0.62, (k) => {
      char.root.position.y = lerp(0.42, HIP_STAND_Y, k);
      char.body.rotation.x = lerp(0.28, 0, k);
    }, id, 'back.out(1.25)');
    if (!alive(id)) return;

    // Raise beside ear, lean slightly into hip, and shake TOGETHER (synced elbows + shoulders + box!)
    await wait(160, id);
    if (!alive(id)) return;
    char.setPose('listen');
    char.setTilt('listen');
    trackTween(gsap.to(char.body.rotation, { z: -0.05, duration: 0.32, ease: 'power2.out' }));
    face.setMood('curious');
    setCaption('Sounds expensive 👀');

    await wait(380, id);
    if (!alive(id)) return;
    audio.sfx.rattle();
    await tween(0.8, (k) => {
      const a = Math.sin(k * Math.PI);
      giftShakeAmt = a;
      char.setShakingBox(a);
    }, id);
    if (!alive(id)) return;
    giftShakeAmt = 0;
    char.setShakingBox(0);
    await wait(140, id);
    if (!alive(id)) return;
    audio.sfx.rattle();
    await tween(0.8, (k) => {
      const a = Math.sin(k * Math.PI);
      giftShakeAmt = a;
      char.setShakingBox(a);
    }, id);
    if (!alive(id)) return;
    giftShakeAmt = 0;
    char.setShakingBox(0);
    trackTween(gsap.to(char.body.rotation, { z: 0, duration: 0.25, ease: 'power2.out' }));

    char.setPose('hold');
    char.setTilt('zero');
    face.setMood('happy');
    setCaption('');
    await waitTap('Tap to help me unwrap this', id);
    if (!alive(id)) return;

    // THE LETTER
    setProgress(3);
    audio.playMusic('tender', 0.9);
    audio.sfx.fanfare();
    face.setMood('shocked');
    squashPulse(0.86, 1.0, 0.14, 0.42);
    boxInHands = false;

    const lidWorld = new THREE.Vector3();
    room.giftLid.getWorldPosition(lidWorld);
    scene.add(room.giftLid);
    room.giftLid.position.copy(lidWorld);
    props.spawnConfetti(lidWorld, 48, 2.8);
    props.spawnSparkles(lidWorld, 18, 1.0, '#ffe07d');
    moveObj(room.giftLid, lidWorld, new THREE.Vector3(2.3, FLOOR_Y + 0.05, 1.3), 1.0, 1.1, id, (k) => {
      room.giftLid.rotation.z = -k * Math.PI * 3;
    }, 'power1.out');

    props.letterRoll.visible = true;
    props.letterRoll.position.copy(room.gift.position);
    audio.sfx.chime();
    moveObj(props.letterRoll, room.gift.position.clone(), new THREE.Vector3(0.15, 1.48, 1.35), 1.0, 0.35, id, (k) => {
      props.letterRoll.rotation.y = k * Math.PI * 4;
    }, 'power2.out');

    await wait(950, id);
    if (!alive(id)) return;
    face.setMood('amazed');
    moveObj(room.gift, room.gift.position.clone(), new THREE.Vector3(-2.1, FLOOR_Y + 0.14, 1.2), 0.75, 0.7, id, (k) => {
      room.gift.rotation.z = k * Math.PI * 2;
    }, 'power1.out');

    await wait(620, id);
    if (!alive(id)) return;
    char.setPose('scroll');
    await moveObj(props.letterRoll, props.letterRoll.position.clone(), new THREE.Vector3(0.15, 1.02, 1.36), 0.8, 0.15, id);
    if (!alive(id)) return;

    setShot('letter', 0.9);
    char.setGlasses(true);
    char.glasses.position.y = 0.25;
    audio.sfx.click();
    await tween(0.45, (k) => {
      char.glasses.position.y = lerp(0.25, 0, k);
    }, id, 'back.out(2.2)');
    if (!alive(id)) return;

    face.setMood('reading');
    await wait(320, id);
    if (!alive(id)) return;

    props.letterRoll.visible = false;
    props.scroll.visible = true;
    props.scroll.position.set(0.15, 1.02, 1.36);
    props.scroll.rotation.x = 0;
    audio.sfx.rustle();
    await tween(0.78, (k) => {
      const h = Math.max(0.05, k * 1.02);
      props.scrollSheet.scale.y = h;
      props.scrollSheet.position.y = -h * 0.5;
      props.scrollBotRod.position.y = -h;
    }, id, 'power2.out');
    if (!alive(id)) return;
    audio.sfx.thud();
    await tween(0.85, (k) => {
      props.scroll.rotation.x = -k * 0.55;
    }, id, 'power2.inOut');
    if (!alive(id)) return;

    // Continuous buttery head scan while reading!
    letterReading = true;

    trackTween(gsap.delayedCall(2.4, () => {
      if (!alive(id) || !letterReading) return;
      face.setMood('touched');
      audio.sfx.aww();
    }));
    trackTween(gsap.delayedCall(5.6, () => {
      if (!alive(id) || !letterReading) return;
      face.setMood('wobbling');
      audio.sfx.sniff();
    }));
    trackTween(gsap.delayedCall(7.6, () => {
      if (!alive(id) || !letterReading) return;
      face.setWaterfalls(true);
    }));

    await waitLetterTap(id);
    if (!alive(id)) return;
    letterReading = false;
    letterEl.classList.add('hidden');
    char.setTilt('zero');

    // REALISTIC EMOTIONAL BREAKDOWN (skeletal sob + interactive tissue drag!)
    setShot('crying', 0.9);
    props.scroll.visible = false;
    props.spawnSparkles(new THREE.Vector3(0.15, 0.9, 1.35), 14, 0.6);
    audio.sfx.sniff();
    char.setTilt([-0.14, 0, -0.05]);
    await tween(0.6, (k) => {
      char.glasses.position.y = -k * 0.55;
    }, id, 'power2.in');
    if (!alive(id)) return;
    char.setGlasses(false);
    char.glasses.position.y = 0;

    await wait(850, id);
    if (!alive(id)) return;
    face.setMood('bawling');
    face.setWaterfalls(true);
    char.playClip('sob', 0.4);
    char.setPose('eyes');
    char.setRubbing(true);
    cryingShake = true;
    setCaption('Okay wait, who is cutting onions right beside my bed?');
    await wait(1400, id);
    if (!alive(id)) return;
    char.setRubbing(false);
    // Keep hands raised near cheeks trembling in 'cry' pose instead of dropping stiffly to sides!
    char.setPose('cry');
    char.setTilt([-0.10, 0, 0.08]);
    audio.sfx.sniff();

    // Cat hops down & opens yellow umbrella
    await wait(680, id);
    if (!alive(id)) return;
    audio.sfx.meow();
    props.triggerCatHappy();
    await moveObj(props.cat, props.cat.position.clone(), new THREE.Vector3(0.95, FLOOR_Y, 1.10), 0.65, 0.65, id, (k) => {
      props.cat.rotation.y = lerp(-Math.PI * 0.62, -Math.PI * 0.85, k);
    }, 'power1.out');
    if (!alive(id)) return;
    props.umbrella.visible = true;
    props.umbrella.scale.setScalar(0.01);
    trackTween(gsap.to(props.umbrella.scale, { x: 1, y: 1, z: 1, duration: 0.38, ease: 'back.out(2.0)' }));

    await wait(750, id);
    if (!alive(id)) return;
    props.tissueBox.visible = true;
    props.tissueBox.scale.setScalar(1.22);
    const tbStart = new THREE.Vector3(-0.62, 2.5, 1.40);
    const tbEnd = new THREE.Vector3(-0.62, FLOOR_Y, 1.40);
    await tween(0.55, (k) => {
      props.tissueBox.position.lerpVectors(tbStart, tbEnd, k);
    }, id, 'power2.in');
    if (!alive(id)) return;
    audio.sfx.thud();
    addShake(0.035);
    props.spawnSparkles(new THREE.Vector3(-0.62, FLOOR_Y + 0.35, 1.45), 14, 0.7, '#b8f3ff');
    await tween(0.32, (k) => {
      const sq = 1 - Math.sin(k * Math.PI) * 0.28;
      props.tissueBox.scale.set(1.22 / Math.sqrt(sq), 1.22 * sq, 1.22 / Math.sqrt(sq));
    }, id);
    props.tissueBox.scale.setScalar(1.22);
    setCaption('Definitely not getting emotional, it is just dusty in here. Pass a tissue up quick.');

    cryingShake = false;
    audio.sfx.sniff();
    let ballIdx = 0;
    const honkDurs = [0.85, 0.85, 1.1];
    const dragPrompts = [
      'Pass a tissue up here ↑',
      'Still dusty, pass one more ↑',
      'Last tissue, strictly for the dust ↑',
    ];
    for (let h = 0; h < 3; h++) {
      const usedDrag = await waitTissueDrag(dragPrompts[h], id);
      if (!alive(id)) return;
      props.tissueBox.scale.setScalar(1.0);

      if (!usedDrag) {
        char.setTilt([0.16, -0.35, -0.14]);
        char.setPose('pullBox');
        await tween(0.34, (k) => {
          char.body.rotation.y = lerp(0, -0.28, k);
          char.root.position.x = lerp(0.15, -0.02, k);
        }, id, 'power2.out');
        if (!alive(id)) return;

        audio.sfx.rustle();
        props.flyingTissue.visible = true;
        props.flyingTissue.scale.setScalar(0.85);
        tissueInHand = true;
        await tween(0.38, (k) => {
          char.body.rotation.y = lerp(-0.28, 0, k);
          char.root.position.x = lerp(-0.02, 0.15, k);
          props.flyingTissue.scale.setScalar(lerp(0.85, 1.15, k));
        }, id, 'power2.out');
        if (!alive(id)) return;
      }

      tissueInHand = false;
      tissueNoseHold = true;
      char.setPose('nose');
      // Quick inhale head-back anticipation before comedic HONK!
      char.setTilt([-0.14, 0, 0]);
      face.setMood('honking');
      if (h === 1) setCaption('Ignore how loud that was.');
      await wait(160, id);
      if (!alive(id)) return;

      char.setTilt([0.14, 0, 0]);
      audio.sfx.honk();
      vibrate(14);
      addShake(0.05);
      squashPulse(0.84, 1.0, 0.14, 0.45);
      await tween(honkDurs[h], (k) => {
        const wipe = Math.sin(k * Math.PI * 6) * 0.065;
        char.setArmTarget(-1, -0.075 + wipe, 0.85, 0.30);
        char.setArmTarget(1, 0.075 + wipe, 0.85, 0.30);
        const puff = 1.12 + Math.abs(Math.sin(k * Math.PI * 6)) * 0.36;
        props.flyingTissue.scale.set(puff, puff * 0.92, puff);
        props.flyingTissue.rotation.z = wipe * 3.2;
      }, id);
      if (!alive(id)) return;

      tissueNoseHold = false;
      audio.sfx.crinkle();
      const noseW = props.flyingTissue.position.clone();
      props.spawnSparkles(noseW.clone().add(new THREE.Vector3(0, 0, 0.08)), 6, 0.45, '#eef6ff');
      props.flyingTissue.visible = false;
      props.flyingTissue.scale.setScalar(1);
      char.setPose('stand');

      for (let b = 0; b < 6 && ballIdx < 18; b++, ballIdx++) {
        const tb = props.tissueBalls[ballIdx];
        tb.mesh.visible = true;
        tb.mesh.position.copy(noseW);
        const dir = b % 2 === 0 ? -1 : 1;
        tb.vx = dir * (0.85 + Math.random() * 1.15);
        tb.vy = 1.45 + Math.random() * 0.95;
        tb.vz = (Math.random() - 0.5) * 1.25;
        tb.active = true;
      }
      // Keep hands up in cry pose between blows if another tissue remains
      if (h < 2) char.setPose('cry');
      await wait(160, id);
      if (!alive(id)) return;
    }

    setCaption('Allergies cleared. Nothing happened, keep it moving.');

    tearing = false;
    face.setWaterfalls(false);
    props.umbrella.visible = false;
    props.tissueBox.visible = false;
    char.playClip('idle', 0.38);
    face.setMood('warm');
    await wait(350, id);
    if (!alive(id)) return;

    // CHAPTER 4: THE VIP CHEST DOOR (Chai -> Flower -> Sock -> Instant Runaway Heart)
    setProgress(4);
    face.setMood('warm');
    char.setTilt('zero');
    char.setPose('chest');
    setShot('littleDoor', 0.95);
    setCaption('Hold on, I have something for you too. Slide this open.');

    await wait(700, id);
    if (!alive(id)) return;
    props.chestGlow.visible = true;
    audio.sfx.heartbeat();
    await tween(0.48, (k) => { props.chestGlow.material.opacity = Math.sin(k * Math.PI) * 0.9; }, id);
    await wait(130, id);
    if (!alive(id)) return;
    audio.sfx.heartbeat();
    await tween(0.48, (k) => { props.chestGlow.material.opacity = Math.sin(k * Math.PI) * 0.9; }, id);
    props.chestGlow.visible = false;

    char.setPose('stand');
    props.chestDoor.visible = true;
    props.chestDoor.scale.setScalar(0.01);
    audio.sfx.pop();
    trackTween(gsap.to(props.chestDoor.scale, { x: 1, y: 1, z: 1, duration: 0.42, ease: 'back.out(2.2)' }));
    await wait(420, id);
    if (!alive(id)) return;

    await waitTap('Slide open the little door', id);
    if (!alive(id)) return;

    audio.sfx.creak();
    await tween(1.05, (k) => { props.doorHinge.rotation.y = k * 1.9; }, id, 'power2.inOut');
    if (!alive(id)) return;
    audio.sfx.chime();

    const presentPos = new THREE.Vector3(0.15, 0.80, 1.63);

    async function pullOut(obj, captionText, finalScale = 1) {
      char.setPose('dig');
      char.setTilt('curious');
      face.setMood('curious');
      audio.sfx.rustle();
      await wait(900, id);
      if (!alive(id)) return false;

      const doorWorld = char.getHeartWorldPos();
      obj.visible = true;
      obj.position.copy(doorWorld);
      obj.scale.setScalar(0.08);
      char.playClip('happy', 0.3);
      char.setPose('present');
      char.setTilt('zero');
      face.setMood('warm');
      audio.sfx.chime();
      props.spawnSparkles(presentPos, 16, 0.75, '#ffe082');
      setCaption(captionText);
      await tween(1.25, (k) => {
        obj.position.lerpVectors(doorWorld, presentPos, k);
        obj.scale.setScalar(lerp(0.08, finalScale, k));
      }, id, 'back.out(1.35)');
      return alive(id);
    }

    // 1. Chai
    if (!(await pullOut(props.chai, 'First up, hot kadak chai. Strong, warm, and genuinely elite, kind of reminded me of you.', 1.0))) return;
    await waitTap('Take it, there is more', id);
    if (!alive(id)) return;
    char.playClip('idle', 0.3);
    moveObj(props.chai, presentPos, new THREE.Vector3(0.15 - 0.44, FLOOR_Y + 0.02, 1.0 + 0.42), 0.7, 0.35, id);

    // 2. Flower tilted slightly forward, then placed upright inside bud vase!
    props.flower.rotation.set(0.24, 0, 0);
    if (!(await pullOut(props.flower, 'Picked you a flower because you genuinely brighten up every room you walk into.', 1.0))) return;
    await waitTap('Hold on, check what else is inside', id);
    if (!alive(id)) return;
    char.playClip('idle', 0.3);
    const vasePos = new THREE.Vector3(0.15 + 0.44, FLOOR_Y, 1.0 + 0.45);
    props.flowerVase.position.copy(vasePos);
    props.flowerVase.visible = true;
    props.flowerVase.scale.setScalar(0.01);
    trackTween(gsap.to(props.flowerVase.scale, { x: 1, y: 1, z: 1, duration: 0.38, ease: 'back.out(2.0)' }));
    moveObj(props.flower, presentPos, new THREE.Vector3(vasePos.x, FLOOR_Y + 0.08, vasePos.z), 0.7, 0.35, id, (k) => {
      props.flower.rotation.x = lerp(0.24, 0, k);
      props.flower.rotation.z = lerp(0, -0.04, k);
    });

    // 3. Sock
    char.setPose('dig');
    face.setMood('curious');
    audio.sfx.rustle();
    await wait(900, id);
    if (!alive(id)) return;
    const sockOrigin = char.getHeartWorldPos();
    props.sock.visible = true;
    props.sock.position.copy(sockOrigin);
    await tween(0.55, (k) => { props.sock.position.lerpVectors(sockOrigin, presentPos, k); }, id, 'back.out(1.4)');
    if (!alive(id)) return;
    face.setMood('shocked');
    audio.sfx.squeak();
    addShake(0.03);
    setCaption('Whoa, just not this one! Forget you saw that immediately.');
    await wait(1350, id);
    if (!alive(id)) return;
    audio.sfx.whistle();
    await moveObj(props.sock, presentPos, new THREE.Vector3(0.95, FLOOR_Y + 0.25, 1.10), 0.7, 0.95, id, (k) => {
      props.sock.rotation.z = k * Math.PI * 3;
    });
    if (!alive(id)) return;
    audio.sfx.meow();
    props.triggerCatHappy();
    props.catHead.rotation.y = 0.4;

    // 4. Instant Runaway Heart!
    char.setPose('dig');
    char.setTilt('curious');
    face.setMood('curious');
    audio.sfx.rustle();
    await wait(480, id);
    if (!alive(id)) return;

    const heartOrigin = char.getHeartWorldPos();
    props.heart.visible = true;
    props.heart.position.copy(heartOrigin);
    props.heart.scale.setScalar(0.14);
    audio.sfx.boing();
    props.spawnSparkles(heartOrigin, 22, 1.0, '#ff8eb6');
    tween(0.20, (k) => { props.doorHinge.rotation.y = lerp(1.9, 0, k); }, id).then((ok) => {
      if (ok) {
        audio.sfx.thud();
        props.chestDoor.visible = false;
      }
    });

    face.setMood('shocked');
    char.playClip('chase', 0.16);
    char.setPose('chaseUp');
    squashPulse(1.16, 1.0, 0.14, 0.35);
    setShot('chase', 0.75);
    props.heart.scale.setScalar(0.36);
    await moveObj(props.heart, heartOrigin, new THREE.Vector3(0.48, 2.04, 1.28), 0.62, 0.45, id, (k) => {
      props.heart.scale.setScalar(lerp(0.14, 0.36, k));
    }, 'power2.out');
    if (!alive(id)) return;

    face.setMood('nervous');
    setCaption('HOLD ON, MY HEART JUST GOT EXCITED AND TOOK OFF!');
    catchPillEl.textContent = 'Tap to catch it before it runs another lap!';
    catchPillEl.classList.remove('hidden');
    motionAnimate(catchPillEl, { opacity: [0, 1], y: [18, 0], scale: [0.9, 1] }, { type: 'spring', stiffness: 360, damping: 22 });
    tapLabelEl.textContent = '';
    const promptEl = tapLayer.querySelector('.tap-prompt');
    if (promptEl) promptEl.classList.add('hidden');
    tapLayer.classList.remove('hidden');
    chasing = true;
    chaseTime = 0;
    chasePos.copy(props.heart.position);
    chaseVel.set(1.4, 0.6, 0);
    chaseGoal.set(0.68, 2.02, 1.28);
    chaseRetarget = 0.9;
    heartDodges = 0;
    heartTapGuard = performance.now() + 280;

    const fallbackTimer = gsap.delayedCall(9.0, () => {
      if (!chasing || !alive(id)) return;
      catchPillEl.classList.add('hidden');
      tapLabelEl.textContent = 'Tap anywhere to catch it';
      const pEl = tapLayer.querySelector('.tap-prompt');
      if (pEl) pEl.classList.remove('hidden');
    });
    trackTween(fallbackTimer);

    await new Promise((resolve) => {
      heartCaughtCb = () => {
        fallbackTimer.kill();
        resolve(true);
      };
    });
    if (!alive(id)) return;

    // CAUGHT! Proudly grab it & hold it out!
    setShot('littleDoor', 0.85);
    char.playClip('happy', 0.25);
    face.setMood('joyful');
    char.setTilt('zero');
    char.setPose('present');
    props.heart.rotation.set(0, 0, 0);
    audio.sfx.chime();
    squashPulse(0.84, 1.0, 0.14, 0.42);
    setCaption('Got it back. Steady now, I promise.');
    await moveObj(props.heart, props.heart.position.clone(), new THREE.Vector3(0.15, 0.92, 1.61), 0.55, 0.25, id, (k) => {
      props.heart.scale.setScalar(lerp(0.36, 0.34, k));
      char.root.position.x = lerp(char.root.position.x, 0.15, k);
      char.root.position.y = lerp(char.root.position.y, HIP_STAND_Y, k);
      char.body.rotation.y = lerp(char.body.rotation.y, 0, k);
    }, 'back.out(1.25)');
    if (!alive(id)) return;
    props.spawnSparkles(new THREE.Vector3(0.15, 0.92, 1.61), 20, 0.85, '#ff8eb6');
    await wait(1150, id);
    if (!alive(id)) return;

    // CHAPTER 5: GIVING IT (true skeletal BOTH KNEES kneel!)
    setProgress(5);
    audio.playMusic('finale', 0.9);
    audio.sfx.chime();
    setShot('giving', 0.9);
    props.heart.scale.setScalar(0.30);
    char.playClip('kneel', 0.52);
    char.setPose('offer');
    char.setTilt('warm');
    face.setMood('warm');
    setCaption('');

    const kStart = char.root.position.clone();
    const hStart = props.heart.position.clone();
    const hOffer = new THREE.Vector3(0.15, 0.72, 1.56);
    await tween(0.75, (k) => {
      char.root.position.set(kStart.x, lerp(kStart.y, HIP_STAND_Y, k), kStart.z);
      props.heart.position.lerpVectors(hStart, hOffer, k);
    }, id, 'power2.inOut');
    if (!alive(id)) return;

    audio.sfx.thud();
    squashPulse(0.88, 1.0, 0.12, 0.35);
    props.spawnSparkles(hOffer, 16, 0.75, '#ff8eb6');
    props.catHead.rotation.y = -0.3;

    await wait(480, id);
    if (!alive(id)) return;
    face.setMood('joyful');
    setCaption('I have something for you.');

    await wait(480, id);
    if (!alive(id)) return;
    await waitTap('Tap to open my heart', id);
    if (!alive(id)) return;

    // Finale: heart flies toward camera spinning, warm glow -> Reply Card!
    setCaption('');
    audio.sfx.fanfare();
    const camFront = new THREE.Vector3(camera.position.x, camera.position.y - 0.10, camera.position.z - 0.85);
    await moveObj(props.heart, hOffer, camFront, 0.9, 0.2, id, (k) => {
      props.heart.rotation.y = k * Math.PI * 2;
      props.heart.scale.setScalar(lerp(0.30, 0.72, k));
      if (k > 0.45) {
        flashEl.style.opacity = String(clamp((k - 0.45) / 0.5, 0, 1));
      }
    }, 'power2.in');
    if (!alive(id)) return;

    props.heart.visible = false;
    char.setPose('open');
    props.spawnConfetti(new THREE.Vector3(0.15, 2.0, 1.3), 70, 3.0);
    showReplyOverlay(person);

    await tween(1.0, (k) => {
      flashEl.style.opacity = String(1 - k);
    }, id, 'power2.out');
  }

  // ---------------- Wire Controls ----------------
  soundBtn.onclick = (ev) => {
    ev.stopPropagation();
    audio.unlock();
    const nextMuted = !audio.isMuted();
    audio.setMuted(nextMuted);
    soundBtn.classList.toggle('muted', nextMuted);
  };

  tapLayer.addEventListener('click', handleChaseTap);

  wireReplyCard(person, audio, () => {
    playStory();
  });

  statusEl.classList.add('hidden');
  introEl.classList.remove('hidden');

  openBtn.onclick = (ev) => {
    showRipple(ev.clientX || window.innerWidth / 2, ev.clientY || window.innerHeight * 0.8);
    audio.unlock();
    audio.sfx.tap();
    introEl.classList.add('hidden');
    soundBtn.classList.remove('hidden');
    playStory();
  };

  // ---------------- Frame Loop (THREE.Timer + renderer.setAnimationLoop) ----------------
  const timer = new THREE.Timer();
  timer.connect(document);

  renderer.setAnimationLoop(() => {
    timer.update();
    const rawDt = Math.max(0.001, timer.getDelta());

    if (rawDt > 0.065) {
      slowFrames += rawDt > 0.14 ? 3 : 1;
      if (slowFrames >= 8 && maxPR > 1) {
        maxPR = 1;
        resize();
        slowFrames = 8;
      } else if (slowFrames >= 14 && composer) {
        composer = null;
        slowFrames = 0;
      }
    } else {
      slowFrames = Math.max(0, slowFrames - 1);
    }

    const dt = Math.min(0.05, rawDt);

    // Live sleep snot bubble anchored cleanly to nostril world position!
    if (sleeping) {
      sleepPhase += dt;
      const cyc = (sleepPhase % 3.8) / 3.8;
      if (cyc < 0.08 && snoreState === 0) {
        audio.sfx.snoreIn();
        snoreState = 1;
      } else if (cyc > 0.5 && snoreState === 1) {
        audio.sfx.snoreOut();
        snoreState = 0;
      }
      const noseW = char.getNoseWorldPos();
      props.snotBubble.position.copy(noseW).add(new THREE.Vector3(0.01, -0.01, 0.01));
      props.snotBubble.quaternion.copy(camera.quaternion);
      const swell = cyc < 0.62
        ? Math.pow(cyc / 0.62, 1.3) * 1.18
        : (1 - (cyc - 0.62) / 0.38) * 1.18;
      const wobble = cyc > 0.45 && cyc < 0.72 ? Math.sin(sleepPhase * 28) * 0.08 : 0;
      props.snotBubble.scale.set(
        Math.max(0.06, swell + wobble),
        Math.max(0.06, swell - wobble * 0.6),
        Math.max(0.06, swell)
      );

      zClock += dt;
      props.zLetters.forEach((z, i) => {
        const zPh = (zClock * 0.38 + i / 3) % 1;
        z.visible = true;
        z.position.set(noseW.x + 0.20 + zPh * 0.35 + Math.sin(zPh * 6 + i) * 0.05, noseW.y + 0.25 + zPh * 0.65, noseW.z + 0.1);
        const s = 0.14 + zPh * 0.12;
        z.scale.set(s, s, 1);
        z.material.opacity = zPh < 0.2 ? zPh * 5 : (1 - zPh) * 1.1;
      });
    }

    // Spring-physics teasing heart chase
    if (chasing) {
      chaseTime += dt;
      chaseRetarget -= dt;
      if (chaseRetarget <= 0) {
        const side = chaseGoal.x > 0.15 ? -1 : 1;
        chaseGoal.set(
          0.15 + side * (0.55 + Math.random() * 0.32),
          1.66 + Math.random() * 0.48,
          1.28
        );
        chaseRetarget = 0.85 + Math.random() * 0.55;
      }
      const targetY = chaseGoal.y + Math.sin(chaseTime * 4.4) * 0.11;
      const kSpring = 18.0;
      const kDamp = 4.6;
      chaseVel.x += ((chaseGoal.x - chasePos.x) * kSpring - chaseVel.x * kDamp) * dt;
      chaseVel.y += ((targetY - chasePos.y) * kSpring - chaseVel.y * kDamp) * dt;
      chasePos.x = clamp(chasePos.x + chaseVel.x * dt, -0.78, 1.08);
      chasePos.y = clamp(chasePos.y + chaseVel.y * dt, 1.48, 2.32);

      props.heart.position.copy(chasePos);
      const speed = Math.hypot(chaseVel.x, chaseVel.y);
      const sx = 1 + clamp(speed * 0.055, 0, 0.24);
      props.heart.scale.set(0.36 * sx, 0.36 / Math.sqrt(sx), 0.36);
      props.heart.rotation.z = clamp(-chaseVel.x * 0.16, -0.45, 0.45);
      props.heart.rotation.y = Math.sin(chaseTime * 3.1) * 0.32;

      const rp = (chaseTime * 1.6) % 1;
      props.heartTargetRing.scale.setScalar(0.88 + rp * 0.72);
      props.heartTargetRing.material.opacity = (1 - rp) * 0.75;

      chaseTrailClock += dt;
      if (chaseTrailClock > 0.11) {
        chaseTrailClock = 0;
        props.spawnSparkles(chasePos, 1, 0.22, '#ff9ec2');
      }

      const dx = chasePos.x - 0.15;
      char.root.position.x = damp(char.root.position.x, clamp(0.15 + dx * 0.72, -0.82, 1.04), 7.5, dt);
      char.root.position.y = HIP_STAND_Y + Math.abs(Math.sin(chaseTime * 8.2)) * 0.085;
      char.body.rotation.y = damp(char.body.rotation.y, clamp(dx * 0.44, -0.48, 0.48), 7.0, dt);
      char.setTilt([-0.22, clamp(dx * 0.42, -0.42, 0.42), clamp(-dx * 0.24, -0.26, 0.26)]);
      const reachAlt = Math.sin(chaseTime * 9.5) * 0.09;
      char.setArmTarget(-1, -0.26 + clamp(dx * 0.2, -0.1, 0.18), 1.02 + reachAlt, 0.24);
      char.setArmTarget(1, 0.26 + clamp(dx * 0.2, -0.18, 0.1), 1.02 - reachAlt, 0.24);
      props.setCatLookTarget(chasePos);
    }

    if (letterReading) {
      const rt = performance.now() / 1000;
      char.setTilt([0.14, Math.sin(rt * 2.0) * 0.14, Math.sin(rt * 0.95) * 0.04]);
    }

    if (cryingShake) {
      char.body.position.x = Math.sin(performance.now() * 0.024) * 0.006;
    } else {
      char.body.position.x = 0;
    }

    if (tearing) {
      tearSpawnClock += dt;
      if (tearSpawnClock > 0.055) {
        tearSpawnClock = 0;
        const headW = new THREE.Vector3();
        char.faceHolder.getWorldPosition(headW);
        props.spawnTearFountain(headW.clone().add(new THREE.Vector3(-0.14, 0.02, 0.08)), -1);
        props.spawnTearFountain(headW.clone().add(new THREE.Vector3(0.14, 0.02, 0.08)), 1);
      }
    }

    char.update(dt, camera);
    room.update(dt);
    props.update(dt);

    if (boxInHands) {
      const mid = char.getBetweenHandsWorld();
      giftShakeT += dt * 42;
      const sx = giftShakeAmt * Math.sin(giftShakeT) * 0.055;
      const sy = giftShakeAmt * Math.cos(giftShakeT * 1.3) * 0.04;
      room.gift.position.set(mid.x + sx, mid.y + sy, mid.z);
      room.gift.rotation.set(
        giftShakeAmt * Math.sin(giftShakeT * 0.9) * 0.16,
        Math.sin(performance.now() * 0.002) * 0.06,
        giftShakeAmt * Math.cos(giftShakeT * 1.1) * 0.26
      );
    }

    if (tissueInHand) {
      const handW = char.getHandWorldPos(-1);
      props.flyingTissue.position.copy(handW).add(new THREE.Vector3(0, 0.05, 0.06));
      props.flyingTissue.rotation.set(0.2, 0, Math.sin(performance.now() * 0.01) * 0.22);
    } else if (tissueNoseHold) {
      const noseW = char.getNoseWorldPos();
      props.flyingTissue.position.copy(noseW).add(new THREE.Vector3(0, 0, 0.02));
    }

    updateCamera(dt);
    if (composer) composer.render();
    else renderer.render(scene, camera);
  });
}

start();
