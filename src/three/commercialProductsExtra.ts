import * as THREE from 'three';
import type { SmoothnessSceneId } from '../utils/projectEstimator';
import {
  createBrushedPbr1024,
  createCarbonFiberPbr1024,
  createKnurledRingPbr1024,
  createLensDistanceScale1024x512,
  createPerfumeFoilTextures1024,
  createTireAndRotor1024,
} from './proPbrTextures';
import {
  groundGroupToZero,
  makeRoundedRectShape,
  type SmoothnessAnimateFn,
} from './commercialProducts';

function enableShadowsExtra(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
      const m = obj.material as THREE.MeshPhysicalMaterial;
      if (m && (m.transmission > 0 || m.transparent)) {
        obj.castShadow = false;
        obj.receiveShadow = false;
      } else {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    }
  });
}

/**
 * 6. Forged Alloy Wheel & Ceramic Brake Kit — 10-spoke Y-split machined aluminum rim,
 * treaded low-profile rubber tire, cross-drilled carbon-ceramic rotor, 6-piston bolted red caliper.
 */
function buildForgedAlloyWheel(_isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const aluPbr = createBrushedPbr1024(maxAnisotropy, '#cfd6df', 2, 2, 101);
  const darkPbr = createBrushedPbr1024(maxAnisotropy, '#232832', 2, 2, 107);
  const tireRotor = createTireAndRotor1024(maxAnisotropy);

  const machinedAluMat = new THREE.MeshPhysicalMaterial({
    map: aluPbr.map,
    normalMap: aluPbr.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: aluPbr.roughnessMap,
    metalnessMap: aluPbr.metalnessMap,
    metalness: 0.96,
    roughness: 0.18,
    clearcoat: 0.35,
    envMapIntensity: 1.35,
  });

  const pocketGunmetalMat = new THREE.MeshStandardMaterial({
    map: darkPbr.map,
    normalMap: darkPbr.normalMap,
    normalScale: new THREE.Vector2(0.25, 0.25),
    roughnessMap: darkPbr.roughnessMap,
    metalnessMap: darkPbr.metalnessMap,
    metalness: 0.88,
    roughness: 0.32,
  });

  const tireMat = new THREE.MeshStandardMaterial({
    map: tireRotor.tireMap,
    bumpMap: tireRotor.tireBump,
    bumpScale: 0.032,
    roughness: 0.88,
    metalness: 0.04,
  });

  const rotorMat = new THREE.MeshStandardMaterial({
    map: tireRotor.rotorMap,
    bumpMap: tireRotor.rotorBump,
    bumpScale: 0.018,
    metalness: 0.82,
    roughness: 0.38,
  });

  const caliperRedMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    metalness: 0.36,
    roughness: 0.22,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.15,
  });

  // Grounded twin wheel display chocks
  const chockBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.06, 0.72),
    pocketGunmetalMat
  );
  chockBase.position.y = 0.03;
  root.add(chockBase);
  for (const cx of [-0.46, 0.46]) {
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.62), pocketGunmetalMat);
    wedge.position.set(cx, 0.09, 0);
    wedge.rotation.z = cx > 0 ? 0.38 : -0.38;
    root.add(wedge);
  }

  // Wheel center raised so bottom tire rests inside chocks cleanly
  const wheelHub = new THREE.Group();
  wheelHub.position.set(0, 0.96, 0);
  root.add(wheelHub);

  // Rotating group: tire + barrel + 10 Y-split spokes + rotor + lug nuts
  const spinner = new THREE.Group();
  wheelHub.add(spinner);

  // Treaded low-profile rubber tire via LatheGeometry
  const tireProfile = [
    new THREE.Vector2(0.63, -0.3),
    new THREE.Vector2(0.76, -0.32),
    new THREE.Vector2(0.87, -0.27),
    new THREE.Vector2(0.89, -0.19),
    new THREE.Vector2(0.9, 0.0),
    new THREE.Vector2(0.89, 0.19),
    new THREE.Vector2(0.87, 0.27),
    new THREE.Vector2(0.76, 0.32),
    new THREE.Vector2(0.63, 0.3),
    new THREE.Vector2(0.61, 0.0),
    new THREE.Vector2(0.63, -0.3),
  ];
  const tireGeo = new THREE.LatheGeometry(tireProfile, 64);
  tireGeo.rotateX(Math.PI / 2);
  spinner.add(new THREE.Mesh(tireGeo, tireMat));

  // Forged aluminum stepped outer barrel & deep dish lip
  const rimProfile = [
    new THREE.Vector2(0.58, -0.29),
    new THREE.Vector2(0.635, -0.3),
    new THREE.Vector2(0.635, 0.3),
    new THREE.Vector2(0.61, 0.31),
    new THREE.Vector2(0.56, 0.28),
    new THREE.Vector2(0.56, -0.22),
    new THREE.Vector2(0.58, -0.29),
  ];
  const rimGeo = new THREE.LatheGeometry(rimProfile, 64);
  rimGeo.rotateX(Math.PI / 2);
  spinner.add(new THREE.Mesh(rimGeo, machinedAluMat));

  // Center forged hub face + machined center cap
  const hubCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.25, 0.22, 48).rotateX(Math.PI / 2),
    pocketGunmetalMat
  );
  hubCyl.position.z = 0.08;
  spinner.add(hubCyl);

  const centerCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.06, 48).rotateX(Math.PI / 2),
    machinedAluMat
  );
  centerCap.position.z = 0.21;
  spinner.add(centerCap);

  const redCapRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.105, 0.012, 12, 48),
    caliperRedMat
  );
  redCapRing.position.z = 0.24;
  spinner.add(redCapRing);

  // 10-spoke Y-split machined aluminum rim (5 pairs of angled split spokes)
  const spokeShape = new THREE.Shape();
  spokeShape.moveTo(0, -0.032);
  spokeShape.lineTo(0.41, -0.02);
  spokeShape.lineTo(0.41, 0.02);
  spokeShape.lineTo(0, 0.032);
  spokeShape.closePath();
  const spokeGeo = new THREE.ExtrudeGeometry(spokeShape, {
    depth: 0.056,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  spokeGeo.center();

  for (let i = 0; i < 5; i++) {
    const baseA = (i / 5) * Math.PI * 2;
    for (const sgn of [-1, 1]) {
      const p = new THREE.Group();
      p.rotation.z = baseA + sgn * 0.19;
      const spoke = new THREE.Mesh(spokeGeo, machinedAluMat);
      spoke.position.set(0.38, sgn * 0.05, 0.185);
      spoke.rotation.z = sgn * 0.24;
      spoke.rotation.y = 0.18;
      p.add(spoke);
      spinner.add(p);
    }

    // 5 titanium conical lug nuts between spoke bases
    const lugA = baseA + Math.PI / 5;
    const lug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.08, 6).rotateX(Math.PI / 2),
      machinedAluMat
    );
    lug.position.set(Math.cos(lugA) * 0.155, Math.sin(lugA) * 0.155, 0.195);
    spinner.add(lug);
  }

  // Cross-drilled carbon-ceramic brake rotor behind spokes
  const rotorDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.47, 0.47, 0.048, 64).rotateX(Math.PI / 2),
    rotorMat
  );
  rotorDisc.position.z = -0.02;
  spinner.add(rotorDisc);

  const rotorHat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.24, 0.095, 48).rotateX(Math.PI / 2),
    pocketGunmetalMat
  );
  rotorHat.position.z = -0.02;
  spinner.add(rotorHat);

  // Stationary 6-piston bolted red brake caliper embracing the right rotor arc
  const caliper = new THREE.Group();
  wheelHub.add(caliper);

  const calShape = new THREE.Shape();
  calShape.absarc(0, 0, 0.52, -0.58, 0.58, false);
  calShape.absarc(0, 0, 0.34, 0.58, -0.58, true);
  calShape.closePath();

  const calBody = new THREE.Mesh(
    new THREE.ExtrudeGeometry(calShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 3,
    }),
    caliperRedMat
  );
  calBody.position.z = -0.09;
  caliper.add(calBody);

  // 6 machined piston cap bosses & cross-bolts on outer caliper face
  for (let i = 0; i < 6; i++) {
    const a = -0.44 + (i / 5) * 0.88;
    const pistonCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 0.028, 24).rotateX(Math.PI / 2),
      machinedAluMat
    );
    pistonCap.position.set(Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0.068);
    caliper.add(pistonCap);
  }
  for (let b = 0; b < 4; b++) {
    const a = -0.48 + (b / 3) * 0.96;
    const bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.19, 6).rotateX(Math.PI / 2),
      machinedAluMat
    );
    bolt.position.set(Math.cos(a) * 0.495, Math.sin(a) * 0.495, -0.02);
    caliper.add(bolt);
  }

  enableShadowsExtra(root);
  groundGroupToZero(root);

  root.userData.animate = ((_elapsed: number, dt: number, speed: number) => {
    spinner.rotation.z -= dt * (0.45 + speed * 0.65);
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 7. Glass Flacon Perfume & Foil Box — Thick faceted crystal bottle (transmission: 0.92, ior: 1.52,
 * thickness: 0.6), warm amber liquid core, knurled atomizer collar, gold-foil embossed rigid box.
 */
function buildPerfumeGiftBox(isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const foil = createPerfumeFoilTextures1024(maxAnisotropy);
  const knurl = createKnurledRingPbr1024(maxAnisotropy, 3, 1);
  const goldPbr = createBrushedPbr1024(maxAnisotropy, '#e8c45e', 2, 2, 113);

  const goldMat = new THREE.MeshPhysicalMaterial({
    map: goldPbr.map,
    normalMap: goldPbr.normalMap,
    normalScale: new THREE.Vector2(0.25, 0.25),
    roughnessMap: goldPbr.roughnessMap,
    metalnessMap: goldPbr.metalnessMap,
    metalness: 0.98,
    roughness: 0.16,
    clearcoat: 0.35,
    envMapIntensity: 1.4,
  });

  const knurledGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6be54,
    normalMap: knurl.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: knurl.roughnessMap,
    metalness: 0.96,
    roughness: 0.24,
  });

  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.0,
    roughness: 0.04,
    transmission: isSoftwareGl ? 0 : 0.92,
    transparent: true,
    opacity: isSoftwareGl ? 0.28 : 1,
    ior: 1.52,
    thickness: 0.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    attenuationColor: new THREE.Color(0xfef3c7),
    attenuationDistance: 3.2,
    envMapIntensity: 1.45,
    depthWrite: false,
  });

  const amberLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xd97706,
    emissive: 0x78350f,
    emissiveIntensity: 0.25,
    metalness: 0.05,
    roughness: 0.1,
    transparent: true,
    opacity: 0.86,
    clearcoat: 0.6,
  });

  const obsidianCapMat = new THREE.MeshPhysicalMaterial({
    color: 0x101319,
    metalness: 0.22,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  // Grounded smoked slate plinth unifying flacon & box
  const plinth = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(2.1, 1.08, 0.08), {
      depth: 0.085,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    }),
    new THREE.MeshStandardMaterial({ color: 0x16181f, roughness: 0.42, metalness: 0.35 })
  );
  plinth.rotation.x = Math.PI / 2;
  plinth.position.y = 0.095;
  root.add(plinth);

  // Faceted octagonal glass flacon bottle (left foreground)
  const bottle = new THREE.Group();
  bottle.position.set(-0.42, 0.1, 0.06);
  bottle.rotation.y = 0.18;
  root.add(bottle);

  const flaconShape = makeRoundedRectShape(0.86, 0.56, 0.12);
  const flaconGeo = new THREE.ExtrudeGeometry(flaconShape, {
    depth: 1.02,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.055,
    bevelSegments: 4,
  });
  flaconGeo.rotateX(-Math.PI / 2);

  // Warm amber liquid core nested inside glass wall
  const liquidGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(0.72, 0.42, 0.08), {
    depth: 0.78,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  liquidGeo.rotateX(-Math.PI / 2);
  const liquid = new THREE.Mesh(liquidGeo, amberLiquidMat);
  liquid.position.y = 0.16;
  bottle.add(liquid);

  // Internal glass dip tube reaching corner bottom
  const dipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.08, 0),
    new THREE.Vector3(0.03, 0.62, 0.01),
    new THREE.Vector3(0.16, 0.18, 0.04),
  ]);
  bottle.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(dipCurve, 16, 0.014, 10, false),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.65, roughness: 0.15 })
    )
  );

  // Outer thick crystal bottle shell
  const crystalShell = new THREE.Mesh(flaconGeo, crystalMat);
  crystalShell.position.y = 0.055;
  crystalShell.renderOrder = 3;
  bottle.add(crystalShell);

  // Front crisp embossed cream & gold-foil label
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.56),
    new THREE.MeshStandardMaterial({
      map: foil.labelMap,
      roughness: 0.42,
      metalness: 0.18,
    })
  );
  label.position.set(0, 0.58, 0.342);
  bottle.add(label);

  // Knurled gold atomizer collar & stepped neck
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.16, 0.18, 48),
    knurledGoldMat
  );
  collar.position.y = 1.2;
  bottle.add(collar);

  const neckRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.158, 0.016, 16, 48).rotateX(Math.PI / 2),
    goldMat
  );
  neckRing.position.y = 1.135;
  bottle.add(neckRing);

  // Heavy faceted magnetic obsidian cap
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.2, 0.34, 8),
    obsidianCapMat
  );
  cap.position.y = 1.44;
  cap.rotation.y = Math.PI / 8;
  bottle.add(cap);

  const capCrown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.016, 32),
    goldMat
  );
  capCrown.position.y = 1.615;
  bottle.add(capCrown);

  // Gold-foil embossed rigid gift box angled beside bottle
  const boxGroup = new THREE.Group();
  boxGroup.position.set(0.52, 0.1, -0.1);
  boxGroup.rotation.y = -0.26;
  root.add(boxGroup);

  const boxSideMat = new THREE.MeshStandardMaterial({
    color: 0x131318,
    roughness: 0.58,
    metalness: 0.12,
  });
  const boxFrontMat = new THREE.MeshStandardMaterial({
    map: foil.boxMap,
    roughness: 0.38,
    metalness: 0.35,
  });

  const giftBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 1.56, 0.58),
    [boxSideMat, boxSideMat, boxSideMat, boxSideMat, boxFrontMat, boxFrontMat]
  );
  giftBox.position.y = 0.78;
  boxGroup.add(giftBox);

  // Recessed gold-foil lid seam band
  const goldBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.848, 0.026, 0.588),
    goldMat
  );
  goldBand.position.y = 1.24;
  boxGroup.add(goldBand);

  enableShadowsExtra(root);
  groundGroupToZero(root);

  root.userData.animate = ((elapsed: number) => {
    amberLiquidMat.emissiveIntensity = 0.22 + Math.sin(elapsed * 1.5) * 0.05;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 8. 3-Axis Cinema Camera Gimbal Rig — Carbon-fiber handle grip, 3 brushless anodized motors
 * with copper coil slits, balanced L-bracket arms, compact cinema body with multi-coated lens elements.
 */
function buildCinemaGimbalRig(_isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const carbon = createCarbonFiberPbr1024(maxAnisotropy, 3, 2);
  const darkMetal = createBrushedPbr1024(maxAnisotropy, '#1e222b', 2, 2, 127);

  const carbonMat = new THREE.MeshPhysicalMaterial({
    map: carbon.map,
    normalMap: carbon.normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: carbon.roughnessMap,
    metalnessMap: carbon.metalnessMap,
    metalness: 0.45,
    roughness: 0.28,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });

  const anodizedMat = new THREE.MeshPhysicalMaterial({
    map: darkMetal.map,
    normalMap: darkMetal.normalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughnessMap: darkMetal.roughnessMap,
    metalnessMap: darkMetal.metalnessMap,
    metalness: 0.9,
    roughness: 0.28,
    clearcoat: 0.25,
  });

  const copperCoilMat = new THREE.MeshStandardMaterial({
    color: 0xc26728,
    metalness: 0.94,
    roughness: 0.24,
  });

  const accentRedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.45,
    metalness: 0.3,
    roughness: 0.25,
  });

  const coatedLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c4a6e,
    metalness: 0.12,
    roughness: 0.04,
    clearcoat: 1.0,
    iridescence: 1.0,
    iridescenceIOR: 1.44,
    envMapIntensity: 1.5,
  });

  const makeBrushlessMotor = (radius: number, thickness: number): THREE.Group => {
    const m = new THREE.Group();
    const housing = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, thickness, 48),
      anodizedMat
    );
    const coilBand = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.92, radius * 0.92, thickness * 0.46, 32),
      copperCoilMat
    );
    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.35, radius * 0.35, thickness + 0.015, 24),
      anodizedMat
    );
    const trim = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.96, 0.008, 10, 48).rotateX(Math.PI / 2),
      accentRedMat
    );
    trim.position.y = thickness * 0.32;
    m.add(housing, coilBand, topCap, trim);
    return m;
  };

  // Grounded 3-leg fold-out mini tripod
  const collarY = 0.26;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 32), anodizedMat);
  collar.position.y = collarY;
  root.add(collar);

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const legPivot = new THREE.Group();
    legPivot.position.y = collarY;
    legPivot.rotation.y = a;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.56, 0.068), carbonMat);
    leg.position.set(0.24, -0.14, 0);
    leg.rotation.z = 1.12;
    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.05, 0.032, 20),
      anodizedMat
    );
    foot.position.set(0.49, -0.25, 0);
    legPivot.add(leg, foot);
    root.add(legPivot);
  }

  // Carbon-fiber vertical handle grip + OLED control cluster
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.088, 0.62, 32),
    carbonMat
  );
  handle.position.y = 0.6;
  root.add(handle);

  const gripPanel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.04), anodizedMat);
  gripPanel.position.set(0, 0.68, -0.075);
  const recBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.02, 20).rotateX(Math.PI / 2),
    accentRedMat
  );
  recBtn.position.set(0.022, 0.62, -0.095);
  const joy = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 12), anodizedMat);
  joy.position.set(-0.02, 0.72, -0.098);
  root.add(gripPanel, recBtn, joy);

  // Motor 1: Yaw Axis Motor
  const yawMotor = makeBrushlessMotor(0.14, 0.1);
  yawMotor.position.y = 0.94;
  root.add(yawMotor);

  const yawRig = new THREE.Group();
  yawRig.position.y = 0.99;
  root.add(yawRig);

  // Yaw → Roll balanced L-bracket arm
  const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.055, 0.42), anodizedMat);
  arm1.position.set(0, 0.03, -0.21);
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.42, 0.055), anodizedMat);
  arm2.position.set(0, 0.24, -0.39);
  yawRig.add(arm1, arm2);

  // Motor 2: Roll Axis Motor
  const rollMotor = makeBrushlessMotor(0.135, 0.1);
  rollMotor.rotation.x = Math.PI / 2;
  rollMotor.position.set(0, 0.44, -0.34);
  yawRig.add(rollMotor);

  const rollRig = new THREE.Group();
  rollRig.position.set(0, 0.44, -0.29);
  yawRig.add(rollRig);

  // Roll → Tilt balanced arm
  const rollArm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.058, 0.06), anodizedMat);
  rollArm.position.set(0.21, 0, 0);
  const tiltTower = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.058, 0.36), anodizedMat);
  tiltTower.position.set(0.39, 0, 0.18);
  rollRig.add(rollArm, tiltTower);

  // Motor 3: Tilt Axis Motor
  const tiltMotor = makeBrushlessMotor(0.13, 0.095);
  tiltMotor.rotation.z = Math.PI / 2;
  tiltMotor.position.set(0.34, 0, 0.33);
  rollRig.add(tiltMotor);

  const tiltRig = new THREE.Group();
  tiltRig.position.set(0, 0, 0.33);
  rollRig.add(tiltRig);

  // Camera dovetail cradle + compact cinema camera body
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.042, 0.36), anodizedMat);
  plate.position.set(0.08, -0.14, 0);
  tiltRig.add(plate);

  const camBody = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(0.46, 0.34, 0.04), {
      depth: 0.38,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 2,
    }),
    anodizedMat
  );
  camBody.geometry.center();
  camBody.position.set(0, 0.04, 0);
  tiltRig.add(camBody);

  // Tally light + top monitor bar
  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.025), accentRedMat);
  tally.position.set(-0.14, 0.17, 0.2);
  tiltRig.add(tally);

  // Cinema prime lens barrel & multi-coated glass element
  const lensBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.135, 0.145, 0.32, 48).rotateX(Math.PI / 2),
    anodizedMat
  );
  lensBarrel.position.set(0, 0.04, 0.34);
  tiltRig.add(lensBarrel);

  const matteBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.27, 0.09),
    carbonMat
  );
  matteBox.position.set(0, 0.04, 0.51);
  tiltRig.add(matteBox);

  const frontOptic = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.36),
    coatedLensMat
  );
  frontOptic.rotation.x = Math.PI / 2;
  frontOptic.position.set(0, 0.04, 0.45);
  tiltRig.add(frontOptic);

  enableShadowsExtra(root);
  groundGroupToZero(root);

  root.userData.animate = ((elapsed: number, _dt: number, speed: number) => {
    const s = Math.max(0.25, speed);
    yawRig.rotation.y = Math.sin(elapsed * 0.9 * s) * 0.34;
    rollRig.rotation.z = Math.sin(elapsed * 1.15 * s + 1.1) * 0.1;
    tiltRig.rotation.x = Math.sin(elapsed * 0.8 * s + 0.5) * 0.14;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 9. Optical Cinema Prime Lens — Multi-stepped anodized barrel (LatheGeometry), diamond-knurled
 * focus & aperture gear rings, crisp 1024×512 laser-etched distance scale, anti-reflective emerald/violet front glass.
 */
function buildCinemaPrimeLens(_isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const darkAlu = createBrushedPbr1024(maxAnisotropy, '#1b2029', 2, 2, 131);
  const chrome = createBrushedPbr1024(maxAnisotropy, '#d2dae3', 2, 2, 137);
  const knurl = createKnurledRingPbr1024(maxAnisotropy, 6, 1);
  const scaleTex = createLensDistanceScale1024x512(maxAnisotropy);

  const barrelMat = new THREE.MeshPhysicalMaterial({
    map: darkAlu.map,
    normalMap: darkAlu.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: darkAlu.roughnessMap,
    metalnessMap: darkAlu.metalnessMap,
    metalness: 0.9,
    roughness: 0.3,
    clearcoat: 0.18,
  });

  const chromeMat = new THREE.MeshPhysicalMaterial({
    map: chrome.map,
    normalMap: chrome.normalMap,
    normalScale: new THREE.Vector2(0.22, 0.22),
    roughnessMap: chrome.roughnessMap,
    metalnessMap: chrome.metalnessMap,
    metalness: 0.98,
    roughness: 0.15,
    envMapIntensity: 1.4,
  });

  const knurlMat = new THREE.MeshStandardMaterial({
    color: 0x1e242e,
    normalMap: knurl.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: knurl.roughnessMap,
    metalness: 0.72,
    roughness: 0.42,
  });

  const scaleMat = new THREE.MeshStandardMaterial({
    map: scaleTex,
    metalness: 0.45,
    roughness: 0.36,
  });

  const frontOpticMat = new THREE.MeshPhysicalMaterial({
    color: 0x064e3b,
    metalness: 0.08,
    roughness: 0.03,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 1.0,
    iridescenceIOR: 1.38,
    iridescenceThicknessRange: [180, 560],
    envMapIntensity: 1.65,
  });

  const innerOpticMat = new THREE.MeshPhysicalMaterial({
    color: 0x4c1d95,
    metalness: 0.12,
    roughness: 0.05,
    clearcoat: 1.0,
    iridescence: 0.9,
    envMapIntensity: 1.4,
  });

  // Grounded machined Y-cradle dock
  const base = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(1.06, 1.36, 0.1), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    }),
    barrelMat
  );
  base.rotation.x = Math.PI / 2;
  base.position.y = 0.095;
  root.add(base);

  const support = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.18), barrelMat);
  support.position.set(0, 0.28, -0.05);
  root.add(support);

  // Lens tilted slightly upward (+14°) so viewer admires both emerald optics & barrel scale
  const lens = new THREE.Group();
  lens.position.set(0, 0.88, 0.04);
  lens.rotation.x = -0.22;
  root.add(lens);

  // Multi-stepped anodized barrel via LatheGeometry (64 radial segs)
  const barrelProfile = [
    new THREE.Vector2(0.32, -0.82),
    new THREE.Vector2(0.42, -0.82),
    new THREE.Vector2(0.46, -0.68),
    new THREE.Vector2(0.48, -0.35),
    new THREE.Vector2(0.51, -0.18),
    new THREE.Vector2(0.51, 0.28),
    new THREE.Vector2(0.58, 0.48),
    new THREE.Vector2(0.62, 0.56),
    new THREE.Vector2(0.62, 0.78),
    new THREE.Vector2(0.56, 0.78),
    new THREE.Vector2(0.52, 0.54),
    new THREE.Vector2(0.42, 0.36),
    new THREE.Vector2(0.38, -0.2),
  ];
  const barrelGeo = new THREE.LatheGeometry(barrelProfile, 64);
  barrelGeo.rotateX(Math.PI / 2);
  lens.add(new THREE.Mesh(barrelGeo, barrelMat));

  // Chrome bayonet PL/mount rear flange + red dot
  const rearMount = new THREE.Mesh(
    new THREE.CylinderGeometry(0.425, 0.425, 0.09, 64).rotateX(Math.PI / 2),
    chromeMat
  );
  rearMount.position.z = -0.78;
  lens.add(rearMount);

  const indexDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4 })
  );
  indexDot.position.set(0, 0.495, -0.36);
  lens.add(indexDot);

  // Laser-etched distance & T-stop scale band
  const scaleBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.514, 0.514, 0.36, 64, 1, true).rotateX(Math.PI / 2),
    scaleMat
  );
  scaleBand.position.z = 0.05;
  scaleBand.rotation.z = Math.PI * 0.5;
  lens.add(scaleBand);

  // Diamond-knurled focus & aperture rings with real 0.8 MOD follow-focus gear teeth
  const addGearRing = (zPos: number, radius: number, width: number, toothCount: number) => {
    const grp = new THREE.Group();
    grp.position.z = zPos;
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, width, 64).rotateX(Math.PI / 2),
      knurlMat
    );
    grp.add(band);

    const tGeo = new THREE.BoxGeometry(0.022, 0.028, width * 0.82);
    const teeth = new THREE.InstancedMesh(tGeo, barrelMat, toothCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < toothCount; i++) {
      const a = (i / toothCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * (radius + 0.009), Math.sin(a) * (radius + 0.009), 0);
      dummy.rotation.set(0, 0, a - Math.PI / 2);
      dummy.updateMatrix();
      teeth.setMatrixAt(i, dummy.matrix);
    }
    teeth.instanceMatrix.needsUpdate = true;
    grp.add(teeth);
    lens.add(grp);
    return grp;
  };

  const apertureRing = addGearRing(-0.46, 0.485, 0.14, 48);
  const focusRing = addGearRing(0.32, 0.535, 0.16, 52);

  // Matte gold cinema cine-ring accent near front barrel
  const goldTrim = new THREE.Mesh(
    new THREE.TorusGeometry(0.618, 0.011, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.94, roughness: 0.22 })
  );
  goldTrim.position.z = 0.69;
  lens.add(goldTrim);

  // Multi-coated optical doublet stack inside front barrel
  const innerGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.34),
    innerOpticMat
  );
  innerGlass.rotation.x = Math.PI / 2;
  innerGlass.position.z = 0.1;
  lens.add(innerGlass);

  const irisRing = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.4, 9),
    new THREE.MeshStandardMaterial({ color: 0x090b10, roughness: 0.65, metalness: 0.5, side: THREE.DoubleSide })
  );
  irisRing.position.z = 0.3;
  lens.add(irisRing);

  const frontGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.51, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.36),
    frontOpticMat
  );
  frontGlass.rotation.x = Math.PI / 2;
  frontGlass.position.z = 0.28;
  lens.add(frontGlass);

  enableShadowsExtra(root);
  groundGroupToZero(root);

  root.userData.animate = ((elapsed: number, _dt: number, speed: number) => {
    const s = Math.max(0.25, speed);
    focusRing.rotation.z = Math.sin(elapsed * 0.65 * s) * 0.35;
    apertureRing.rotation.z = Math.sin(elapsed * 0.45 * s + 1.2) * 0.2;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 10. Cutaway Radial Aero Engine — Machined aluminum crankcase, 5 radially mounted finned
 * cooling cylinders, moving pistons mathematically linked to a rotating central crankshaft,
 * and 10 brass pushrod tubes.
 */
function buildRadialAeroEngine(_isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const aluPbr = createBrushedPbr1024(maxAnisotropy, '#b9c2cd', 2, 2, 149);
  const darkPbr = createBrushedPbr1024(maxAnisotropy, '#202631', 2, 2, 157);
  const brassPbr = createBrushedPbr1024(maxAnisotropy, '#d8aa4c', 2, 2, 163);

  const aluMat = new THREE.MeshPhysicalMaterial({
    map: aluPbr.map,
    normalMap: aluPbr.normalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughnessMap: aluPbr.roughnessMap,
    metalnessMap: aluPbr.metalnessMap,
    metalness: 0.94,
    roughness: 0.24,
    clearcoat: 0.2,
    envMapIntensity: 1.25,
  });

  const headDarkMat = new THREE.MeshStandardMaterial({
    map: darkPbr.map,
    normalMap: darkPbr.normalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughnessMap: darkPbr.roughnessMap,
    metalnessMap: darkPbr.metalnessMap,
    metalness: 0.86,
    roughness: 0.34,
  });

  const brassMat = new THREE.MeshPhysicalMaterial({
    map: brassPbr.map,
    normalMap: brassPbr.normalMap,
    normalScale: new THREE.Vector2(0.24, 0.24),
    roughnessMap: brassPbr.roughnessMap,
    metalnessMap: brassPbr.metalnessMap,
    metalness: 0.96,
    roughness: 0.2,
    clearcoat: 0.28,
    envMapIntensity: 1.35,
  });

  // Grounded twin steel mounting cradle
  const floorPlate = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(1.48, 0.96, 0.08), {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    }),
    headDarkMat
  );
  floorPlate.rotation.x = Math.PI / 2;
  floorPlate.position.y = 0.09;
  root.add(floorPlate);

  const engineY = 1.02;
  for (const sx of [-0.52, 0.52]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.046, 0.96, 20), headDarkMat);
    leg.position.set(sx * 0.78, 0.52, -0.24);
    leg.rotation.z = sx > 0 ? 0.22 : -0.22;
    root.add(leg);
  }
  const rearRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.036, 16, 48),
    headDarkMat
  );
  rearRing.position.set(0, engineY, -0.26);
  root.add(rearRing);

  const engine = new THREE.Group();
  engine.position.set(0, engineY, 0);
  root.add(engine);

  // Machined aluminum crankcase hub
  const crankCase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.42, 48).rotateX(Math.PI / 2),
    aluMat
  );
  crankCase.position.z = -0.06;
  engine.add(crankCase);

  // Cutaway inner circular recess showing moving crankshaft & connecting rods directly
  const innerChamber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.08, 48).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x0b0e14, metalness: 0.65, roughness: 0.5 })
  );
  innerChamber.position.z = 0.14;
  engine.add(innerChamber);

  // Bolted flange perimeter ring
  const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.03, 6).rotateX(Math.PI / 2);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const b = new THREE.Mesh(boltGeo, brassMat);
    b.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.165);
    engine.add(b);
  }

  // Rotating central crankshaft + counterweight + eccentric crankpin
  const crankRadius = 0.105;
  const rodLength = 0.41;
  const crankGroup = new THREE.Group();
  crankGroup.position.z = 0.16;
  engine.add(crankGroup);

  const propHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.085, 0.28, 32).rotateX(Math.PI / 2),
    brassMat
  );
  propHub.position.z = 0.16;
  crankGroup.add(propHub);

  const counterWeight = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.18, 0.055),
    aluMat
  );
  counterWeight.position.set(-0.08, 0, 0.0);
  crankGroup.add(counterWeight);

  const crankPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.095, 24).rotateX(Math.PI / 2),
    brassMat
  );
  crankPin.position.set(crankRadius, 0, 0.015);
  crankGroup.add(crankPin);

  // 5 radially mounted finned cooling cylinders + cutaway windows + pistons + connecting rods + 10 brass pushrods
  const cylCount = 5;
  const pistons: THREE.Group[] = [];
  const rods: THREE.Mesh[] = [];
  const cylAngles: number[] = [];

  for (let i = 0; i < cylCount; i++) {
    const angle = (i / cylCount) * Math.PI * 2 + Math.PI / 2;
    cylAngles.push(angle);

    const cylGroup = new THREE.Group();
    cylGroup.rotation.z = angle;
    engine.add(cylGroup);

    // 9 stacked machined cooling fins (open front cutaway slot using partial Lathe/arc)
    const finGeo = new THREE.CylinderGeometry(0.195, 0.195, 0.018, 36, 1, false, Math.PI * 0.35, Math.PI * 1.3);
    for (let f = 0; f < 9; f++) {
      const fin = new THREE.Mesh(finGeo, aluMat);
      fin.rotation.z = -Math.PI / 2;
      fin.rotation.x = Math.PI / 2;
      fin.position.set(0.36 + f * 0.048, 0, 0);
      cylGroup.add(fin);
    }

    // Back solid barrel sleeve so cylinders feel substantial from every angle
    const sleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 0.44, 32, 1, false, Math.PI * 0.32, Math.PI * 1.36),
      headDarkMat
    );
    sleeve.rotation.z = -Math.PI / 2;
    sleeve.rotation.x = Math.PI / 2;
    sleeve.position.set(0.56, 0, -0.01);
    cylGroup.add(sleeve);

    // Cylinder head valve rocker block
    const head = new THREE.Mesh(
      new THREE.ExtrudeGeometry(makeRoundedRectShape(0.28, 0.28, 0.05), {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.016,
        bevelSize: 0.014,
        bevelSegments: 2,
      }),
      headDarkMat
    );
    head.geometry.center();
    head.position.set(0.84, 0, 0);
    head.rotation.y = Math.PI / 2;
    cylGroup.add(head);

    // Twin valve rocker covers + spark plug hex boot
    for (const ry of [-0.075, 0.075]) {
      const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.16), aluMat);
      rocker.position.set(0.92, ry, 0.01);
      cylGroup.add(rocker);

      // 2 gleaming brass pushrod tubes per cylinder (10 total)
      const pushrod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.56, 16),
        brassMat
      );
      pushrod.rotation.z = Math.PI / 2;
      pushrod.position.set(0.58, ry * 1.25, 0.13);
      cylGroup.add(pushrod);
    }

    // Moving aluminum piston with 2 dark compression rings
    const piston = new THREE.Group();
    const pBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, 0.135, 32).rotateZ(-Math.PI / 2),
      aluMat
    );
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.117, 0.008, 8, 32).rotateY(Math.PI / 2),
      headDarkMat
    );
    ring1.position.x = 0.032;
    const ring2 = ring1.clone();
    ring2.position.x = 0.008;
    piston.add(pBody, ring1, ring2);
    piston.position.set(0.52, 0, 0.06);
    cylGroup.add(piston);
    pistons.push(piston);

    // Connecting rod bridging crankPin → piston wrist pin in engine XY plane
    const rod = new THREE.Mesh(new THREE.BoxGeometry(1, 0.036, 0.026), brassMat);
    rod.position.z = 0.165;
    engine.add(rod);
    rods.push(rod);
  }

  // Exact zero-allocation slider-crank kinematic solver
  let crankAngle = 0;
  const updateKinematics = (theta: number) => {
    crankGroup.rotation.z = theta;
    const cpx = Math.cos(theta) * crankRadius;
    const cpy = Math.sin(theta) * crankRadius;

    for (let i = 0; i < cylCount; i++) {
      const a = cylAngles[i];
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      // Crankpin projected into cylinder's local (along-bore, perpendicular) coords
      const localX = cpx * cosA + cpy * sinA;
      const localY = -cpx * sinA + cpy * cosA;
      const pistonDist = localX + Math.sqrt(Math.max(0.01, rodLength * rodLength - localY * localY));

      pistons[i].position.x = pistonDist;

      const px = pistonDist * cosA;
      const py = pistonDist * sinA;
      const dx = px - cpx;
      const dy = py - cpy;
      const len = Math.hypot(dx, dy);
      rods[i].position.set((cpx + px) * 0.5, (cpy + py) * 0.5, 0.17);
      rods[i].scale.set(len, 1, 1);
      rods[i].rotation.z = Math.atan2(dy, dx);
    }
  };
  updateKinematics(0);

  enableShadowsExtra(root);
  groundGroupToZero(root);

  root.userData.animate = ((_elapsed: number, dt: number, speed: number) => {
    crankAngle += dt * (2.4 + speed * 2.1);
    updateKinematics(crankAngle);
  }) as SmoothnessAnimateFn;

  return root;
}

export function buildCommercialProductExtra(
  sceneId: SmoothnessSceneId,
  isSoftwareGl: boolean,
  maxAnisotropy: number
): THREE.Group {
  switch (sceneId) {
    case 'forged-alloy-wheel':
      return buildForgedAlloyWheel(isSoftwareGl, maxAnisotropy);
    case 'perfume-gift-box':
      return buildPerfumeGiftBox(isSoftwareGl, maxAnisotropy);
    case 'cinema-gimbal-rig':
      return buildCinemaGimbalRig(isSoftwareGl, maxAnisotropy);
    case 'cinema-prime-lens':
      return buildCinemaPrimeLens(isSoftwareGl, maxAnisotropy);
    case 'radial-aero-engine':
      return buildRadialAeroEngine(isSoftwareGl, maxAnisotropy);
    default:
      return buildForgedAlloyWheel(isSoftwareGl, maxAnisotropy);
  }
}
