import * as THREE from 'three';
import {
  FLOOR_Y,
  makeHeartGeometry,
  makeGlowTexture,
  makeSparkleTexture,
  makeScrollTexture,
  makeTissueBoxTexture,
  makeTextSprite,
  lerp,
} from './helpers.js';

export function createProps(models, friendName = '', friendMessage = '') {
  const group = new THREE.Group();

  // ----- CAT (ginger loaf + head + eyes + whiskers + tiny yellow umbrella) -----
  const cat = new THREE.Group();
  const catMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const catBody = new THREE.Mesh(models.catBody, catMat);
  catBody.castShadow = true;
  catBody.receiveShadow = true;
  cat.add(catBody);

  const catHead = new THREE.Group();
  catHead.position.set(0.17, 0.17, 0.01);
  const catHeadMesh = new THREE.Mesh(models.catHead, catMat);
  catHeadMesh.rotation.y = Math.PI / 2;
  catHeadMesh.castShadow = true;
  catHead.add(catHeadMesh);

  // Pink nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), new THREE.MeshStandardMaterial({ color: 0xf08595, roughness: 0.4 }));
  nose.position.set(0.105, -0.022, 0);
  catHead.add(nose);

  // Whiskers
  const wMat = new THREE.LineBasicMaterial({ color: 0x3b2c20 });
  for (const s of [-1, 1]) {
    for (const dy of [-0.012, 0, 0.012]) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0.088, -0.025 + dy * 0.4, s * 0.03),
        new THREE.Vector3(0.095, -0.025 + dy * 2.1, s * 0.115),
      ]);
      catHead.add(new THREE.Line(geo, wMat));
    }
  }

  // Eyes: closed arcs when asleep, shiny yellow circles when awake
  const closedEyes = new THREE.Group();
  const openEyes = new THREE.Group();
  const eyeDark = new THREE.MeshBasicMaterial({ color: 0x221814 });
  const eyeYellow = new THREE.MeshBasicMaterial({ color: 0xffd24c });
  const eyeShine = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const s of [-1, 1]) {
    const ce = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 12, Math.PI), eyeDark);
    ce.rotation.set(0, Math.PI / 2, Math.PI);
    ce.position.set(0.095, 0.015, s * 0.042);
    closedEyes.add(ce);

    const oe = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 10), eyeYellow);
    oe.position.set(0.092, 0.014, s * 0.042);
    const pup = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), eyeDark);
    pup.position.set(0.105, 0.014, s * 0.042);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.005, 6, 6), eyeShine);
    sh.position.set(0.111, 0.021, s * 0.037);
    openEyes.add(oe, pup, sh);
  }
  openEyes.visible = false;
  catHead.add(closedEyes, openEyes);
  cat.add(catHead);

  // Tiny yellow umbrella (#ffd35c) for cat during The Flood!
  const umbrella = new THREE.Group();
  const uShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0x8b5e34 }));
  uShaft.position.y = 0.21;
  const uTop = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.14, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xffd35c, roughness: 0.45, side: THREE.DoubleSide })
  );
  uTop.position.y = 0.42;
  umbrella.add(uShaft, uTop);
  umbrella.position.set(0.04, 0.14, 0.02);
  umbrella.visible = false;
  cat.add(umbrella);

  cat.position.set(0.92, 0.84, -0.45);
  cat.rotation.y = -Math.PI * 0.62;
  group.add(cat);

  function setCatAwake(awake) {
    closedEyes.visible = !awake;
    openEyes.visible = !!awake;
  }

  // ----- FUNNY ANIME SLEEP SNOT BUBBLE (attached live to actual nostril!) -----
  const snotBubble = new THREE.Group();
  const sbMain = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 20, 18),
    new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      emissive: 0x6ea8e5,
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: 0.68,
      roughness: 0.04,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );
  const bubbleShine = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 })
  );
  bubbleShine.position.set(0.075, 0.082, 0.15);
  const bubbleShine2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffeef8, transparent: true, opacity: 0.85 })
  );
  bubbleShine2.position.set(-0.07, -0.05, 0.16);
  // Shift geometry so origin (0,0,0) is right at the nostril base!
  sbMain.position.set(0, -0.02, 0.19);
  bubbleShine.position.set(0.075, 0.062, 0.34);
  bubbleShine2.position.set(-0.07, -0.07, 0.34);
  snotBubble.add(sbMain, bubbleShine, bubbleShine2);
  snotBubble.renderOrder = 6;
  snotBubble.visible = false;
  group.add(snotBubble);

  const zLetters = [];
  for (let i = 0; i < 3; i++) {
    const z = new THREE.Sprite(makeTextSprite('z', { fg: '#dce6ff', stroke: '#28326b', font: 'italic 700 84px Fraunces, serif' }));
    z.visible = false;
    zLetters.push(z);
    group.add(z);
  }

  // ----- CIRCLING GOLD STARS (after bonk) -----
  const dizzyStars = new THREE.Group();
  const starGeo = new THREE.OctahedronGeometry(0.062, 0);
  const starGoldMat = new THREE.MeshStandardMaterial({ color: 0xffe06b, emissive: 0xffb824, emissiveIntensity: 0.7, roughness: 0.25, metalness: 0.6 });
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(starGeo, starGoldMat);
    const a = (i / 4) * Math.PI * 2;
    s.position.set(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.22);
    dizzyStars.add(s);
  }
  dizzyStars.visible = false;
  group.add(dizzyStars);

  // ----- ROLLED LETTER & UNROLLING SCROLL -----
  const letterRoll = new THREE.Group();
  const rollPaper = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.28, 16), new THREE.MeshStandardMaterial({ color: 0xecd3a4, roughness: 0.8 }));
  rollPaper.rotation.z = Math.PI / 2;
  const rollBand = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.01, 8, 16), new THREE.MeshStandardMaterial({ color: 0xc2233b }));
  rollBand.rotation.y = Math.PI / 2;
  letterRoll.add(rollPaper, rollBand);
  letterRoll.visible = false;
  group.add(letterRoll);

  const scroll = new THREE.Group();
  const rodMat = new THREE.MeshStandardMaterial({ color: 0x7a4a32, roughness: 0.6 });
  const endMat = new THREE.MeshStandardMaterial({ color: 0xe2b45c, roughness: 0.3, metalness: 0.72 });
  const mkRod = (y) => {
    const rg = new THREE.Group();
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.56, 12), rodMat);
    r.rotation.z = Math.PI / 2;
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), endMat);
    b1.position.x = -0.29;
    const b2 = b1.clone();
    b2.position.x = 0.29;
    rg.add(r, b1, b2);
    rg.position.y = y;
    return rg;
  };
  const scrollTopRod = mkRod(0);
  const scrollSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 1.0, 1, 12),
    new THREE.MeshStandardMaterial({ map: makeScrollTexture(friendName, friendMessage), roughness: 0.9, side: THREE.DoubleSide })
  );
  scrollSheet.position.y = -0.5;
  const scrollBotRod = mkRod(-1.0);
  scroll.add(scrollTopRod, scrollSheet, scrollBotRod);
  scroll.visible = false;
  group.add(scroll);

  // ----- TISSUE BOX, FLYING TISSUE, 18 CRUMPLED BALLS, PUDDLE -----
  const tissueBox = new THREE.Group();
  const tbBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.20, 0.22),
    new THREE.MeshStandardMaterial({ map: makeTissueBoxTexture(), roughness: 0.6 })
  );
  tbBody.position.y = 0.10;
  tbBody.castShadow = true;
  const tbSlot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.055), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  tbSlot.position.y = 0.202;
  const tbPeak = new THREE.Mesh(
    new THREE.ConeGeometry(0.085, 0.17, 7),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 })
  );
  tbPeak.position.y = 0.27;
  tbPeak.scale.z = 0.42;
  tissueBox.add(tbBody, tbSlot, tbPeak);
  tissueBox.visible = false;
  group.add(tissueBox);

  // Big, crisp, clearly visible fluffy 3D pleated tissue puff!
  const flyingTissue = new THREE.Group();
  const tissueMatMain = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xdbe8ff,
    emissiveIntensity: 0.22,
    side: THREE.DoubleSide,
    roughness: 0.72,
  });
  const tissueMatFold = new THREE.MeshStandardMaterial({
    color: 0xf1f5ff,
    emissive: 0xd0e0ff,
    emissiveIntensity: 0.15,
    side: THREE.DoubleSide,
    roughness: 0.8,
  });
  const tCenter = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), tissueMatMain);
  tCenter.scale.set(1.25, 0.95, 0.55);
  const tFlapL = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.22, 4, 4), tissueMatMain);
  tFlapL.position.set(-0.08, -0.05, 0.02);
  tFlapL.rotation.set(0.15, 0.28, -0.35);
  const tFlapR = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.22, 4, 4), tissueMatFold);
  tFlapR.position.set(0.08, -0.04, 0.03);
  tFlapR.rotation.set(-0.1, -0.3, 0.32);
  const tFlapTop = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.18, 4, 4), tissueMatMain);
  tFlapTop.position.set(0, 0.08, 0.025);
  tFlapTop.rotation.set(-0.28, 0, 0.12);
  flyingTissue.add(tCenter, tFlapL, tFlapR, tFlapTop);
  flyingTissue.renderOrder = 8;
  flyingTissue.visible = false;
  group.add(flyingTissue);

  const tissueBalls = [];
  const ballGeo = new THREE.DodecahedronGeometry(0.052, 0);
  const ballMat = new THREE.MeshStandardMaterial({ color: 0xf8f6f2, roughness: 0.92 });
  for (let i = 0; i < 18; i++) {
    const b = new THREE.Mesh(ballGeo, ballMat);
    b.visible = false;
    tissueBalls.push({ mesh: b, vx: 0, vy: 0, vz: 0, active: false });
    group.add(b);
  }

  // Glossy tear puddle with spreading rings
  const puddle = new THREE.Group();
  const puddleDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 32),
    new THREE.MeshStandardMaterial({ color: 0x6ec3ff, transparent: true, opacity: 0.72, roughness: 0.06, metalness: 0.18 })
  );
  puddleDisc.rotation.x = -Math.PI / 2;
  puddle.add(puddleDisc);
  const pRings = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(0.54, 0.59, 32),
      new THREE.MeshBasicMaterial({ color: 0xdff4ff, transparent: true, opacity: 0, side: THREE.DoubleSide })
    );
    r.rotation.x = -Math.PI / 2;
    r.position.y = 0.004;
    pRings.push(r);
    puddle.add(r);
  }
  puddle.position.set(0.15, FLOOR_Y + 0.008, 1.15);
  puddle.scale.setScalar(0.01);
  puddle.visible = false;
  group.add(puddle);

  // ----- LITTLE ARCHED DOOR ON CHEST (0.21 wide x 0.25 tall) -----
  const chestDoor = new THREE.Group();
  const doorW = 0.21, doorH = 0.25;
  const makeArchShape = (w, h) => {
    const sh = new THREE.Shape();
    const r = w * 0.5;
    sh.moveTo(-r, 0);
    sh.lineTo(-r, h - r);
    sh.absarc(0, h - r, r, Math.PI, 0, true);
    sh.lineTo(r, 0);
    sh.closePath();
    return sh;
  };
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe2b45c, roughness: 0.3, metalness: 0.72 });
  const frameArch = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeArchShape(doorW + 0.04, doorH + 0.02), { depth: 0.025, bevelEnabled: false }),
    goldMat
  );
  frameArch.position.y = -doorH * 0.5;
  const insidePlum = new THREE.Mesh(
    new THREE.ShapeGeometry(makeArchShape(doorW - 0.01, doorH - 0.01)),
    new THREE.MeshBasicMaterial({ color: 0x3b1236 })
  );
  insidePlum.position.set(0, -doorH * 0.5, 0.028);
  const insideGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: makeGlowTexture('rgba(255,220,130,1)', 'rgba(255,150,90,0)'), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
  );
  insideGlow.position.set(0, 0, 0.05);
  insideGlow.scale.set(0.32, 0.34, 1);

  // Door leaf hinged on screen right (+x = doorW / 2)
  const doorHinge = new THREE.Group();
  doorHinge.position.set(doorW * 0.5, -doorH * 0.5, 0.03);
  const leafGeo = new THREE.ExtrudeGeometry(makeArchShape(doorW, doorH), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005 });
  leafGeo.translate(-doorW * 0.5, 0, 0);
  const doorLeaf = new THREE.Mesh(leafGeo, new THREE.MeshStandardMaterial({ color: 0x7c4427, roughness: 0.72 }));
  const doorHeart = new THREE.Mesh(makeHeartGeometry(0.14), new THREE.MeshStandardMaterial({ color: 0xe63b5c, roughness: 0.4 }));
  doorHeart.scale.setScalar(0.052);
  doorHeart.position.set(-doorW * 0.5, doorH * 0.58, 0.028);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), goldMat);
  knob.position.set(-doorW * 0.8, doorH * 0.42, 0.032);
  doorHinge.add(doorLeaf, doorHeart, knob);

  chestDoor.add(frameArch, insidePlum, insideGlow, doorHinge);
  chestDoor.visible = false;

  // Heartbeat pink chest glow
  const chestGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('rgba(255,110,150,1)', 'rgba(255,60,110,0)'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  chestGlow.scale.set(0.45, 0.45, 1);
  chestGlow.visible = false;

  // ----- LITTLE GIFTS (chai, flower, star, sock, heart) -----
  // 1. Chai cup on saucer
  const chai = new THREE.Group();
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.09, 0.022, 18), new THREE.MeshStandardMaterial({ color: 0xf6eedf, roughness: 0.35 }));
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.058, 0.115, 16), new THREE.MeshStandardMaterial({ color: 0xf6eedf, roughness: 0.35 }));
  cup.position.y = 0.068;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.064, 0.032, 16), new THREE.MeshStandardMaterial({ color: 0xd1384f, roughness: 0.4 }));
  band.position.y = 0.078;
  const tea = new THREE.Mesh(new THREE.CircleGeometry(0.066, 16), new THREE.MeshStandardMaterial({ color: 0x9c5a2c, roughness: 0.25 }));
  tea.rotation.x = -Math.PI / 2;
  tea.position.y = 0.123;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 8, 12, Math.PI * 1.1), new THREE.MeshStandardMaterial({ color: 0xf6eedf, roughness: 0.35 }));
  handle.rotation.z = -Math.PI * 0.55;
  handle.position.set(0.068, 0.072, 0);
  chai.add(saucer, cup, band, tea, handle);
  const chaiSteamTex = makeGlowTexture('rgba(255,250,242,0.78)', 'rgba(255,250,242,0)');
  const chaiSteam = [];
  for (let i = 0; i < 3; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: chaiSteamTex, transparent: true, opacity: 0, depthWrite: false }));
    sp.scale.setScalar(0.08);
    chai.add(sp);
    chaiSteam.push({ sp, ph: i / 3 });
  }
  chai.visible = false;
  group.add(chai);

  // 2. Pink flower (8 petals, yellow center, green stem & leaf)
  const flower = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.28, 8), new THREE.MeshStandardMaterial({ color: 0x3b9b56, roughness: 0.65 }));
  stem.position.y = 0.12;
  const fLeaf = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshStandardMaterial({ color: 0x3b9b56, roughness: 0.65 }));
  fLeaf.scale.set(1.5, 0.3, 0.8);
  fLeaf.position.set(0.045, 0.11, 0);
  fLeaf.rotation.z = 0.4;
  const head = new THREE.Group();
  head.position.set(0, 0.26, 0.01);
  const fCenter = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffd24c, roughness: 0.5 }));
  head.add(fCenter);
  const pMat = new THREE.MeshStandardMaterial({ color: 0xff82a9, roughness: 0.55 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), pMat);
    petal.scale.set(1.25, 0.85, 0.42);
    petal.position.set(Math.cos(a) * 0.072, Math.sin(a) * 0.072, 0);
    petal.rotation.z = a;
    head.add(petal);
  }
  flower.add(stem, fLeaf, head);
  flower.visible = false;
  group.add(flower);

  // 3. Thick glowing gold star
  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? 0.14 : 0.062;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) starShape.moveTo(px, py);
    else starShape.lineTo(px, py);
  }
  starShape.closePath();
  const giftStar = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, { depth: 0.055, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018 }),
    new THREE.MeshStandardMaterial({ color: 0xffde6a, emissive: 0xffb324, emissiveIntensity: 0.85, roughness: 0.22, metalness: 0.72 })
  );
  giftStar.geometry.center();
  giftStar.visible = false;
  group.add(giftStar);

  // 4. Mint green sock (#5fbf9a) with cream cuff
  const sock = new THREE.Group();
  const sMat = new THREE.MeshStandardMaterial({ color: 0x5fbf9a, roughness: 0.85 });
  const skLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.046, 0.18, 12), sMat);
  skLeg.position.y = 0.09;
  const skCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.055, 12), new THREE.MeshStandardMaterial({ color: 0xf3eadb, roughness: 0.9 }));
  skCuff.position.y = 0.19;
  const skFoot = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), sMat);
  skFoot.scale.set(1.45, 0.82, 0.85);
  skFoot.position.set(0.055, 0.02, 0);
  sock.add(skLeg, skCuff, skFoot);
  sock.visible = false;
  group.add(sock);

  // 5. Glossy puffy red heart with pink halo
  const heart = new THREE.Group();
  const heartMesh = new THREE.Mesh(
    makeHeartGeometry(0.32),
    new THREE.MeshStandardMaterial({
      color: 0xff2b58,
      emissive: 0x99112b,
      emissiveIntensity: 0.45,
      roughness: 0.18,
      metalness: 0.12,
    })
  );
  const heartHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('rgba(255,110,160,1)', 'rgba(255,60,120,0)'),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  heartHalo.scale.set(2.3, 2.3, 1);
  heart.add(heartMesh, heartHalo);
  // Subtle pulsing tap-target ring around heart during The Chase
  const heartTargetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.88, 0.98, 36),
    new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
  );
  heart.add(heartTargetRing);
  heart.scale.setScalar(0.3);
  heart.visible = false;
  group.add(heart);

  // ----- PARTICLE SYSTEMS (confetti, sparkles, dust, tear drops) -----
  const particles = [];
  const confettiCols = [0xff4b72, 0xffd166, 0x56c8ff, 0x6ce5a3, 0xc77dff];
  const confGeo = new THREE.PlaneGeometry(0.065, 0.042);
  const sparkTex = makeSparkleTexture('#fff3bd');
  const dustTex = makeGlowTexture('rgba(235,222,205,0.9)', 'rgba(235,222,205,0)');
  const dropGeo = new THREE.SphereGeometry(0.026, 8, 8);
  const dropMat = new THREE.MeshBasicMaterial({ color: 0x79cfff });

  function spawnConfetti(origin, count = 42, speed = 2.6) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        confGeo,
        new THREE.MeshBasicMaterial({ color: confettiCols[i % confettiCols.length], side: THREE.DoubleSide })
      );
      m.position.copy(origin);
      const a = Math.random() * Math.PI * 2;
      const up = 1.2 + Math.random() * speed;
      const out = 0.5 + Math.random() * speed * 0.7;
      group.add(m);
      particles.push({
        kind: 'confetti', mesh: m,
        vx: Math.cos(a) * out, vy: up, vz: Math.sin(a) * out,
        life: 0, maxLife: 2.2 + Math.random() * 1.1,
        spin: (Math.random() - 0.5) * 12,
      });
    }
  }

  function spawnSparkles(origin, count = 14, spread = 0.8, col = '#fff2ba') {
    for (let i = 0; i < count; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, color: col, transparent: true, blending: THREE.AdditiveBlending }));
      s.position.copy(origin);
      s.scale.setScalar(0.14 + Math.random() * 0.14);
      const a = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.3) * spread;
      group.add(s);
      particles.push({
        kind: 'spark', mesh: s,
        vx: Math.cos(a) * spread * (0.4 + Math.random() * 0.8),
        vy: elev + 0.5,
        vz: Math.sin(a) * spread * (0.4 + Math.random() * 0.8),
        life: 0, maxLife: 0.65 + Math.random() * 0.45,
      });
    }
  }

  function spawnDustRing(origin, count = 14) {
    for (let i = 0; i < count; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, transparent: true, opacity: 0.75 }));
      s.position.copy(origin);
      s.scale.setScalar(0.24);
      const a = (i / count) * Math.PI * 2;
      group.add(s);
      particles.push({
        kind: 'dust', mesh: s,
        vx: Math.cos(a) * 1.05, vy: 0.18 + Math.random() * 0.18, vz: Math.sin(a) * 1.05,
        life: 0, maxLife: 0.58,
      });
    }
  }

  function spawnTearFountain(origin, sideDir) {
    const m = new THREE.Mesh(dropGeo, dropMat);
    m.position.copy(origin);
    group.add(m);
    particles.push({
      kind: 'tear', mesh: m,
      vx: sideDir * (1.2 + Math.random() * 0.65),
      vy: 0.85 + Math.random() * 0.55,
      vz: 0.35 + (Math.random() - 0.5) * 0.4,
      life: 0, maxLife: 0.9,
    });
  }

  let heartBeatOn = true;
  let elapsed = 0;
  let puddleTargetScale = 0.01;

  function update(dt) {
    elapsed += dt;

    // Dizzy stars spin
    if (dizzyStars.visible) {
      dizzyStars.rotation.y += dt * 3.8;
    }

    // Gentle cat breathing & head bob
    const catBreath = 1 + Math.sin(elapsed * 2.1) * 0.024;
    catBody.scale.set(1, catBreath, 1 + (catBreath - 1) * 0.5);

    // Rising steam on chai cup
    if (chai.visible) {
      for (const cs of chaiSteam) {
        const p = (elapsed * 0.55 + cs.ph) % 1;
        cs.sp.position.set(Math.sin(p * 6 + cs.ph * 4) * 0.025, 0.15 + p * 0.24, 0);
        cs.sp.scale.setScalar(0.05 + p * 0.095);
        cs.sp.material.opacity = Math.sin(p * Math.PI) * 0.55;
      }
    }

    // Gold gift star slow turn
    if (giftStar.visible) {
      giftStar.rotation.y += dt * 1.4;
    }

    // Heart beat by 10%
    if (heart.visible && heartBeatOn) {
      const beat = 1 + Math.pow(Math.max(0, Math.sin(elapsed * 4.4)), 6) * 0.11;
      heartMesh.scale.setScalar(beat);
    }

    // Puddle smooth growth + ripples
    if (puddle.visible) {
      const curS = puddle.scale.x;
      const nextS = lerp(curS, puddleTargetScale, Math.min(1, dt * 4));
      puddle.scale.setScalar(nextS);
      pRings.forEach((r, i) => {
        const ph = (elapsed * 0.9 + i * 0.33) % 1;
        r.scale.setScalar(0.35 + ph * 0.85);
        r.material.opacity = (1 - ph) * 0.65;
      });
    }

    // Tissue balls ballistic scatter & bounce
    for (const tb of tissueBalls) {
      if (!tb.active) continue;
      tb.vy -= 5.8 * dt;
      tb.mesh.position.x += tb.vx * dt;
      tb.mesh.position.y += tb.vy * dt;
      tb.mesh.position.z += tb.vz * dt;
      tb.mesh.rotation.x += dt * 4;
      tb.mesh.rotation.z += dt * 3;
      if (tb.mesh.position.y < FLOOR_Y + 0.048) {
        tb.mesh.position.y = FLOOR_Y + 0.048;
        tb.vy = -tb.vy * 0.3;
        tb.vx *= 0.6;
        tb.vz *= 0.6;
        if (Math.abs(tb.vy) < 0.12) {
          tb.vy = 0;
          tb.vx = 0;
          tb.vz = 0;
          tb.active = false;
        }
      }
    }

    // Generic particles update
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        group.remove(p.mesh);
        if (p.mesh.material && p.kind !== 'tear') p.mesh.material.dispose();
        particles.splice(i, 1);
        continue;
      }
      const k = p.life / p.maxLife;
      if (p.kind === 'confetti') {
        p.vy -= 2.4 * dt;
        p.vx *= 0.98;
        p.vz *= 0.98;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += p.spin * dt;
        p.mesh.rotation.y += p.spin * 0.6 * dt;
        if (p.mesh.position.y < FLOOR_Y + 0.02) {
          p.mesh.position.y = FLOOR_Y + 0.02;
          p.vy = 0; p.vx *= 0.7; p.vz *= 0.7;
        }
      } else if (p.kind === 'spark') {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.material.opacity = 1 - k;
        p.mesh.scale.multiplyScalar(0.98);
      } else if (p.kind === 'dust') {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.scale.setScalar(0.24 + k * 0.36);
        p.mesh.material.opacity = (1 - k) * 0.65;
      } else if (p.kind === 'tear') {
        p.vy -= 6.5 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        if (p.mesh.position.y < FLOOR_Y + 0.02) p.life = p.maxLife;
      }
    }
  }

  function resetAll() {
    cat.position.set(0.92, 0.84, -0.45);
    cat.rotation.set(0, -Math.PI * 0.62, 0);
    setCatAwake(false);
    umbrella.visible = false;
    snotBubble.visible = false;
    zLetters.forEach((z) => { z.visible = false; });
    dizzyStars.visible = false;
    letterRoll.visible = false;
    scroll.visible = false;
    tissueBox.visible = false;
    flyingTissue.visible = false;
    tissueBalls.forEach((tb) => { tb.mesh.visible = false; tb.active = false; });
    puddle.visible = false;
    puddle.scale.setScalar(0.01);
    puddleTargetScale = 0.01;
    chestDoor.visible = false;
    doorHinge.rotation.y = 0;
    chestGlow.visible = false;
    chestGlow.material.opacity = 0;
    chai.visible = false;
    flower.visible = false;
    giftStar.visible = false;
    sock.visible = false;
    heart.visible = false;
    heart.scale.setScalar(0.3);
    heartTargetRing.material.opacity = 0;
    // Clear particles
    for (const p of particles) {
      group.remove(p.mesh);
      if (p.mesh.material && p.kind !== 'tear') p.mesh.material.dispose();
    }
    particles.length = 0;
  }

  return {
    group,
    cat,
    catHead,
    umbrella,
    setCatAwake,
    snotBubble,
    zLetters,
    dizzyStars,
    letterRoll,
    scroll,
    scrollSheet,
    scrollBotRod,
    tissueBox,
    flyingTissue,
    tissueBalls,
    puddle,
    setPuddleScale: (s) => { puddleTargetScale = s; },
    chestDoor,
    doorHinge,
    chestGlow,
    chai,
    flower,
    giftStar,
    sock,
    heart,
    heartMesh,
    heartTargetRing,
    setHeartBeat: (on) => { heartBeatOn = !!on; },
    spawnConfetti,
    spawnSparkles,
    spawnDustRing,
    spawnTearFountain,
    update,
    reset: resetAll,
  };
}
