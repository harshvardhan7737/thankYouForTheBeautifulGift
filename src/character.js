import * as THREE from 'three';
import { damp, HIP_STAND_Y, clamp, makePyjamaPatternTexture } from './helpers.js';

// Hand targets in torso space (x, y, z). "right" = screen left (-x), "left" = screen right (+x).
export const HAND_POSES = {
  sleep:   { r: [-0.23, 0.05, 0.14], l: [0.23, 0.05, 0.14], rate: 9 },
  rest:    { r: [-0.20, 0.10, 0.30], l: [0.20, 0.10, 0.30], rate: 9 },
  stand:   { r: [-0.33, 0.00, 0.06], l: [0.33, 0.00, 0.06], rate: 9 },
  startle: { r: [-0.50, 0.68, 0.20], l: [0.50, 0.68, 0.20], rate: 20 },
  sore:    { r: [-0.19, 1.06, 0.22], l: [0.24, 0.14, 0.28], rate: 9 },
  eyes:    { r: [-0.105, 0.90, 0.25], l: [0.105, 0.90, 0.25], rate: 12 },
  chin:    { r: [-0.06, 0.62, 0.30], l: [0.32, 0.02, 0.08], rate: 9 },
  reach:   { r: [-0.22, 0.06, 0.45], l: [0.22, 0.06, 0.45], rate: 9 },
  hold:    { r: [-0.21, 0.20, 0.42], l: [0.21, 0.20, 0.42], rate: 9 },
  listen:  { r: [-0.15, 0.36, 0.40], l: [0.42, 0.42, 0.32], rate: 9 },
  scroll:  { r: [-0.215, 0.46, 0.36], l: [0.215, 0.46, 0.36], rate: 9 },
  offer:   { r: [-0.14, 0.30, 0.45], l: [0.14, 0.30, 0.45], rate: 9 },
  cry:     { r: [-0.24, 0.78, 0.30], l: [0.24, 0.78, 0.30], rate: 12 },
  nose:    { r: [-0.075, 0.84, 0.30], l: [0.075, 0.84, 0.30], rate: 14 },
  chest:   { r: [-0.07, 0.30, 0.25], l: [0.32, 0.02, 0.10], rate: 9 },
  dig:     { r: [-0.05, 0.30, 0.26], l: [0.32, 0.02, 0.10], rate: 9 },
  present: { r: [-0.14, 0.28, 0.45], l: [0.14, 0.28, 0.45], rate: 3.5 },
  open:    { r: [-0.46, 0.52, 0.25], l: [0.46, 0.52, 0.25], rate: 6 },
  chaseUp: { r: [-0.30, 1.02, 0.24], l: [0.30, 1.02, 0.24], rate: 14 },
  pullBox: { r: [-0.46, -0.06, 0.36], l: [0.32, 0.08, 0.12], rate: 11 },
};

export const HEAD_TILTS = {
  zero:    [0, 0, 0],
  asleep:  [0.74, -0.12, 0.30],
  curious: [0.30, 0, -0.20],
  listen:  [0.02, 0.20, -0.24],
  pick:    [0.12, 0, 0.14],
  cry:     [-0.16, 0, 0],
  warm:    [0.08, 0, -0.14],
  grumpy:  [0.15, 0, 0.16],
};

// Simple analytical two-bone IK solver
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();
const _tmpC = new THREE.Vector3();
const _tmpD = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);

function solveTwoBone(start, target, len1, len2, poleDir) {
  _tmpA.subVectors(target, start);
  const rawDist = _tmpA.length();
  const minD = Math.abs(len1 - len2) + 0.02;
  const maxD = len1 + len2 - 0.01;
  const d = clamp(rawDist, minD, maxD);
  _tmpA.normalize();

  // Law of cosines
  const cosAngle = clamp((len1 * len1 + d * d - len2 * len2) / (2 * len1 * d), -1, 1);
  const along = len1 * cosAngle;
  const perp = Math.sqrt(Math.max(0, len1 * len1 - along * along));

  // Build perpendicular vector along pole direction
  _tmpB.copy(poleDir);
  const proj = _tmpB.dot(_tmpA);
  _tmpB.addScaledVector(_tmpA, -proj);
  if (_tmpB.lengthSq() < 1e-6) _tmpB.set(0, 0, -1);
  _tmpB.normalize();

  const mid = _tmpC.copy(start).addScaledVector(_tmpA, along).addScaledVector(_tmpB, perp).clone();
  const end = _tmpD.copy(start).addScaledVector(_tmpA, Math.min(rawDist, maxD)).clone();
  return { mid, end };
}

function orientSegment(mesh, p0, p1) {
  const dir = _tmpA.subVectors(p1, p0);
  const len = dir.length();
  mesh.position.copy(p0).addScaledVector(dir, 0.5);
  if (len > 1e-5) {
    mesh.quaternion.setFromUnitVectors(_yAxis, dir.normalize());
  }
  mesh.scale.set(1, Math.max(0.01, len), 1);
}

export function createCharacter(models, face) {
  const root = new THREE.Group();
  root.position.set(0, HIP_STAND_Y, 0);

  const body = new THREE.Group();
  root.add(body);

  // Cute soft light-blue cotton night suit with gold stars, crescent moons & warm dots
  const pjTopTex = makePyjamaPatternTexture('#6ea3df');
  const pjBotTex = makePyjamaPatternTexture('#598ec9');
  const pyjamaTopMat = new THREE.MeshStandardMaterial({ color: 0x6ea3df, map: pjTopTex, roughness: 0.90, metalness: 0.0 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: pjTopTex, roughness: 0.90, metalness: 0.0 });
  const trouserMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: pjBotTex, roughness: 0.91, metalness: 0.0 });
  // Ensure sculpted torso gets clean UVs projected from front/sides so the cute pattern wraps nicely!
  if (models.torso && !models.torso.attributes.uv) {
    const pos = models.torso.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      uvs[i * 2] = (Math.atan2(px, pz) / (Math.PI * 2)) * 2 + 0.5;
      uvs[i * 2 + 1] = py * 2.2;
    }
    models.torso.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  }
  pjTopTex.wrapS = THREE.RepeatWrapping;
  pjTopTex.wrapT = THREE.RepeatWrapping;
  pjBotTex.wrapS = THREE.RepeatWrapping;
  pjBotTex.wrapT = THREE.RepeatWrapping;
  pyjamaTopMat.color.setHex(0xffffff);
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf3eadb, roughness: 0.75 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe2b45c, roughness: 0.3, metalness: 0.72 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xc49483, roughness: 0.65 });
  const neckMat = new THREE.MeshStandardMaterial({ color: 0xa5806f, roughness: 0.72 });
  const slipperMat = new THREE.MeshStandardMaterial({ color: 0xe66e85, roughness: 0.9 });
  const watchMat = new THREE.MeshStandardMaterial({ color: 0x232530, roughness: 0.35, metalness: 0.4 });
  const redThreadMat = new THREE.MeshStandardMaterial({ color: 0xd12638, roughness: 0.6 });

  // Torso (sculpted)
  const torsoMesh = new THREE.Mesh(models.torso, pyjamaTopMat);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  body.add(torsoMesh);

  // Cream collar & button line with 3 gold buttons (clean smooth torus, sits BELOW chin)
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.021, 14, 32), creamMat);
  collar.rotation.x = Math.PI / 2 - 0.12;
  collar.position.set(0, 0.472, 0.0);
  body.add(collar);

  const placket = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.34, 0.022), creamMat);
  placket.position.set(0, 0.285, 0.162);
  body.add(placket);

  for (const by of [0.385, 0.285, 0.185]) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), goldMat);
    btn.position.set(0, by, 0.175);
    btn.scale.z = 0.55;
    body.add(btn);
  }

  // Soft rounded neck tucked slightly behind & below chin so it NEVER clips in front of face card
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.14, 18), neckMat);
  neck.position.set(0, 0.505, -0.042);
  neck.castShadow = true;
  body.add(neck);

  // Soft rounded Disney-style shoulders
  for (const sx of [-0.205, 0.205]) {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.080, 16, 14), sleeveMat);
    sh.position.set(sx, 0.425, 0);
    sh.castShadow = true;
    body.add(sh);
  }

  // Head pivot at height 0.52; faceHolder pushed forward cleanly in front of neck & collar
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.52, 0);
  body.add(headPivot);

  const faceHolder = new THREE.Group();
  faceHolder.position.set(0, 0.37, 0.105);
  faceHolder.renderOrder = 3;
  headPivot.add(faceHolder);
  faceHolder.add(face.group);

  // Night cap (attached above head, can be detached during bonk!)
  const capMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02 });
  const capMesh = new THREE.Mesh(models.cap, capMat);
  capMesh.position.set(0, 0.115, -0.03);
  capMesh.scale.setScalar(0.95);
  capMesh.castShadow = true;
  faceHolder.add(capMesh);

  // Round pinkish bump on head (for after bonk!)
  const bump = new THREE.Mesh(
    new THREE.SphereGeometry(0.082, 16, 14),
    new THREE.MeshStandardMaterial({ color: 0xf08f9a, roughness: 0.45 })
  );
  bump.position.set(0, 0.34, 0.03);
  bump.scale.set(1, 0.72, 0.9);
  bump.visible = false;
  faceHolder.add(bump);

  // Brass spectacles (only visible when reading!)
  const glasses = new THREE.Group();
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0xcfe8ff,
    transparent: true,
    opacity: 0.24,
    roughness: 0.1,
    metalness: 0.1,
  });
  const [eLx, eLy] = face.uvToLocal(face.eyeLUV);
  const [eRx, eRy] = face.uvToLocal(face.eyeRUV);
  const rimR = 0.066;
  const gRimL = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.0085, 10, 28), goldMat);
  gRimL.position.set(eLx, eLy, 0.045);
  const gRimR = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.0085, 10, 28), goldMat);
  gRimR.position.set(eRx, eRy, 0.045);
  const gLensL = new THREE.Mesh(new THREE.CircleGeometry(rimR - 0.003, 24), lensMat);
  gLensL.position.set(eLx, eLy, 0.044);
  const gLensR = new THREE.Mesh(new THREE.CircleGeometry(rimR - 0.003, 24), lensMat);
  gLensR.position.set(eRx, eRy, 0.044);
  const eyeDist = Math.hypot(eRx - eLx, eRy - eLy);
  const bridgeLen = Math.max(0.015, eyeDist - rimR * 2);
  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, bridgeLen, 8), goldMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set((eLx + eRx) * 0.5, (eLy + eRy) * 0.5 + 0.006, 0.045);
  glasses.add(gRimL, gRimR, gLensL, gLensR, bridge);
  glasses.visible = false;
  faceHolder.add(glasses);

  // Arm builder
  const handMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65 });
  function makeLimbSegment(rTop, rBot, mat) {
    const g = new THREE.CylinderGeometry(rTop, rBot, 1, 14);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function makeArm(side) {
    // side = -1 (right hand, screen left), +1 (left hand, screen right)
    const upper = makeLimbSegment(0.064, 0.076, sleeveMat);
    const fore = makeLimbSegment(0.048, 0.063, sleeveMat);
    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.063, 12, 12), sleeveMat);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.050, 0.016, 10, 18), creamMat);
    cuff.rotation.x = Math.PI / 2;

    const hand = new THREE.Mesh(models.hand, handMat);
    hand.castShadow = true;
    // Mirror hand on screen-left side so thumb points inward properly
    if (side < 0) hand.scale.x = -1;

    // Red thread on right wrist (-1), dark watch on left wrist (+1)
    let accessory;
    if (side < 0) {
      accessory = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.0065, 8, 18), redThreadMat);
      accessory.rotation.x = Math.PI / 2;
    } else {
      accessory = new THREE.Group();
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.0085, 8, 18), watchMat);
      strap.rotation.x = Math.PI / 2;
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), watchMat);
      dial.position.set(0, 0, 0.046);
      dial.rotation.x = Math.PI / 2;
      accessory.add(strap, dial);
    }

    body.add(upper, fore, joint, cuff, hand, accessory);
    return {
      side,
      shoulder: new THREE.Vector3(side * 0.205, 0.425, 0),
      upper, fore, joint, cuff, hand, accessory,
      cur: new THREE.Vector3(side * 0.23, 0.05, 0.27),
      target: new THREE.Vector3(side * 0.23, 0.05, 0.27),
    };
  }

  const armR = makeArm(-1); // screen left
  const armL = makeArm(1);  // screen right

  // Legs (hidden while in bed)
  const legsGroup = new THREE.Group();
  body.add(legsGroup);

  function makeLeg(side) {
    const thigh = makeLimbSegment(0.082, 0.10, trouserMat);
    const shin = makeLimbSegment(0.058, 0.080, trouserMat);
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 12), trouserMat);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.060, 0.016, 10, 18), creamMat);
    cuff.rotation.x = Math.PI / 2;

    // Fluffy pink slipper with white bobble
    const slipper = new THREE.Group();
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.068, 0.21), slipperMat);
    sole.position.set(0, 0.02, 0.05);
    sole.castShadow = true;
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), slipperMat);
    toe.position.set(0, 0.032, 0.145);
    toe.scale.set(0.95, 0.65, 0.9);
    const bobble = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 10), creamMat);
    bobble.position.set(0, 0.072, 0.125);
    slipper.add(sole, toe, bobble);

    legsGroup.add(thigh, shin, knee, cuff, slipper);
    return {
      side,
      hip: new THREE.Vector3(side * 0.105, 0.02, 0),
      thigh, shin, knee, cuff, slipper,
      footLocal: new THREE.Vector3(side * 0.11, -HIP_STAND_Y + 0.015, 0.02),
    };
  }

  const legR = makeLeg(-1);
  const legL = makeLeg(1);

  // State
  let handRate = 9;
  const tiltCur = new THREE.Vector3();
  const tiltTarget = new THREE.Vector3();
  let breathTime = 0;
  let deepBreath = true;
  let rubTime = 0;
  let rubbing = false;
  let bumpTime = 0;
  let bumpOn = false;
  let handOverride = null; // optional temp world/torso offset function

  function setPose(name, instant = false) {
    const p = HAND_POSES[name] || HAND_POSES.stand;
    armR.target.set(...p.r);
    armL.target.set(...p.l);
    handRate = p.rate || 9;
    if (instant) {
      armR.cur.copy(armR.target);
      armL.cur.copy(armL.target);
    }
  }

  function setTilt(nameOrArr, instant = false) {
    const t = Array.isArray(nameOrArr) ? nameOrArr : (HEAD_TILTS[nameOrArr] || HEAD_TILTS.zero);
    tiltTarget.set(t[0], t[1], t[2]);
    if (instant) tiltCur.copy(tiltTarget);
  }

  function setRubbing(on) {
    rubbing = !!on;
  }

  function setBump(on) {
    bumpOn = !!on;
    bump.visible = bumpOn;
  }

  function setGlasses(on) {
    glasses.visible = !!on;
  }

  function setLegsVisible(v) {
    legsGroup.visible = !!v;
  }

  function setFootTargets(r, l) {
    legR.footLocal.set(r[0], r[1], r[2]);
    legL.footLocal.set(l[0], l[1], l[2]);
  }

  function resetFeet() {
    legR.footLocal.set(-0.11, -HIP_STAND_Y + 0.015, 0.02);
    legL.footLocal.set(0.11, -HIP_STAND_Y + 0.015, 0.02);
  }

  function attachCapToHead() {
    if (capMesh.parent !== faceHolder) {
      faceHolder.add(capMesh);
    }
    capMesh.position.set(0, 0.115, -0.03);
    capMesh.rotation.set(0, 0, 0);
    capMesh.scale.setScalar(0.95);
    capMesh.visible = true;
  }

  const _qCam = new THREE.Quaternion();
  const _qNeckInv = new THREE.Quaternion();
  const _qRoll = new THREE.Quaternion();
  const _eRoll = new THREE.Euler();

  function update(dt, camera) {
    breathTime += dt;
    // Breathing cycle: 3.8s period when asleep
    const breathFreq = deepBreath ? (Math.PI * 2) / 3.8 : 2.1;
    const breathAmp = deepBreath ? 0.032 : 0.012;
    const br = Math.sin(breathTime * breathFreq);
    torsoMesh.scale.set(1 + br * breathAmp * 0.45, 1 + br * breathAmp * 0.35, 1 + br * breathAmp);

    // Subtle alive head sway
    const swayZ = Math.sin(breathTime * 0.85) * 0.025;
    const swayX = Math.sin(breathTime * 0.52) * 0.018;
    tiltCur.x = damp(tiltCur.x, tiltTarget.x, 7.5, dt);
    tiltCur.y = damp(tiltCur.y, tiltTarget.y, 7.5, dt);
    tiltCur.z = damp(tiltCur.z, tiltTarget.z, 7.5, dt);

    const shiver = face.getShiver(breathTime);
    headPivot.rotation.set(tiltCur.x + swayX, tiltCur.y, tiltCur.z + swayZ);

    // Realistic eye-rubbing right OVER both eyes with gentle alternating knuckles + head nod
    let rOffX = 0, rOffY = 0, lOffX = 0, lOffY = 0;
    if (rubbing) {
      rubTime += dt;
      rOffX = Math.cos(rubTime * 9.0) * 0.030;
      rOffY = Math.sin(rubTime * 9.0) * 0.022;
      lOffX = -Math.cos(rubTime * 9.0 + 0.8) * 0.030;
      lOffY = Math.sin(rubTime * 9.0 + 0.8) * 0.022;
      tiltCur.x += Math.sin(rubTime * 9.0) * 0.045 * dt * 6;
    }

    // Update arms via 2-bone IK
    for (const [arm, ox, oy] of [[armR, rOffX, rOffY], [armL, lOffX, lOffY]]) {
      arm.cur.x = damp(arm.cur.x, arm.target.x + ox, handRate, dt);
      arm.cur.y = damp(arm.cur.y, arm.target.y + oy, handRate, dt);
      arm.cur.z = damp(arm.cur.z, arm.target.z, handRate, dt);
      if (handOverride) handOverride(arm);

      const pole = new THREE.Vector3(arm.side * 0.85, -0.55, -0.55);
      const { mid, end } = solveTwoBone(arm.shoulder, arm.cur, 0.29, 0.27, pole);
      orientSegment(arm.upper, arm.shoulder, mid);
      orientSegment(arm.fore, mid, end);
      arm.joint.position.copy(mid);

      // Hand & wrist accessories point roughly along forearm
      const dir = end.clone().sub(mid).normalize();
      arm.cuff.position.copy(end).addScaledVector(dir, -0.022);
      arm.cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      arm.accessory.position.copy(end).addScaledVector(dir, -0.008);
      arm.accessory.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      arm.hand.position.copy(end);
      arm.hand.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    }

    // Update legs via 2-bone IK (knees forward)
    if (legsGroup.visible) {
      for (const leg of [legR, legL]) {
        const pole = new THREE.Vector3(leg.side * 0.12, 0.18, 1.0);
        const { mid, end } = solveTwoBone(leg.hip, leg.footLocal, 0.27, 0.26, pole);
        orientSegment(leg.thigh, leg.hip, mid);
        orientSegment(leg.shin, mid, end);
        leg.knee.position.copy(mid);
        leg.cuff.position.copy(end).add(new THREE.Vector3(0, 0.025, 0));
        leg.slipper.position.copy(end);
        leg.slipper.rotation.set(0, leg.side * 0.08, 0);
      }
    }

    // Throb bump on head
    if (bumpOn) {
      bumpTime += dt;
      const throb = 1 + Math.sin(bumpTime * 11) * 0.12;
      bump.scale.set(throb, 0.72 * throb, 0.9 * throb);
    }

    // Face engine update
    face.update(dt);

    // Billboard face card to camera, preserving ONLY neck roll + shiver (Part 16)
    if (camera) {
      body.updateWorldMatrix(true, false);
      headPivot.updateWorldMatrix(true, false);
      headPivot.getWorldQuaternion(_qNeckInv).invert();
      camera.getWorldQuaternion(_qCam);
      _eRoll.set(0, 0, tiltCur.z + swayZ + shiver);
      _qRoll.setFromEuler(_eRoll);
      faceHolder.quaternion.copy(_qNeckInv).multiply(_qCam).multiply(_qRoll);
    }
  }

  function getHandWorldPos(side, out = new THREE.Vector3()) {
    const arm = side < 0 ? armR : armL;
    return arm.hand.getWorldPosition(out);
  }

  function getBetweenHandsWorld(out = new THREE.Vector3()) {
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    armR.hand.getWorldPosition(a);
    armL.hand.getWorldPosition(b);
    return out.addVectors(a, b).multiplyScalar(0.5);
  }

  return {
    root,
    body,
    headPivot,
    faceHolder,
    capMesh,
    bump,
    glasses,
    setPose,
    setTilt,
    setRubbing,
    setBump,
    setGlasses,
    setLegsVisible,
    setFootTargets,
    resetFeet,
    setDeepBreath: (d) => { deepBreath = !!d; },
    setHandOverride: (fn) => { handOverride = fn; },
    attachCapToHead,
    setArmTarget: (side, x, y, z) => {
      const a = side < 0 ? armR : armL;
      a.target.set(x, y, z);
    },
    getHandWorldPos,
    getBetweenHandsWorld,
    update,
    skinMat,
    reset: () => {
      root.position.set(0.4, 0.72, -1.0);
      body.rotation.set(-1.15, 0, 0);
      setLegsVisible(false);
      setPose('sleep', true);
      setTilt('asleep', true);
      setRubbing(false);
      setBump(false);
      setGlasses(false);
      deepBreath = true;
      resetFeet();
      attachCapToHead();
      face.setMood('asleep');
      face.setWaterfalls(false);
    },
  };
}
