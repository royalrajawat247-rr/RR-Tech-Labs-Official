import * as THREE from 'three';
import type { SmoothnessSceneId } from '../utils/projectEstimator';
import {
  createBrushedPbr1024,
  createCarbonFiberPbr1024,
  createChronographDial1024,
  createGrilleMesh1024,
  createNfcCard1024,
  createPerforatedLeatherPbr1024,
  createSmartphoneLockscreen1024x2048,
} from './proPbrTextures';
import { buildCommercialProductExtra } from './commercialProductsExtra';

export type SmoothnessAnimateFn = (elapsed: number, dt: number, speed: number) => void;

export function makeRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const cr = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
  s.moveTo(x + cr, y);
  s.lineTo(x + w - cr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + cr);
  s.lineTo(x + w, y + h - cr);
  s.quadraticCurveTo(x + w, y + h, x + w - cr, y + h);
  s.lineTo(x + cr, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - cr);
  s.lineTo(x, y + cr);
  s.quadraticCurveTo(x, y, x + cr, y);
  return s;
}

/** Shifts root vertically so its exact world bounding-box bottom rests flush at y = 0. */
export function groundGroupToZero(root: THREE.Group): void {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  if (Number.isFinite(box.min.y)) {
    root.position.y -= box.min.y;
  }
  root.updateMatrixWorld(true);
}

function enableShadows(root: THREE.Object3D): void {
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

function createSpinnerSpiralTexture(anisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Smooth dark brushed titanium base (UV x wraps around circumference, y runs base→tip)
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#334155');
    g.addColorStop(0.65, '#475569');
    g.addColorStop(1, '#94a3b8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    // Crisp white/cyan aviation spinner diagonal spiral bands wrapping 360°
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 44;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.moveTo(k * 512, 480);
      ctx.lineTo(k * 512 + 512, 40);
      ctx.stroke();
    }
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.lineTo(512, 44);
    ctx.stroke();
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(0, 0, 512, 18);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = Math.max(1, anisotropy);
  tex.needsUpdate = true;
  return tex;
}

/**
 * 1. Cyan Jet Turbine — 24 twisted beveled titanium blades, carbon-fiber bypass barrel,
 * sapphire glass cutaway housing, glowing cyan inner ring, spiral spinner & machined cradle.
 */
function buildCyanJetTurbine(isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const brushedTi = createBrushedPbr1024(maxAnisotropy, '#b8c4d0', 2, 2, 11);
  const darkMetal = createBrushedPbr1024(maxAnisotropy, '#1e2530', 2, 1, 19);
  const carbon = createCarbonFiberPbr1024(maxAnisotropy, 4, 2);
  const spiralTex = createSpinnerSpiralTexture(maxAnisotropy);

  const tiMat = new THREE.MeshPhysicalMaterial({
    map: brushedTi.map,
    normalMap: brushedTi.normalMap,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughnessMap: brushedTi.roughnessMap,
    metalnessMap: brushedTi.metalnessMap,
    metalness: 0.96,
    roughness: 0.24,
    clearcoat: 0.18,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.15,
  });

  const bladeMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    normalMap: brushedTi.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: brushedTi.roughnessMap,
    metalness: 0.96,
    roughness: 0.2,
    clearcoat: 0.35,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.25,
  });

  const carbonMat = new THREE.MeshPhysicalMaterial({
    color: 0x334155,
    map: carbon.map,
    normalMap: carbon.normalMap,
    normalScale: new THREE.Vector2(0.22, 0.22),
    roughnessMap: carbon.roughnessMap,
    metalness: 0.35,
    roughness: 0.42,
    clearcoat: 0.45,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.9,
  });

  const cradleMat = new THREE.MeshStandardMaterial({
    map: darkMetal.map,
    normalMap: darkMetal.normalMap,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughnessMap: darkMetal.roughnessMap,
    metalnessMap: darkMetal.metalnessMap,
    metalness: 0.88,
    roughness: 0.34,
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.55,
    metalness: 0.2,
    roughness: 0.18,
  });

  const sapphireMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    metalness: 0.04,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.9,
    transparent: true,
    opacity: isSoftwareGl ? 0.26 : 1,
    ior: 1.52,
    thickness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    attenuationColor: new THREE.Color(0x38bdf8),
    attenuationDistance: 2.5,
    envMapIntensity: 1.35,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // Grounded twin-cradle display plinth
  const plinth = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(1.52, 1.36, 0.12), {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    }),
    cradleMat
  );
  plinth.rotation.x = Math.PI / 2;
  plinth.position.y = 0.12;
  root.add(plinth);

  const standTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.016, 1.18),
    cyanGlowMat
  );
  standTrim.position.y = 0.135;
  root.add(standTrim);

  // Twin contoured cradle saddles supporting the barrel at y = 0.98
  const engineY = 0.98;
  for (const sz of [-0.36, 0.34]) {
    const saddleShape = new THREE.Shape();
    saddleShape.moveTo(-0.52, 0);
    saddleShape.lineTo(0.52, 0);
    saddleShape.lineTo(0.58, 0.42);
    saddleShape.absarc(0, 0.86, 0.72, -0.58, -Math.PI + 0.58, true);
    saddleShape.closePath();
    const saddle = new THREE.Mesh(
      new THREE.ExtrudeGeometry(saddleShape, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.016,
        bevelSize: 0.016,
        bevelSegments: 2,
      }),
      tiMat
    );
    saddle.position.set(0, 0.12, sz - 0.045);
    root.add(saddle);
  }

  const engine = new THREE.Group();
  engine.position.set(0, engineY, 0);
  root.add(engine);

  // Double-walled carbon-fiber bypass barrel (split front + rear so sapphire window glows in the center)
  const makeCowlingLathe = (pts: [number, number][], segs = 64) => {
    const geo = new THREE.LatheGeometry(
      pts.map(([r, y]) => new THREE.Vector2(r, y)),
      segs
    );
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  // Front carbon intake barrel
  const frontCowl = new THREE.Mesh(
    makeCowlingLathe([
      [0.64, 0.62],
      [0.66, 0.56],
      [0.68, 0.24],
      [0.74, 0.16],
      [0.77, 0.28],
      [0.73, 0.56],
      [0.68, 0.64],
      [0.64, 0.62],
    ]),
    carbonMat
  );
  engine.add(frontCowl);

  // Polished titanium intake lip ring + glowing cyan inner intake halo
  const lipGeo = makeCowlingLathe([
    [0.635, 0.63],
    [0.665, 0.675],
    [0.705, 0.665],
    [0.725, 0.6],
    [0.675, 0.62],
    [0.635, 0.63],
  ]);
  engine.add(new THREE.Mesh(lipGeo, tiMat));
  const intakeCyanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.642, 0.018, 16, 64),
    cyanGlowMat
  );
  intakeCyanRing.position.z = 0.64;
  engine.add(intakeCyanRing);

  // Rear carbon bypass duct + tapered exhaust cone
  const rearCowl = new THREE.Mesh(
    makeCowlingLathe([
      [0.64, -0.22],
      [0.57, -0.68],
      [0.63, -0.7],
      [0.71, -0.44],
      [0.74, -0.2],
      [0.66, -0.18],
      [0.64, -0.22],
    ]),
    carbonMat
  );
  engine.add(rearCowl);

  // Heat-blued exhaust nozzle ring
  const nozzleMat = new THREE.MeshPhysicalMaterial({
    color: 0x607089,
    metalness: 0.96,
    roughness: 0.24,
    iridescence: 0.85,
    iridescenceIOR: 1.45,
    clearcoat: 0.4,
    envMapIntensity: 1.2,
  });
  const exhaustRing = new THREE.Mesh(
    makeCowlingLathe([
      [0.56, -0.68],
      [0.49, -0.9],
      [0.525, -0.91],
      [0.605, -0.68],
      [0.56, -0.68],
    ]),
    nozzleMat
  );
  engine.add(exhaustRing);

  // Center core exhaust plug cone
  const tailCone = new THREE.Mesh(
    makeCowlingLathe([
      [0.01, -1.08],
      [0.2, -0.78],
      [0.28, -0.52],
      [0.28, -0.28],
    ]),
    nozzleMat
  );
  engine.add(tailCone);

  // Outer flange bolts framing the sapphire cutaway window
  const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.03, 6);
  boltGeo.rotateZ(Math.PI / 2);
  const boltInst = new THREE.InstancedMesh(boltGeo, tiMat, 32);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    for (let k = 0; k < 2; k++) {
      const z = k === 0 ? 0.16 : -0.2;
      dummy.position.set(Math.cos(a) * 0.745, Math.sin(a) * 0.745, z);
      dummy.rotation.set(0, 0, a);
      dummy.updateMatrix();
      boltInst.setMatrixAt(i * 2 + k, dummy.matrix);
    }
  }
  boltInst.instanceMatrix.needsUpdate = true;
  engine.add(boltInst);

  // Glowing cyan inner compressor rings (front & rear rims of cutaway chamber)
  const innerCyanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.625, 0.022, 18, 64),
    cyanGlowMat
  );
  innerCyanRing.position.z = 0.12;
  engine.add(innerCyanRing);

  const rearCyanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.605, 0.018, 16, 64),
    cyanGlowMat
  );
  rearCyanRing.position.z = -0.18;
  engine.add(rearCyanRing);

  // 16 fixed stator guide vanes behind main rotor
  const statorShape = new THREE.Shape();
  statorShape.moveTo(0, -0.028);
  statorShape.lineTo(0.36, -0.018);
  statorShape.lineTo(0.36, 0.018);
  statorShape.lineTo(0, 0.028);
  statorShape.closePath();
  const statorGeo = new THREE.ExtrudeGeometry(statorShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  statorGeo.center();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const vPivot = new THREE.Group();
    vPivot.rotation.z = a;
    const vane = new THREE.Mesh(statorGeo, cradleMat);
    vane.position.set(0.45, 0, -0.06);
    vane.rotation.x = -0.35;
    vPivot.add(vane);
    engine.add(vPivot);
  }

  // Spinning rotor assembly: hub + spiral spinner cone + 24 twisted beveled titanium blades
  const rotor = new THREE.Group();
  rotor.position.z = 0.28;
  engine.add(rotor);

  const hubBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.26, 0.56, 48).rotateX(Math.PI / 2),
    cradleMat
  );
  hubBarrel.position.z = -0.14;
  rotor.add(hubBarrel);

  // Machined spinner cone with outward normals & crisp aviation spiral + cyan tip ring
  const spinnerMat = new THREE.MeshPhysicalMaterial({
    map: spiralTex,
    metalness: 0.35,
    roughness: 0.28,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
  });
  const spinner = new THREE.Mesh(
    makeCowlingLathe([
      [0.225, 0.0],
      [0.2, 0.1],
      [0.145, 0.24],
      [0.075, 0.36],
      [0.008, 0.44],
    ]),
    spinnerMat
  );
  spinner.position.z = 0.06;
  rotor.add(spinner);

  // Tip collar ring between spinner & blades
  const spinnerCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.015, 16, 48),
    tiMat
  );
  spinnerCollar.position.z = 0.06;
  rotor.add(spinnerCollar);

  // 24 twisted beveled titanium fan blades (curved airfoil profile extruded & pitched)
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, -0.048);
  bladeShape.quadraticCurveTo(0.22, -0.062, 0.415, -0.055);
  bladeShape.quadraticCurveTo(0.435, 0.0, 0.415, 0.055);
  bladeShape.quadraticCurveTo(0.22, 0.042, 0, 0.048);
  bladeShape.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  // Slight geometric twist along span (x) so each blade looks authentically sculpted
  const bPos = bladeGeo.attributes.position;
  for (let i = 0; i < bPos.count; i++) {
    const x = bPos.getX(i);
    const y = bPos.getY(i);
    const z = bPos.getZ(i) - 0.009;
    const twist = (x / 0.43) * 0.48 + 0.32;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);
    bPos.setY(i, y * cosT - z * sinT);
    bPos.setZ(i, y * sinT + z * cosT);
  }
  bladeGeo.computeVertexNormals();

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const bPivot = new THREE.Group();
    bPivot.rotation.z = a;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(0.2, 0, 0.02);
    bPivot.add(blade);
    rotor.add(bPivot);
  }

  // Secondary compressor spool spinning inside the sapphire window
  const innerSpool = new THREE.Group();
  innerSpool.position.z = -0.02;
  engine.add(innerSpool);
  const spoolBladeGeo = new THREE.BoxGeometry(0.32, 0.012, 0.14);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const p = new THREE.Group();
    p.rotation.z = a;
    const sb = new THREE.Mesh(spoolBladeGeo, tiMat);
    sb.position.set(0.4, 0, 0);
    sb.rotation.x = 0.55;
    p.add(sb);
    innerSpool.add(p);
  }

  // Outer sapphire glass cutaway cylinder housing
  const glassWindow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.735, 0.735, 0.38, 64, 1, true).rotateX(Math.PI / 2),
    sapphireMat
  );
  glassWindow.position.z = -0.02;
  glassWindow.renderOrder = 3;
  engine.add(glassWindow);

  // Subtle top axial suspension bars framing the glass window
  for (const ang of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.42), tiMat);
    strut.position.set(Math.cos(ang) * 0.74, Math.sin(ang) * 0.74, -0.02);
    strut.rotation.z = ang;
    engine.add(strut);
  }

  enableShadows(root);
  groundGroupToZero(root);

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    rotor.rotation.z -= dt * (1.8 + speed * 1.45);
    innerSpool.rotation.z += dt * (2.6 + speed * 1.9);
    cyanGlowMat.emissiveIntensity = 1.35 + Math.sin(elapsed * 2.8) * 0.25;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 2. Titanium Flagship Smartphone — CNC-beveled titanium rails, recessed triple optical lenses
 * with metal rings, side buttons, sharp 1024×2048 lockscreen UI under clearcoat glass.
 */
function buildTitaniumSmartphone(isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const tiPbr = createBrushedPbr1024(maxAnisotropy, '#9aa4b2', 2, 2, 23);
  const darkPbr = createBrushedPbr1024(maxAnisotropy, '#202631', 2, 2, 31);
  const lockscreen = createSmartphoneLockscreen1024x2048(maxAnisotropy);

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    map: tiPbr.map,
    normalMap: tiPbr.normalMap,
    normalScale: new THREE.Vector2(0.32, 0.32),
    roughnessMap: tiPbr.roughnessMap,
    metalnessMap: tiPbr.metalnessMap,
    metalness: 0.94,
    roughness: 0.26,
    clearcoat: 0.2,
    envMapIntensity: 1.2,
  });

  const backGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b4454,
    metalness: 0.38,
    roughness: 0.36,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.0,
  });

  const dockMat = new THREE.MeshStandardMaterial({
    map: darkPbr.map,
    normalMap: darkPbr.normalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughnessMap: darkPbr.roughnessMap,
    metalnessMap: darkPbr.metalnessMap,
    metalness: 0.86,
    roughness: 0.35,
  });

  // Grounded CNC dock stand
  const dockBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.74, 0.085, 64),
    dockMat
  );
  dockBase.position.y = 0.0425;
  root.add(dockBase);

  const dockRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.012, 16, 64).rotateX(Math.PI / 2),
    titaniumMat
  );
  dockRing.position.y = 0.085;
  root.add(dockRing);

  const backRest = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(0.64, 0.56, 0.08), {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    }),
    dockMat
  );
  backRest.position.set(0, 0.34, -0.14);
  backRest.rotation.x = -0.2;
  root.add(backRest);

  const frontLip = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(0.76, 0.06, 0.025), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    }),
    titaniumMat
  );
  frontLip.position.set(0, 0.1, 0.1);
  root.add(frontLip);

  // Smartphone chassis tilted back slightly for hero readability
  const phone = new THREE.Group();
  phone.position.set(0, 0.99, 0.0);
  phone.rotation.x = -0.16;
  root.add(phone);

  const pw = 0.86;
  const ph = 1.76;
  const pd = 0.092;

  const railGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(pw, ph, 0.14), {
    depth: pd,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.015,
    bevelSegments: 4,
    curveSegments: 24,
  });
  railGeo.center();
  phone.add(new THREE.Mesh(railGeo, titaniumMat));

  // Rear frosted glass plate
  const backPlateGeo = new THREE.ExtrudeGeometry(
    makeRoundedRectShape(pw - 0.032, ph - 0.032, 0.125),
    { depth: 0.01, bevelEnabled: false, curveSegments: 20 }
  );
  backPlateGeo.center();
  const backPlate = new THREE.Mesh(backPlateGeo, backGlassMat);
  backPlate.position.z = -pd / 2 - 0.013;
  phone.add(backPlate);

  // Rear camera plateau (squircle raised titanium glass island)
  const plateauGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(0.41, 0.43, 0.095), {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 3,
    curveSegments: 18,
  });
  plateauGeo.center();
  const plateau = new THREE.Mesh(plateauGeo, backGlassMat);
  plateau.position.set(-0.16, 0.59, -pd / 2 - 0.032);
  phone.add(plateau);

  // 3 recessed triple optical glass lenses with machined titanium rings
  const lensPositions: [number, number][] = [
    [-0.255, 0.695],
    [-0.255, 0.485],
    [-0.065, 0.59],
  ];
  const lensGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0e2a4a,
    metalness: 0.15,
    roughness: 0.03,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 0.95,
    iridescenceIOR: 1.48,
    envMapIntensity: 1.5,
  });
  const blackWellMat = new THREE.MeshStandardMaterial({
    color: 0x05070b,
    metalness: 0.4,
    roughness: 0.45,
  });

  for (const [lx, ly] of lensPositions) {
    const outerRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.092, 0.036, 48).rotateX(Math.PI / 2),
      titaniumMat
    );
    outerRing.position.set(lx, ly, -pd / 2 - 0.056);
    phone.add(outerRing);

    const innerWell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.038, 48).rotateX(Math.PI / 2),
      blackWellMat
    );
    innerWell.position.set(lx, ly, -pd / 2 - 0.057);
    phone.add(innerWell);

    const iris = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.034, 0.04, 32).rotateX(Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.8, roughness: 0.15 })
    );
    iris.position.set(lx, ly, -pd / 2 - 0.058);
    phone.add(iris);

    const opticDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.34),
      lensGlassMat
    );
    opticDome.rotation.x = -Math.PI / 2;
    opticDome.position.set(lx, ly, -pd / 2 - 0.022);
    phone.add(opticDome);
  }

  // Dual-tone flash + LiDAR sensor dots
  const flash = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.012, 32).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0.18, roughness: 0.2 })
  );
  flash.position.set(-0.065, 0.725, -pd / 2 - 0.052);
  phone.add(flash);

  const lidar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.012, 32).rotateX(Math.PI / 2),
    blackWellMat
  );
  lidar.position.set(-0.065, 0.455, -pd / 2 - 0.052);
  phone.add(lidar);

  // Subtle RR emblem ring on rear backplate
  const emblem = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.008, 12, 48),
    titaniumMat
  );
  emblem.position.set(0, -0.02, -pd / 2 - 0.02);
  phone.add(emblem);

  // Side CNC buttons (left: action + vol up + vol down; right: power)
  const addButton = (x: number, y: number, h: number) => {
    const btn = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, h, 0.032),
      titaniumMat
    );
    btn.position.set(x, y, 0);
    phone.add(btn);
  };
  addButton(-pw / 2 - 0.016, 0.46, 0.085); // Action button
  addButton(-pw / 2 - 0.016, 0.24, 0.145); // Volume Up
  addButton(-pw / 2 - 0.016, 0.05, 0.145); // Volume Down
  addButton(pw / 2 + 0.016, 0.19, 0.23); // Power button

  // Front black OLED bezel frame
  const bezelGeo = new THREE.ExtrudeGeometry(
    makeRoundedRectShape(pw - 0.024, ph - 0.024, 0.128),
    { depth: 0.008, bevelEnabled: false, curveSegments: 22 }
  );
  bezelGeo.center();
  const bezel = new THREE.Mesh(bezelGeo, blackWellMat);
  bezel.position.z = pd / 2 + 0.012;
  phone.add(bezel);

  // High-DPI 1024×2048 lockscreen display
  const screenMat = new THREE.MeshStandardMaterial({
    map: lockscreen,
    emissive: 0xffffff,
    emissiveMap: lockscreen,
    emissiveIntensity: 0.36,
    roughness: 0.2,
    metalness: 0.05,
  });
  const screenW = pw - 0.072;
  const screenH = ph - 0.072;
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), screenMat);
  screenMesh.position.z = pd / 2 + 0.021;
  phone.add(screenMesh);

  // Clearcoat protective front sapphire glass sheet
  const frontGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(screenW + 0.02, screenH + 0.02),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: isSoftwareGl ? 0.1 : 0.08,
      roughness: 0.04,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      depthWrite: false,
    })
  );
  frontGlass.position.z = pd / 2 + 0.024;
  frontGlass.renderOrder = 2;
  phone.add(frontGlass);

  // Bottom USB-C port recess
  const usbPort = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.032), blackWellMat);
  usbPort.position.set(0, -ph / 2 - 0.016, 0);
  phone.add(usbPort);

  enableShadows(root);
  groundGroupToZero(root);

  root.userData.animate = ((elapsed: number) => {
    screenMat.emissiveIntensity = 0.34 + Math.sin(elapsed * 1.4) * 0.05;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 3. Mechanical Chronograph Watch — Fluted steel bezel, curved lugs, multi-link bracelet,
 * 1024×1024 sunburst dial with tachymeter ticks & 3 subdials, live device clock hands (`new Date()`)
 * under domed sapphire crystal.
 */
function buildLuxuryChronograph(isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const steelPbr = createBrushedPbr1024(maxAnisotropy, '#cbd5e1', 2, 2, 41);
  const goldPbr = createBrushedPbr1024(maxAnisotropy, '#e4ba52', 2, 2, 53);
  const dialTex = createChronographDial1024(maxAnisotropy);

  const steelMat = new THREE.MeshPhysicalMaterial({
    map: steelPbr.map,
    normalMap: steelPbr.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: steelPbr.roughnessMap,
    metalnessMap: steelPbr.metalnessMap,
    metalness: 0.96,
    roughness: 0.22,
    clearcoat: 0.25,
    envMapIntensity: 1.25,
  });

  const goldMat = new THREE.MeshPhysicalMaterial({
    map: goldPbr.map,
    normalMap: goldPbr.normalMap,
    normalScale: new THREE.Vector2(0.25, 0.25),
    roughnessMap: goldPbr.roughnessMap,
    metalnessMap: goldPbr.metalnessMap,
    metalness: 0.96,
    roughness: 0.18,
    clearcoat: 0.32,
    envMapIntensity: 1.35,
  });

  const cushionMat = new THREE.MeshStandardMaterial({
    color: 0x161820,
    roughness: 0.88,
    metalness: 0.04,
  });

  const domeGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    metalness: 0.02,
    roughness: 0.04,
    transmission: isSoftwareGl ? 0 : 0.92,
    transparent: true,
    opacity: isSoftwareGl ? 0.18 : 1,
    ior: 1.77, // real sapphire index
    thickness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.4,
    depthWrite: false,
  });

  // Grounded brushed stand base
  const base = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(1.16, 1.02, 0.12), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 3,
    }),
    cushionMat
  );
  base.rotation.x = Math.PI / 2;
  base.position.y = 0.095;
  root.add(base);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.08, 0.56, 32),
    steelMat
  );
  neck.position.set(0, 0.37, -0.1);
  root.add(neck);

  // Horizontal cylindrical watch cushion holding bracelet loop
  const watchAssembly = new THREE.Group();
  watchAssembly.position.set(0, 0.98, 0.02);
  watchAssembly.rotation.x = -0.14;
  root.add(watchAssembly);

  const cushion = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 0.56, 48).rotateZ(Math.PI / 2),
    cushionMat
  );
  cushion.scale.set(1, 0.98, 1.12);
  cushion.position.set(0, -0.02, -0.34);
  watchAssembly.add(cushion);

  // Multi-link two-tone steel + gold bracelet wrapping cleanly around cushion
  const linkCount = 22;
  for (let i = 0; i < linkCount; i++) {
    const t = i / linkCount;
    const angle = Math.PI * 0.24 + t * (Math.PI * 1.52);
    const rx = 0.54;
    const ry = 0.49;
    const lx = 0;
    const ly = -0.02 + Math.sin(angle) * ry;
    const lz = -0.34 - Math.cos(angle) * rx;

    const linkGroup = new THREE.Group();
    linkGroup.position.set(lx, ly, lz);
    linkGroup.rotation.x = -angle;

    const outerL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.125), steelMat);
    outerL.position.x = -0.135;
    const outerR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.125), steelMat);
    outerR.position.x = 0.135;
    const centerGold = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.128), goldMat);
    linkGroup.add(outerL, outerR, centerGold);
    watchAssembly.add(linkGroup);
  }

  // Watch case positioned prominently on front of cushion facing viewer
  const watchCase = new THREE.Group();
  watchCase.position.set(0, 0.0, 0.24);
  watchAssembly.add(watchCase);

  const caseLathe = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, -0.14),
      new THREE.Vector2(0.46, -0.14),
      new THREE.Vector2(0.55, -0.08),
      new THREE.Vector2(0.57, 0.04),
      new THREE.Vector2(0.54, 0.11),
      new THREE.Vector2(0.46, 0.12),
      new THREE.Vector2(0.46, 0.04),
    ],
    64
  );
  caseLathe.rotateX(Math.PI / 2);
  watchCase.add(new THREE.Mesh(caseLathe, steelMat));

  // Sculpted curved lugs (4 corners)
  const lugGeo = new THREE.ExtrudeGeometry(
    makeRoundedRectShape(0.12, 0.28, 0.03),
    { depth: 0.14, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 3 }
  );
  lugGeo.center();
  for (const [lx, ly, tilt] of [
    [-0.25, 0.56, 0.26],
    [0.25, 0.56, 0.26],
    [-0.25, -0.56, -0.26],
    [0.25, -0.56, -0.26],
  ]) {
    const lug = new THREE.Mesh(lugGeo, steelMat);
    lug.position.set(lx, ly, -0.03);
    lug.rotation.x = tilt;
    watchCase.add(lug);
  }

  // Fluted bezel (60 crisp machined flutes around gold ring)
  const bezelBase = new THREE.Mesh(
    new THREE.TorusGeometry(0.495, 0.048, 24, 64),
    goldMat
  );
  bezelBase.position.z = 0.095;
  watchCase.add(bezelBase);

  const fluteGeo = new THREE.BoxGeometry(0.024, 0.095, 0.038);
  const flutes = new THREE.InstancedMesh(fluteGeo, goldMat, 48);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.502, Math.sin(a) * 0.502, 0.122);
    dummy.rotation.set(0, 0, a - Math.PI / 2);
    dummy.updateMatrix();
    flutes.setMatrixAt(i, dummy.matrix);
  }
  flutes.instanceMatrix.needsUpdate = true;
  watchCase.add(flutes);

  // Winding crown + dual chronograph pushers on right edge
  const crown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.11, 24).rotateZ(Math.PI / 2),
    goldMat
  );
  crown.position.set(0.61, 0, 0.01);
  watchCase.add(crown);

  for (const py of [0.27, -0.27]) {
    const pusher = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.12, 24).rotateZ(Math.PI / 2),
      steelMat
    );
    pusher.position.set(0.57, py, 0.01);
    pusher.rotation.z = py > 0 ? 0.35 : -0.35;
    watchCase.add(pusher);
  }

  // Sunburst 1024×1024 chronograph dial
  const dial = new THREE.Mesh(
    new THREE.CircleGeometry(0.465, 64),
    new THREE.MeshStandardMaterial({
      map: dialTex,
      metalness: 0.48,
      roughness: 0.28,
    })
  );
  dial.position.z = 0.068;
  watchCase.add(dial);

  // 12 raised applied gold baton indices for crisp physical depth
  const batonGeo = new THREE.BoxGeometry(0.022, 0.068, 0.018);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const baton = new THREE.Mesh(batonGeo, goldMat);
    baton.position.set(Math.sin(a) * 0.37, Math.cos(a) * 0.37, 0.08);
    baton.rotation.z = -a;
    if (i === 0) baton.scale.set(1.5, 1.15, 1.1);
    watchCase.add(baton);
  }

  // Live device clock hands synced to new Date()
  const hourPivot = new THREE.Group();
  hourPivot.position.z = 0.092;
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.24, 0.01), goldMat);
  hourHand.position.y = 0.1;
  hourPivot.add(hourHand);

  const minPivot = new THREE.Group();
  minPivot.position.z = 0.104;
  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.34, 0.01), goldMat);
  minHand.position.y = 0.145;
  minPivot.add(minHand);

  const secPivot = new THREE.Group();
  secPivot.position.z = 0.116;
  const secMat = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.4, roughness: 0.2 });
  const secHand = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.42, 0.008), secMat);
  secHand.position.y = 0.15;
  const secTail = new THREE.Mesh(new THREE.CircleGeometry(0.024, 24), secMat);
  secTail.position.set(0, -0.085, 0);
  secPivot.add(secHand, secTail);

  const centerPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.038, 24).rotateX(Math.PI / 2),
    goldMat
  );
  centerPin.position.z = 0.11;
  watchCase.add(hourPivot, minPivot, secPivot, centerPin);

  const syncHands = () => {
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;
    secPivot.rotation.z = -(s / 60) * Math.PI * 2;
    minPivot.rotation.z = -(m / 60) * Math.PI * 2;
    hourPivot.rotation.z = -(h / 12) * Math.PI * 2;
  };
  syncHands();

  // Domed sapphire crystal above hands
  const crystalDome = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.001, 0.068),
        new THREE.Vector2(0.18, 0.062),
        new THREE.Vector2(0.36, 0.04),
        new THREE.Vector2(0.468, 0.0),
      ],
      64
    ).rotateX(Math.PI / 2),
    domeGlassMat
  );
  crystalDome.position.z = 0.115;
  crystalDome.renderOrder = 3;
  watchCase.add(crystalDome);

  enableShadows(root);
  groundGroupToZero(root);

  root.userData.animate = (() => {
    syncHands();
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 4. Studio Planar Headphones — Spring-steel arched headband with stitched perforated leather
 * cushion, CNC aluminum yokes, beveled earcups with metallic honeycomb grille mesh, plush torus pads.
 */
function buildStudioHeadphones(_isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const brushedAlu = createBrushedPbr1024(maxAnisotropy, '#b6c0cc', 2, 2, 61);
  const darkAnodized = createBrushedPbr1024(maxAnisotropy, '#191d26', 2, 2, 67);
  const leather = createPerforatedLeatherPbr1024(maxAnisotropy, '#1b1e26');
  const grille = createGrilleMesh1024(maxAnisotropy);

  const aluMat = new THREE.MeshPhysicalMaterial({
    map: brushedAlu.map,
    normalMap: brushedAlu.normalMap,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughnessMap: brushedAlu.roughnessMap,
    metalnessMap: brushedAlu.metalnessMap,
    metalness: 0.94,
    roughness: 0.25,
    clearcoat: 0.22,
    envMapIntensity: 1.2,
  });

  const shellMat = new THREE.MeshPhysicalMaterial({
    map: darkAnodized.map,
    normalMap: darkAnodized.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: darkAnodized.roughnessMap,
    metalnessMap: darkAnodized.metalnessMap,
    metalness: 0.85,
    roughness: 0.32,
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    map: leather.map,
    normalMap: leather.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: leather.roughnessMap,
    roughness: 0.84,
    metalness: 0.05,
  });

  const grilleMat = new THREE.MeshStandardMaterial({
    map: grille.map,
    normalMap: grille.normalMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughnessMap: grille.roughnessMap,
    metalness: 0.82,
    roughness: 0.38,
  });

  const copperAccentMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.92,
    roughness: 0.24,
  });

  // Grounded brushed aluminum T-stand
  const standBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.66, 0.065, 64),
    shellMat
  );
  standBase.position.y = 0.0325;
  root.add(standBase);

  const standPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.062, 1.56, 32),
    aluMat
  );
  standPost.position.set(0, 0.84, -0.06);
  root.add(standPost);

  const saddleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, 1.57, -0.06),
    new THREE.Vector3(0, 1.63, -0.06),
    new THREE.Vector3(0.22, 1.57, -0.06),
  ]);
  const cradle = new THREE.Mesh(
    new THREE.TubeGeometry(saddleCurve, 24, 0.052, 16, false),
    shellMat
  );
  root.add(cradle);

  // Headphones hanging gracefully on stand
  const hp = new THREE.Group();
  hp.position.set(0, 0.08, 0);
  root.add(hp);

  // Spring-steel arched headband outer strap
  const bandPts = [];
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI * 0.08 + (i / 24) * Math.PI * 0.84;
    bandPts.push(new THREE.Vector3(Math.cos(a) * 0.68, 1.05 + Math.sin(a) * 0.66, 0));
  }
  const bandCurve = new THREE.CatmullRomCurve3(bandPts);
  const outerBand = new THREE.Mesh(
    new THREE.TubeGeometry(bandCurve, 48, 0.046, 16, false),
    aluMat
  );
  outerBand.scale.set(1, 1, 2.5);
  hp.add(outerBand);

  // Stitched perforated leather cushion strap beneath spring-steel arch
  const padPts = [];
  for (let i = 2; i <= 22; i++) {
    const a = Math.PI * 0.08 + (i / 24) * Math.PI * 0.84;
    padPts.push(new THREE.Vector3(Math.cos(a) * 0.6, 1.05 + Math.sin(a) * 0.56, 0));
  }
  const padCurve = new THREE.CatmullRomCurve3(padPts);
  const headCushion = new THREE.Mesh(
    new THREE.TubeGeometry(padCurve, 40, 0.055, 18, false),
    leatherMat
  );
  headCushion.scale.set(1, 1, 2.35);
  hp.add(headCushion);

  // Left & Right earcups, CNC adjustment sliders, dual-arm yokes & honeycomb grilles
  for (const side of [-1, 1]) {
    const cupAssembly = new THREE.Group();
    cupAssembly.position.set(side * 0.66, 1.04, 0);
    hp.add(cupAssembly);

    // Slider block connecting headband end to yoke
    const slider = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.24, 0.14), shellMat);
    slider.position.set(side * 0.0, 0.17, 0);
    cupAssembly.add(slider);

    const sliderPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.16, 20).rotateX(Math.PI / 2),
      copperAccentMat
    );
    sliderPin.position.set(0, 0.06, 0);
    cupAssembly.add(sliderPin);

    // Dual-arm CNC aluminum yoke fork
    const yokePts = [
      new THREE.Vector3(side * 0.02, 0.06, 0.14),
      new THREE.Vector3(side * 0.08, -0.05, 0.3),
      new THREE.Vector3(side * 0.04, -0.34, 0.36),
    ];
    const yokeF = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(yokePts), 24, 0.022, 12, false),
      aluMat
    );
    const yokeB = yokeF.clone();
    yokeB.scale.z = -1;
    cupAssembly.add(yokeF, yokeB);

    // Earcup tilted slightly inward matching real hanging tension
    const cup = new THREE.Group();
    cup.position.set(-side * 0.12, -0.36, 0);
    cup.rotation.z = side * 0.16;
    cupAssembly.add(cup);

    // Outer chamfered aluminum housing barrel
    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.36, 0.22, 48).rotateZ(Math.PI / 2),
      shellMat
    );
    outerBarrel.scale.set(1, 1.15, 1);
    cup.add(outerBarrel);

    // Polished silver trim chamfer ring
    const trimRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.325, 0.018, 16, 56).rotateY(Math.PI / 2),
      aluMat
    );
    trimRing.scale.set(1, 1.15, 1);
    trimRing.position.x = side * 0.105;
    cup.add(trimRing);

    // Copper driver accent visible beneath acoustic honeycomb grille
    const driverAccent = new THREE.Mesh(
      new THREE.CircleGeometry(0.24, 48).rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2),
      copperAccentMat
    );
    driverAccent.scale.set(1, 1.14, 1);
    driverAccent.position.x = side * 0.098;
    cup.add(driverAccent);

    // Metallic honeycomb grille mesh
    const grilleDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.305, 48).rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2),
      grilleMat
    );
    grilleDisc.scale.set(1, 1.14, 1);
    grilleDisc.position.x = side * 0.114;
    cup.add(grilleDisc);

    // Plush perforated leather torus ear pad facing inward
    const earPad = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.095, 24, 48).rotateY(Math.PI / 2),
      leatherMat
    );
    earPad.scale.set(1, 1.16, 1);
    earPad.position.x = -side * 0.15;
    cup.add(earPad);

    // Subtle fabric scrim backing inside earpad
    const scrim = new THREE.Mesh(
      new THREE.CircleGeometry(0.22, 32).rotateY(side > 0 ? -Math.PI / 2 : Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.96 })
    );
    scrim.scale.set(1, 1.14, 1);
    scrim.position.x = -side * 0.115;
    cup.add(scrim);
  }

  // Subtle metallic mini-XLR cable jack on left cup
  const jack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.022, 0.12, 20),
    copperAccentMat
  );
  jack.position.set(-0.62, 0.36, 0.04);
  root.add(jack);

  enableShadows(root);
  groundGroupToZero(root);

  root.userData.animate = (() => {}) as SmoothnessAnimateFn;
  return root;
}

/**
 * 5. CNC Metal NFC Business Card — Beveled matte obsidian anodized card, fine brushed-metal
 * normal map, recessed gold EMV contact chip with real pad lines, crisp engraved "RR TECH LABS".
 */
function buildNfcMetalCard(_isSoftwareGl: boolean, maxAnisotropy: number): THREE.Group {
  const root = new THREE.Group();
  const cardPbr = createNfcCard1024(maxAnisotropy);
  const goldPbr = createBrushedPbr1024(maxAnisotropy, '#e6c567', 2, 2, 73);
  const standPbr = createBrushedPbr1024(maxAnisotropy, '#242b38', 2, 2, 79);

  const standMat = new THREE.MeshStandardMaterial({
    map: standPbr.map,
    normalMap: standPbr.normalMap,
    normalScale: new THREE.Vector2(0.32, 0.32),
    roughnessMap: standPbr.roughnessMap,
    metalnessMap: standPbr.metalnessMap,
    metalness: 0.88,
    roughness: 0.32,
  });

  const goldMat = new THREE.MeshPhysicalMaterial({
    map: goldPbr.map,
    normalMap: goldPbr.normalMap,
    normalScale: new THREE.Vector2(0.24, 0.24),
    roughnessMap: goldPbr.roughnessMap,
    metalnessMap: goldPbr.metalnessMap,
    metalness: 0.98,
    roughness: 0.18,
    clearcoat: 0.35,
    envMapIntensity: 1.4,
  });

  const obsidianEdgeMat = new THREE.MeshPhysicalMaterial({
    color: 0x161a22,
    metalness: 0.9,
    roughness: 0.28,
    clearcoat: 0.3,
  });

  const cardFaceMat = new THREE.MeshPhysicalMaterial({
    map: cardPbr.map,
    normalMap: cardPbr.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughnessMap: cardPbr.roughnessMap,
    metalness: 0.86,
    roughness: 0.34,
    clearcoat: 0.32,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.25,
  });

  // Grounded precision machined stand slab with retention slot
  const baseSlab = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(1.52, 0.72, 0.08), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 3,
    }),
    standMat
  );
  baseSlab.rotation.x = Math.PI / 2;
  baseSlab.position.y = 0.135;
  root.add(baseSlab);

  const goldRail = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.016, 0.025), goldMat);
  goldRail.position.set(0, 0.155, 0.12);
  root.add(goldRail);

  const rearButtress = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.56, 0.065),
    standMat
  );
  rearButtress.position.set(0, 0.4, -0.18);
  rearButtress.rotation.x = -0.22;
  root.add(rearButtress);

  // Beveled matte obsidian CNC metal card (ISO 85.6 × 53.98 proportion)
  const card = new THREE.Group();
  card.position.set(0, 0.72, 0.02);
  card.rotation.x = -0.22;
  root.add(card);

  const cw = 1.84;
  const ch = 1.15;
  const cd = 0.044;

  const coreGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(cw, ch, 0.09), {
    depth: cd,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 24,
  });
  coreGeo.center();
  card.add(new THREE.Mesh(coreGeo, obsidianEdgeMat));

  // Diamond-cut chamfered gold perimeter accent rim
  const rimShape = makeRoundedRectShape(cw + 0.018, ch + 0.018, 0.098);
  const rimHole = new THREE.Path(makeRoundedRectShape(cw - 0.018, ch - 0.018, 0.082).getPoints(32));
  rimShape.holes.push(rimHole);
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, { depth: 0.012, bevelEnabled: false });
  rimGeo.center();
  card.add(new THREE.Mesh(rimGeo, goldMat));

  // Front engraved plate ("RR TECH LABS")
  const faceGeo = new THREE.ShapeGeometry(makeRoundedRectShape(cw - 0.02, ch - 0.02, 0.082), 24);
  // Normalize ShapeGeometry UVs from world bounds to [0, 1]
  const uv = faceGeo.attributes.uv;
  const pos = faceGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(
      i,
      (pos.getX(i) + (cw - 0.02) / 2) / (cw - 0.02),
      (pos.getY(i) + (ch - 0.02) / 2) / (ch - 0.02)
    );
  }
  uv.needsUpdate = true;

  const frontFace = new THREE.Mesh(faceGeo, cardFaceMat);
  frontFace.position.z = cd / 2 + 0.009;
  card.add(frontFace);

  // Rear brushed obsidian face with etched gold NFC coil ring
  const backFace = new THREE.Mesh(
    faceGeo.clone(),
    new THREE.MeshPhysicalMaterial({
      color: 0x151922,
      normalMap: cardPbr.normalMap,
      normalScale: new THREE.Vector2(0.25, 0.25),
      metalness: 0.88,
      roughness: 0.32,
      clearcoat: 0.28,
    })
  );
  backFace.rotation.y = Math.PI;
  backFace.position.z = -cd / 2 - 0.009;
  card.add(backFace);

  for (let i = 0; i < 3; i++) {
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(0.18 + i * 0.08, 0.008, 8, 48),
      goldMat
    );
    coil.position.set(0, 0, -cd / 2 - 0.013);
    card.add(coil);
  }

  // Recessed 24K gold EMV contact chip with machined etched pad lines
  const chip = new THREE.Group();
  chip.position.set(-0.56, 0.22, cd / 2 + 0.012);
  card.add(chip);

  const chipWell = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(0.295, 0.225, 0.036), {
      depth: 0.006,
      bevelEnabled: false,
    }),
    new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.8 })
  );
  chipWell.position.z = -0.002;
  chip.add(chipWell);

  const chipPlate = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(0.27, 0.2, 0.028), {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 2,
    }),
    goldMat
  );
  chipPlate.position.z = 0.002;
  chip.add(chipPlate);

  // Etched dark contact pad divider lines across EMV chip
  const lineMat = new THREE.MeshBasicMaterial({ color: 0x1a1408 });
  for (const x of [-0.055, 0.055]) {
    const vLine = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.195, 0.004), lineMat);
    vLine.position.set(x, 0, 0.012);
    chip.add(vLine);
  }
  for (const y of [-0.036, 0.036]) {
    const hLineL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.006, 0.004), lineMat);
    hLineL.position.set(-0.095, y, 0.012);
    const hLineR = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.006, 0.004), lineMat);
    hLineR.position.set(0.095, y, 0.012);
    chip.add(hLineL, hLineR);
  }

  enableShadows(root);
  groundGroupToZero(root);

  root.userData.animate = ((elapsed: number) => {
    cardFaceMat.clearcoatRoughness = 0.16 + Math.sin(elapsed * 1.8) * 0.06;
  }) as SmoothnessAnimateFn;

  return root;
}

export function buildSmoothnessScene(
  sceneId: SmoothnessSceneId,
  isSoftwareGl: boolean,
  maxAnisotropy = 4
): THREE.Group {
  switch (sceneId) {
    case 'cyan-jet-turbine':
      return buildCyanJetTurbine(isSoftwareGl, maxAnisotropy);
    case 'titanium-smartphone':
      return buildTitaniumSmartphone(isSoftwareGl, maxAnisotropy);
    case 'luxury-chronograph':
      return buildLuxuryChronograph(isSoftwareGl, maxAnisotropy);
    case 'studio-headphones':
      return buildStudioHeadphones(isSoftwareGl, maxAnisotropy);
    case 'nfc-metal-card':
      return buildNfcMetalCard(isSoftwareGl, maxAnisotropy);
    case 'forged-alloy-wheel':
    case 'perfume-gift-box':
    case 'cinema-gimbal-rig':
    case 'cinema-prime-lens':
    case 'radial-aero-engine':
      return buildCommercialProductExtra(sceneId, isSoftwareGl, maxAnisotropy);
    default:
      return buildCyanJetTurbine(isSoftwareGl, maxAnisotropy);
  }
}
