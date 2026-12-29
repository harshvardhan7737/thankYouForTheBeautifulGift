import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  FLOOR_Y,
  makePlankTexture,
  makeWallpaperTexture,
  makeQuiltTexture,
  makeSkyTexture,
  makeRugTexture,
  makePictureTexture,
  makeGiftTagTexture,
  makeGlowTexture,
  makeSparkleTexture,
  lerp,
} from './helpers.js';

export function createRoom(friendName = 'Friend') {
  const group = new THREE.Group();

  // Deep rich Christmas night bedroom materials (dark walnut, espresso oak, velvet burgundy!)
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4b291a, roughness: 0.74 });
  const paleWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b3e28, roughness: 0.72 });
  const paintedBedMat = new THREE.MeshStandardMaterial({ color: 0x472619, roughness: 0.72 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x5c4132, roughness: 0.78 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xb8aa98, roughness: 0.80 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9aa54, roughness: 0.30, metalness: 0.74 });
  const curtainMat = new THREE.MeshPhysicalMaterial({ color: 0x7a1b2c, roughness: 0.85, sheen: 0.72, sheenRoughness: 0.7, sheenColor: new THREE.Color(0xe07085) });
  const wallTex = makeWallpaperTexture();
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.90 });

  // ----- Floor slab -----
  const floorW = 5.4, floorD = 4.6, slabH = 0.24;
  const floorMatTop = new THREE.MeshStandardMaterial({ map: makePlankTexture(), roughness: 0.72 });
  const floorSideMat = new THREE.MeshStandardMaterial({ color: 0x4b2c1d, roughness: 0.8 });
  const floorSlab = new THREE.Mesh(new RoundedBoxGeometry(floorW, slabH, floorD, 3, 0.045), [
    floorSideMat, floorSideMat, floorMatTop, floorSideMat, floorSideMat, floorSideMat,
  ]);
  floorSlab.position.set(0.1, FLOOR_Y - slabH * 0.5, -0.1);
  floorSlab.receiveShadow = true;
  group.add(floorSlab);

  // ----- Walls (back wall & left wall cutaway) -----
  const wallH = 3.25;
  const wallT = 0.14;
  const backZ = -2.32;
  const leftX = -2.52;

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(floorW, wallH, wallT), wallMat);
  backWall.position.set(0.1, FLOOR_Y + wallH * 0.5, backZ);
  backWall.receiveShadow = true;
  group.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, floorD), wallMat);
  leftWall.position.set(leftX, FLOOR_Y + wallH * 0.5, -0.1);
  leftWall.receiveShadow = true;
  group.add(leftWall);

  // Warm walnut trims (baseboard & crown molding) for cozy night room
  const addTrim = (w, h, d, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), trimMat);
    m.position.set(x, y, z);
    group.add(m);
  };
  addTrim(floorW, 0.14, 0.06, 0.1, FLOOR_Y + 0.07, backZ + 0.08);
  addTrim(floorW + 0.06, 0.1, 0.09, 0.1, FLOOR_Y + wallH - 0.04, backZ + 0.08);
  addTrim(0.06, 0.14, floorD, leftX + 0.08, FLOOR_Y + 0.07, -0.1);
  addTrim(0.09, 0.1, floorD + 0.06, leftX + 0.08, FLOOR_Y + wallH - 0.04, -0.1);

  // ----- Back wall window with moon sky, snowy hills, falling snow, red curtains -----
  const winGroup = new THREE.Group();
  winGroup.position.set(0.35, FLOOR_Y + 1.85, backZ + 0.08);
  group.add(winGroup);

  const winW = 1.65, winH = 1.38;
  const skyPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(winW, winH),
    new THREE.MeshBasicMaterial({ map: makeSkyTexture() })
  );
  skyPlane.position.z = 0.01;
  winGroup.add(skyPlane);

  // Falling snow dots inside window
  const snowCount = 34;
  const snowPos = new Float32Array(snowCount * 3);
  const snowSpeeds = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * (winW - 0.08);
    snowPos[i * 3 + 1] = (Math.random() - 0.5) * (winH - 0.08);
    snowPos[i * 3 + 2] = 0.03;
    snowSpeeds[i] = 0.18 + Math.random() * 0.22;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowPts = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.042, transparent: true, opacity: 0.85 })
  );
  winGroup.add(snowPts);

  // Shooting star streak inside window (for moon click Easter egg!)
  const shootingStar = new THREE.Mesh(
    new THREE.PlaneGeometry(0.45, 0.025),
    new THREE.MeshBasicMaterial({ color: 0xfff5c8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending })
  );
  shootingStar.rotation.z = -0.45;
  shootingStar.position.set(-0.5, 0.4, 0.04);
  winGroup.add(shootingStar);
  let shootStarT = -1;

  // Window frame + cross bars + sill in dark warm walnut
  const fT = 0.085;
  const mkFrame = (w, h, d, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), trimMat);
    m.position.set(x, y, z);
    winGroup.add(m);
  };
  mkFrame(winW + fT * 2, fT, 0.1, 0, winH * 0.5 + fT * 0.5, 0.04);
  mkFrame(winW + fT * 2, fT, 0.12, 0, -winH * 0.5 - fT * 0.5, 0.05);
  mkFrame(fT, winH, 0.1, -winW * 0.5 - fT * 0.5, 0, 0.04);
  mkFrame(fT, winH, 0.1, winW * 0.5 + fT * 0.5, 0, 0.04);
  mkFrame(0.045, winH, 0.05, 0, 0, 0.05);
  mkFrame(winW, 0.045, 0.05, 0, 0.05, 0.05);
  mkFrame(winW + 0.34, 0.06, 0.22, 0, -winH * 0.5 - 0.09, 0.09);

  // Curtain rod + tied red velvet curtains
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, winW + 0.72, 12), goldMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0, winH * 0.5 + 0.19, 0.13);
  winGroup.add(rod);
  for (const s of [-1, 1]) {
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), goldMat);
    finial.position.set(s * (winW * 0.5 + 0.38), winH * 0.5 + 0.19, 0.13);
    winGroup.add(finial);
    for (let f = 0; f < 3; f++) {
      const topX = s * (winW * 0.5 + 0.08 + f * 0.11);
      const midX = s * (winW * 0.5 + 0.24 + f * 0.05);
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, winH + 0.26, 10), curtainMat);
      fold.position.set((topX + midX) * 0.5, 0.02, 0.14 + (f % 2) * 0.02);
      fold.rotation.z = s * 0.09;
      fold.scale.z = 0.6;
      fold.castShadow = true;
      winGroup.add(fold);
    }
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 16), goldMat);
    tie.rotation.x = Math.PI / 2;
    tie.position.set(s * (winW * 0.5 + 0.22), -0.18, 0.15);
    winGroup.add(tie);
  }

  // ----- Fairy lights zigzagging along top of back wall -----
  const fairyLights = [];
  const bulbColors = [0xffcf70, 0xff6b86, 0x76e4a8, 0x7cc8ff, 0xffe08a];
  const wirePts = [];
  const lightCount = 16;
  for (let i = 0; i < lightCount; i++) {
    const t = i / (lightCount - 1);
    const x = lerp(-2.3, 2.55, t);
    const sag = Math.sin(t * Math.PI * 3) * 0.16;
    const y = FLOOR_Y + 2.95 - Math.abs(sag);
    const z = backZ + 0.14;
    wirePts.push(new THREE.Vector3(x, y, z));
    if (i > 0 && i < lightCount - 1) {
      const col = bulbColors[i % bulbColors.length];
      const mat = new THREE.MeshBasicMaterial({ color: col });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), mat);
      bulb.position.set(x, y - 0.04, z);
      group.add(bulb);
      fairyLights.push({ bulb, mat, phase: i * 1.15, baseCol: new THREE.Color(col) });
    }
  }
  const wireGeo = new THREE.BufferGeometry().setFromPoints(wirePts);
  group.add(new THREE.Line(wireGeo, new THREE.LineBasicMaterial({ color: 0x222038 })));

  // ----- Left wall decorations: cream bookshelf, pastel books, miniature Stuart Little red sailboat, plant, pictures, stocking, wreath -----
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 1.24), paintedBedMat);
  shelf.position.set(leftX + 0.2, FLOOR_Y + 1.95, 0.3);
  shelf.castShadow = true;
  group.add(shelf);
  const bookColors = [0xc94f64, 0x6ba6cf, 0xe8b95b, 0x6da685, 0xd97d6a];
  bookColors.forEach((col, i) => {
    const bh = 0.22 + (i % 3) * 0.045;
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.16, bh, 0.08), new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 }));
    book.position.set(leftX + 0.2, FLOOR_Y + 1.975 + bh * 0.5, -0.18 + i * 0.092);
    group.add(book);
  });

  // Miniature Stuart Little red & cream model sailboat ("The Wasp") on shelf!
  const boat = new THREE.Group();
  boat.position.set(leftX + 0.2, FLOOR_Y + 1.98, 0.42);
  boat.rotation.y = Math.PI * 0.44;
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.032, 0.24, 10), curtainMat);
  hull.rotation.z = Math.PI / 2;
  hull.scale.set(0.65, 1, 1.25);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 0.09), creamMat);
  deck.position.y = 0.025;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.26, 8), paleWoodMat);
  mast.position.set(0, 0.15, 0);
  const sailGeo = new THREE.ConeGeometry(0.09, 0.22, 3);
  const sail = new THREE.Mesh(sailGeo, creamMat);
  sail.position.set(0.015, 0.15, 0);
  sail.scale.z = 0.18;
  boat.add(hull, deck, mast, sail);
  group.add(boat);

  // Potted fern plant on shelf right end
  const sPot = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.058, 0.13, 12), new THREE.MeshStandardMaterial({ color: 0xc26e4e, roughness: 0.8 }));
  sPot.position.set(leftX + 0.2, FLOOR_Y + 2.04, 0.72);
  group.add(sPot);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b8c59, roughness: 0.75 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), leafMat);
    leaf.position.set(leftX + 0.2 + Math.cos(a) * 0.04, FLOOR_Y + 2.15, 0.72 + Math.sin(a) * 0.05);
    leaf.scale.set(0.7, 1.3, 0.8);
    group.add(leaf);
  }

  // Two gold-framed pictures
  const addPicture = (kind, y, z) => {
    const fg = new THREE.Group();
    fg.position.set(leftX + 0.09, y, z);
    fg.rotation.y = Math.PI / 2;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.05), goldMat);
    const art = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), new THREE.MeshBasicMaterial({ map: makePictureTexture(kind) }));
    art.position.z = 0.028;
    fg.add(frame, art);
    group.add(fg);
  };
  addPicture('heart', FLOOR_Y + 1.25, 0.08);
  addPicture('moon', FLOOR_Y + 1.25, 0.85);

  // Christmas wreath with red berries
  const wreath = new THREE.Group();
  wreath.position.set(leftX + 0.12, FLOOR_Y + 2.38, -0.55);
  wreath.rotation.y = Math.PI / 2;
  const wRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.075, 10, 22), new THREE.MeshStandardMaterial({ color: 0x266b41, roughness: 0.85 }));
  wreath.add(wRing);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), curtainMat);
    berry.position.set(Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0.07);
    wreath.add(berry);
  }
  const wBow = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.05), curtainMat);
  wBow.position.set(0, -0.25, 0.08);
  wreath.add(wBow);
  group.add(wreath);

  // Red Christmas stocking
  const stocking = new THREE.Group();
  stocking.position.set(leftX + 0.14, FLOOR_Y + 1.35, -0.78);
  stocking.rotation.y = Math.PI / 2;
  const sLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.07, 0.34, 12), curtainMat);
  sLeg.scale.z = 0.55;
  const sCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.1, 12), creamMat);
  sCuff.position.y = 0.18;
  sCuff.scale.z = 0.58;
  const sToe = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), curtainMat);
  sToe.position.set(0.09, -0.15, 0);
  sToe.scale.set(1.35, 0.8, 0.6);
  stocking.add(sLeg, sCuff, sToe);
  group.add(stocking);

  // Soft translucent moonbeam angled from window onto bed
  const beamMat = new THREE.MeshBasicMaterial({
    map: makeGlowTexture('rgba(200,220,255,0.22)', 'rgba(160,195,255,0)'),
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const moonBeam = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.8), beamMat);
  moonBeam.position.set(0.35, FLOOR_Y + 1.12, -1.05);
  moonBeam.rotation.set(-0.62, 0.14, 0.12);
  group.add(moonBeam);

  // Floating golden dust motes inside the cozy room air
  const moteCount = 38;
  const motePos = new Float32Array(moteCount * 3);
  const motePhase = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 4.4;
    motePos[i * 3 + 1] = FLOOR_Y + 0.35 + Math.random() * 2.6;
    motePos[i * 3 + 2] = -2.0 + Math.random() * 3.6;
    motePhase[i] = Math.random() * Math.PI * 2;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const dustMotes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: 0xffe8b6,
      map: makeGlowTexture('rgba(255,240,195,1)', 'rgba(255,215,140,0)'),
      size: 0.085,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  group.add(dustMotes);

  // Subtle ambient night bokeh stars outside the cutaway room
  const voidCount = 50;
  const voidPos = new Float32Array(voidCount * 3);
  for (let i = 0; i < voidCount; i++) {
    const side = Math.random() < 0.5 ? -1 : 1;
    voidPos[i * 3] = side * (3.2 + Math.random() * 4.2) + (Math.random() - 0.5) * 1.4;
    voidPos[i * 3 + 1] = -0.5 + Math.random() * 5.2;
    voidPos[i * 3 + 2] = -5.5 + Math.random() * 4.0;
  }
  const voidGeo = new THREE.BufferGeometry();
  voidGeo.setAttribute('position', new THREE.BufferAttribute(voidPos, 3));
  const voidStars = new THREE.Points(
    voidGeo,
    new THREE.PointsMaterial({
      color: 0xdfe6ff,
      map: makeSparkleTexture('#dfe8ff'),
      size: 0.14,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  group.add(voidStars);

  // Soft floor contact AO shadow decal helper (grounds furniture cleanly in Pixar warmth)
  const cShadowTex = makeGlowTexture('rgba(10,8,24,0.48)', 'rgba(10,8,24,0)');
  const addFloorAO = (parent, x, z, w, d) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: cShadowTex, transparent: true, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.008, z);
    parent.add(m);
  };

  // ----- Bed (middle towards back, wooden frame, tall padded headboard, mattress, pillows, soft duvet) -----
  const bed = new THREE.Group();
  bed.position.set(0.45, FLOOR_Y, -1.08);
  group.add(bed);
  addFloorAO(bed, 0, 0.05, 2.35, 2.55);

  const bedW = 1.92, bedL = 2.15;
  const frameBase = new THREE.Mesh(new RoundedBoxGeometry(bedW, 0.32, bedL, 3, 0.03), paintedBedMat);
  frameBase.position.y = 0.24;
  frameBase.castShadow = true;
  frameBase.receiveShadow = true;
  bed.add(frameBase);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.2, 10), paintedBedMat);
      leg.position.set(sx * (bedW * 0.5 - 0.12), 0.1, sz * (bedL * 0.5 - 0.12));
      bed.add(leg);
    }
  }

  // Classic white painted Stuart Little sleigh headboard with sky-linen panel & finial bedposts
  const hbWood = new THREE.Mesh(new RoundedBoxGeometry(bedW + 0.14, 1.28, 0.14, 3, 0.035), paintedBedMat);
  hbWood.position.set(0, 0.72, -bedL * 0.5 + 0.02);
  hbWood.castShadow = true;
  bed.add(hbWood);
  for (const sx of [-1, 1]) {
    const postCap = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 12), paintedBedMat);
    postCap.position.set(sx * (bedW * 0.5 + 0.03), 1.40, -bedL * 0.5 + 0.02);
    bed.add(postCap);
  }
  const hbPad = new THREE.Mesh(
    new RoundedBoxGeometry(bedW - 0.14, 0.90, 0.09, 3, 0.03),
    new THREE.MeshPhysicalMaterial({ color: 0x5c2439, roughness: 0.88, sheen: 0.6, sheenColor: new THREE.Color(0xc96b88) })
  );
  hbPad.position.set(0, 0.78, -bedL * 0.5 + 0.11);
  bed.add(hbPad);

  // Deep midnight-indigo cotton mattress & twilight pillows for dark Christmas night bed!
  const mattress = new THREE.Mesh(
    new RoundedBoxGeometry(bedW - 0.12, 0.28, bedL - 0.12, 3, 0.05),
    new THREE.MeshPhysicalMaterial({ color: 0x262e4e, roughness: 0.92, sheen: 0.42, sheenColor: new THREE.Color(0x5a70a6) })
  );
  mattress.position.y = 0.52;
  mattress.receiveShadow = true;
  bed.add(mattress);

  const pillowBig = new THREE.Mesh(
    new RoundedBoxGeometry(1.18, 0.22, 0.52, 4, 0.08),
    new THREE.MeshPhysicalMaterial({ color: 0x343c60, roughness: 0.92, sheen: 0.48, sheenColor: new THREE.Color(0x758dc2) })
  );
  pillowBig.position.set(0, 0.74, -0.68);
  pillowBig.rotation.x = 0.18;
  pillowBig.castShadow = true;
  bed.add(pillowBig);

  const skyPillowMat = new THREE.MeshPhysicalMaterial({ color: 0x253054, roughness: 0.88, sheen: 0.52, sheenColor: new THREE.Color(0x6280bf) });
  for (const sx of [-0.48, 0.48]) {
    const p = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.18, 0.34, 4, 0.07), skyPillowMat);
    p.position.set(sx, 0.82, -0.56);
    p.rotation.set(0.28, sx > 0 ? -0.18 : 0.18, 0);
    p.castShadow = true;
    bed.add(p);
  }

  // Smooth high-res padded cloth duvet in deep jewel-toned patchwork!
  const duvetMat = new THREE.MeshPhysicalMaterial({ map: makeQuiltTexture(), roughness: 0.88, sheen: 0.55, sheenRoughness: 0.78, sheenColor: new THREE.Color(0xffdfb8) });
  const duvet = new THREE.Group();
  bed.add(duvet);

  const duvetGeo = new THREE.BoxGeometry(bedW - 0.02, 0.22, 1.46, 24, 4, 24);
  // Smoothly bevel perimeter edges & corners into a plump quilt cushion
  {
    const dp = duvetGeo.attributes.position;
    const hw = (bedW - 0.02) * 0.5, hh = 0.11, hd = 0.73;
    for (let i = 0; i < dp.count; i++) {
      let x = dp.getX(i), y = dp.getY(i), z = dp.getZ(i);
      const ax = Math.max(0, Math.abs(x) - (hw - 0.12)) / 0.12;
      const az = Math.max(0, Math.abs(z) - (hd - 0.12)) / 0.12;
      const edgeDrop = (ax * ax + az * az) * 0.055;
      if (y > 0) y -= edgeDrop * 0.75;
      else y += edgeDrop * 0.35;
      dp.setXYZ(i, x, y, z);
    }
    duvetGeo.computeVertexNormals();
  }
  const duvetMain = new THREE.Mesh(duvetGeo, duvetMat);
  duvetMain.castShadow = true;
  duvetMain.receiveShadow = true;
  duvet.add(duvetMain);

  const cuff = new THREE.Mesh(
    new RoundedBoxGeometry(bedW + 0.01, 0.15, 0.25, 4, 0.055),
    new THREE.MeshPhysicalMaterial({ color: 0x522134, roughness: 0.88, sheen: 0.52, sheenColor: new THREE.Color(0x9e4b6a) })
  );
  cuff.castShadow = true;
  duvet.add(cuff);

  // Store original duvet vertices for soft organic reshaping (cover / lap / heap)
  const dPosAttr = duvetMain.geometry.attributes.position;
  const dOrig = new Float32Array(dPosAttr.array.length);
  dOrig.set(dPosAttr.array);

  let duvetTargetState = 'cover';
  let duvetBlend = 0; // 0=cover, 1=lap, 2=heap

  function applyDuvetState(state, instant = false) {
    duvetTargetState = state;
    if (instant) {
      duvetBlend = state === 'cover' ? 0 : state === 'lap' ? 1 : 2;
      updateDuvetGeom();
    }
  }

  function updateDuvetGeom() {
    const isCover = Math.max(0, 1 - duvetBlend);
    const isLap = Math.max(0, 1 - Math.abs(duvetBlend - 1));
    const isHeap = Math.max(0, duvetBlend - 1);

    // Keep lap fold comfortably forward over bent knees & drape sides softly onto mattress
    duvet.position.set(
      0,
      lerp(lerp(0.74, 0.69, isLap), 0.69, isHeap),
      lerp(lerp(0.26, 0.65, isLap), 0.86, isHeap)
    );
    duvet.scale.set(
      lerp(1, 0.94, isHeap),
      lerp(1, 1.24, isHeap),
      lerp(lerp(1, 0.48, isLap), 0.34, isHeap)
    );
    cuff.position.set(0, lerp(0.068, 0.082, isLap), -0.68);
    cuff.rotation.x = lerp(0.04, -0.22, isLap);
    cuff.visible = isHeap < 0.75;

    for (let i = 0; i < dPosAttr.count; i++) {
      const ox = dOrig[i * 3];
      const oy = dOrig[i * 3 + 1];
      const oz = dOrig[i * 3 + 2];
      const sideEdge = Math.max(0, (Math.abs(ox) - 0.74) / 0.22);
      const sideDrape = sideEdge * sideEdge * 0.075 * (1 - isHeap * 0.8);
      let ny = oy - sideDrape;
      if (oy > -0.02) {
        const chestBump = Math.exp(-Math.pow((ox + 0.04) / 0.46, 2) - Math.pow((oz + 0.26) / 0.44, 2)) * 0.23 * isCover;
        const feetBump = Math.exp(-Math.pow((ox + 0.04) / 0.40, 2) - Math.pow((oz - 0.36) / 0.30, 2)) * 0.14 * isCover;
        const kneeBump = Math.exp(-Math.pow((ox + 0.04) / 0.38, 2) - Math.pow((oz + 0.22) / 0.36, 2)) * 0.11 * isLap;
        const lapBackTuck = Math.max(0, (-oz - 0.42) / 0.31) * 0.075 * isLap;
        const lapWrinkle = Math.sin(ox * 4.4 + oz * 2.2) * 0.018 * isLap;
        const heapFold = (Math.sin(ox * 2.8 + 0.5) * 0.032 + Math.cos(oz * 3.1) * 0.026) * isHeap;
        ny += chestBump + feetBump + kneeBump + lapWrinkle + heapFold - lapBackTuck;
      }
      dPosAttr.setXYZ(i, ox, ny, oz);
    }
    dPosAttr.needsUpdate = true;
    duvetMain.geometry.computeVertexNormals();
  }
  updateDuvetGeom();

  // ----- Bedside table (screen right of bed) with lamp, teal alarm clock, steaming mug -----
  const table = new THREE.Group();
  table.position.set(1.88, FLOOR_Y, -1.68);
  group.add(table);
  addFloorAO(table, 0, 0, 0.92, 0.85);

  const tTop = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.06, 0.56, 3, 0.018), woodMat);
  tTop.position.y = 0.72;
  tTop.castShadow = true;
  table.add(tTop);
  const tBody = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.48, 0.48, 3, 0.024), paintedBedMat);
  tBody.position.y = 0.45;
  tBody.castShadow = true;
  table.add(tBody);
  const tKnob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), goldMat);
  tKnob.position.set(0, 0.48, 0.26);
  table.add(tKnob);
  for (const sx of [-0.26, 0.26]) {
    for (const sz of [-0.2, 0.2]) {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.22, 8), woodMat);
      l.position.set(sx, 0.11, sz);
      table.add(l);
    }
  }

  // Lamp
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.05, 14), goldMat);
  lampBase.position.set(-0.08, 0.77, -0.04);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.34, 10), goldMat);
  lampStem.position.set(-0.08, 0.96, -0.04);
  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b5,
    emissive: 0xffa64d,
    emissiveIntensity: 0.4,
    roughness: 0.65,
    side: THREE.DoubleSide,
  });
  const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.19, 0.22, 18, 1, true), shadeMat);
  lampShade.position.set(-0.08, 1.18, -0.04);
  table.add(lampBase, lampStem, lampShade);

  // Lamp soft glow halo
  const lampHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('rgba(255,212,135,0.85)', 'rgba(255,165,80,0)'),
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  lampHalo.position.set(-0.08, 1.18, -0.04);
  lampHalo.scale.set(0.95, 0.95, 1);
  table.add(lampHalo);

  // Lamp light (cozy warm night pool keeping bed & pillows moody and rich)
  const lampLight = new THREE.PointLight(0xffb563, 0.80, 5.8, 1.75);
  lampLight.position.set(1.80, FLOOR_Y + 1.18, -1.68);
  group.add(lampLight);

  // Teal alarm clock
  const clockBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.07, 16), new THREE.MeshStandardMaterial({ color: 0x4aa3ab, roughness: 0.4 }));
  clockBody.rotation.x = Math.PI / 2;
  clockBody.position.set(0.17, 0.83, 0.06);
  const clockFace = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), new THREE.MeshBasicMaterial({ color: 0xf7f1e1 }));
  clockFace.position.set(0.17, 0.83, 0.098);
  table.add(clockBody, clockFace);

  // Steaming mug with rising steam wisps
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.04, 0.10, 14), creamMat);
  mug.position.set(0.08, 0.80, 0.18);
  table.add(mug);
  const steamTex = makeGlowTexture('rgba(255,250,242,0.75)', 'rgba(255,250,242,0)');
  const mugSteam = [];
  for (let i = 0; i < 3; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false }));
    sp.scale.setScalar(0.08);
    table.add(sp);
    mugSteam.push({ sp, ph: i / 3 });
  }

  // ----- Pixar-style Chunky Scalloped Christmas Tree (screen left back corner) -----
  const tree = new THREE.Group();
  tree.position.set(-1.55, FLOOR_Y, -1.35);
  group.add(tree);

  // Soft contact shadow under tree & presents
  const treeShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.85), new THREE.MeshBasicMaterial({ map: cShadowTex, transparent: true, depthWrite: false }));
  treeShadow.rotation.x = -Math.PI / 2;
  treeShadow.position.y = 0.008;
  tree.add(treeShadow);

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.20, 0.34, 18), new THREE.MeshStandardMaterial({ color: 0xa14135, roughness: 0.74 }));
  pot.position.y = 0.17;
  pot.castShadow = true;
  tree.add(pot);
  const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.036, 10, 22), new THREE.MeshStandardMaterial({ color: 0xb84c3e, roughness: 0.7 }));
  potRim.rotation.x = Math.PI / 2;
  potRim.position.y = 0.33;
  tree.add(potRim);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.35, 10), woodMat);
  trunk.position.y = 0.42;
  tree.add(trunk);

  const pineMat = new THREE.MeshPhysicalMaterial({ color: 0x22784a, roughness: 0.78, sheen: 0.45, sheenColor: new THREE.Color(0x9ce8b6) });
  // Scalloped organic Pixar tree bough geometry helper
  function makeScallopedTier(radius, height) {
    const geo = new THREE.ConeGeometry(radius, height, 28, 6, false);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const r = Math.hypot(vx, vz);
      if (r > 0.02) {
        const a = Math.atan2(vz, vx);
        const hFrac = (height * 0.5 - vy) / height; // 0 top, 1 bottom
        const lobe = 1 + 0.12 * Math.sin(a * 7) * Math.pow(hFrac, 0.7);
        const droop = Math.sin(hFrac * Math.PI) * 0.04;
        pos.setXYZ(i, vx * lobe, vy - droop * Math.abs(Math.sin(a * 7)), vz * lobe);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }

  const treeBulbs = [];
  let treeSparkleBurst = 0;
  // Tiers: (radius, height, center height)
  const tiers = [
    [0.78, 0.76, 0.80],
    [0.65, 0.70, 1.22],
    [0.51, 0.64, 1.60],
    [0.36, 0.54, 1.95],
  ];
  tiers.forEach(([r, h, cy], ti) => {
    const cone = new THREE.Mesh(makeScallopedTier(r, h), pineMat);
    cone.position.y = cy;
    cone.rotation.y = ti * 0.45;
    cone.castShadow = true;
    cone.receiveShadow = true;
    tree.add(cone);

    // Warm gold garland around each ruffled tier
    const gar = new THREE.Mesh(new THREE.TorusGeometry(r * 0.77, 0.022, 8, 26), goldMat);
    gar.rotation.x = Math.PI / 2 + (ti % 2 === 0 ? 0.12 : -0.1);
    gar.position.y = cy - h * 0.22;
    tree.add(gar);

    // Shiny baubles + twinkling tree fairy bulbs
    const bCols = [0xff5476, 0xffd369, 0x62d2ff, 0xd183ff, 0xff9f5a];
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2 + ti * 0.65;
      const col = bCols[(b + ti) % bCols.length];
      if (b % 2 === 0) {
        const bauble = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 12, 10),
          new THREE.MeshStandardMaterial({ color: col, roughness: 0.16, metalness: 0.72 })
        );
        bauble.position.set(Math.cos(a) * r * 0.74, cy - h * 0.12 + Math.sin(b * 2) * 0.03, Math.sin(a) * r * 0.74);
        tree.add(bauble);
      } else {
        const bm = new THREE.MeshBasicMaterial({ color: col });
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), bm);
        bulb.position.set(Math.cos(a) * r * 0.78, cy - h * 0.18, Math.sin(a) * r * 0.78);
        tree.add(bulb);
        treeBulbs.push({ mesh: bulb, mat: bm, base: new THREE.Color(col), phase: b * 1.3 + ti });
      }
    }
  });

  // Glowing gold star on top
  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? 0.16 : 0.07;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) starShape.moveTo(px, py);
    else starShape.lineTo(px, py);
  }
  starShape.closePath();
  const treeStar = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012 }),
    new THREE.MeshStandardMaterial({ color: 0xffe07d, emissive: 0xffb830, emissiveIntensity: 0.9, roughness: 0.25, metalness: 0.7 })
  );
  treeStar.geometry.center();
  treeStar.position.y = 2.28;
  tree.add(treeStar);

  // Soft gold halo behind tree star
  const starHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('rgba(255,228,135,0.9)', 'rgba(255,190,80,0)'),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  starHalo.position.set(0, 2.28, 0.02);
  starHalo.scale.set(0.75, 0.75, 1);
  tree.add(starHalo);

  const treeLight = new THREE.PointLight(0xffc77a, 1.1, 5.5, 1.6);
  treeLight.position.set(-1.35, FLOOR_Y + 1.55, -1.05);
  group.add(treeLight);

  // Four wrapped presents around the tree (blue, purple, orange, teal)
  const addMiniPresent = (x, z, w, h, d, col, ribCol = 0xf3eadb) => {
    const pg = new THREE.Group();
    pg.position.set(x, FLOOR_Y + h * 0.5, z);
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 }));
    box.castShadow = true;
    const rm = new THREE.MeshStandardMaterial({ color: ribCol, roughness: 0.35, metalness: 0.4 });
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.014, h + 0.014, 0.045), rm);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.045, h + 0.014, d + 0.014), rm);
    pg.add(box, r1, r2);
    group.add(pg);
  };
  addMiniPresent(-2.05, -0.78, 0.34, 0.26, 0.32, 0x3b78c7, 0xffd570);
  addMiniPresent(-1.82, -1.85, 0.28, 0.34, 0.28, 0x8f56bd, 0xf3eadb);
  addMiniPresent(-0.92, -1.78, 0.32, 0.22, 0.28, 0xe88b3a, 0xffe49e);
  addMiniPresent(-0.88, -0.95, 0.26, 0.24, 0.26, 0x3aa39f, 0xffd570);

  // ----- Their gift box (red box with gold ribbon, bow & cream name tag) -----
  const gift = new THREE.Group();
  const giftSize = 0.36;
  const giftH = giftSize * 0.72;
  const giftRedMat = new THREE.MeshStandardMaterial({ color: 0xc2233b, roughness: 0.38 });
  const giftBody = new THREE.Mesh(new THREE.BoxGeometry(giftSize, giftH, giftSize), giftRedMat);
  giftBody.castShadow = true;
  giftBody.receiveShadow = true;
  const gRib1 = new THREE.Mesh(new THREE.BoxGeometry(giftSize + 0.012, giftH + 0.008, 0.055), goldMat);
  const gRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, giftH + 0.008, giftSize + 0.012), goldMat);
  gift.add(giftBody, gRib1, gRib2);

  // Cream name tag on front face
  const tagTex = makeGiftTagTexture(friendName);
  const tag = new THREE.Mesh(
    new THREE.PlaneGeometry(giftSize * 0.68, giftH * 0.58),
    new THREE.MeshBasicMaterial({ map: tagTex })
  );
  tag.position.set(0, -0.01, giftSize * 0.5 + 0.01);
  gift.add(tag);

  // Lid (separate group so it can fly off!)
  const giftLid = new THREE.Group();
  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(giftSize + 0.036, 0.072, giftSize + 0.036), giftRedMat);
  lidMesh.castShadow = true;
  const lRib1 = new THREE.Mesh(new THREE.BoxGeometry(giftSize + 0.048, 0.078, 0.055), goldMat);
  const lRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.078, giftSize + 0.048), goldMat);
  // Bow loops
  for (const s of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.018, 8, 16), goldMat);
    loop.position.set(s * 0.058, 0.072, 0);
    loop.rotation.set(0.3, s * 0.25, s * 0.55);
    giftLid.add(loop);
  }
  giftLid.add(lidMesh, lRib1, lRib2);
  giftLid.position.y = giftH * 0.5 + 0.02;
  gift.add(giftLid);

  // Golden glow halo for gift pickup cue
  const giftGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('rgba(255,230,150,1)', 'rgba(255,200,100,0)'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  giftGlow.scale.set(0.95, 0.95, 1);
  gift.add(giftGlow);

  // Gift sparkles
  const giftSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeSparkleTexture(), transparent: true, opacity: 0 }));
  giftSp.position.set(0, 0.25, 0.22);
  giftSp.scale.set(0.35, 0.35, 1);
  gift.add(giftSp);

  gift.position.set(-1.32, FLOOR_Y + giftH * 0.5, -0.45);
  group.add(gift);

  // ----- Round rug (front left) + slippers on it -----
  const rug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.88, 0.02, 36),
    new THREE.MeshStandardMaterial({ map: makeRugTexture(), roughness: 0.92 })
  );
  rug.position.set(-1.12, FLOOR_Y + 0.01, 1.05);
  rug.receiveShadow = true;
  group.add(rug);

  const rugSlippers = new THREE.Group();
  const sMat = new THREE.MeshPhysicalMaterial({ color: 0xd6455a, roughness: 0.85, sheen: 0.7, sheenColor: new THREE.Color(0xffb5c4) });
  for (const [sx, rot] of [[-0.14, 0.15], [0.14, -0.1]]) {
    const sp = new THREE.Group();
    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.115, 0.068, 0.21, 3, 0.025), sMat);
    sole.position.y = 0.032;
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 10), creamMat);
    bob.position.set(0, 0.074, 0.085);
    sp.add(sole, bob);
    sp.position.set(sx, 0.01, 0);
    sp.rotation.y = rot;
    rugSlippers.add(sp);
  }
  rugSlippers.position.set(-1.12, FLOOR_Y + 0.015, 1.05);
  group.add(rugSlippers);

  // ----- Two flickering candles in clay holders (front right) -----
  const flames = [];
  const clayMat = new THREE.MeshStandardMaterial({ color: 0x9b5a42, roughness: 0.82 });
  for (const [cx, cz] of [[1.48, 1.32], [1.74, 1.15]]) {
    addFloorAO(group, cx, cz, 0.34, 0.34);
    const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 0.09, 14), clayMat);
    holder.position.set(cx, FLOOR_Y + 0.045, cz);
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 12), creamMat);
    wax.position.set(cx, FLOOR_Y + 0.12, cz);
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.085, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.1, 0.45) })
    );
    flame.position.set(cx, FLOOR_Y + 0.215, cz);
    group.add(holder, wax, flame);
    flames.push({ mesh: flame, phase: cx * 3.1 });
  }

  let lampTargetIntensity = 1.2;
  let elapsed = 0;

  function update(dt) {
    elapsed += dt;

    // Snow falling inside window
    for (let i = 0; i < snowCount; i++) {
      let y = snowPos[i * 3 + 1] - snowSpeeds[i] * dt;
      let x = snowPos[i * 3] + Math.sin(elapsed * 1.4 + i) * 0.05 * dt;
      if (y < -winH * 0.5 + 0.05) {
        y = winH * 0.5 - 0.05;
        x = (Math.random() - 0.5) * (winW - 0.08);
      }
      snowPos[i * 3] = x;
      snowPos[i * 3 + 1] = y;
    }
    snowGeo.attributes.position.needsUpdate = true;

    // Twinkle fairy lights + scalloped tree rainbow bulbs with subtle HDR peak for soft Pixar bloom
    for (const fl of fairyLights) {
      const tw = 0.65 + 0.35 * Math.sin(elapsed * 3.2 + fl.phase);
      fl.mat.color.copy(fl.baseCol).multiplyScalar(tw * 1.38);
      fl.bulb.scale.setScalar(0.9 + tw * 0.2);
    }
    if (treeSparkleBurst > 0) treeSparkleBurst = Math.max(0, treeSparkleBurst - dt);
    for (const tb of treeBulbs) {
      const speed = treeSparkleBurst > 0 ? 14 : 3.4;
      const tw = 0.55 + 0.45 * Math.sin(elapsed * speed + tb.phase);
      tb.mat.color.copy(tb.base).multiplyScalar((treeSparkleBurst > 0 ? 1.8 : 1.35) * tw);
      tb.mesh.scale.setScalar(0.85 + tw * (treeSparkleBurst > 0 ? 0.55 : 0.25));
    }

    // Shooting star animation inside window
    if (shootStarT >= 0) {
      shootStarT += dt * 1.35;
      if (shootStarT >= 1) {
        shootStarT = -1;
        shootingStar.material.opacity = 0;
      } else {
        shootingStar.position.set(lerp(-0.65, 0.72, shootStarT), lerp(0.52, -0.08, shootStarT), 0.04);
        shootingStar.material.opacity = Math.sin(shootStarT * Math.PI);
      }
    }

    // Floating warm dust motes
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3 + 1] += Math.sin(elapsed * 0.8 + motePhase[i]) * 0.025 * dt;
      motePos[i * 3] += Math.cos(elapsed * 0.55 + motePhase[i] * 1.3) * 0.022 * dt;
    }
    moteGeo.attributes.position.needsUpdate = true;

    // Gentle mug steam wisps
    for (const ms of mugSteam) {
      const p = (elapsed * 0.45 + ms.ph) % 1;
      ms.sp.position.set(0.08 + Math.sin(p * 5 + ms.ph * 6) * 0.025, 0.87 + p * 0.22, 0.18);
      ms.sp.scale.setScalar(0.055 + p * 0.09);
      ms.sp.material.opacity = Math.sin(p * Math.PI) * 0.48;
    }

    // Soft void star twinkle
    voidStars.rotation.y = Math.sin(elapsed * 0.06) * 0.08;

    // Tree star gentle turn & halo breathe (spins faster when tree tapped!)
    const starSpeed = treeSparkleBurst > 0 ? 5.5 : 1.1;
    treeStar.rotation.y = Math.sin(elapsed * starSpeed) * (treeSparkleBurst > 0 ? 1.4 : 0.35);
    starHalo.material.opacity = (treeSparkleBurst > 0 ? 0.85 : 0.5) + Math.sin(elapsed * 2.4) * 0.18;

    // Candle flames flicker
    for (const f of flames) {
      const fl = 0.85 + Math.sin(elapsed * 14 + f.phase) * 0.14 + Math.cos(elapsed * 9 + f.phase) * 0.08;
      f.mesh.scale.set(0.9 + (fl - 0.85) * 0.5, fl, 0.9 + (fl - 0.85) * 0.5);
    }

    // Lamp smooth intensity (capped softly so white bedding stays clean without bloom flare)
    lampLight.intensity = lerp(lampLight.intensity, lampTargetIntensity, Math.min(1, dt * 6));
    lampHalo.material.opacity = lerp(lampHalo.material.opacity, lampTargetIntensity > 1.3 ? 0.44 : 0.24, Math.min(1, dt * 6));
    shadeMat.emissiveIntensity = lerp(shadeMat.emissiveIntensity, lampTargetIntensity > 1.3 ? 0.78 : 0.34, Math.min(1, dt * 6));

    // Duvet smooth transition
    const desired = duvetTargetState === 'cover' ? 0 : duvetTargetState === 'lap' ? 1 : 2;
    if (Math.abs(duvetBlend - desired) > 0.002) {
      duvetBlend = lerp(duvetBlend, desired, Math.min(1, dt * 6));
      updateDuvetGeom();
    }
  }

  function resetGift() {
    gift.visible = true;
    gift.position.set(-1.32, FLOOR_Y + giftH * 0.5, -0.45);
    gift.rotation.set(0, 0.32, 0);
    gift.scale.setScalar(1);
    if (giftLid.parent !== gift) gift.add(giftLid);
    giftLid.position.set(0, giftH * 0.5 + 0.02, 0);
    giftLid.rotation.set(0, 0, 0);
    giftLid.visible = true;
    giftGlow.material.opacity = 0;
    giftSp.material.opacity = 0;
  }

  return {
    group,
    bed,
    tree,
    winGroup,
    gift,
    giftLid,
    giftGlow,
    giftSp,
    giftH,
    giftSize,
    rugSlippers,
    lampLight,
    setLampOn: (on) => { lampTargetIntensity = on ? 1.65 : 0.80; },
    setDuvet: applyDuvetState,
    triggerShootingStar: () => { shootStarT = 0; },
    triggerTreeSparkle: () => { treeSparkleBurst = 2.2; },
    resetGift,
    update,
    reset: () => {
      applyDuvetState('cover', true);
      resetGift();
      rugSlippers.visible = true;
      lampTargetIntensity = 0.80;
      lampLight.intensity = 0.80;
    },
  };
}
