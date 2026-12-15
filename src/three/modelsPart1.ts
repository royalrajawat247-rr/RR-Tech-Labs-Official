import * as THREE from 'three';
import {
  createFresnelHologramMaterial,
  createStudioMaterialKit,
  type StudioAnimateFn,
} from './materials';

function buildExtrudedLetterR(depth = 0.08): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.22, -0.34);
  shape.lineTo(-0.22, 0.34);
  shape.lineTo(0.11, 0.34);
  shape.lineTo(0.22, 0.24);
  shape.lineTo(0.22, 0.06);
  shape.lineTo(0.11, -0.02);
  shape.lineTo(0.24, -0.34);
  shape.lineTo(0.08, -0.34);
  shape.lineTo(-0.03, -0.04);
  shape.lineTo(-0.08, -0.04);
  shape.lineTo(-0.08, -0.34);
  shape.closePath();

  const counter = new THREE.Path();
  counter.moveTo(-0.08, 0.08);
  counter.lineTo(0.06, 0.08);
  counter.lineTo(0.09, 0.13);
  counter.lineTo(0.09, 0.19);
  counter.lineTo(0.06, 0.22);
  counter.lineTo(-0.08, 0.22);
  counter.closePath();
  shape.holes.push(counter);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function buildCrownCrestGeometry(): THREE.ExtrudeGeometry {
  const crown = new THREE.Shape();
  crown.moveTo(-0.42, -0.14);
  crown.lineTo(-0.48, 0.22);
  crown.lineTo(-0.22, 0.04);
  crown.lineTo(0, 0.32);
  crown.lineTo(0.22, 0.04);
  crown.lineTo(0.48, 0.22);
  crown.lineTo(0.42, -0.14);
  crown.closePath();

  const geo = new THREE.ExtrudeGeometry(crown, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * 01. RR Sovereign Crown Core — Interlocking metallic gold & neon purple gyro rings around the 3D RR crown
 */
export function createRrCrownCore(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Central Fresnel purple energy aura
  const auraShader = createFresnelHologramMaterial(0x1e1b4b, 0xc084fc, 0.72);
  const auraShell = new THREE.Mesh(new THREE.SphereGeometry(0.76, 28, 22), auraShader);
  auraShell.renderOrder = 2;
  group.add(auraShell);

  // Dual sculpted golden 'RR' monogram at heart
  const rGeo = buildExtrudedLetterR(0.085);
  const monogram = new THREE.Group();
  const leftR = new THREE.Mesh(rGeo, m.polishedGold);
  leftR.position.set(-0.2, 0, 0);
  const rightR = new THREE.Mesh(rGeo, m.polishedGold);
  rightR.position.set(0.2, 0, 0);
  const backingPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.54, 0.04, 28),
    m.anodizedCarbon
  );
  backingPlate.rotation.x = Math.PI / 2;
  backingPlate.position.z = -0.06;
  monogram.add(leftR, rightR, backingPlate);
  group.add(monogram);

  // Floating sovereign crown above core with peak gems
  const crown = new THREE.Mesh(buildCrownCrestGeometry(), m.polishedGold);
  crown.position.set(0, 1.02, 0);
  crown.scale.setScalar(0.85);
  group.add(crown);

  [-0.34, 0, 0.34].forEach((gx, idx) => {
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(idx === 1 ? 0.075 : 0.055, 0),
      idx === 1 ? m.purpleEmissive : m.cyanEmissive
    );
    gem.position.set(gx, idx === 1 ? 1.34 : 1.22, 0.04);
    group.add(gem);
  });

  // Triple multi-axis interlocking gyroscope rings
  const outerGoldRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.06, 20, 72),
    m.polishedGold
  );
  outerGoldRing.rotation.x = Math.PI / 2.6;
  group.add(outerGoldRing);

  const midTitaniumRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.048, 18, 68),
    m.brushedTitanium
  );
  midTitaniumRing.rotation.y = Math.PI / 3.2;
  midTitaniumRing.rotation.x = -Math.PI / 5;
  group.add(midTitaniumRing);

  const neonPulseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.96, 0.024, 14, 64),
    m.purpleEmissive
  );
  neonPulseRing.rotation.x = Math.PI / 2;
  group.add(neonPulseRing);

  const cyanHaloRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.5, 0.016, 12, 72),
    m.cyanEmissive
  );
  cyanHaloRing.rotation.z = Math.PI / 5;
  cyanHaloRing.rotation.x = Math.PI / 3;
  group.add(cyanHaloRing);

  // Holographic wireframe cage
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.04, 1), m.holoWirePurple);
  group.add(cage);

  // Telemetry nodes on outer ring
  const nodeCount = 18;
  const nodeGeo = new THREE.OctahedronGeometry(0.04, 0);
  const nodes = new THREE.InstancedMesh(nodeGeo, m.cyanEmissive, nodeCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < nodeCount; i++) {
    const theta = (i / nodeCount) * Math.PI * 2;
    dummy.position.set(Math.cos(theta) * 1.36, Math.sin(theta * 2) * 0.14, Math.sin(theta) * 1.36);
    dummy.lookAt(0, 0, 0);
    dummy.updateMatrix();
    nodes.setMatrixAt(i, dummy.matrix);
  }
  nodes.instanceMatrix.needsUpdate = true;
  group.add(nodes);

  group.userData.shaders = [auraShader];
  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.7;
    outerGoldRing.rotation.z += dt * rate * 0.45;
    midTitaniumRing.rotation.x -= dt * rate * 0.55;
    neonPulseRing.rotation.y += dt * rate * 0.85;
    cyanHaloRing.rotation.y -= dt * rate * 0.35;
    cage.rotation.y += dt * rate * 0.25;
    crown.position.y = 1.02 + Math.sin(elapsed * 2.2) * 0.045;
    monogram.rotation.y = Math.sin(elapsed * 1.1) * 0.28;
  }) as StudioAnimateFn;

  return group;
}

/**
 * 02. Quantum DNA Double-Helix — Luminous twisting purple & cyan energy strands inside a golden ring
 */
export function createDnaReactor(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Flanged titanium containment caps with gold rings
  const capGeo = new THREE.CylinderGeometry(0.72, 0.82, 0.16, 28);
  const bottomCap = new THREE.Mesh(capGeo, m.anodizedCarbon);
  bottomCap.position.y = -1.04;
  const bottomTrim = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.028, 12, 48), m.polishedGold);
  bottomTrim.rotation.x = Math.PI / 2;
  bottomTrim.position.y = -0.94;
  group.add(bottomCap, bottomTrim);

  const topCap = new THREE.Mesh(capGeo, m.anodizedCarbon);
  topCap.rotation.z = Math.PI;
  topCap.position.y = 1.04;
  const topTrim = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.028, 12, 48), m.polishedGold);
  topTrim.rotation.x = Math.PI / 2;
  topTrim.position.y = 0.94;
  group.add(topCap, topTrim);

  // Fresnel containment shell & wireframe lattice
  const auraShader = createFresnelHologramMaterial(0x1e1b4b, 0x22d3ee, 0.62);
  const containment = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.66, 1.84, 24, 1, true),
    auraShader
  );
  containment.renderOrder = 2;
  const wireLattice = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.72, 1.82, 16, 4, true),
    m.holoWirePurple
  );
  group.add(containment, wireLattice);

  // 3 Titanium perimeter pillars
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.98, 10), m.brushedTitanium);
    pillar.position.set(Math.cos(angle) * 0.78, 0, Math.sin(angle) * 0.78);
    group.add(pillar);
  }

  // Interlocking waist golden & cyan gyro rings
  const gyroGold = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.038, 14, 64), m.polishedGold);
  gyroGold.rotation.x = Math.PI / 2.6;
  const gyroCyan = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.02, 12, 64), m.cyanEmissive);
  gyroCyan.rotation.x = -Math.PI / 3;
  group.add(gyroGold, gyroCyan);

  // Luminous Double Helix
  const helixGroup = new THREE.Group();
  group.add(helixGroup);

  const ptsA: THREE.Vector3[] = [];
  const ptsB: THREE.Vector3[] = [];
  const turns = 2.5;
  const steps = 38;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = -0.82 + t * 1.64;
    const theta = t * Math.PI * 2 * turns;
    ptsA.push(new THREE.Vector3(Math.cos(theta) * 0.35, y, Math.sin(theta) * 0.35));
    ptsB.push(new THREE.Vector3(Math.cos(theta + Math.PI) * 0.35, y, Math.sin(theta + Math.PI) * 0.35));
  }

  const strandA = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 52, 0.034, 8, false),
    m.cyanEmissive
  );
  const strandB = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 52, 0.034, 8, false),
    m.polishedGold
  );
  helixGroup.add(strandA, strandB);

  const rungGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.68, 8);
  const nodeGeo = new THREE.OctahedronGeometry(0.045, 0);
  for (let i = 2; i < steps - 1; i += 3) {
    const a = ptsA[i];
    const rung = new THREE.Mesh(rungGeo, m.brushedTitanium);
    rung.position.set(0, a.y, 0);
    rung.rotation.z = Math.PI / 2;
    rung.rotation.y = -Math.atan2(a.z, a.x);
    helixGroup.add(rung);

    const nodeA = new THREE.Mesh(nodeGeo, m.purpleEmissive);
    nodeA.position.copy(a);
    helixGroup.add(nodeA);
  }

  group.userData.shaders = [auraShader];
  group.userData.animate = ((_elapsed, dt, speed) => {
    const rate = 0.45 + speed * 0.7;
    helixGroup.rotation.y += dt * rate * 1.1;
    gyroGold.rotation.z += dt * rate * 0.45;
    gyroCyan.rotation.y -= dt * rate * 0.65;
  }) as StudioAnimateFn;

  return group;
}

/**
 * 03. Celestial Astrolabe Sphere — 5 concentric rotating golden & cyan astronomical rings with glowing star nodes
 */
export function createCelestialAstrolabe(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Central celestial sapphire nucleus
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), m.cyanEmissive);
  const sunPointer = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), m.polishedGold);
  sunPointer.position.set(0, 0, 0.4);
  group.add(core, sunPointer);

  // 5 Concentric rotating astronomical rings
  // Ring 1: Meridian heavy gold ring
  const ringMeridian = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.055, 18, 72), m.polishedGold);
  ringMeridian.rotation.y = Math.PI / 2;
  group.add(ringMeridian);

  // Ring 2: Equinoctial brushed titanium ring tilted at 23.5°
  const ringEquator = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.044, 16, 72), m.brushedTitanium);
  ringEquator.rotation.x = Math.PI / 2;
  ringEquator.rotation.z = 0.41; // ~23.5 degrees
  group.add(ringEquator);

  // Ring 3: Solstitial colure in cyan emissive
  const ringSolstice = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.024, 14, 64), m.cyanEmissive);
  ringSolstice.rotation.x = Math.PI / 3;
  group.add(ringSolstice);

  // Ring 4: Ecliptic band in gold with star markings
  const ringEcliptic = new THREE.Mesh(new THREE.TorusGeometry(0.94, 0.034, 14, 64), m.polishedGold);
  ringEcliptic.rotation.x = -Math.PI / 4;
  ringEcliptic.rotation.y = 0.35;
  group.add(ringEcliptic);

  // Ring 5: Outer horizon purple halo
  const ringHorizon = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.018, 12, 80), m.purpleEmissive);
  ringHorizon.rotation.x = Math.PI / 2;
  group.add(ringHorizon);

  // Instanced star coordinate nodes on the rings
  const starCount = 24;
  const starGeo = new THREE.OctahedronGeometry(0.038, 0);
  const starNodes = new THREE.InstancedMesh(starGeo, m.polishedGold, starCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < starCount; i++) {
    const theta = (i / starCount) * Math.PI * 2;
    dummy.position.set(Math.cos(theta) * 1.26, Math.sin(theta) * 0.4, Math.sin(theta) * 1.26);
    dummy.lookAt(0, 0, 0);
    dummy.updateMatrix();
    starNodes.setMatrixAt(i, dummy.matrix);
  }
  starNodes.instanceMatrix.needsUpdate = true;
  group.add(starNodes);

  // Astrolabe sight vane / alidade
  const alidade = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.8, 12), m.polishedGold);
  alidade.rotation.z = Math.PI / 3;
  group.add(alidade);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.7;
    ringMeridian.rotation.z += dt * rate * 0.45;
    ringEquator.rotation.y += dt * rate * 0.65;
    ringSolstice.rotation.x -= dt * rate * 0.55;
    ringEcliptic.rotation.z -= dt * rate * 0.8;
    ringHorizon.rotation.y += dt * rate * 0.25;
    alidade.rotation.z += dt * rate * 0.3;
    core.scale.setScalar(1 + Math.sin(elapsed * 2.8) * 0.08);
  }) as StudioAnimateFn;

  return group;
}

/**
 * 04. Holographic Earth & Orbital Satellites — Glowing wireframe planet surrounded by multi-axis golden satellite orbits
 */
export function createHolographicEarth(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  const planetShader = createFresnelHologramMaterial(0x0c4a6e, 0x38bdf8, 0.76);
  const globeCore = new THREE.Mesh(new THREE.SphereGeometry(0.68, 28, 22), m.anodizedCarbon);
  const globeFresnel = new THREE.Mesh(new THREE.SphereGeometry(0.73, 28, 22), planetShader);
  globeFresnel.renderOrder = 2;
  const innerLattice = new THREE.Mesh(new THREE.IcosahedronGeometry(0.78, 2), m.holoWireCyan);
  const outerLattice = new THREE.Mesh(new THREE.IcosahedronGeometry(0.96, 1), m.holoWirePurple);
  group.add(globeCore, globeFresnel, innerLattice, outerLattice);

  // Instanced golden telemetry nodes on surface
  const nodeCount = 32;
  const nodeGeo = new THREE.OctahedronGeometry(0.028, 0);
  const dataNodes = new THREE.InstancedMesh(nodeGeo, m.polishedGold, nodeCount);
  const dummy = new THREE.Object3D();
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dummy.position.set(Math.cos(theta) * r * 0.8, y * 0.8, Math.sin(theta) * r * 0.8);
    dummy.lookAt(0, 0, 0);
    dummy.updateMatrix();
    dataNodes.setMatrixAt(i, dummy.matrix);
  }
  dataNodes.instanceMatrix.needsUpdate = true;
  group.add(dataNodes);

  // 3 Multi-axis satellite orbits with solar satellites
  const orbitConfigs = [
    { radius: 1.15, tube: 0.03, mat: m.polishedGold, rx: Math.PI / 2.2, rz: 0.2 },
    { radius: 1.32, tube: 0.024, mat: m.brushedTitanium, rx: Math.PI / 3.2, rz: -0.5 },
    { radius: 1.48, tube: 0.016, mat: m.cyanEmissive, rx: Math.PI / 4, rz: 0.7 },
  ];

  const pivots: THREE.Group[] = [];
  orbitConfigs.forEach((cfg, idx) => {
    const plane = new THREE.Group();
    plane.rotation.x = cfg.rx;
    plane.rotation.z = cfg.rz;
    group.add(plane);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 72), cfg.mat);
    ring.rotation.x = Math.PI / 2;
    plane.add(ring);

    const satPivot = new THREE.Group();
    satPivot.rotation.y = idx * 2.1;
    plane.add(satPivot);

    const sat = new THREE.Group();
    sat.position.set(cfg.radius, 0, 0);
    satPivot.add(sat);

    const bus = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.16), m.polishedGold);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.09), m.cyanEmissive);
    wingL.position.x = -0.2;
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.09), m.cyanEmissive);
    wingR.position.x = 0.2;
    sat.add(bus, wingL, wingR);

    pivots.push(satPivot);
  });

  group.userData.shaders = [planetShader];
  group.userData.animate = ((_elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.7;
    innerLattice.rotation.y += dt * rate * 0.38;
    outerLattice.rotation.y -= dt * rate * 0.22;
    dataNodes.rotation.y += dt * rate * 0.38;
    pivots.forEach((p, idx) => {
      p.rotation.y += dt * rate * (0.95 - idx * 0.2);
    });
  }) as StudioAnimateFn;

  return group;
}

/**
 * 05. Cybernetic Neural Lotus Core — Layered glowing purple & gold geometric petals rotating in 3D space
 */
export function createNeuralLotusCore(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Central pulsating sapphire neural octahedron
  const coreShader = createFresnelHologramMaterial(0x2e1065, 0xc084fc, 0.75);
  const coreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 18), coreShader);
  const nucleus = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), m.cyanEmissive);
  group.add(coreOrb, nucleus);

  // Tier 1: 8 Inner golden lotus petals
  const innerTier = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.62, 5), m.polishedGold);
    petal.position.set(Math.cos(angle) * 0.42, 0.12, Math.sin(angle) * 0.42);
    petal.rotation.y = angle;
    petal.rotation.z = 0.55;
    innerTier.add(petal);
  }
  group.add(innerTier);

  // Tier 2: 8 Middle purple petals
  const midTier = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.78, 5), m.purpleEmissive);
    petal.position.set(Math.cos(angle) * 0.68, -0.04, Math.sin(angle) * 0.68);
    petal.rotation.y = angle;
    petal.rotation.z = 0.72;
    midTier.add(petal);
  }
  group.add(midTier);

  // Tier 3: 12 Outer cyan wireframe petals
  const outerTier = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.94, 4), m.holoWireCyan);
    petal.position.set(Math.cos(angle) * 0.95, -0.18, Math.sin(angle) * 0.95);
    petal.rotation.y = angle;
    petal.rotation.z = 0.88;
    outerTier.add(petal);
  }
  group.add(outerTier);

  // Dual surrounding golden & titanium gimbal rings
  const gyroA = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.045, 16, 68), m.polishedGold);
  gyroA.rotation.x = Math.PI / 2.3;
  const gyroB = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.032, 14, 68), m.brushedTitanium);
  gyroB.rotation.x = -Math.PI / 3;
  gyroB.rotation.y = 0.4;
  group.add(gyroA, gyroB);

  group.userData.shaders = [coreShader];
  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.4 + speed * 0.65;
    innerTier.rotation.y += dt * rate * 0.7;
    midTier.rotation.y -= dt * rate * 0.55;
    outerTier.rotation.y += dt * rate * 0.35;
    gyroA.rotation.z += dt * rate * 0.5;
    gyroB.rotation.y -= dt * rate * 0.4;
    nucleus.scale.setScalar(1 + Math.sin(elapsed * 3) * 0.12);
  }) as StudioAnimateFn;

  return group;
}
