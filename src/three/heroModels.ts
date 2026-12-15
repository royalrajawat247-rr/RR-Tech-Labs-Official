import * as THREE from 'three';
import type { HeroSculptureId } from '../data/heroSculptures';
import {
  createFresnelHologramMaterial,
  createOrbitingParticles,
  createStudioMaterialKit,
  type StudioAnimateFn,
} from './materials';

export interface BuiltHeroSculpture {
  group: THREE.Group;
  shaders: THREE.ShaderMaterial[];
}

function buildExtrudedLetterR(depth = 0.08): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  // Clean geometric bold 'R' silhouette centered roughly around origin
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

function buildCubeFrameStruts(
  half: number,
  radius: number,
  material: THREE.Material
): THREE.Group {
  const frame = new THREE.Group();
  const edgeLen = half * 2;
  const cylGeo = new THREE.CylinderGeometry(radius, radius, edgeLen, 10);
  const cornerGeo = new THREE.SphereGeometry(radius * 1.45, 10, 10);

  const signs = [-1, 1];
  // 4 vertical edges + 4 X-edges + 4 Z-edges
  signs.forEach((a) => {
    signs.forEach((b) => {
      const yEdge = new THREE.Mesh(cylGeo, material);
      yEdge.position.set(a * half, 0, b * half);
      frame.add(yEdge);

      const xEdge = new THREE.Mesh(cylGeo, material);
      xEdge.rotation.z = Math.PI / 2;
      xEdge.position.set(0, a * half, b * half);
      frame.add(xEdge);

      const zEdge = new THREE.Mesh(cylGeo, material);
      zEdge.rotation.x = Math.PI / 2;
      zEdge.position.set(a * half, b * half, 0);
      frame.add(zEdge);

      signs.forEach((c) => {
        const corner = new THREE.Mesh(cornerGeo, material);
        corner.position.set(a * half, b * half, c * half);
        frame.add(corner);
      });
    });
  });

  return frame;
}

/**
 * 1. RR Crown Gyro Core — Signature Metallic Gold & Neon Purple "RR Tech Labs" Crest
 */
function createCrownGyroCore(isSoftwareGl: boolean): BuiltHeroSculpture {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);
  const shaders: THREE.ShaderMaterial[] = [];

  // Central Fresnel purple-cyan energy core chamber
  const coreShader = createFresnelHologramMaterial(0x1e1b4b, 0xc084fc, 0.72);
  shaders.push(coreShader);
  const energyAura = new THREE.Mesh(new THREE.SphereGeometry(0.76, 32, 24), coreShader);
  energyAura.renderOrder = 2;
  group.add(energyAura);

  // Dual interlocking sculpted gold "RR" monogram emblem at heart
  const rGeo = buildExtrudedLetterR(0.085);
  const monogramGroup = new THREE.Group();
  const leftR = new THREE.Mesh(rGeo, m.polishedGold);
  leftR.position.set(-0.22, 0, 0);
  const rightR = new THREE.Mesh(rGeo, m.polishedGold);
  rightR.position.set(0.22, 0, 0);
  const backingPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 0.04, 32),
    m.anodizedCarbon
  );
  backingPlate.rotation.x = Math.PI / 2;
  backingPlate.position.z = -0.08;
  monogramGroup.add(leftR, rightR, backingPlate);
  group.add(monogramGroup);

  // Crown crest floating above core
  const crown = new THREE.Mesh(buildCrownCrestGeometry(), m.polishedGold);
  crown.position.set(0, 1.05, 0);
  crown.scale.setScalar(0.86);
  group.add(crown);

  // Gem jewels on crown peaks
  [-0.36, 0, 0.36].forEach((gx, idx) => {
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(idx === 1 ? 0.075 : 0.055, 0),
      idx === 1 ? m.purpleEmissive : m.cyanEmissive
    );
    gem.position.set(gx, idx === 1 ? 1.36 : 1.24, 0.04);
    group.add(gem);
  });

  // 3 Interlocking gyroscope rings (Gold outer + Titanium mid + Neon Purple inner filament)
  const outerGoldRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.065, 22, 84),
    m.polishedGold
  );
  outerGoldRing.rotation.x = Math.PI / 2.6;
  group.add(outerGoldRing);

  const midTitaniumRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.052, 20, 76),
    m.brushedTitanium
  );
  midTitaniumRing.rotation.y = Math.PI / 3.4;
  midTitaniumRing.rotation.x = -Math.PI / 5;
  group.add(midTitaniumRing);

  const neonPulseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.96, 0.024, 16, 72),
    m.purpleEmissive
  );
  neonPulseRing.rotation.x = Math.PI / 2;
  group.add(neonPulseRing);

  const cyanHaloRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.52, 0.016, 12, 84),
    m.cyanEmissive
  );
  cyanHaloRing.rotation.z = Math.PI / 6;
  cyanHaloRing.rotation.x = Math.PI / 3;
  group.add(cyanHaloRing);

  // Subtle holographic wireframe cage
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.06, 1), m.holoWirePurple);
  group.add(cage);

  // 20 Instanced golden telemetry nodes on outer ring perimeter
  const nodeCount = 20;
  const nodeGeo = new THREE.OctahedronGeometry(0.04, 0);
  const nodes = new THREE.InstancedMesh(nodeGeo, m.cyanEmissive, nodeCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < nodeCount; i++) {
    const theta = (i / nodeCount) * Math.PI * 2;
    dummy.position.set(Math.cos(theta) * 1.38, Math.sin(theta * 2) * 0.14, Math.sin(theta) * 1.38);
    dummy.lookAt(0, 0, 0);
    dummy.updateMatrix();
    nodes.setMatrixAt(i, dummy.matrix);
  }
  nodes.instanceMatrix.needsUpdate = true;
  nodes.computeBoundingSphere();
  group.add(nodes);

  // Floating luminous micro-particle field
  const particles = createOrbitingParticles(150, 1.55, 2.75, 0xc084fc);
  group.add(particles);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.7;
    outerGoldRing.rotation.z += dt * rate * 0.45;
    midTitaniumRing.rotation.x -= dt * rate * 0.55;
    neonPulseRing.rotation.y += dt * rate * 0.9;
    cyanHaloRing.rotation.y -= dt * rate * 0.35;
    cage.rotation.y += dt * rate * 0.25;
    crown.position.y = 1.05 + Math.sin(elapsed * 2.2) * 0.045;
    monogramGroup.rotation.y = Math.sin(elapsed * 1.1) * 0.28;
    particles.rotation.y += dt * 0.12;
  }) as StudioAnimateFn;

  return { group, shaders };
}

/**
 * 2. Neural AI Quantum Sphere — Geodesic wireframe cage + Fresnel cyan core + synaptic nodes
 */
function createNeuralQuantumSphere(isSoftwareGl: boolean): BuiltHeroSculpture {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);
  const shaders: THREE.ShaderMaterial[] = [];

  const coreShader = createFresnelHologramMaterial(0x0f172a, 0x22d3ee, 0.8);
  shaders.push(coreShader);
  const plasmaOrb = new THREE.Mesh(new THREE.SphereGeometry(0.82, 32, 24), coreShader);
  plasmaOrb.renderOrder = 2;
  group.add(plasmaOrb);

  const innerCrystal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), m.purpleEmissive);
  group.add(innerCrystal);

  const innerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.96, 2), m.holoWireCyan);
  group.add(innerCage);

  const outerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.24, 1), m.holoWirePurple);
  group.add(outerCage);

  // Fiber-optic titanium & cyan rings
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.036, 18, 80), m.brushedTitanium);
  ringA.rotation.x = Math.PI / 3;
  group.add(ringA);

  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.44, 0.022, 16, 80), m.cyanEmissive);
  ringB.rotation.y = Math.PI / 3;
  ringB.rotation.z = Math.PI / 5;
  group.add(ringB);

  // 42 Instanced golden synaptic nodes across geodesic lattice
  const nodeCount = 42;
  const nodeGeo = new THREE.SphereGeometry(0.042, 10, 10);
  const synapses = new THREE.InstancedMesh(nodeGeo, m.polishedGold, nodeCount);
  const dummy = new THREE.Object3D();
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dummy.position.set(Math.cos(theta) * r * 1.0, y * 1.0, Math.sin(theta) * r * 1.0);
    dummy.updateMatrix();
    synapses.setMatrixAt(i, dummy.matrix);
  }
  synapses.instanceMatrix.needsUpdate = true;
  synapses.computeBoundingSphere();
  group.add(synapses);

  const particles = createOrbitingParticles(160, 1.5, 2.75, 0x38bdf8);
  group.add(particles);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.4 + speed * 0.7;
    innerCrystal.scale.setScalar(1 + Math.sin(elapsed * 3.1) * 0.09);
    innerCage.rotation.y += dt * rate * 0.4;
    outerCage.rotation.x -= dt * rate * 0.3;
    ringA.rotation.z += dt * rate * 0.55;
    ringB.rotation.x -= dt * rate * 0.65;
    synapses.rotation.y += dt * rate * 0.22;
    particles.rotation.y -= dt * 0.14;
  }) as StudioAnimateFn;

  return { group, shaders };
}

/**
 * 3. Cyber Vault Tesseract — Nested gold & titanium hypercube frames + encrypted core prism
 */
function createCyberVaultTesseract(isSoftwareGl: boolean): BuiltHeroSculpture {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);
  const shaders: THREE.ShaderMaterial[] = [];

  const outerCube = buildCubeFrameStruts(0.95, 0.042, m.brushedTitanium);
  outerCube.rotation.set(0.35, 0.45, 0);
  group.add(outerCube);

  const innerCube = buildCubeFrameStruts(0.58, 0.036, m.polishedGold);
  innerCube.rotation.set(-0.4, 0.6, 0.3);
  group.add(innerCube);

  // Diagonal quantum tether struts linking outer/inner cubes
  const coreShader = createFresnelHologramMaterial(0x064e3b, 0x34d399, 0.72);
  shaders.push(coreShader);
  const vaultSheath = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), coreShader);
  vaultSheath.renderOrder = 2;
  group.add(vaultSheath);

  const cipherPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), m.purpleEmissive);
  group.add(cipherPrism);

  const securityRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.025, 16, 80),
    m.polishedGold
  );
  securityRing.rotation.x = Math.PI / 2.2;
  group.add(securityRing);

  const particles = createOrbitingParticles(145, 1.55, 2.75, 0xfbbf24);
  group.add(particles);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.6;
    outerCube.rotation.y += dt * rate * 0.32;
    outerCube.rotation.x += dt * rate * 0.14;
    innerCube.rotation.y -= dt * rate * 0.65;
    innerCube.rotation.z += dt * rate * 0.42;
    cipherPrism.rotation.y += dt * rate * 1.1;
    cipherPrism.scale.setScalar(1 + Math.sin(elapsed * 2.6) * 0.07);
    securityRing.rotation.z -= dt * rate * 0.3;
    particles.rotation.y += dt * 0.11;
  }) as StudioAnimateFn;

  return { group, shaders };
}

/**
 * 4. Holographic Prism Matrix — Cut-crystal sapphire prism + gold precision gimbals + purple laser lattice
 */
function createHolographicPrismMatrix(isSoftwareGl: boolean): BuiltHeroSculpture {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);
  const shaders: THREE.ShaderMaterial[] = [];

  const prismShader = createFresnelHologramMaterial(0x2e1065, 0xc084fc, 0.76);
  shaders.push(prismShader);

  // Stacked opposing crystal pyramids forming diamond octa-prism
  const upperCone = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.05, 6), prismShader);
  upperCone.position.y = 0.525;
  upperCone.renderOrder = 2;
  const lowerCone = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.05, 6), prismShader);
  lowerCone.rotation.x = Math.PI;
  lowerCone.position.y = -0.525;
  lowerCone.renderOrder = 2;

  const heartCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), m.cyanEmissive);
  const latticeShell = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), m.holoWirePurple);

  const crystalAssembly = new THREE.Group();
  crystalAssembly.add(upperCone, lowerCone, heartCore, latticeShell);
  group.add(crystalAssembly);

  // Precision gold calibration gimbals
  const gimbalA = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.045, 18, 72), m.polishedGold);
  gimbalA.rotation.x = Math.PI / 3;
  group.add(gimbalA);

  const gimbalB = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.036, 18, 76), m.brushedTitanium);
  gimbalB.rotation.y = Math.PI / 3.5;
  group.add(gimbalB);

  const laserRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.018, 12, 72), m.purpleEmissive);
  laserRing.rotation.x = -Math.PI / 4;
  group.add(laserRing);

  const particles = createOrbitingParticles(150, 1.5, 2.7, 0xc084fc);
  group.add(particles);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.65;
    crystalAssembly.rotation.y += dt * rate * 0.5;
    crystalAssembly.position.y = Math.sin(elapsed * 1.9) * 0.06;
    gimbalA.rotation.z += dt * rate * 0.55;
    gimbalB.rotation.x -= dt * rate * 0.42;
    laserRing.rotation.y += dt * rate * 0.8;
    particles.rotation.y -= dt * 0.13;
  }) as StudioAnimateFn;

  return { group, shaders };
}

/**
 * 5. Orbital Data Ring — Multi-axis planetary telemetry rings + 3 solar satellites in flight
 */
function createOrbitalDataRing(isSoftwareGl: boolean): BuiltHeroSculpture {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);
  const shaders: THREE.ShaderMaterial[] = [];

  const planetShader = createFresnelHologramMaterial(0x0c4a6e, 0x38bdf8, 0.78);
  shaders.push(planetShader);

  const planetBody = new THREE.Mesh(new THREE.SphereGeometry(0.66, 32, 24), m.anodizedCarbon);
  const planetFresnel = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 24), planetShader);
  planetFresnel.renderOrder = 2;
  const planetGrid = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 2), m.holoWireCyan);
  group.add(planetBody, planetFresnel, planetGrid);

  // Three multi-inclination planetary telemetry rings
  const ringConfigs = [
    { radius: 1.08, tube: 0.032, mat: m.polishedGold, rx: Math.PI / 2.2, rz: 0.2 },
    { radius: 1.32, tube: 0.025, mat: m.brushedTitanium, rx: Math.PI / 3.1, rz: -0.55 },
    { radius: 1.52, tube: 0.018, mat: m.cyanEmissive, rx: Math.PI / 4, rz: 0.75 },
  ];

  const pivots: THREE.Group[] = [];
  ringConfigs.forEach((cfg, idx) => {
    const orbitPlane = new THREE.Group();
    orbitPlane.rotation.x = cfg.rx;
    orbitPlane.rotation.z = cfg.rz;
    group.add(orbitPlane);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 84), cfg.mat);
    ring.rotation.x = Math.PI / 2;
    orbitPlane.add(ring);

    const satPivot = new THREE.Group();
    satPivot.rotation.y = idx * 2.1;
    orbitPlane.add(satPivot);

    const sat = new THREE.Group();
    sat.position.set(cfg.radius, 0, 0);
    satPivot.add(sat);

    const bus = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.18), m.polishedGold);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.012, 0.11), m.cobaltEmissive);
    wingL.position.x = -0.24;
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.012, 0.11), m.cobaltEmissive);
    wingR.position.x = 0.24;
    sat.add(bus, wingL, wingR);

    pivots.push(satPivot);
  });

  const particles = createOrbitingParticles(160, 1.55, 2.8, 0x67e8f9);
  group.add(particles);

  group.userData.animate = ((_elapsed, dt, speed) => {
    const rate = 0.4 + speed * 0.75;
    planetGrid.rotation.y += dt * rate * 0.35;
    pivots.forEach((p, idx) => {
      p.rotation.y += dt * rate * (0.9 - idx * 0.18);
    });
    particles.rotation.y += dt * 0.14;
  }) as StudioAnimateFn;

  return { group, shaders };
}

export function buildHeroSculpture(
  id: HeroSculptureId,
  isSoftwareGl: boolean
): BuiltHeroSculpture {
  switch (id) {
    case 'neural-sphere':
      return createNeuralQuantumSphere(isSoftwareGl);
    case 'vault-tesseract':
      return createCyberVaultTesseract(isSoftwareGl);
    case 'prism-matrix':
      return createHolographicPrismMatrix(isSoftwareGl);
    case 'orbital-ring':
      return createOrbitalDataRing(isSoftwareGl);
    case 'crown-gyro':
    default:
      return createCrownGyroCore(isSoftwareGl);
  }
}
