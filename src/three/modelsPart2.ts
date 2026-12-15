import * as THREE from 'three';
import {
  createFresnelHologramMaterial,
  createStudioMaterialKit,
  type StudioAnimateFn,
} from './materials';

/**
 * 06. Hyper-Space Wormhole Vortex — Concentric glowing neon-cyan & gold energy rings tunneling in 3D
 */
export function createWormholeVortex(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // 8 Concentric energy rings cascading along Z-axis into a tunneling vortex
  const rings: { mesh: THREE.Mesh; baseZ: number; speed: number }[] = [];
  const ringCount = 8;
  for (let i = 0; i < ringCount; i++) {
    const t = i / (ringCount - 1);
    const radius = 1.45 - t * 0.95;
    const tube = 0.038 - t * 0.018;
    const z = (t - 0.5) * 1.6;
    const mat = i % 2 === 0 ? m.cyanEmissive : i % 3 === 0 ? m.purpleEmissive : m.polishedGold;

    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 14, 64), mat);
    ring.position.z = z;
    group.add(ring);
    rings.push({ mesh: ring, baseZ: z, speed: (1.2 + t * 1.5) * (i % 2 === 0 ? 1 : -1) });
  }

  // Central singularity crystal at the vortex neck
  const singularity = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), m.polishedGold);
  singularity.position.z = 0.35;
  group.add(singularity);

  // Wireframe funnel envelope
  const funnel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 1.48, 1.65, 20, 4, true),
    m.holoWireCyan
  );
  funnel.rotation.x = Math.PI / 2;
  group.add(funnel);

  // 4 Outer curved titanium framework struts
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(angle) * 1.48, Math.sin(angle) * 1.48, -0.85),
      new THREE.Vector3(Math.cos(angle) * 1.1, Math.sin(angle) * 1.1, 0),
      new THREE.Vector3(Math.cos(angle) * 0.52, Math.sin(angle) * 0.52, 0.85),
    ]);
    const strut = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 16, 0.03, 8, false),
      m.brushedTitanium
    );
    group.add(strut);
  }

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.4 + speed * 0.8;
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i];
      r.mesh.rotation.z += dt * rate * r.speed;
      r.mesh.position.z = r.baseZ + Math.sin(elapsed * 2.5 + i * 0.6) * 0.08;
    }
    funnel.rotation.z += dt * rate * 0.35;
    singularity.rotation.y += dt * rate * 1.4;
    singularity.scale.setScalar(1 + Math.sin(elapsed * 3.5) * 0.15);
  }) as StudioAnimateFn;

  return group;
}

/**
 * 07. Atomic Fusion Reactor — High-speed orbiting electron rings around a glowing sapphire & gold core
 */
export function createFusionReactor(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Tokamak plasma core with Fresnel aura
  const plasmaShader = createFresnelHologramMaterial(0x0c4a6e, 0x38bdf8, 0.78);
  const plasmaOrb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 22), plasmaShader);
  plasmaOrb.renderOrder = 2;
  const innerSun = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), m.cyanEmissive);
  const goldHeart = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), m.polishedGold);
  group.add(plasmaOrb, innerSun, goldHeart);

  // 4 High-speed electron orbital rings
  const orbitRings: { group: THREE.Group; electron: THREE.Mesh; speed: number }[] = [];
  const angles = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4];

  angles.forEach((rotX, idx) => {
    const pivot = new THREE.Group();
    pivot.rotation.x = rotX;
    pivot.rotation.y = idx * (Math.PI / 4);
    group.add(pivot);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.28, 0.026, 14, 68),
      idx % 2 === 0 ? m.polishedGold : m.cyanEmissive
    );
    pivot.add(ring);

    const electron = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), m.purpleEmissive);
    electron.position.x = 1.28;
    pivot.add(electron);

    orbitRings.push({ group: pivot, electron, speed: 2.2 + idx * 0.6 });
  });

  // 6 Vertical D-shaped titanium magnetic confinement coils around core
  for (let i = 0; i < 6; i++) {
    const theta = (i / 6) * Math.PI * 2;
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.038, 12, 36, Math.PI * 1.3),
      m.brushedTitanium
    );
    coil.position.set(Math.cos(theta) * 0.72, 0, Math.sin(theta) * 0.72);
    coil.rotation.y = -theta;
    coil.rotation.z = Math.PI / 2;
    group.add(coil);
  }

  // Outer holographic diagnostic envelope
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.48, 1), m.holoWirePurple);
  group.add(cage);

  group.userData.shaders = [plasmaShader];
  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.5 + speed * 0.8;
    for (let i = 0; i < orbitRings.length; i++) {
      const o = orbitRings[i];
      o.group.rotation.z += dt * rate * o.speed;
    }
    innerSun.scale.setScalar(1 + Math.sin(elapsed * 3.8) * 0.1);
    cage.rotation.y += dt * rate * 0.25;
  }) as StudioAnimateFn;

  return group;
}

/**
 * 08. Sacred Sri-Yantra 3D Geometry — Intricate interlocking golden & neon-violet 3D sacred geometric pyramids
 */
export function createSriYantra(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  const pyramidGroup = new THREE.Group();
  group.add(pyramidGroup);

  // 4 Upward-pointing sacred golden pyramids
  const upPyramids: THREE.Mesh[] = [];
  const upScales = [
    { r: 0.96, h: 0.72, y: -0.22, mat: m.polishedGold },
    { r: 0.78, h: 0.64, y: -0.1, mat: m.polishedGold },
    { r: 0.58, h: 0.54, y: 0.05, mat: m.polishedGold },
    { r: 0.38, h: 0.44, y: 0.18, mat: m.cyanEmissive },
  ];
  upScales.forEach((cfg) => {
    const pyr = new THREE.Mesh(new THREE.ConeGeometry(cfg.r, cfg.h, 3), cfg.mat);
    pyr.position.y = cfg.y;
    pyramidGroup.add(pyr);
    upPyramids.push(pyr);
  });

  // 5 Downward-pointing sacred neon-violet pyramids (counter-aligned)
  const downPyramids: THREE.Mesh[] = [];
  const downScales = [
    { r: 1.05, h: 0.76, y: 0.26, mat: m.purpleEmissive },
    { r: 0.86, h: 0.66, y: 0.14, mat: m.holoWirePurple },
    { r: 0.68, h: 0.56, y: 0.0, mat: m.purpleEmissive },
    { r: 0.48, h: 0.46, y: -0.12, mat: m.holoWireCyan },
    { r: 0.28, h: 0.36, y: -0.22, mat: m.cyanEmissive },
  ];
  downScales.forEach((cfg) => {
    const pyr = new THREE.Mesh(new THREE.ConeGeometry(cfg.r, cfg.h, 3), cfg.mat);
    pyr.rotation.x = Math.PI;
    pyr.rotation.y = Math.PI / 3;
    pyr.position.y = cfg.y;
    pyramidGroup.add(pyr);
    downPyramids.push(pyr);
  });

  // Central Bindu point: Glowing golden octahedron
  const bindu = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), m.polishedGold);
  pyramidGroup.add(bindu);

  // Triple surrounding golden, titanium, and cyan sanctum rings
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.042, 16, 68), m.polishedGold);
  ringA.rotation.x = Math.PI / 2;
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.03, 14, 68), m.brushedTitanium);
  ringB.rotation.x = Math.PI / 2.4;
  const ringC = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.018, 12, 72), m.cyanEmissive);
  ringC.rotation.x = -Math.PI / 2.8;
  group.add(ringA, ringB, ringC);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.35 + speed * 0.65;
    pyramidGroup.rotation.y += dt * rate * 0.5;
    for (let i = 0; i < upPyramids.length; i++) {
      upPyramids[i].rotation.y += dt * rate * 0.2 * (i % 2 === 0 ? 1 : -1);
    }
    for (let i = 0; i < downPyramids.length; i++) {
      downPyramids[i].rotation.y -= dt * rate * 0.25 * (i % 2 === 0 ? 1 : -1);
    }
    ringA.rotation.z += dt * rate * 0.4;
    ringB.rotation.z -= dt * rate * 0.35;
    bindu.scale.setScalar(1 + Math.sin(elapsed * 3.2) * 0.2);
  }) as StudioAnimateFn;

  return group;
}

/**
 * 09. Galactic Spiral Nebula Core — 3D swirling golden stardust arms orbiting a luminous purple core
 */
export function createSpiralNebula(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Central supermassive core crystal with Fresnel halo
  const coreShader = createFresnelHologramMaterial(0x1e1b4b, 0xc084fc, 0.75);
  const coreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.52, 28, 22), coreShader);
  const nucleus = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), m.cyanEmissive);
  const innerGold = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), m.polishedGold);
  group.add(coreOrb, nucleus, innerGold);

  // Dual logarithmic spiral arms with 60 instanced golden & cyan star nodes
  const starCount = 60;
  const starGeo = new THREE.OctahedronGeometry(0.04, 0);
  const starCluster = new THREE.InstancedMesh(starGeo, m.polishedGold, starCount);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < starCount; i++) {
    const arm = i % 2 === 0 ? 0 : Math.PI;
    const progress = (i / starCount) * 2;
    const r = 0.45 + progress * 0.95;
    const theta = arm + progress * Math.PI * 2.2;
    const zOffset = Math.sin(progress * Math.PI * 3) * 0.18;
    dummy.position.set(Math.cos(theta) * r, zOffset, Math.sin(theta) * r);
    dummy.scale.setScalar(0.7 + (1 - progress * 0.4) * 0.6);
    dummy.updateMatrix();
    starCluster.setMatrixAt(i, dummy.matrix);
  }
  starCluster.instanceMatrix.needsUpdate = true;
  group.add(starCluster);

  // 3 Tilted galactic accretion rings
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.048, 16, 68), m.polishedGold);
  ringA.rotation.x = Math.PI / 2.3;
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.034, 14, 68), m.brushedTitanium);
  ringB.rotation.x = -Math.PI / 3;
  ringB.rotation.y = 0.35;
  const ringC = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.018, 12, 72), m.purpleEmissive);
  ringC.rotation.x = Math.PI / 2;
  group.add(ringA, ringB, ringC);

  // Outer wireframe stardust cage
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 1), m.holoWirePurple);
  group.add(cage);

  group.userData.shaders = [coreShader];
  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.4 + speed * 0.7;
    starCluster.rotation.y += dt * rate * 0.85;
    ringA.rotation.z += dt * rate * 0.55;
    ringB.rotation.x -= dt * rate * 0.45;
    ringC.rotation.y += dt * rate * 0.3;
    cage.rotation.y += dt * rate * 0.2;
    nucleus.scale.setScalar(1 + Math.sin(elapsed * 2.8) * 0.12);
  }) as StudioAnimateFn;

  return group;
}

/**
 * 10. Diamond Matrix Prism — Faceted glowing cyan crystal suspended inside triple golden gimbal rings
 */
export function createDiamondPrism(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  const m = createStudioMaterialKit(isSoftwareGl);

  // Central brilliant faceted diamond prism
  const diamondGeo = new THREE.OctahedronGeometry(0.56, 0);
  diamondGeo.scale(1, 1.45, 1);
  const diamond = new THREE.Mesh(diamondGeo, m.cyanEmissive);
  const diamondWire = new THREE.Mesh(diamondGeo, m.holoWireCyan);
  diamondWire.scale.setScalar(1.05);
  const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), m.purpleEmissive);
  group.add(diamond, diamondWire, coreGem);

  // Triple heavy golden & titanium gimbal rings
  const ringX = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.055, 18, 72), m.polishedGold);
  ringX.rotation.x = Math.PI / 2;
  const ringY = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.044, 16, 72), m.brushedTitanium);
  ringY.rotation.y = Math.PI / 2;
  const ringZ = new THREE.Mesh(new THREE.TorusGeometry(1.54, 0.024, 14, 72), m.purpleEmissive);
  group.add(ringX, ringY, ringZ);

  // 12 Floating golden prism facets orbiting the diamond
  const facetCount = 12;
  const facetGeo = new THREE.TetrahedronGeometry(0.08, 0);
  const facets = new THREE.InstancedMesh(facetGeo, m.polishedGold, facetCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < facetCount; i++) {
    const theta = (i / facetCount) * Math.PI * 2;
    dummy.position.set(Math.cos(theta) * 0.9, Math.sin(theta * 2) * 0.25, Math.sin(theta) * 0.9);
    dummy.lookAt(0, 0, 0);
    dummy.updateMatrix();
    facets.setMatrixAt(i, dummy.matrix);
  }
  facets.instanceMatrix.needsUpdate = true;
  group.add(facets);

  // Outer holographic geodesic cage
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 1), m.holoWirePurple);
  group.add(cage);

  group.userData.animate = ((elapsed, dt, speed) => {
    const rate = 0.4 + speed * 0.7;
    diamond.rotation.y += dt * rate * 0.9;
    diamondWire.rotation.y -= dt * rate * 0.6;
    ringX.rotation.z += dt * rate * 0.7;
    ringY.rotation.x -= dt * rate * 0.55;
    ringZ.rotation.y += dt * rate * 0.4;
    facets.rotation.y += dt * rate * 0.65;
    coreGem.scale.setScalar(1 + Math.sin(elapsed * 3) * 0.15);
  }) as StudioAnimateFn;

  return group;
}

export { createDiamondPrism as createFuturisticCore };
