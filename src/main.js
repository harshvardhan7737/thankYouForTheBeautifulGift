import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { animate as motionAnimate } from 'motion';
import faceData from './face-data.json';
import {
  FLOOR_Y,
  HIP_STAND_Y,
  loadModels,
  clamp,
  lerp,
  damp,
  easeSmooth,
  easeBack,
  easeInQuad,
  easeOutCubic,
} from './helpers.js';
import { createFaceEngine } from './face.js';
import { createCharacter } from './character.js';
import { createRoom } from './room.js';
import { createProps } from './props.js';
import { createAudio } from './audio.js';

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

const HUG_TEXT = '🤗 Sending you a big hug back. Your thank-you made my day.';

// Camera shot presets (closer, cozier intro & sleep framing!)
const SHOTS = {
  intro:      { target: [-0.05, 1.10, -0.75], w: 5.15, az: 0.34,  el: 0.35 },
  sleep:      { target: [0.35,  1.05, -0.95], w: 2.95, az: 0.22,  el: 0.32 },
  giftShow:   { target: [0.05,  1.35,  1.10], w: 2.1,  az: 0.02,  el: 0.14 },
  giftFlight: { target: [-0.15, 1.45, -0.90], w: 4.5,  az: 0.18,  el: 0.25 },
  sittingUp:  { target: [0.32,  1.05, -0.45], w: 3.3,  az: 0.12,  el: 0.24 },
  standing:   { target: [0.15,  0.85,  0.90], w: 2.8,  az: 0.08,  el: 0.19 },
  pickingUp:  { target: [0.15,  0.70,  1.15], w: 2.55, az: 0.12,  el: 0.21 },
  letter:     { target: [0.15,  0.18,  1.18], w: 2.55, az: 0.04,  el: 0.12 },
  crying:     { target: [0.22,  0.82,  0.90], w: 2.9,  az: 0.07,  el: 0.19 },
  littleDoor: { target: [0.15,  0.98,  1.10], w: 1.65, az: 0.02,  el: 0.10 },
  chase:      { target: [0.15,  1.28,  1.05], w: 2.95, az: 0.03,  el: 0.12 },
  giving:     { target: [0.15,  0.85,  1.25], w: 2.4,  az: -0.04, el: 0.12 },
};

// Reload on hash change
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
  if (!text) {
    captionEl.classList.add('hidden');
    return;
  }
  captionEl.textContent = text;
  captionEl.classList.remove('hidden');
  motionAnimate(
    captionEl,
    { opacity: [0, 1], y: [14, 0], scale: [0.92, 1] },
    { type: 'spring', stiffness: 360, damping: 22 }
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
        // User cancelling share sheet is not an error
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
  hugBtn.textContent = 'Tap here to send a hug back ❤';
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

  // Check WebGL availability & load 3D assets
  let renderer, scene, camera, models, face, char, room, props;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    canvas.addEventListener('webglcontextlost', () => window.location.reload());

    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.28;

    camera = new THREE.PerspectiveCamera(28, window.innerWidth / window.innerHeight, 0.5, 80);

    // Lights (Part 20)
    const hemi = new THREE.HemisphereLight(0xaab6ff, 0x5a3228, 0.85);
    scene.add(hemi);

    const moon = new THREE.DirectionalLight(0xdfe4ff, 1.5);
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
    moon.shadow.bias = -0.0005;
    scene.add(moon);

    const fill = new THREE.DirectionalLight(0xffe3c8, 0.6);
    fill.position.set(-1.2, 1.6, 4.0);
    scene.add(fill);

    // Assets
    [models, face] = await Promise.all([loadModels('./models.bin'), createFaceEngine(faceData)]);
    room = createRoom(person.name);
    char = createCharacter(models, face);
    props = createProps(models, person.name, person.message);

    // Attach chest door & glow to torso so they move with breathing/leaning!
    props.chestDoor.position.set(0, 0.34, 0.178);
    props.chestGlow.position.set(0, 0.34, 0.20);
    char.body.add(props.chestDoor, props.chestGlow);

    scene.add(room.group, char.root, props.group);
    char.reset();
    room.reset();
    props.reset();
  } catch (err) {
    console.warn('3D init failed, using flat fallback:', err);
    runFlatFallback(person, audio);
    return;
  }

  // ---------------- Pixel Ratio & Resize ----------------
  let maxPR = Math.min(window.devicePixelRatio || 1, 2);
  let slowFrames = 0;

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(maxPR);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // ---------------- Camera Controller (Part 19) ----------------
  const camCur = { target: new THREE.Vector3(...SHOTS.intro.target), w: SHOTS.intro.w, az: SHOTS.intro.az, el: SHOTS.intro.el };
  const camGoal = { target: new THREE.Vector3(...SHOTS.intro.target), w: SHOTS.intro.w, az: SHOTS.intro.az, el: SHOTS.intro.el };
  let shakeAmp = 0;
  let camTime = 0;

  function setShot(name, instant = false) {
    const s = SHOTS[name] || SHOTS.standing;
    camGoal.target.set(...s.target);
    camGoal.w = s.w;
    camGoal.az = s.az;
    camGoal.el = s.el;
    if (instant) {
      camCur.target.copy(camGoal.target);
      camCur.w = camGoal.w;
      camCur.az = camGoal.az;
      camCur.el = camGoal.el;
    }
  }
  function addShake(amt = 0.06) {
    shakeAmp = Math.max(shakeAmp, amt);
  }
  function updateCamera(dt) {
    camTime += dt;
    camCur.target.x = damp(camCur.target.x, camGoal.target.x, 2.6, dt);
    camCur.target.y = damp(camCur.target.y, camGoal.target.y, 2.6, dt);
    camCur.target.z = damp(camCur.target.z, camGoal.target.z, 2.6, dt);
    camCur.w = damp(camCur.w, camGoal.w, 2.6, dt);
    camCur.az = damp(camCur.az, camGoal.az, 2.6, dt);
    camCur.el = damp(camCur.el, camGoal.el, 2.6, dt);

    const tanHalf = Math.tan((14 * Math.PI) / 180);
    const aspect = Math.max(0.4, camera.aspect);
    const dist = Math.max(camCur.w / (2 * tanHalf * aspect), (1.3 * camCur.w) / (2 * tanHalf));
    const az = camCur.az + Math.sin(camTime * 0.35) * 0.012;
    const el = camCur.el;

    const sx = (Math.random() - 0.5) * 2 * shakeAmp;
    const sy = (Math.random() - 0.5) * 2 * shakeAmp;
    shakeAmp = Math.max(0, shakeAmp - dt * 0.28);

    camera.position.set(
      camCur.target.x + dist * Math.sin(az) * Math.cos(el) + sx,
      camCur.target.y + dist * Math.sin(el) + sy,
      camCur.target.z + dist * Math.cos(az) * Math.cos(el)
    );
    camera.lookAt(camCur.target);
  }
  setShot('intro', true);
  updateCamera(0.016);

  // ---------------- Story Engine (Run counter + tweens) ----------------
  let runId = 0;
  let tweens = [];
  let boxInHands = false;
  let giftShakeAmt = 0;
  let giftShakeT = 0;
  let tissueInHand = false;
  let tissueNoseHold = false;
  let sleeping = false;
  let sleepPhase = 0;
  let snoreState = 0; // 0 waiting in, 1 waiting out
  let zClock = 0;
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

  function wait(ms, id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (alive(id)) resolve(true);
      }, ms);
    });
  }

  function tween(sec, fn, id) {
    return new Promise((resolve) => {
      if (!alive(id)) return;
      if (sec <= 0) {
        fn(1);
        resolve(true);
        return;
      }
      tweens.push({
        t: 0,
        dur: sec,
        fn,
        id,
        resolve,
      });
    });
  }

  function moveObj(obj, from, to, sec, arcH, id, onStep) {
    const f = from.clone();
    const dest = to.clone();
    return tween(sec, (k) => {
      const e = easeSmooth(k);
      obj.position.lerpVectors(f, dest, e);
      obj.position.y += Math.sin(e * Math.PI) * arcH;
      if (onStep) onStep(k, e);
    }, id);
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
        showRipple(ev.clientX || window.innerWidth / 2, ev.clientY || window.innerHeight * 0.8);
        vibrate(10);
        audio.sfx.tap();
        tapLayer.removeEventListener('click', handler);
        tapLayer.classList.add('hidden');
        resolve(true);
      };
      tapLayer.addEventListener('click', handler);
    });
  }

  function waitLetterTap(id) {
    return new Promise((resolve) => {
      if (!alive(id)) return;
      letterFromEl.textContent = person.name;
      renderWords(letterBodyEl, person.message, 600, 45);
      const innerEl = letterCardEl ? letterCardEl.querySelector('.letter-inner') : null;
      if (innerEl) innerEl.scrollTop = 0;

      // Smoothly auto-scroll upward as words reveal so the message stays clearly visible!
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

  // Heart chase tap listener
  function handleChaseTap(ev) {
    if (!chasing) return;
    if (performance.now() < heartTapGuard) return;
    const tx = ev.clientX;
    const ty = ev.clientY;
    showRipple(tx, ty);

    // Project heart to screen coordinates
    const p = props.heart.position.clone().project(camera);
    const sx = (p.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-p.y * 0.5 + 0.5) * window.innerHeight;
    const dist = Math.hypot(tx - sx, ty - sy);

    const anyMode = catchPillEl.classList.contains('hidden');
    if (anyMode || dist <= 96) {
      heartTapGuard = performance.now() + 340;
      if (!anyMode && heartDodges < 2) {
        heartDodges++;
        // Cheeky spring dart away from tap!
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
        setCaption(heartDodges === 1 ? 'Wait— hey! Come back!' : 'Almost! Too slow!');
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
    tweens = [];
    boxInHands = false;
    giftShakeAmt = 0;
    tissueInHand = false;
    tissueNoseHold = false;
    sleeping = false;
    sleepPhase = 0;
    snoreState = 0;
    zClock = 0;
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
    room.reset();
    props.reset();
    props.chestDoor.position.set(0, 0.34, 0.178);
    props.chestGlow.position.set(0, 0.34, 0.20);
    setShot('sleep', true);
  }

  // ---------------- The Story (Part 9, second by second) ----------------
  async function playStory() {
    resetScene();
    const id = runId;
    const standPos = new THREE.Vector3(0.15, HIP_STAND_Y, 1.0);
    const giftLand = new THREE.Vector3(0.15, FLOOR_Y + room.giftH * 0.5, 1.50);
    const giftHover = new THREE.Vector3(0.4, 2.55, -1.42);
    const headTop = new THREE.Vector3(0.4, 1.78, -1.35);

    // CHAPTER 1: ASLEEP
    setProgress(1);
    audio.playMusic('lullaby', 0.8);
    setShot('sleep');
    sleeping = true;
    props.snotBubble.visible = true;

    await wait(700, id);
    if (!alive(id)) return;
    setCaption('Christmas night. Somebody is fast asleep.');

    await wait(2600, id);
    if (!alive(id)) return;
    await waitTap(`Wake him up for ${person.name}’s gift`, id);
    if (!alive(id)) return;

    // THE DELIVERY — First showcase the gift close up so friend clearly sees their name!
    setCaption('');
    setShot('giftShow');
    room.giftGlow.material.opacity = 0.95;
    room.giftSp.material.opacity = 1;
    audio.sfx.chime();
    props.spawnSparkles(room.gift.position, 16, 0.75);

    const gStart = room.gift.position.clone();
    const gShowcase = new THREE.Vector3(0.06, 1.38, 1.48);
    await moveObj(room.gift, gStart, gShowcase, 0.95, 0.55, id, (k) => {
      const e = easeOutCubic(k);
      room.gift.rotation.set(0.06, lerp(0.32, 0.02, e), 0);
      room.gift.scale.setScalar(lerp(1.0, 1.32, e));
    });
    if (!alive(id)) return;
    setCaption(`A special delivery from ${person.name}!`);
    props.spawnSparkles(gShowcase, 14, 0.7, '#ffe69a');
    await wait(1350, id);
    if (!alive(id)) return;

    // Now fly gift in a high arc above his sleeping head!
    setCaption('');
    setShot('giftFlight');
    let trailAcc = 0;
    await moveObj(room.gift, gShowcase, giftHover, 1.35, 1.15, id, (k) => {
      room.gift.rotation.y = k * Math.PI * 4;
      room.gift.scale.setScalar(lerp(1.32, 1.0, k));
      trailAcc += 1;
      if (trailAcc % 8 === 0) props.spawnSparkles(room.gift.position, 2, 0.25);
    });
    if (!alive(id)) return;
    room.giftGlow.material.opacity = 0;
    room.giftSp.material.opacity = 0;

    setShot('sleep');
    await wait(600, id);
    if (!alive(id)) return;

    // Drop onto head (2.65 -> 3.4s)
    audio.sfx.whistle();
    await tween(0.75, (k) => {
      const e = easeInQuad(k);
      room.gift.position.lerpVectors(giftHover, headTop, e);
    }, id);
    if (!alive(id)) return;

    // 3.4s BONK! Pop the snot bubble dramatically with soap sparkle burst!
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
    char.setDeepBreath(false);
    room.setLampOn(true);
    props.dizzyStars.position.set(0.4, 1.65, -0.78);
    props.dizzyStars.visible = true;

    // Cat wakes & hops
    props.setCatAwake(true);
    tween(0.45, (k) => {
      props.cat.position.y = 0.84 + Math.sin(k * Math.PI) * 0.28;
    }, id);

    // Night cap flies off spinning onto cat and stays attached to cat
    scene.add(char.capMesh);
    char.capMesh.position.set(0.4, 1.6, -1.05);
    const capStart = char.capMesh.position.clone();
    const capEnd = new THREE.Vector3(0.92, 1.09, -0.45);
    moveObj(char.capMesh, capStart, capEnd, 1.0, 1.15, id, (k) => {
      char.capMesh.rotation.z = k * Math.PI * 4;
      char.capMesh.scale.setScalar(lerp(0.94, 0.48, k));
    }).then((ok) => {
      if (!ok) return;
      audio.sfx.meow();
      props.catHead.add(char.capMesh);
      char.capMesh.position.set(0, 0.08, -0.01);
      char.capMesh.rotation.set(0, Math.PI * 0.5, 0);
      char.capMesh.scale.setScalar(0.38);
    });

    // Gift bounces off head & lands on floor in front
    moveObj(room.gift, headTop, giftLand, 0.95, 0.9, id, (k) => {
      room.gift.rotation.x = k * Math.PI * 2;
      room.gift.rotation.z = k * Math.PI * 1.4;
    }).then((ok) => {
      if (!ok) return;
      room.gift.rotation.set(0, 0.1, 0);
      audio.sfx.thud();
      addShake(0.045);
      props.spawnDustRing(new THREE.Vector3(giftLand.x, FLOOR_Y + 0.05, giftLand.z));
    });

    // Spring upright sitting in bed with overshoot
    tween(0.6, (k) => {
      const e = easeBack(k, 2.0);
      char.body.rotation.x = lerp(-1.15, -0.04, e);
      char.root.position.set(0.4, lerp(0.72, 0.80, easeSmooth(k)), lerp(-1.0, -0.65, easeSmooth(k)));
      if (k > 0.15) room.setDuvet('lap');
    }, id);

    // 4.9s sore head + birds + bump
    await wait(1500, id);
    if (!alive(id)) return;
    char.setPose('sore');
    face.setMood('hurt');
    char.setBump(true);
    audio.sfx.birds();

    // 7.3s stars & bump fade, realistic gentle eye rubbing
    await wait(2400, id);
    if (!alive(id)) return;
    props.dizzyStars.visible = false;
    char.setBump(false);
    char.setPose('eyes');
    char.setTilt([0.10, 0, 0.06]);
    char.setRubbing(true);
    face.setMood('rubbing');
    audio.sfx.squeak();

    // 9.2s grumpy
    await wait(1900, id);
    if (!alive(id)) return;
    char.setRubbing(false);
    char.setPose('rest');
    char.setTilt('grumpy');
    face.setMood('grumpy');

    // 9.5s curious + ?
    await wait(1100, id);
    if (!alive(id)) return;
    setProgress(2);
    audio.playMusic('playful', 0.6);
    setShot('sittingUp');
    face.setMood('curious');
    char.setTilt('curious');
    char.setPose('chin');
    setCaption(`Wait. Is that from ${person.name}?`);

    await waitTap('Send him out of bed', id);
    if (!alive(id)) return;

    // OUT OF BED
    setCaption('');
    face.setMood('happy');
    char.setTilt('zero');
    char.setPose('open');
    room.setDuvet('heap');
    audio.sfx.flip();
    char.setLegsVisible(true);

    await wait(350, id);
    if (!alive(id)) return;
    // Crouch
    await tween(0.25, (k) => {
      char.root.position.y = lerp(0.80, 0.66, easeSmooth(k));
      char.body.rotation.x = lerp(-0.04, 0.35, easeSmooth(k));
    }, id);
    if (!alive(id)) return;

    // 0.6s Boing jump arc over foot of bed
    audio.sfx.boing();
    setShot('standing');
    const jStart = char.root.position.clone();
    const jLand = new THREE.Vector3(0.15, HIP_STAND_Y, 0.55);
    tween(0.45, (k) => {
      props.cat.position.y = 0.84 + Math.sin(k * Math.PI) * 0.24;
    }, id);
    await moveObj(char.root, jStart, jLand, 0.85, 0.9, id, (k) => {
      char.body.rotation.x = lerp(0.35, 0.08, k);
    });
    if (!alive(id)) return;

    // 1.45s Landing
    audio.sfx.thud();
    addShake(0.055);
    props.spawnDustRing(new THREE.Vector3(jLand.x, FLOOR_Y + 0.04, jLand.z));
    room.rugSlippers.visible = false;
    face.setMood('shocked');
    char.setPose('startle');
    await tween(0.3, (k) => {
      char.root.position.y = HIP_STAND_Y - Math.sin(k * Math.PI) * 0.16;
      char.body.rotation.x = 0.08 + Math.sin(k * Math.PI) * 0.25;
    }, id);
    if (!alive(id)) return;

    // 1.75s Straighten & curious
    face.setMood('curious');
    char.setPose('stand');
    await wait(350, id);
    if (!alive(id)) return;

    // 2.1s Walk 2 steps to standing spot
    const wStart = char.root.position.clone();
    audio.sfx.step();
    setTimeout(() => alive(id) && audio.sfx.step(), 400);
    await tween(0.8, (k) => {
      char.root.position.lerpVectors(wStart, standPos, easeSmooth(k));
      char.root.position.y = HIP_STAND_Y + Math.abs(Math.sin(k * Math.PI * 2)) * 0.05;
      const s1 = Math.max(0, Math.sin(k * Math.PI * 2));
      const s2 = Math.max(0, -Math.sin(k * Math.PI * 2));
      char.setFootTargets(
        [-0.11, -HIP_STAND_Y + 0.015 + s1 * 0.11, 0.02 + Math.sin(k * Math.PI * 2) * 0.08],
        [0.11, -HIP_STAND_Y + 0.015 + s2 * 0.11, 0.02 - Math.sin(k * Math.PI * 2) * 0.08]
      );
    }, id);
    if (!alive(id)) return;
    char.resetFeet();

    char.setPose('chin');
    char.setTilt('curious');
    setCaption(`A gift. From ${person.name}.`);
    await waitTap('Tap to pick up the gift', id);
    if (!alive(id)) return;

    // PICKING IT UP
    setCaption('');
    setShot('pickingUp');
    face.setMood('happy');
    char.setTilt('zero');
    char.setPose('reach');
    await tween(0.6, (k) => {
      const e = easeSmooth(k);
      char.root.position.y = lerp(HIP_STAND_Y, 0.30, e);
      char.body.rotation.x = lerp(0, 0.45, e);
    }, id);
    if (!alive(id)) return;

    audio.sfx.pop();
    boxInHands = true;
    await tween(0.75, (k) => {
      const e = easeSmooth(k);
      char.root.position.y = lerp(0.30, HIP_STAND_Y, e);
      char.body.rotation.x = lerp(0.45, 0, e);
    }, id);
    if (!alive(id)) return;

    // Raise beside ear & listen
    await wait(200, id);
    if (!alive(id)) return;
    char.setPose('listen');
    char.setTilt('listen');
    face.setMood('curious');

    // Shake ONLY the gift box energetically — character torso stays steady & curious!
    await wait(550, id);
    if (!alive(id)) return;
    audio.sfx.rattle();
    await tween(0.85, (k) => {
      giftShakeAmt = Math.sin(k * Math.PI) * 1.0;
    }, id);
    if (!alive(id)) return;
    giftShakeAmt = 0;
    await wait(160, id);
    if (!alive(id)) return;
    audio.sfx.rattle();
    await tween(0.85, (k) => {
      giftShakeAmt = Math.sin(k * Math.PI) * 1.0;
    }, id);
    if (!alive(id)) return;
    giftShakeAmt = 0;
    char.body.rotation.z = 0;

    // Hold in front pleased
    char.setPose('hold');
    char.setTilt('zero');
    face.setMood('happy');
    await waitTap('Tap to open the message', id);
    if (!alive(id)) return;

    // THE LETTER
    setProgress(3);
    audio.playMusic('tender', 0.9);
    audio.sfx.fanfare();
    face.setMood('shocked');
    boxInHands = false;

    // Lid flies off to screen right
    const lidWorld = new THREE.Vector3();
    room.giftLid.getWorldPosition(lidWorld);
    scene.add(room.giftLid);
    room.giftLid.position.copy(lidWorld);
    props.spawnConfetti(lidWorld, 48, 2.8);
    props.spawnSparkles(lidWorld, 18, 1.0, '#ffe07d');
    moveObj(room.giftLid, lidWorld, new THREE.Vector3(2.3, FLOOR_Y + 0.05, 1.3), 1.0, 1.1, id, (k) => {
      room.giftLid.rotation.z = -k * Math.PI * 3;
    });

    // Rolled letter rises spinning
    props.letterRoll.visible = true;
    props.letterRoll.position.copy(room.gift.position);
    audio.sfx.chime();
    moveObj(props.letterRoll, room.gift.position.clone(), new THREE.Vector3(0.15, 1.48, 1.35), 1.0, 0.35, id, (k) => {
      props.letterRoll.rotation.y = k * Math.PI * 4;
    });

    await wait(1000, id);
    if (!alive(id)) return;
    face.setMood('amazed');
    // Toss empty box screen left
    moveObj(room.gift, room.gift.position.clone(), new THREE.Vector3(-2.1, FLOOR_Y + 0.14, 1.2), 0.75, 0.7, id, (k) => {
      room.gift.rotation.z = k * Math.PI * 2;
    });

    await wait(650, id);
    if (!alive(id)) return;
    char.setPose('scroll');
    await moveObj(props.letterRoll, props.letterRoll.position.clone(), new THREE.Vector3(0.15, 1.02, 1.36), 0.8, 0.15, id);
    if (!alive(id)) return;

    // Lower camera for letter + floor scroll; spectacles drop onto face
    setShot('letter');
    char.setGlasses(true);
    char.glasses.position.y = 0.25;
    audio.sfx.click();
    await tween(0.45, (k) => {
      char.glasses.position.y = lerp(0.25, 0, easeBack(k, 2.2));
    }, id);
    if (!alive(id)) return;

    face.setMood('reading');
    await wait(350, id);
    if (!alive(id)) return;

    // Unroll scroll from hands down to floor and forward toward viewer
    props.letterRoll.visible = false;
    props.scroll.visible = true;
    props.scroll.position.set(0.15, 1.02, 1.36);
    props.scroll.rotation.x = 0;
    audio.sfx.rustle();
    await tween(0.8, (k) => {
      const h = Math.max(0.05, easeSmooth(k) * 1.02);
      props.scrollSheet.scale.y = h;
      props.scrollSheet.position.y = -h * 0.5;
      props.scrollBotRod.position.y = -h;
    }, id);
    if (!alive(id)) return;
    audio.sfx.thud();
    await tween(0.9, (k) => {
      props.scroll.rotation.x = -easeSmooth(k) * 0.55;
    }, id);
    if (!alive(id)) return;

    // Emotional reactions while they read
    let readingTimers = true;
    (async () => {
      const swayT0 = performance.now();
      while (readingTimers && alive(id)) {
        const dtS = (performance.now() - swayT0) / 1000;
        char.setTilt([0.14, Math.sin(dtS * 2.2) * 0.14, 0]);
        await wait(90, id);
      }
    })();

    setTimeout(() => {
      if (!alive(id) || !readingTimers) return;
      face.setMood('touched');
      char.setTilt('pick');
      audio.sfx.aww();
    }, 2400);
    setTimeout(() => {
      if (!alive(id) || !readingTimers) return;
      face.setMood('wobbling');
      audio.sfx.sniff();
    }, 5600);
    setTimeout(() => {
      if (!alive(id) || !readingTimers) return;
      face.setWaterfalls(true);
    }, 7600);

    await waitLetterTap(id);
    if (!alive(id)) return;
    readingTimers = false;
    letterEl.classList.add('hidden');
    char.setTilt('zero');

    // REALISTIC "GROWN MAN GETTING EMOTIONAL" MOMENT (subtle & relatable, keeping the tissues!)
    setShot('crying');
    props.scroll.visible = false;
    props.spawnSparkles(new THREE.Vector3(0.15, 0.9, 1.35), 14, 0.6);
    audio.sfx.sniff();
    // Gently remove brass spectacles & look up trying not to cry
    char.setTilt([-0.14, 0, -0.05]);
    await tween(0.65, (k) => {
      char.glasses.position.y = -easeInQuad(k) * 0.55;
    }, id);
    if (!alive(id)) return;
    char.setGlasses(false);
    char.glasses.position.y = 0;

    await wait(900, id);
    if (!alive(id)) return;
    face.setMood('bawling');
    face.setWaterfalls(true);
    char.setPose('eyes');
    char.setRubbing(true);
    cryingShake = true;
    setCaption('I’m not crying… it’s just dusty in here.');
    await wait(1100, id);
    if (!alive(id)) return;
    char.setRubbing(false);
    char.setPose('stand');
    char.setTilt([-0.12, 0, 0.08]);
    audio.sfx.sniff();

    // Cat jumps down from bed, looks up empathetically, pops open tiny yellow umbrella just in case!
    await wait(700, id);
    if (!alive(id)) return;
    audio.sfx.meow();
    await moveObj(props.cat, props.cat.position.clone(), new THREE.Vector3(0.95, FLOOR_Y, 1.10), 0.65, 0.65, id, (k) => {
      props.cat.rotation.y = lerp(-Math.PI * 0.62, -Math.PI * 0.85, k);
    });
    if (!alive(id)) return;
    props.umbrella.visible = true;
    props.umbrella.scale.setScalar(0.01);
    tween(0.35, (k) => props.umbrella.scale.setScalar(easeBack(k, 2.0)), id);

    // Prominently showcase the teal heart tissue box (bigger + glowing!) before handing it over
    await wait(900, id);
    if (!alive(id)) return;
    props.tissueBox.visible = true;
    props.tissueBox.scale.setScalar(1.22);
    const tbStart = new THREE.Vector3(-0.62, 2.5, 1.40);
    const tbEnd = new THREE.Vector3(-0.62, FLOOR_Y, 1.40);
    await tween(0.55, (k) => {
      props.tissueBox.position.lerpVectors(tbStart, tbEnd, easeInQuad(k));
    }, id);
    if (!alive(id)) return;
    audio.sfx.thud();
    addShake(0.035);
    props.spawnSparkles(new THREE.Vector3(-0.62, FLOOR_Y + 0.35, 1.45), 14, 0.7, '#b8f3ff');
    await tween(0.32, (k) => {
      const sq = 1 - Math.sin(k * Math.PI) * 0.28;
      props.tissueBox.scale.set(1.22 / Math.sqrt(sq), 1.22 * sq, 1.22 / Math.sqrt(sq));
    }, id);
    props.tissueBox.scale.setScalar(1.22);
    setCaption('Okay, maybe just one tiny tissue.');

    await waitTap('Hand him the tissue box', id);
    if (!alive(id)) return;
    props.tissueBox.scale.setScalar(1.0);

    // THREE HANDS-ON NOSE BLOWS — character physically leans, grabs tissue from box, rubs nose & honks!
    setCaption('');
    cryingShake = false;
    audio.sfx.sniff();
    let ballIdx = 0;
    const honkDurs = [0.95, 0.95, 1.25];
    for (let h = 0; h < 3; h++) {
      // 1. Lean left & reach right hand right into the tissue box
      char.setTilt([0.16, -0.35, -0.14]);
      char.setPose('pullBox');
      await tween(0.38, (k) => {
        char.body.rotation.y = lerp(0, -0.28, easeSmooth(k));
        char.root.position.x = lerp(0.15, -0.02, easeSmooth(k));
      }, id);
      if (!alive(id)) return;

      // 2. Grab fluffy 3D tissue straight out of box IN HIS HAND!
      audio.sfx.rustle();
      props.flyingTissue.visible = true;
      props.flyingTissue.scale.setScalar(0.85);
      tissueInHand = true;
      await tween(0.45, (k) => {
        const e = easeOutCubic(k);
        char.body.rotation.y = lerp(-0.28, 0, e);
        char.root.position.x = lerp(-0.02, 0.15, e);
        props.flyingTissue.scale.setScalar(lerp(0.85, 1.15, e));
      }, id);
      if (!alive(id)) return;

      // 3. Bring BOTH hands holding tissue right up to his actual nose & wipe side-to-side!
      tissueInHand = false;
      tissueNoseHold = true;
      char.setPose('nose');
      char.setTilt([0.08, 0, 0]);
      face.setMood('honking');
      await wait(160, id);
      if (!alive(id)) return;

      audio.sfx.honk();
      vibrate(14);
      addShake(0.05);
      await tween(honkDurs[h], (k) => {
        const wipe = Math.sin(k * Math.PI * 6) * 0.065;
        char.setArmTarget(-1, -0.075 + wipe, 0.85, 0.30);
        char.setArmTarget(1, 0.075 + wipe, 0.85, 0.30);
        const puff = 1.12 + Math.abs(Math.sin(k * Math.PI * 6)) * 0.36;
        props.flyingTissue.scale.set(puff, puff * 0.92, puff);
        props.flyingTissue.rotation.z = wipe * 3.2;
      }, id);
      if (!alive(id)) return;

      // 4. Flick & crumple into balls scattering across floor!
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
      await wait(220, id);
      if (!alive(id)) return;
    }

    // Pull himself together & hide umbrella/box
    tearing = false;
    face.setWaterfalls(false);
    props.umbrella.visible = false;
    props.tissueBox.visible = false;
    face.setMood('warm');
    await wait(350, id);
    if (!alive(id)) return;

    // CHAPTER 4: THE LITTLE DOOR
    setProgress(4);
    face.setMood('warm');
    char.setTilt('zero');
    char.setPose('chest');
    setShot('littleDoor');
    setCaption('I have something for you.');

    await wait(800, id);
    if (!alive(id)) return;
    props.chestGlow.visible = true;
    audio.sfx.heartbeat();
    await tween(0.55, (k) => {
      props.chestGlow.material.opacity = Math.sin(k * Math.PI) * 0.9;
    }, id);
    await wait(150, id);
    if (!alive(id)) return;
    audio.sfx.heartbeat();
    await tween(0.55, (k) => {
      props.chestGlow.material.opacity = Math.sin(k * Math.PI) * 0.9;
    }, id);
    props.chestGlow.visible = false;

    char.setPose('stand');
    props.chestDoor.visible = true;
    props.chestDoor.scale.setScalar(0.01);
    audio.sfx.pop();
    await tween(0.4, (k) => props.chestDoor.scale.setScalar(easeBack(k, 2.2)), id);
    if (!alive(id)) return;

    await waitTap('Open the little door', id);
    if (!alive(id)) return;

    audio.sfx.creak();
    await tween(1.2, (k) => {
      props.doorHinge.rotation.y = easeSmooth(k) * 1.9;
    }, id);
    if (!alive(id)) return;
    audio.sfx.chime();

    // Helper for pulling each gift out of chest door
    const doorOrigin = new THREE.Vector3(0.15, 0.85, 1.18);
    const presentPos = new THREE.Vector3(0.15, 0.91, 1.61);

    async function pullOut(obj, captionText, finalScale = 1) {
      char.setPose('dig');
      char.setTilt('curious');
      face.setMood('curious');
      audio.sfx.rustle();
      await wait(1200, id);
      if (!alive(id)) return false;

      obj.visible = true;
      obj.position.copy(doorOrigin);
      obj.scale.setScalar(0.08);
      char.setPose('present');
      char.setTilt('zero');
      face.setMood('warm');
      audio.sfx.chime();
      props.spawnSparkles(presentPos, 16, 0.75, '#ffe082');
      setCaption(captionText);
      await tween(1.5, (k) => {
        const e = easeOutCubic(k);
        obj.position.lerpVectors(doorOrigin, presentPos, e);
        obj.scale.setScalar(lerp(0.08, finalScale, easeBack(k, 1.4)));
      }, id);
      return alive(id);
    }

    // 1. Chai
    if (!(await pullOut(props.chai, 'A cup of chai. Still warm.', 1.0))) return;
    await waitTap('Tap for the next one', id);
    if (!alive(id)) return;
    moveObj(props.chai, presentPos, new THREE.Vector3(0.15 - 0.44, FLOOR_Y + 0.02, 1.0 + 0.42), 0.7, 0.35, id);

    // 2. Flower
    if (!(await pullOut(props.flower, 'A flower, just because.', 1.0))) return;
    await waitTap('Tap for the next one', id);
    if (!alive(id)) return;
    moveObj(props.flower, presentPos, new THREE.Vector3(0.15 + 0.44, FLOOR_Y + 0.04, 1.0 + 0.45), 0.7, 0.35, id, (k) => {
      props.flower.rotation.z = k * (Math.PI / 2 - 0.1);
    });

    // 3. Star
    if (!(await pullOut(props.giftStar, 'A star, for your bad days.', 1.0))) return;
    await waitTap('Tap for the next one', id);
    if (!alive(id)) return;
    moveObj(props.giftStar, presentPos, new THREE.Vector3(0.15 - 0.66, FLOOR_Y + 0.15, 1.0 + 0.1), 0.7, 0.35, id);

    // 4. Sock (by mistake!)
    char.setPose('dig');
    face.setMood('curious');
    audio.sfx.rustle();
    await wait(1200, id);
    if (!alive(id)) return;
    props.sock.visible = true;
    props.sock.position.copy(doorOrigin);
    await tween(0.6, (k) => {
      props.sock.position.lerpVectors(doorOrigin, presentPos, easeOutCubic(k));
    }, id);
    if (!alive(id)) return;
    face.setMood('shocked');
    audio.sfx.squeak();
    addShake(0.03);
    setCaption('Oh. Not that one.');
    await wait(1500, id);
    if (!alive(id)) return;
    audio.sfx.whistle();
    await moveObj(props.sock, presentPos, new THREE.Vector3(0.95, FLOOR_Y + 0.25, 1.10), 0.75, 0.95, id, (k) => {
      props.sock.rotation.z = k * Math.PI * 3;
    });
    if (!alive(id)) return;
    audio.sfx.meow();
    props.catHead.rotation.y = 0.4;

    // 5. My Heart — pops out and IMMEDIATELY runs away (zero waiting!)
    char.setPose('dig');
    char.setTilt('curious');
    face.setMood('curious');
    audio.sfx.rustle();
    await wait(550, id);
    if (!alive(id)) return;

    props.heart.visible = true;
    props.heart.position.copy(doorOrigin);
    props.heart.scale.setScalar(0.14);
    audio.sfx.boing();
    props.spawnSparkles(doorOrigin, 22, 1.0, '#ff8eb6');
    // Immediately slam door shut and bolt straight upward!
    tween(0.20, (k) => {
      props.doorHinge.rotation.y = lerp(1.9, 0, k);
    }, id).then((ok) => {
      if (ok) {
        audio.sfx.thud();
        props.chestDoor.visible = false;
      }
    });

    face.setMood('shocked');
    char.setPose('chaseUp');
    setShot('chase');
    props.heart.scale.setScalar(0.36);
    await moveObj(props.heart, doorOrigin, new THREE.Vector3(0.48, 2.04, 1.28), 0.62, 0.45, id, (k) => {
      props.heart.scale.setScalar(lerp(0.14, 0.36, easeOutCubic(k)));
    });
    if (!alive(id)) return;

    face.setMood('nervous');
    setCaption('Wait— my heart is running away!');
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

    // 9s fallback timer so nobody gets stuck
    const fallbackTimer = setTimeout(() => {
      if (!chasing || !alive(id)) return;
      catchPillEl.classList.add('hidden');
      tapLabelEl.textContent = 'Tap anywhere to catch it';
      const pEl = tapLayer.querySelector('.tap-prompt');
      if (pEl) pEl.classList.remove('hidden');
    }, 9000);

    await new Promise((resolve) => {
      heartCaughtCb = () => {
        clearTimeout(fallbackTimer);
        resolve(true);
      };
    });
    if (!alive(id)) return;

    // CAUGHT! Proudly grab it & hold it out to show the user BEFORE kneeling!
    setShot('littleDoor');
    face.setMood('joyful');
    char.setTilt('zero');
    char.setPose('present');
    props.heart.rotation.set(0, 0, 0);
    audio.sfx.chime();
    setCaption('Got it!');
    await moveObj(props.heart, props.heart.position.clone(), presentPos, 0.55, 0.25, id, (k) => {
      props.heart.scale.setScalar(lerp(0.36, 0.34, k));
      char.root.position.x = lerp(char.root.position.x, 0.15, k * 0.25);
      char.root.position.y = lerp(char.root.position.y, HIP_STAND_Y, k * 0.25);
    });
    if (!alive(id)) return;
    props.spawnSparkles(presentPos, 20, 0.85, '#ff8eb6');
    await wait(1250, id);
    if (!alive(id)) return;

    // CHAPTER 5: GIVING IT
    setProgress(5);
    audio.playMusic('finale', 0.9);
    audio.sfx.chime();
    setShot('giving');
    props.heart.scale.setScalar(0.30);
    char.setPose('offer');
    char.setTilt('warm');
    face.setMood('warm');
    setCaption('');

    // Bend down gracefully on BOTH knees over 0.8s, holding the heart out gently!
    const kStart = char.root.position.clone();
    const hStart = props.heart.position.clone();
    const hOffer = new THREE.Vector3(0.15, 0.70, 1.56);
    await tween(0.8, (k) => {
      const e = easeSmooth(k);
      char.root.position.set(kStart.x, lerp(kStart.y, 0.34, e), kStart.z);
      char.setFootTargets(
        [-0.12, lerp(-0.535, -0.32, e), lerp(0.02, -0.26, e)],
        [0.12, lerp(-0.535, -0.32, e), lerp(0.02, -0.26, e)]
      );
      props.heart.position.lerpVectors(hStart, hOffer, e);
    }, id);
    if (!alive(id)) return;

    audio.sfx.thud();
    props.spawnSparkles(hOffer, 16, 0.75, '#ff8eb6');
    props.catHead.rotation.y = -0.3;

    await wait(500, id);
    if (!alive(id)) return;
    face.setMood('joyful');
    setCaption('No return policy. My heart’s all yours.');

    await wait(500, id);
    if (!alive(id)) return;
    await waitTap('Tap to open my heart', id);
    if (!alive(id)) return;

    // Finale: heart flies toward camera spinning once, warm flash -> Reply Card!
    setCaption('');
    audio.sfx.fanfare();
    const camFront = new THREE.Vector3(camera.position.x, camera.position.y - 0.12, camera.position.z - 0.85);
    await moveObj(props.heart, hOffer, camFront, 0.9, 0.2, id, (k) => {
      props.heart.rotation.y = k * Math.PI * 2;
      props.heart.scale.setScalar(lerp(0.30, 0.72, k));
      if (k > 0.45) {
        flashEl.style.opacity = String(clamp((k - 0.45) / 0.5, 0, 1));
      }
    });
    if (!alive(id)) return;

    props.heart.visible = false;
    char.setPose('open');
    props.spawnConfetti(new THREE.Vector3(0.15, 2.0, 1.3), 70, 3.0);
    showReplyOverlay(person);

    await tween(1.0, (k) => {
      flashEl.style.opacity = String(1 - easeSmooth(k));
    }, id);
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

  // Ready! Hide status & show intro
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

  // ---------------- Frame Loop (Part 20) ----------------
  let lastT = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const rawDt = Math.max(0.001, (now - lastT) / 1000);
    lastT = now;

    // Adaptive pixel ratio if phone drops frames
    if (rawDt > 0.045) {
      slowFrames++;
      if (slowFrames > 45 && maxPR > 1) {
        maxPR = Math.max(1, maxPR - 0.5);
        resize();
        slowFrames = 0;
      }
    } else {
      slowFrames = Math.max(0, slowFrames - 1);
    }

    const dt = Math.min(0.05, rawDt);
    const tweenDt = Math.min(0.25, rawDt);

    // Advance tweens
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      if (tw.id !== runId) {
        tweens.splice(i, 1);
        continue;
      }
      tw.t += tweenDt;
      const k = clamp(tw.t / tw.dur, 0, 1);
      tw.fn(k);
      if (k >= 1) {
        tweens.splice(i, 1);
        tw.resolve(true);
      }
    }

    // Sleep bubble anchored LIVE to actual nostril landmark!
    if (sleeping) {
      sleepPhase += dt;
      const cyc = (sleepPhase % 3.8) / 3.8; // 3.8s cycle
      if (cyc < 0.08 && snoreState === 0) {
        audio.sfx.snoreIn();
        snoreState = 1;
      } else if (cyc > 0.5 && snoreState === 1) {
        audio.sfx.snoreOut();
        snoreState = 0;
      }
      // Compute world position of actual nose tip from face card
      const [nx, ny] = face.uvToLocal(face.noseUV);
      const noseW = new THREE.Vector3(nx + 0.015, ny - 0.012, 0.055);
      face.group.localToWorld(noseW);
      props.snotBubble.position.copy(noseW);
      props.snotBubble.quaternion.copy(camera.quaternion);
      // Funny anime snot bubble curve: slow swell, quivering giant peak overshoot, fast deflate!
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

    // Teasing spring-physics heart chase (organic velocity, squash-and-stretch, banking, head tracking!)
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
      // Spring acceleration toward teasing target + gentle hover bob
      const targetY = chaseGoal.y + Math.sin(chaseTime * 4.4) * 0.11;
      const kSpring = 18.0;
      const kDamp = 4.6;
      chaseVel.x += ((chaseGoal.x - chasePos.x) * kSpring - chaseVel.x * kDamp) * dt;
      chaseVel.y += ((targetY - chasePos.y) * kSpring - chaseVel.y * kDamp) * dt;
      chasePos.x = clamp(chasePos.x + chaseVel.x * dt, -0.78, 1.08);
      chasePos.y = clamp(chasePos.y + chaseVel.y * dt, 1.48, 2.32);

      props.heart.position.copy(chasePos);
      // Cheeky bank tilt & squash-stretch based on velocity
      const speed = Math.hypot(chaseVel.x, chaseVel.y);
      const sx = 1 + clamp(speed * 0.055, 0, 0.24);
      props.heart.scale.set(0.36 * sx, 0.36 / Math.sqrt(sx), 0.36);
      props.heart.rotation.z = clamp(-chaseVel.x * 0.16, -0.45, 0.45);
      props.heart.rotation.y = Math.sin(chaseTime * 3.1) * 0.32;

      // Pulsing golden tap target ring
      const rp = (chaseTime * 1.6) % 1;
      props.heartTargetRing.scale.setScalar(0.88 + rp * 0.72);
      props.heartTargetRing.material.opacity = (1 - rp) * 0.75;

      // Subtle pink sparkle trail
      chaseTrailClock += dt;
      if (chaseTrailClock > 0.11) {
        chaseTrailClock = 0;
        props.spawnSparkles(chasePos, 1, 0.22, '#ff9ec2');
      }

      // Live head & body tracking + HANDS UP high overhead alternating grab reaches!
      const dx = chasePos.x - 0.15;
      char.root.position.x = damp(char.root.position.x, 0.15 + dx * 0.36, 6.5, dt);
      char.root.position.y = HIP_STAND_Y + Math.abs(Math.sin(chaseTime * 7.2)) * 0.08;
      char.setTilt([-0.22, clamp(dx * 0.38, -0.38, 0.38), clamp(-dx * 0.2, -0.24, 0.24)]);
      const reachAlt = Math.sin(chaseTime * 9.5) * 0.08;
      char.setArmTarget(-1, -0.28 + clamp(dx * 0.2, -0.1, 0.18), 1.02 + reachAlt, 0.24);
      char.setArmTarget(1, 0.28 + clamp(dx * 0.2, -0.18, 0.1), 1.02 - reachAlt, 0.24);
    }

    // Crying tremble (gentle emotional breath)
    if (cryingShake) {
      char.body.position.x = Math.sin(now * 0.024) * 0.006;
    } else {
      char.body.position.x = 0;
    }

    // Tear fountains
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

    // Keep box pinned between hands while carried — rattle ONLY the gift box when shaking!
    if (boxInHands) {
      const mid = char.getBetweenHandsWorld();
      giftShakeT += dt * 42;
      const sx = giftShakeAmt * Math.sin(giftShakeT) * 0.055;
      const sy = giftShakeAmt * Math.cos(giftShakeT * 1.3) * 0.04;
      room.gift.position.set(mid.x + sx, mid.y + sy, mid.z);
      room.gift.rotation.set(
        giftShakeAmt * Math.sin(giftShakeT * 0.9) * 0.16,
        Math.sin(now * 0.002) * 0.06,
        giftShakeAmt * Math.cos(giftShakeT * 1.1) * 0.26
      );
    }

    // Attach fluffy 3D tissue physically to character's hand or actual world nose!
    if (tissueInHand) {
      const handW = char.getHandWorldPos(-1);
      props.flyingTissue.position.copy(handW).add(new THREE.Vector3(0, 0.05, 0.06));
      props.flyingTissue.rotation.set(0.2, 0, Math.sin(now * 0.01) * 0.22);
    } else if (tissueNoseHold) {
      const [nx, ny] = face.uvToLocal(face.noseUV);
      const noseW = new THREE.Vector3(nx, ny, 0.09);
      face.group.localToWorld(noseW);
      props.flyingTissue.position.copy(noseW);
    }

    updateCamera(dt);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}

start();
