import * as THREE from 'three';
import { BODY_BONES, CAP_BONES } from './sculpt.mjs';
import { damp, HIP_STAND_Y, clamp, makePyjamaPatternTexture } from './helpers.js';

// Hand targets in torso (Hips/body) space. "right" = screen left (-x), "left" = screen right (+x).
export const HAND_POSES = {
  sleep:   { r: [-0.24, 0.05, 0.14], l: [0.24, 0.05, 0.14], rate: 9 },
  rest:    { r: [-0.22, 0.10, 0.30], l: [0.22, 0.10, 0.30], rate: 9 },
  stand:   { r: [-0.36, -0.04, 0.06], l: [0.36, -0.04, 0.06], rate: 9 },
  startle: { r: [-0.48, 0.66, 0.22], l: [0.48, 0.66, 0.22], rate: 20 },
  sore:    { r: [-0.19, 1.02, 0.24], l: [0.28, 0.12, 0.26], rate: 10 },
  eyes:    { r: [-0.105, 0.88, 0.24], l: [0.105, 0.88, 0.24], rate: 13 },
  chin:    { r: [-0.07, 0.58, 0.30], l: [0.35, -0.02, 0.08], rate: 9 },
  reach:   { r: [-0.22, 0.06, 0.44], l: [0.22, 0.06, 0.44], rate: 10 },
  hold:    { r: [-0.21, 0.20, 0.42], l: [0.21, 0.20, 0.42], rate: 10 },
  listen:  { r: [-0.15, 0.34, 0.39], l: [0.42, 0.42, 0.32], rate: 10 },
  scroll:  { r: [-0.215, 0.44, 0.36], l: [0.215, 0.44, 0.36], rate: 10 },
  offer:   { r: [-0.14, 0.28, 0.44], l: [0.14, 0.28, 0.44], rate: 10 },
  cry:     { r: [-0.15, 0.78, 0.28], l: [0.15, 0.78, 0.28], rate: 12 },
  nose:    { r: [-0.08, 0.82, 0.30], l: [0.08, 0.82, 0.30], rate: 14 },
  chest:   { r: [-0.08, 0.30, 0.28], l: [0.35, -0.03, 0.08], rate: 9 },
  dig:     { r: [-0.05, 0.30, 0.27], l: [0.33, 0.01, 0.10], rate: 9 },
  present: { r: [-0.14, 0.27, 0.44], l: [0.14, 0.27, 0.44], rate: 4.5 },
  open:    { r: [-0.46, 0.50, 0.25], l: [0.46, 0.50, 0.25], rate: 7 },
  chaseUp: { r: [-0.30, 1.00, 0.24], l: [0.30, 1.00, 0.24], rate: 15 },
  pullBox: { r: [-0.46, -0.04, 0.36], l: [0.33, 0.08, 0.12], rate: 11 },
};

export const HEAD_TILTS = {
  zero:    [0, 0, 0],
  asleep:  [0.64, -0.10, 0.24],
  curious: [0.24, 0, -0.18],
  listen:  [0.02, 0.16, -0.20],
  pick:    [0.10, 0, 0.12],
  cry:     [-0.14, 0, 0],
  warm:    [0.06, 0, -0.12],
  grumpy:  [0.12, 0, 0.14],
};

function buildSkeleton(boneDefs) {
  const bones = boneDefs.map((def) => {
    const b = new THREE.Bone();
    b.name = def.name;
    b.position.set(def.pos[0], def.pos[1], def.pos[2]);
    return b;
  });
  boneDefs.forEach((def, idx) => {
    if (def.parent >= 0) bones[def.parent].add(bones[idx]);
  });
  const byName = Object.fromEntries(bones.map((b) => [b.name, b]));
  return { bones, root: bones[0], byName, skeleton: new THREE.Skeleton(bones) };
}

// Helper: build smooth QuaternionKeyframeTrack on a bone from euler [x, y, z] frames
function eulerTrack(boneName, times, eulersDeg) {
  const values = [];
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const rad = Math.PI / 180;
  for (const [rx, ry, rz] of eulersDeg) {
    e.set(rx * rad, ry * rad, rz * rad, 'XYZ');
    q.setFromEuler(e);
    values.push(q.x, q.y, q.z, q.w);
  }
  return new THREE.QuaternionKeyframeTrack(`${boneName}.quaternion`, times, values);
}

// Procedural skeletal AnimationClips mixed smoothly by THREE.AnimationMixer!
function buildCharacterClips() {
  // 1. SLEEP: deep cozy breathing ribs & gentle hip shift
  const sleep = new THREE.AnimationClip('sleep', 3.8, [
    eulerTrack('Spine', [0, 1.9, 3.8], [[2, 0, 0], [-4, 0, 0], [2, 0, 0]]),
    eulerTrack('Chest', [0, 1.9, 3.8], [[3, 0, 0], [-6, 0, 0], [3, 0, 0]]),
    eulerTrack('ShoulderL', [0, 1.9, 3.8], [[0, 0, -4], [0, 0, 4], [0, 0, -4]]),
    eulerTrack('ShoulderR', [0, 1.9, 3.8], [[0, 0, 4], [0, 0, -4], [0, 0, 4]]),
  ]);

  // 2. IDLE: grounded confident male stance (relaxed shoulder-width feet & breathing)
  const idle = new THREE.AnimationClip('idle', 3.2, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.8, 1.6, 2.4, 3.2], [0, 0, 0, 0.010, -0.006, 0, 0, 0, 0, -0.010, -0.006, 0, 0, 0, 0]),
    eulerTrack('Spine', [0, 0.8, 1.6, 2.4, 3.2], [[0, 0, 0], [1.2, 2.0, -1.4], [0, 0, 0], [1.2, -2.0, 1.4], [0, 0, 0]]),
    eulerTrack('Chest', [0, 1.6, 3.2], [[1, 0, 0], [-2.5, 0, 0], [1, 0, 0]]),
    eulerTrack('ThighL', [0, 0.8, 1.6, 2.4, 3.2], [[-2, 4, 4], [-4, 4, 4], [-2, 4, 4], [-3, 4, 4], [-2, 4, 4]]),
    eulerTrack('ShinL',  [0, 0.8, 1.6, 2.4, 3.2], [[4, 0, 0], [7, 0, 0], [4, 0, 0], [6, 0, 0], [4, 0, 0]]),
    eulerTrack('ThighR', [0, 0.8, 1.6, 2.4, 3.2], [[-2, -4, -4], [-3, -4, -4], [-2, -4, -4], [-4, -4, -4], [-2, -4, -4]]),
    eulerTrack('ShinR',  [0, 0.8, 1.6, 2.4, 3.2], [[4, 0, 0], [6, 0, 0], [4, 0, 0], [7, 0, 0], [4, 0, 0]]),
  ]);

  // 3. WALK: jaunty bouncy Pixar waddle-walk (hips bob, alternating legs, torso twist)
  const walk = new THREE.AnimationClip('walk', 0.72, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.18, 0.36, 0.54, 0.72], [0, -0.02, 0, 0, 0.032, 0, 0, -0.02, 0, 0, 0.032, 0, 0, -0.02, 0]),
    eulerTrack('Hips',   [0, 0.18, 0.36, 0.54, 0.72], [[2, 7, 3], [0, 0, 0], [2, -7, -3], [0, 0, 0], [2, 7, 3]]),
    eulerTrack('Spine',  [0, 0.36, 0.72], [[4, -8, -3], [4, 8, 3], [4, -8, -3]]),
    eulerTrack('Chest',  [0, 0.18, 0.36, 0.54, 0.72], [[3, -6, 0], [0, 0, 0], [3, 6, 0], [0, 0, 0], [3, -6, 0]]),
    eulerTrack('ThighL', [0, 0.18, 0.36, 0.54, 0.72], [[-30, 0, 2], [4, 0, 2], [24, 0, 2], [-18, 0, 2], [-30, 0, 2]]),
    eulerTrack('ShinL',  [0, 0.18, 0.36, 0.54, 0.72], [[16, 0, 0], [8, 0, 0], [22, 0, 0], [52, 0, 0], [16, 0, 0]]),
    eulerTrack('FootL',  [0, 0.18, 0.36, 0.54, 0.72], [[10, 0, 0], [-6, 0, 0], [-14, 0, 0], [12, 0, 0], [10, 0, 0]]),
    eulerTrack('ThighR', [0, 0.18, 0.36, 0.54, 0.72], [[24, 0, -2], [-18, 0, -2], [-30, 0, -2], [4, 0, -2], [24, 0, -2]]),
    eulerTrack('ShinR',  [0, 0.18, 0.36, 0.54, 0.72], [[22, 0, 0], [52, 0, 0], [16, 0, 0], [8, 0, 0], [22, 0, 0]]),
    eulerTrack('FootR',  [0, 0.18, 0.36, 0.54, 0.72], [[-14, 0, 0], [12, 0, 0], [10, 0, 0], [-6, 0, 0], [-14, 0, 0]]),
  ]);

  // 4. HAPPY: confident cheerful knee bounce & shoulder bop
  const happy = new THREE.AnimationClip('happy', 1.1, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.275, 0.55, 0.825, 1.1], [0, -0.025, 0, 0, 0.025, 0, 0, -0.025, 0, 0, 0.025, 0, 0, -0.025, 0]),
    eulerTrack('Spine', [0, 0.275, 0.55, 0.825, 1.1], [[-2, 0, -3], [4, 0, 0], [-2, 0, 3], [4, 0, 0], [-2, 0, -3]]),
    eulerTrack('Chest', [0, 0.275, 0.55, 0.825, 1.1], [[-3, -5, 0], [3, 0, 0], [-3, 5, 0], [3, 0, 0], [-3, -5, 0]]),
    eulerTrack('ThighL', [0, 0.275, 0.55, 0.825, 1.1], [[-14, 4, 4], [-3, 4, 4], [-14, 4, 4], [-3, 4, 4], [-14, 4, 4]]),
    eulerTrack('ShinL',  [0, 0.275, 0.55, 0.825, 1.1], [[26, 0, 0], [5, 0, 0], [26, 0, 0], [5, 0, 0], [26, 0, 0]]),
    eulerTrack('ThighR', [0, 0.275, 0.55, 0.825, 1.1], [[-14, -4, -4], [-3, -4, -4], [-14, -4, -4], [-3, -4, -4], [-14, -4, -4]]),
    eulerTrack('ShinR',  [0, 0.275, 0.55, 0.825, 1.1], [[26, 0, 0], [5, 0, 0], [26, 0, 0], [5, 0, 0], [26, 0, 0]]),
  ]);

  // 5. SOB: grounded guy-trying-not-to-cry forward lean (steady planted feet, zero pinched knees!)
  const sob = new THREE.AnimationClip('sob', 0.9, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.22, 0.45, 0.68, 0.9], [0, -0.015, 0, 0, 0.005, 0, 0, -0.018, 0, 0, 0.008, 0, 0, -0.015, 0]),
    eulerTrack('Spine', [0, 0.22, 0.45, 0.68, 0.9], [[9, 0, 0], [13, 0, 1.5], [8, 0, -1.5], [12, 0, 1], [9, 0, 0]]),
    eulerTrack('Chest', [0, 0.22, 0.45, 0.68, 0.9], [[6, 0, 0], [10, 0, -1.5], [4, 0, 1.5], [9, 0, -1], [6, 0, 0]]),
    eulerTrack('ShoulderL', [0, 0.22, 0.45, 0.68, 0.9], [[0, 0, 10], [0, 0, 16], [0, 0, 8], [0, 0, 15], [0, 0, 10]]),
    eulerTrack('ShoulderR', [0, 0.22, 0.45, 0.68, 0.9], [[0, 0, -10], [0, 0, -16], [0, 0, -8], [0, 0, -15], [0, 0, -10]]),
    eulerTrack('ThighL', [0, 0.9], [[-7, 5, 4], [-7, 5, 4]]),
    eulerTrack('ShinL',  [0, 0.9], [[14, 0, 0], [14, 0, 0]]),
    eulerTrack('ThighR', [0, 0.9], [[-7, -5, -4], [-7, -5, -4]]),
    eulerTrack('ShinR',  [0, 0.9], [[14, 0, 0], [14, 0, 0]]),
  ]);

  // 6. CHASE: high-energy bouncy hands-up sprint loop!
  const chase = new THREE.AnimationClip('chase', 0.48, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.12, 0.24, 0.36, 0.48], [0, -0.025, 0, 0, 0.055, 0, 0, -0.025, 0, 0, 0.055, 0, 0, -0.025, 0]),
    eulerTrack('Spine',  [0, 0.12, 0.24, 0.36, 0.48], [[9, -10, -5], [6, 0, 0], [9, 10, 5], [6, 0, 0], [9, -10, -5]]),
    eulerTrack('Chest',  [0, 0.12, 0.24, 0.36, 0.48], [[4, 8, 0], [0, 0, 0], [4, -8, 0], [0, 0, 0], [4, 8, 0]]),
    eulerTrack('ThighL', [0, 0.12, 0.24, 0.36, 0.48], [[-50, 0, 3], [8, 0, 3], [36, 0, 3], [-24, 0, 3], [-50, 0, 3]]),
    eulerTrack('ShinL',  [0, 0.12, 0.24, 0.36, 0.48], [[35, 0, 0], [18, 0, 0], [50, 0, 0], [78, 0, 0], [35, 0, 0]]),
    eulerTrack('ThighR', [0, 0.12, 0.24, 0.36, 0.48], [[36, 0, -3], [-24, 0, -3], [-50, 0, -3], [8, 0, -3], [36, 0, -3]]),
    eulerTrack('ShinR',  [0, 0.12, 0.24, 0.36, 0.48], [[50, 0, 0], [78, 0, 0], [35, 0, 0], [18, 0, 0], [50, 0, 0]]),
  ]);

  // 7. KNEEL: kneeling earnestly on BOTH knees at the finale!
  const kneel = new THREE.AnimationClip('kneel', 1.4, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.7, 1.4], [0, -0.245, 0, 0, -0.238, 0, 0, -0.245, 0]),
    eulerTrack('Spine', [0, 0.7, 1.4], [[6, 0, 0], [3, 0, 0], [6, 0, 0]]),
    eulerTrack('Chest', [0, 0.7, 1.4], [[4, 0, 0], [1, 0, 0], [4, 0, 0]]),
    eulerTrack('ThighL', [0, 1.4], [[-18, 4, 4], [-18, 4, 4]]),
    eulerTrack('ShinL',  [0, 1.4], [[108, 0, 0], [108, 0, 0]]),
    eulerTrack('FootL',  [0, 1.4], [[-15, 0, 0], [-15, 0, 0]]),
    eulerTrack('ThighR', [0, 1.4], [[-18, -4, -4], [-18, -4, -4]]),
    eulerTrack('ShinR',  [0, 1.4], [[108, 0, 0], [108, 0, 0]]),
    eulerTrack('FootR',  [0, 1.4], [[-15, 0, 0], [-15, 0, 0]]),
  ]);

  // 8. SIT: tucked legs forward while sitting upright on the edge of the bed
  const sit = new THREE.AnimationClip('sit', 2.0, [
    eulerTrack('Spine',  [0, 1.0, 2.0], [[3, 0, 0], [0, 0, 0], [3, 0, 0]]),
    eulerTrack('ThighL', [0, 2.0], [[-76, 6, 3], [-76, 6, 3]]),
    eulerTrack('ShinL',  [0, 2.0], [[80, 0, 0], [80, 0, 0]]),
    eulerTrack('ThighR', [0, 2.0], [[-76, -6, -3], [-76, -6, -3]]),
    eulerTrack('ShinR',  [0, 2.0], [[80, 0, 0], [80, 0, 0]]),
  ]);

  // 9. CROUCH: weighted athletic squat before jumping or picking up the gift box
  const crouch = new THREE.AnimationClip('crouch', 1.0, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 1.0], [0, -0.17, 0, 0, -0.17, 0]),
    eulerTrack('Spine',  [0, 1.0], [[16, 0, 0], [16, 0, 0]]),
    eulerTrack('Chest',  [0, 1.0], [[12, 0, 0], [12, 0, 0]]),
    eulerTrack('ThighL', [0, 1.0], [[-48, 4, 4], [-48, 4, 4]]),
    eulerTrack('ShinL',  [0, 1.0], [[82, 0, 0], [82, 0, 0]]),
    eulerTrack('FootL',  [0, 1.0], [[-28, 0, 0], [-28, 0, 0]]),
    eulerTrack('ThighR', [0, 1.0], [[-48, -4, -4], [-48, -4, -4]]),
    eulerTrack('ShinR',  [0, 1.0], [[82, 0, 0], [82, 0, 0]]),
    eulerTrack('FootR',  [0, 1.0], [[-28, 0, 0], [-28, 0, 0]]),
  ]);

  // 10. TUCK: playful mid-air jump leg tuck while bounding out of bed!
  const tuck = new THREE.AnimationClip('tuck', 0.6, [
    eulerTrack('Spine',  [0, 0.3, 0.6], [[-6, 0, 0], [-10, 0, 0], [-4, 0, 0]]),
    eulerTrack('Chest',  [0, 0.3, 0.6], [[-6, 0, 0], [-8, 0, 0], [-4, 0, 0]]),
    eulerTrack('ThighL', [0, 0.3, 0.6], [[-38, 4, 3], [-56, 5, 4], [-28, 4, 3]]),
    eulerTrack('ShinL',  [0, 0.3, 0.6], [[70, 0, 0], [92, 0, 0], [54, 0, 0]]),
    eulerTrack('ThighR', [0, 0.3, 0.6], [[-32, -4, -3], [-48, -5, -4], [-22, -4, -3]]),
    eulerTrack('ShinR',  [0, 0.3, 0.6], [[64, 0, 0], [86, 0, 0], [48, 0, 0]]),
  ]);

  return { sleep, idle, walk, happy, sob, chase, kneel, sit, crouch, tuck };
}

// Analytical 2-bone solver in local bone space
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();
const _tmpC = new THREE.Vector3();
const _tmpD = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _qTmp = new THREE.Quaternion();
const _qInv = new THREE.Quaternion();
const _mat4 = new THREE.Matrix4();

function solveTwoBone(start, target, len1, len2, poleDir) {
  _tmpA.subVectors(target, start);
  const rawDist = _tmpA.length();
  const minD = Math.abs(len1 - len2) + 0.025;
  const maxD = len1 + len2 - 0.008;
  const d = clamp(rawDist, minD, maxD);
  if (rawDist > 1e-6) _tmpA.divideScalar(rawDist);
  else _tmpA.set(0, -1, 0);

  const cosAngle = clamp((len1 * len1 + d * d - len2 * len2) / (2 * len1 * d), -1, 1);
  const along = len1 * cosAngle;
  const perp = Math.sqrt(Math.max(0, len1 * len1 - along * along));

  _tmpB.copy(poleDir);
  const proj = _tmpB.dot(_tmpA);
  _tmpB.addScaledVector(_tmpA, -proj);
  if (_tmpB.lengthSq() < 1e-6) _tmpB.set(0, 0, -1);
  _tmpB.normalize();

  const mid = _tmpC.copy(start).addScaledVector(_tmpA, along).addScaledVector(_tmpB, perp).clone();
  const end = _tmpD.copy(start).addScaledVector(_tmpA, Math.min(rawDist, maxD)).clone();
  return { mid, end };
}

export function createCharacter(models, face) {
  const root = new THREE.Group();
  root.position.set(0, HIP_STAND_Y, 0);

  const body = new THREE.Group();
  root.add(body);

  // Squash & Stretch scaling anchor (volume-preserving)
  const stretchState = { y: 1.0 };

  // Cozy night-mode slate-navy & muted ivory striped cotton pyjamas with soft sheen
  const rig = buildSkeleton(BODY_BONES);
  const pjTopTex = makePyjamaPatternTexture('#324d73');
  pjTopTex.wrapS = THREE.RepeatWrapping;
  pjTopTex.wrapT = THREE.RepeatWrapping;
  const sheenCol = new THREE.Color(0x88a2cc);

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: pjTopTex,
    roughness: 0.88,
    metalness: 0.02,
    sheen: 0.78,
    sheenRoughness: 0.72,
    sheenColor: sheenCol,
  });

  // Restrict starry pyjama print strictly to shirt/trouser fabric so neck ring collar, wrist/ankle cuffs, and slippers stay razor-sharp
  bodyMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRestPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRestPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRestPos;')
      .replace(
        '#include <map_fragment>',
        `#ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv );
          float neckR = length(vRestPos.xz);
          bool isCollarOrNeck = (neckR < 0.128 && vRestPos.y > 0.436);
          bool isWristCuff = (length(vec2(abs(vRestPos.x) - 0.576, vRestPos.y - 0.148)) < 0.056 && abs(vRestPos.x) > 0.528);
          bool inFabric = (vRestPos.y >= -0.468 && !isCollarOrNeck && !isWristCuff);
          sampledDiffuseColor.rgb = mix( vec3(1.0), sampledDiffuseColor.rgb, inFabric ? 1.0 : 0.0 );
          diffuseColor *= sampledDiffuseColor;
        #endif`
      );
  };

  const bodyMesh = new THREE.SkinnedMesh(models.body, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyMesh.frustumCulled = false; // Essential for SkinnedMesh per threejs-animation skill
  bodyMesh.add(rig.root);
  bodyMesh.bind(rig.skeleton);
  body.add(bodyMesh);

  // Crisp cherry-red piping collar & placket + gold buttons
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xe6ddd0, roughness: 0.74 });
  const redPipingMat = new THREE.MeshStandardMaterial({ color: 0xc93b4b, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b85c, roughness: 0.28, metalness: 0.75 });
  const handMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
  const watchMat = new THREE.MeshStandardMaterial({ color: 0x3b3230, roughness: 0.42, metalness: 0.35 });
  const redThreadMat = new THREE.MeshStandardMaterial({ color: 0xd9263c, roughness: 0.58 });

  const chestBone = rig.byName.Chest;
  const placket = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.29, 0.021), redPipingMat);
  placket.position.set(0, -0.02, 0.130);
  const placketIn = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.29, 0.023), creamMat);
  placketIn.position.set(0, -0.02, 0.132);
  chestBone.add(placket, placketIn);
  for (const by of [0.065, -0.015, -0.095]) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), goldMat);
    btn.position.set(0, by, 0.146);
    btn.scale.z = 0.52;
    chestBone.add(btn);
  }

  // Sculpted hands & wrist accessories attached cleanly to HandL & HandR bones!
  const handMeshes = {};
  for (const [side, name] of [[-1, 'HandR'], [1, 'HandL']]) {
    const hb = rig.byName[name];
    const hGroup = new THREE.Group();
    const hm = new THREE.Mesh(models.hand, handMat);
    hm.castShadow = true;
    // Align +Y fingers strictly along rest forearm vector in Shoulder/Chest A-pose
    const foreAxis = new THREE.Vector3(side * 0.18, -0.13, 0.015).normalize();
    const qWrist = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), foreAxis);
    hm.quaternion.copy(qWrist);
    if (side < 0) hm.scale.x = -1;
    hGroup.add(hm);

    const wristWrap = new THREE.Group();
    wristWrap.quaternion.copy(qWrist);
    wristWrap.position.copy(foreAxis).multiplyScalar(-0.012);
    if (side < 0) {
      const th = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.005, 8, 18), redThreadMat);
      th.rotation.x = Math.PI / 2;
      wristWrap.add(th);
    } else {
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.037, 0.006, 8, 18), watchMat);
      strap.rotation.x = Math.PI / 2;
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.015, 0.008, 14), goldMat);
      bezel.position.set(0, 0, 0.038);
      bezel.rotation.x = Math.PI / 2;
      wristWrap.add(strap, bezel);
    }
    hGroup.add(wristWrap);
    hb.add(hGroup);
    handMeshes[name] = hGroup;
  }

  // Rigged Head Group inside Neck bone
  const neckBone = rig.byName.Neck;
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.06, 0.01);
  neckBone.add(headPivot);

  const faceHolder = new THREE.Group();
  faceHolder.position.set(0, 0.285, 0.045);
  faceHolder.renderOrder = 3;
  headPivot.add(faceHolder);
  faceHolder.add(face.group);

  // Floppy 3-bone rigged Night Cap with secondary spring physics!
  const capRig = buildSkeleton(CAP_BONES);
  const capMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02 });
  const capMesh = new THREE.SkinnedMesh(models.cap, capMat);
  capMesh.castShadow = true;
  capMesh.frustumCulled = false;
  capMesh.add(capRig.root);
  capMesh.bind(capRig.skeleton);
  capMesh.position.set(0, 0.115, -0.045);
  capMesh.scale.setScalar(0.96);
  faceHolder.add(capMesh);

  // Bonk bump
  const bump = new THREE.Mesh(
    new THREE.SphereGeometry(0.082, 16, 14),
    new THREE.MeshStandardMaterial({ color: 0xf08f9a, roughness: 0.45 })
  );
  bump.position.set(0, 0.34, 0.03);
  bump.scale.set(1, 0.72, 0.9);
  bump.visible = false;
  faceHolder.add(bump);

  // Brass reading glasses hugging 3D relief depth!
  const glasses = new THREE.Group();
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0xd6ecff,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.12,
  });
  const [eLx, eLy] = face.uvToLocal(face.eyeLUV);
  const [eRx, eRy] = face.uvToLocal(face.eyeRUV);
  const lz = face.reliefZ(eLx, eLy) + 0.036;
  const rz = face.reliefZ(eRx, eRy) + 0.036;
  const rimR = 0.066;
  const gRimL = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.0085, 10, 28), goldMat);
  gRimL.position.set(eLx, eLy, lz);
  const gRimR = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.0085, 10, 28), goldMat);
  gRimR.position.set(eRx, eRy, rz);
  const gLensL = new THREE.Mesh(new THREE.CircleGeometry(rimR - 0.003, 24), lensMat);
  gLensL.position.set(eLx, eLy, lz - 0.001);
  const gLensR = new THREE.Mesh(new THREE.CircleGeometry(rimR - 0.003, 24), lensMat);
  gLensR.position.set(eRx, eRy, rz - 0.001);
  const eyeDist = Math.hypot(eRx - eLx, eRy - eLy);
  const bridgeLen = Math.max(0.015, eyeDist - rimR * 2);
  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, bridgeLen, 8), goldMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set((eLx + eRx) * 0.5, (eLy + eRy) * 0.5 + 0.006, (lz + rz) * 0.5 + 0.004);
  glasses.add(gRimL, gRimR, gLensL, gLensR, bridge);
  glasses.visible = false;
  faceHolder.add(glasses);

  // AnimationMixer setup
  const mixer = new THREE.AnimationMixer(rig.root);
  const clips = buildCharacterClips();
  const actions = {};
  for (const [k, clip] of Object.entries(clips)) {
    actions[k] = mixer.clipAction(clip);
  }
  let curAction = actions.sleep;
  curAction.play();

  function playClip(name, fadeSec = 0.32) {
    const next = actions[name];
    if (!next || next === curAction) return;
    next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
    curAction.crossFadeTo(next, fadeSec, true);
    curAction = next;
  }

  // Arm IK targets in Body root space (converted smoothly into Chest bone space after mixer update!)
  const armRTarget = new THREE.Vector3(-0.34, -0.02, 0.06);
  const armLTarget = new THREE.Vector3(0.34, -0.02, 0.06);
  const armRCur = armRTarget.clone();
  const armLCur = armLTarget.clone();
  let handRate = 10;
  let armIKBlend = 1.0;
  let armIKTarget = 1.0;

  // Rest-pose arm vectors in Chest space (exact from BODY_BONES!)
  const restUpperDirL = new THREE.Vector3(0.21, -0.14, 0.015).normalize();
  const restForeDirL  = new THREE.Vector3(0.18, -0.13, 0.015).normalize();
  const restUpperLenL = Math.hypot(0.21, -0.14, 0.015);
  const restForeLenL  = Math.hypot(0.18, -0.13, 0.015);

  const restUpperDirR = new THREE.Vector3(-0.21, -0.14, 0.015).normalize();
  const restForeDirR  = new THREE.Vector3(-0.18, -0.13, 0.015).normalize();

  // State
  const tiltCur = new THREE.Vector3();
  const tiltTarget = new THREE.Vector3();
  let breathTime = 0;
  let rubTime = 0;
  let rubbing = false;
  let dizzyOn = false;
  let boxShakeIntensity = 0;
  let bumpTime = 0;
  let bumpOn = false;
  let handOverride = null;

  // Nightcap spring state
  let capAngleZ = 0, capVelZ = 0, capAngleX = 0, capVelX = 0;
  const prevHeadPos = new THREE.Vector3();
  const curHeadPos = new THREE.Vector3();
  let firstHeadPos = true;

  function setPose(name, instant = false) {
    const p = HAND_POSES[name] || HAND_POSES.stand;
    armRTarget.set(...p.r);
    armLTarget.set(...p.l);
    handRate = p.rate || 10;
    armIKTarget = 1.0;
    if (instant) {
      armRCur.copy(armRTarget);
      armLCur.copy(armLTarget);
    }
  }

  function setArmTarget(side, x, y, z) {
    if (side < 0) armRTarget.set(x, y, z);
    else armLTarget.set(x, y, z);
    armIKTarget = 1.0;
  }

  function setArmSwing(swingOn) {
    // Allow mixer clip natural arm swing or blend in IK hold cleanly
    armIKTarget = swingOn ? 0.2 : 1.0;
  }

  function setTilt(nameOrArr, instant = false) {
    const t = Array.isArray(nameOrArr) ? nameOrArr : (HEAD_TILTS[nameOrArr] || HEAD_TILTS.zero);
    tiltTarget.set(t[0], t[1], t[2]);
    if (instant) tiltCur.copy(tiltTarget);
  }

  function setRubbing(on) { rubbing = !!on; }
  function setDizzy(on) { dizzyOn = !!on; }
  function setShakingBox(amt) { boxShakeIntensity = clamp(amt, 0, 1); }
  function setBump(on) { bumpOn = !!on; bump.visible = bumpOn; }
  function setGlasses(on) { glasses.visible = !!on; }

  function setLegsVisible(v) {
    // With continuous SkinnedMesh body, keep legs docked/tucked neatly into 'sit' or hidden under bed duvet when sleeping!
    if (!v) playClip('sleep', 0.15);
  }

  function attachCapToHead() {
    if (capMesh.parent !== faceHolder) faceHolder.add(capMesh);
    capMesh.position.set(0, 0.115, -0.045);
    capMesh.rotation.set(0, 0, 0);
    capMesh.scale.setScalar(0.96);
    capMesh.visible = true;
  }

  function setSquash(yScale) {
    stretchState.y = clamp(yScale, 0.65, 1.45);
  }

  const _qCam = new THREE.Quaternion();
  const _qHeadParentInv = new THREE.Quaternion();
  const _qNaturalHead = new THREE.Quaternion();
  const _qCamAligned = new THREE.Quaternion();
  const _qRoll = new THREE.Quaternion();
  const _eRoll = new THREE.Euler();

  const _bodyMatInv = new THREE.Matrix4();
  const _chestMatInv = new THREE.Matrix4();

  function applyArmIK(side, targetBodySpace, blend) {
    if (blend <= 0.01) return;
    const isL = side > 0;
    const shoulder = rig.byName[isL ? 'ShoulderL' : 'ShoulderR'];
    const upper = rig.byName[isL ? 'UpperArmL' : 'UpperArmR'];
    const fore = rig.byName[isL ? 'ForeArmL' : 'ForeArmR'];
    const restU = isL ? restUpperDirL : restUpperDirR;
    const restF = isL ? restForeDirL : restForeDirR;

    // Convert body-space hand target into Shoulder local space after mixer pose
    chestBone.updateWorldMatrix(true, false);
    shoulder.updateWorldMatrix(true, false);
    _chestMatInv.copy(shoulder.matrixWorld).invert();

    // Target in World -> Shoulder local space
    const targetWorld = _tmpD.copy(targetBodySpace).applyMatrix4(body.matrixWorld);
    const targetLocal = targetWorld.clone().applyMatrix4(_chestMatInv);
    const startLocal = upper.position.clone();

    const poleLocal = new THREE.Vector3(side * 0.72, -0.45, -0.62);
    const { mid, end } = solveTwoBone(startLocal, targetLocal, restUpperLenL, restForeLenL, poleLocal);

    const dirU = _v1.subVectors(mid, startLocal).normalize();
    const dirF = _v2.subVectors(end, mid).normalize();

    const qUpperSolved = new THREE.Quaternion().setFromUnitVectors(restU, dirU);
    const qForeShoulderSpace = new THREE.Quaternion().setFromUnitVectors(restF, dirF);
    const qForeSolved = qUpperSolved.clone().invert().multiply(qForeShoulderSpace);

    upper.quaternion.slerp(qUpperSolved, blend);
    fore.quaternion.slerp(qForeSolved, blend);
  }

  function update(dt, camera) {
    breathTime += dt;

    // 1. Sample AnimationMixer skeletal clips FIRST (per threejs-animation rule!)
    mixer.update(dt);

    // 2. Apply volume-preserving squash & stretch cleanly on Hips root!
    const sy = stretchState.y;
    const sxz = 1 / Math.sqrt(sy);
    rig.root.scale.set(sxz, sy, sxz);

    // 3. Smooth arm targets & post-mixer IK bone blending (eye rubbing, cheek-wipe crying, synced box-shake, or natural subtle breath float!)
    let rOffX = 0, rOffY = Math.sin(breathTime * 2.1) * 0.008;
    let lOffX = 0, lOffY = rOffY;
    if (rubbing) {
      rubTime += dt;
      rOffX = Math.cos(rubTime * 9.5) * 0.032;
      rOffY = Math.sin(rubTime * 9.5) * 0.024;
      lOffX = -Math.cos(rubTime * 9.5 + 0.7) * 0.032;
      lOffY = Math.sin(rubTime * 9.5 + 0.7) * 0.024;
      rig.byName.Spine.rotation.z += Math.sin(rubTime * 3.8) * 0.06;
    } else if (boxShakeIntensity > 0.01) {
      const st = breathTime * 36;
      const sx = Math.sin(st) * 0.042 * boxShakeIntensity;
      const sy = Math.cos(st * 1.15) * 0.048 * boxShakeIntensity;
      rOffX = sx; rOffY = sy;
      lOffX = sx; lOffY = sy;
      rig.byName.Spine.rotation.z += Math.sin(st * 0.5) * 0.045 * boxShakeIntensity;
      rig.byName.Chest.rotation.x += Math.cos(st) * 0.035 * boxShakeIntensity;
    } else if (curAction === actions.sob && armIKTarget > 0.5 && armRTarget.y > 0.6) {
      rOffX = Math.sin(breathTime * 7.5) * 0.016;
      rOffY = Math.cos(breathTime * 6.0) * 0.014;
      lOffX = -Math.sin(breathTime * 7.5 + 0.8) * 0.016;
      lOffY = Math.cos(breathTime * 6.0 + 0.8) * 0.014;
    }

    armRCur.x = damp(armRCur.x, armRTarget.x + rOffX, handRate, dt);
    armRCur.y = damp(armRCur.y, armRTarget.y + rOffY, handRate, dt);
    armRCur.z = damp(armRCur.z, armRTarget.z, handRate, dt);

    armLCur.x = damp(armLCur.x, armLTarget.x + lOffX, handRate, dt);
    armLCur.y = damp(armLCur.y, armLTarget.y + lOffY, handRate, dt);
    armLCur.z = damp(armLCur.z, armLTarget.z, handRate, dt);

    if (handOverride) handOverride({ armRCur, armLCur });

    armIKBlend = damp(armIKBlend, armIKTarget, 8, dt);
    body.updateWorldMatrix(true, true);
    applyArmIK(-1, armRCur, armIKBlend);
    applyArmIK(1, armLCur, armIKBlend);

    // 4. Head tilt + partial 3D look-at camera blend (keeps 3D volume across hair/nose relief!)
    const swayZ = Math.sin(breathTime * 0.85) * 0.024;
    const swayX = Math.sin(breathTime * 0.52) * 0.016;
    tiltCur.x = damp(tiltCur.x, tiltTarget.x, 7.5, dt);
    tiltCur.y = damp(tiltCur.y, tiltTarget.y, 7.5, dt);
    tiltCur.z = damp(tiltCur.z, tiltTarget.z, 7.5, dt);
    const shiver = face.getShiver(breathTime);
    const rubHeadNod = rubbing ? Math.sin(rubTime * 9.5) * 0.04 : 0;
    const dizzyX = dizzyOn ? Math.sin(breathTime * 6.8) * 0.09 : 0;
    const dizzyZ = dizzyOn ? Math.cos(breathTime * 6.8) * 0.11 : 0;
    const shakeHeadZ = boxShakeIntensity > 0.01 ? Math.sin(breathTime * 18) * 0.06 * boxShakeIntensity : 0;

    headPivot.rotation.set(tiltCur.x + swayX + rubHeadNod + dizzyX, tiltCur.y, tiltCur.z + swayZ + dizzyZ + shakeHeadZ);

    if (camera) {
      headPivot.updateWorldMatrix(true, false);
      headPivot.getWorldQuaternion(_qHeadParentInv).invert();
      camera.getWorldQuaternion(_qCam);
      _eRoll.set(0, 0, tiltCur.z + swayZ + shiver);
      _qRoll.setFromEuler(_eRoll);
      _qCamAligned.copy(_qHeadParentInv).multiply(_qCam).multiply(_qRoll);

      // Blend ~86% camera alignment + 14% true 3D neck orientation so head tilts stay super clean & dimensional!
      _qNaturalHead.setFromEuler(new THREE.Euler(0, 0, shiver));
      faceHolder.quaternion.copy(_qNaturalHead).slerp(_qCamAligned, 0.86);
    }

    // 5. Nightcap tail spring physics (reacts dynamically to head speed & hops!)
    faceHolder.getWorldPosition(curHeadPos);
    if (firstHeadPos) {
      prevHeadPos.copy(curHeadPos);
      firstHeadPos = false;
    }
    const vx = clamp((curHeadPos.x - prevHeadPos.x) / Math.max(dt, 0.008), -4, 4);
    const vy = clamp((curHeadPos.y - prevHeadPos.y) / Math.max(dt, 0.008), -4, 4);
    prevHeadPos.copy(curHeadPos);

    const targetCapZ = -vx * 0.085 - vy * 0.065 + Math.sin(breathTime * 2.2) * 0.025;
    const targetCapX = vy * 0.055;
    capVelZ += (targetCapZ - capAngleZ) * 85 * dt - capVelZ * 6.5 * dt;
    capVelX += (targetCapX - capAngleX) * 85 * dt - capVelX * 6.5 * dt;
    capAngleZ = clamp(capAngleZ + capVelZ * dt, -0.45, 0.45);
    capAngleX = clamp(capAngleX + capVelX * dt, -0.35, 0.35);
    capRig.byName.CapMid.rotation.set(capAngleX, 0, capAngleZ);
    capRig.byName.CapTip.rotation.set(capAngleX * 1.4, 0, capAngleZ * 1.4);

    if (bumpOn) {
      bumpTime += dt;
      const throb = 1 + Math.sin(bumpTime * 11) * 0.12;
      bump.scale.set(throb, 0.72 * throb, 0.9 * throb);
    }

    body.updateWorldMatrix(true, true);
    face.update(dt);
  }

  function getHandWorldPos(side, out = new THREE.Vector3()) {
    const hb = rig.byName[side < 0 ? 'HandR' : 'HandL'];
    return hb.getWorldPosition(out);
  }

  function getBetweenHandsWorld(out = new THREE.Vector3()) {
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    rig.byName.HandR.getWorldPosition(a);
    rig.byName.HandL.getWorldPosition(b);
    return out.addVectors(a, b).multiplyScalar(0.5);
  }

  function getNoseWorldPos(out = new THREE.Vector3()) {
    const [nx, ny] = face.uvToLocal(face.noseUV);
    return out.set(nx, ny, face.reliefZ(nx, ny) + 0.03).applyMatrix4(face.group.matrixWorld);
  }

  function getHeartWorldPos(out = new THREE.Vector3()) {
    return out.set(0, 0.03, 0.16).applyMatrix4(chestBone.matrixWorld);
  }

  function reset() {
    root.position.set(0.4, 0.72, -1.0);
    root.rotation.set(0, 0, 0);
    body.position.set(0, 0, 0);
    body.rotation.set(-1.15, 0, 0);
    stretchState.y = 1.0;
    rig.root.scale.setScalar(1);
    playClip('sleep', 0.05);
    setPose('sleep', true);
    setArmSwing(false);
    setTilt('asleep', true);
    setRubbing(false);
    setDizzy(false);
    setShakingBox(0);
    setBump(false);
    setGlasses(false);
    attachCapToHead();
    handOverride = null;
    firstHeadPos = true;
    face.setMood('asleep');
    face.setWaterfalls(false);
  }

  return {
    root,
    body,
    chestBone,
    headPivot,
    faceHolder,
    capMesh,
    bump,
    glasses,
    stretchState,
    playClip,
    setArmSwing,
    setArmTarget,
    setSquash,
    setPose,
    setTilt,
    setRubbing,
    setDizzy,
    setShakingBox,
    setBump,
    setGlasses,
    setLegsVisible,
    setFootTargets: () => {},
    resetFeet: () => {},
    setDeepBreath: (v) => { playClip(v ? 'sleep' : 'idle', 0.35); },
    setHandOverride: (fn) => { handOverride = fn; },
    attachCapToHead,
    getHandWorldPos,
    getBetweenHandsWorld,
    getNoseWorldPos,
    getHeartWorldPos,
    update,
    reset,
    face,
  };
}
