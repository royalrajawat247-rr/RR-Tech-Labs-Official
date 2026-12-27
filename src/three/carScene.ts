import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import {
  getCarCameraPreset,
  getCarPaint,
  resolveLightWellHex,
  type CarCameraPresetId,
  type CarLightWellMode,
  type CarPaintId,
} from '../utils/studioDemos';
import { afterDraw, createStudioRenderer, detectSoftwareGl } from './webglSupport';

export interface CarSceneController {
  setPaint: (paintId: CarPaintId) => void;
  setLightWellMode: (mode: CarLightWellMode) => void;
  setHeadlights: (on: boolean) => void;
  setCameraPreset: (presetId: CarCameraPresetId) => void;
  loadGlbUrl: (url: string) => Promise<{ ok: boolean; error?: string }>;
  clearCustomGlb: () => void;
  dispose: () => void;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _orbitVec = new THREE.Vector3();

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 64, 14, 128, 64, 118);
    grad.addColorStop(0, 'rgba(0,0,0,0.82)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.42)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBackdropTitleTexture(accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    drawBackdropTitle(ctx, accentHex);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawBackdropTitle(ctx: CanvasRenderingContext2D, accentHex: string) {
  ctx.fillStyle = '#05030b';
  ctx.fillRect(0, 0, 1024, 512);

  // Radial showroom halo behind title matching car paint accent
  const glow = ctx.createRadialGradient(512, 270, 40, 512, 270, 440);
  glow.addColorStop(0, accentHex + '66');
  glow.addColorStop(0.45, accentHex + '22');
  glow.addColorStop(1, 'rgba(5,3,11,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle architectural horizontal lines
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(80, 120);
  ctx.lineTo(944, 120);
  ctx.moveTo(80, 410);
  ctx.lineTo(944, 410);
  ctx.stroke();

  // Giant showroom display typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 185px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.11)';
  ctx.fillText('RR GT', 512, 255);

  ctx.font = '700 42px "JetBrains Mono", monospace';
  ctx.fillStyle = accentHex;
  ctx.fillText('911 · HYPERCOUPE SHOWROOM', 512, 360);
}

function buildHexArchGeometry(radius: number, thickness: number, depth: number): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  const angles = [
    Math.PI * 0.06,
    Math.PI * 0.28,
    Math.PI * 0.5,
    Math.PI * 0.72,
    Math.PI * 0.94,
  ];
  const rOut = radius;
  const rIn = radius - thickness;

  // Flat-bottomed angled hypercar tunnel arch (6-sided upper dome)
  outer.moveTo(-rOut * 1.12, 0);
  outer.lineTo(-rOut * 1.04, rOut * 0.52);
  outer.lineTo(-rOut * 0.56, rOut * 0.96);
  outer.lineTo(rOut * 0.56, rOut * 0.96);
  outer.lineTo(rOut * 1.04, rOut * 0.52);
  outer.lineTo(rOut * 1.12, 0);
  outer.lineTo(rIn * 1.12, 0);
  outer.lineTo(rIn * 1.04, rIn * 0.52);
  outer.lineTo(rIn * 0.56, rIn * 0.96);
  outer.lineTo(-rIn * 0.56, rIn * 0.96);
  outer.lineTo(-rIn * 1.04, rIn * 0.52);
  outer.lineTo(-rIn * 1.12, 0);
  outer.closePath();

  // Keep angles referenced so lint stays clean for symmetric arch
  void angles;

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function buildSculptedCoupeBody(): THREE.ExtrudeGeometry {
  // Smooth aerodynamic coupe profile in X (rear -2.35 to front +2.35) / Y (height)
  const s = new THREE.Shape();
  s.moveTo(-2.22, 0.28);
  s.quadraticCurveTo(-2.36, 0.44, -2.34, 0.72);
  s.quadraticCurveTo(-2.28, 0.92, -1.96, 0.96);
  s.bezierCurveTo(-1.55, 1.02, -1.32, 1.06, -1.04, 1.16);
  s.bezierCurveTo(-0.62, 1.32, -0.18, 1.35, 0.22, 1.3);
  s.bezierCurveTo(0.62, 1.22, 0.88, 1.0, 1.15, 0.89);
  s.bezierCurveTo(1.58, 0.82, 1.98, 0.77, 2.26, 0.56);
  s.quadraticCurveTo(2.38, 0.44, 2.34, 0.26);
  s.lineTo(1.76, 0.24);
  // Subtle wheel arch clearance hints
  s.lineTo(-1.76, 0.24);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.08,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.translate(0, 0, -0.86);
  geo.computeVertexNormals();
  return geo;
}

function buildCurvedCanopyGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-1.18, 0.99);
  s.bezierCurveTo(-0.78, 1.26, -0.28, 1.34, 0.18, 1.29);
  s.bezierCurveTo(0.56, 1.24, 0.86, 1.04, 1.08, 0.91);
  s.lineTo(0.84, 0.88);
  s.lineTo(-1.1, 0.94);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.5,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.05,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geo.translate(0, 0, -0.75);
  geo.computeVertexNormals();
  return geo;
}

function buildLuxuryWheel(
  tireMat: THREE.MeshStandardMaterial,
  rimMat: THREE.MeshStandardMaterial,
  brakeMat: THREE.MeshStandardMaterial,
  caliperMat: THREE.MeshStandardMaterial,
  isFront: boolean
): THREE.Group {
  const wheel = new THREE.Group();
  const radius = isFront ? 0.355 : 0.37;
  const width = isFront ? 0.26 : 0.31;

  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 28), tireMat);
  tire.rotation.x = Math.PI / 2;
  tire.castShadow = true;
  tire.receiveShadow = true;
  wheel.add(tire);

  // Outer machined alloy barrel lip
  const rimLip = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.67, 0.025, 10, 28), rimMat);
  rimLip.position.z = width * 0.48;
  wheel.add(rimLip);
  const rimLipBack = rimLip.clone();
  rimLipBack.position.z = -width * 0.48;
  wheel.add(rimLipBack);

  const rimDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.66, radius * 0.66, width - 0.02, 22),
    new THREE.MeshStandardMaterial({ color: 0x0f1014, roughness: 0.55, metalness: 0.6 })
  );
  rimDrum.rotation.x = Math.PI / 2;
  wheel.add(rimDrum);

  // Carbon-ceramic rotor disc
  const rotor = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.5, radius * 0.5, width - 0.09, 20),
    brakeMat
  );
  rotor.rotation.x = Math.PI / 2;
  wheel.add(rotor);

  // 10-spoke split Y machined alloy blades
  const spokeGeo = new THREE.BoxGeometry(0.03, radius * 1.24, 0.035);
  for (let i = 0; i < 5; i++) {
    const spokeA = new THREE.Mesh(spokeGeo, rimMat);
    spokeA.rotation.z = (i * Math.PI) / 2.5 + 0.09;
    spokeA.position.z = width * 0.46;
    wheel.add(spokeA);

    const spokeB = new THREE.Mesh(spokeGeo, rimMat);
    spokeB.rotation.z = (i * Math.PI) / 2.5 - 0.09;
    spokeB.position.z = width * 0.46;
    wheel.add(spokeB);

    const spokeBack = new THREE.Mesh(spokeGeo, rimMat);
    spokeBack.rotation.z = (i * Math.PI) / 2.5;
    spokeBack.position.z = -width * 0.46;
    wheel.add(spokeBack);
  }

  // Center-lock anodized nut
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, width + 0.04, 16), caliperMat);
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);

  // Sculpted painted brake caliper
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.17, 0.09), caliperMat);
  caliper.position.set(isFront ? -0.14 : 0.14, 0.06, width * 0.23);
  wheel.add(caliper);

  wheel.position.y = radius;
  return wheel;
}

function disposeGroup(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => m?.dispose());
    }
  });
}

export function mountCarConfiguratorScene(
  container: HTMLElement,
  initialPaint: CarPaintId,
  initialLightWell: CarLightWellMode,
  initialHeadlights: boolean
): CarSceneController {
  const isSoftwareGl = detectSoftwareGl();
  const width = Math.max(1, container.clientWidth || 800);
  const height = Math.max(1, container.clientHeight || 420);

  const renderer = createStudioRenderer(width, height, isSoftwareGl, false);
  renderer.toneMappingExposure = 1.12;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const bgHex = 0x05030b;
  scene.background = new THREE.Color(bgHex);
  scene.fog = new THREE.FogExp2(bgHex, 0.036);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const startPreset = getCarCameraPreset('three-quarter');
  const camera = new THREE.PerspectiveCamera(39, width / height, 0.1, 90);
  camera.position.set(...startPreset.position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...startPreset.target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.minDistance = 3.2;
  controls.maxDistance = 11.2;
  controls.maxPolarAngle = Math.PI * 0.488;
  controls.minPolarAngle = 0.1;
  controls.update();

  // Showroom Lighting Rig
  const initPaint = getCarPaint(initialPaint);
  const initWell = resolveLightWellHex(initialPaint, initialLightWell);

  const hemi = new THREE.HemisphereLight(0xc4b5fd, 0x090814, 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.55);
  keyLight.position.set(5.5, 9.2, 6.4);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -4.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const accentRimLight = new THREE.DirectionalLight(initPaint.accentGlowHex, 1.9);
  accentRimLight.position.set(-5.6, 3.8, -5.8);
  scene.add(accentRimLight);

  const sideFill = new THREE.DirectionalLight(0x93c5fd, 0.85);
  sideFill.position.set(5.2, 2.4, -3.2);
  scene.add(sideFill);

  // Glossy Reflective Dark Showroom Floor (exact spec: roughness 0.14, metalness 0.65)
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x0a0912,
    roughness: 0.14,
    metalness: 0.65,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);

  // Subtle architectural LED light-arch tunnel receding into depth
  const archFrameMat = new THREE.MeshStandardMaterial({
    color: 0x11101b,
    roughness: 0.45,
    metalness: 0.55,
  });
  const archLedMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initWell.archHex),
    emissive: new THREE.Color(initWell.archHex),
    emissiveIntensity: 2.3,
    roughness: 0.2,
    metalness: 0.1,
  });

  const archOuterGeo = buildHexArchGeometry(5.6, 0.28, 0.34);
  const archLedGeo = buildHexArchGeometry(5.32, 0.055, 0.12);
  const archZPositions = [4.6, 1.2, -2.2, -5.6, -9.0, -12.4];
  archZPositions.forEach((z) => {
    const outer = new THREE.Mesh(archOuterGeo, archFrameMat);
    outer.position.set(0, 0, z);
    scene.add(outer);

    const led = new THREE.Mesh(archLedGeo, archLedMat);
    led.position.set(0, 0, z);
    scene.add(led);
  });

  // Floor longitudinal LED runway strips flanking the car
  [-2.6, 2.6].forEach((x) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, 20), archLedMat);
    strip.position.set(x, 0.008, -3.5);
    scene.add(strip);
  });

  // Showroom Gallery Back Wall with Bold Display Title (RR GT 911) shifting with paint color
  const backdropCanvas = document.createElement('canvas');
  backdropCanvas.width = 1024;
  backdropCanvas.height = 512;
  const backdropCtx = backdropCanvas.getContext('2d');
  if (backdropCtx) {
    drawBackdropTitle(backdropCtx, initPaint.accentGlowHex);
  }
  const backdropTex = new THREE.CanvasTexture(backdropCanvas);
  backdropTex.colorSpace = THREE.SRGBColorSpace;
  const backdropWall = new THREE.Mesh(
    new THREE.PlaneGeometry(14.5, 7.2),
    new THREE.MeshBasicMaterial({ map: backdropTex })
  );
  backdropWall.position.set(0, 3.1, -13.1);
  scene.add(backdropWall);

  // Soft radial contact shadow disc directly beneath the vehicle
  const shadowTex = createContactShadowTexture();
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 5.8),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.01;
  scene.add(contactShadow);

  // -------- Sculpted Procedural Hypercoupe Group --------
  const vehicleAnchor = new THREE.Group();
  const carGroup = new THREE.Group();

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initPaint.hex),
    metalness: initPaint.metalness,
    roughness: initPaint.roughness,
    clearcoat: initPaint.clearcoat,
    clearcoatRoughness: initPaint.clearcoatRoughness,
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x121319,
    roughness: 0.42,
    metalness: 0.35,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x09111f,
    metalness: 0.12,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.88,
  });

  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111216, roughness: 0.9, metalness: 0.04 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xdbe2ec, roughness: 0.16, metalness: 0.92 });
  const brakeMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.35, metalness: 0.82 });
  const caliperMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initPaint.accentGlowHex),
    roughness: 0.26,
    metalness: 0.45,
  });

  const drlMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initWell.drlHex),
    emissive: new THREE.Color(initWell.drlHex),
    emissiveIntensity: 3.1,
    roughness: 0.15,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe0f2fe,
    emissiveIntensity: initialHeadlights ? 3.5 : 0.05,
    roughness: 0.1,
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0xef4444,
    emissiveIntensity: initialHeadlights ? 2.6 : 0.85,
    roughness: 0.14,
  });

  // Main sculpted coupe shell
  const bodyMesh = new THREE.Mesh(buildSculptedCoupeBody(), paintMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  carGroup.add(bodyMesh);

  // Subtle sculpted muscular rear haunches (left & right fenders)
  [-0.84, 0.84].forEach((z) => {
    const rearHaunch = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.32, 18), paintMat);
    rearHaunch.rotation.x = Math.PI / 2;
    rearHaunch.scale.set(1.38, 1, 0.62);
    rearHaunch.position.set(-1.35, 0.56, z);
    rearHaunch.castShadow = true;
    carGroup.add(rearHaunch);

    const frontFender = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.43, 0.28, 18), paintMat);
    frontFender.rotation.x = Math.PI / 2;
    frontFender.scale.set(1.25, 1, 0.58);
    frontFender.position.set(1.4, 0.52, z);
    frontFender.castShadow = true;
    carGroup.add(frontFender);

    // Side aero intake vents behind door
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.12), carbonMat);
    intake.position.set(-0.55, 0.62, z > 0 ? 0.99 : -0.99);
    carGroup.add(intake);

    // Aero side skirts
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.06, 0.18), carbonMat);
    skirt.position.set(0, 0.21, z > 0 ? 0.96 : -0.96);
    carGroup.add(skirt);

    // Sculpted side mirrors
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.15), carbonMat);
    stalk.position.set(0.56, 0.97, z > 0 ? 0.98 : -0.98);
    carGroup.add(stalk);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.085, 0.2), paintMat);
    cap.position.set(0.52, 1.0, z > 0 ? 1.06 : -1.06);
    carGroup.add(cap);
  });

  // Curved optical glass canopy + painted roof spine
  const canopy = new THREE.Mesh(buildCurvedCanopyGeometry(), glassMat);
  canopy.castShadow = true;
  carGroup.add(canopy);

  const roofSpine = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 1.38), paintMat);
  roofSpine.position.set(-0.18, 1.375, 0);
  carGroup.add(roofSpine);

  // Dual Racing Stripes (toggled cleanly by Light-Well / DRL mode)
  const stripeGroup = new THREE.Group();
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.22,
    metalness: 0.35,
  });
  [-0.14, 0.14].forEach((z) => {
    const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.018, 0.15), stripeMat);
    hoodStripe.position.set(1.56, 0.855, z);
    hoodStripe.rotation.z = -0.22;
    stripeGroup.add(hoodStripe);

    const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.018, 0.15), stripeMat);
    roofStripe.position.set(-0.18, 1.408, z);
    stripeGroup.add(roofStripe);

    const deckStripe = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.018, 0.15), stripeMat);
    deckStripe.position.set(-1.58, 1.03, z);
    deckStripe.rotation.z = 0.22;
    stripeGroup.add(deckStripe);
  });
  stripeGroup.visible = initWell.showStripes;
  carGroup.add(stripeGroup);

  // Front aero splitter + lower intake grille
  const frontSplitter = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 2.04), carbonMat);
  frontSplitter.position.set(2.28, 0.2, 0);
  frontSplitter.castShadow = true;
  carGroup.add(frontSplitter);

  const frontGrille = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 1.36), carbonMat);
  frontGrille.position.set(2.38, 0.39, 0);
  carGroup.add(frontGrille);

  // Dual Rear Carbon Diffuser + Vertical Strakes + Quad Exhaust Tips
  const diffuserBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 1.84), carbonMat);
  diffuserBase.position.set(-2.3, 0.29, 0);
  carGroup.add(diffuserBase);

  [-0.7, -0.26, 0, 0.26, 0.7].forEach((z) => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.03), carbonMat);
    fin.position.set(-2.41, 0.26, z);
    carGroup.add(fin);
  });

  [-0.56, -0.4, 0.4, 0.56].forEach((z) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.18, 16), rimMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(-2.44, 0.31, z);
    carGroup.add(pipe);
  });

  // Swan-neck GT Wing
  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 1.98), carbonMat);
  wingBlade.position.set(-2.14, 1.24, 0);
  wingBlade.rotation.z = 0.1;
  wingBlade.castShadow = true;
  carGroup.add(wingBlade);

  [-0.98, 0.98].forEach((z) => {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.03), paintMat);
    endplate.position.set(-2.14, 1.22, z);
    carGroup.add(endplate);
  });

  [-0.56, 0.56].forEach((z) => {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.045), carbonMat);
    strut.position.set(-2.06, 1.07, z);
    strut.rotation.z = -0.28;
    carGroup.add(strut);
  });

  // 4 Luxury Machined Wheels grounded flush on y = 0
  const wheelCoords: [number, number, boolean][] = [
    [1.42, 0.91, true],
    [1.42, -0.91, true],
    [-1.38, 0.93, false],
    [-1.38, -0.93, false],
  ];
  const wellMat = new THREE.MeshStandardMaterial({ color: 0x07080c, roughness: 0.96 });
  wheelCoords.forEach(([x, z, isFront]) => {
    const well = new THREE.Mesh(
      new THREE.CylinderGeometry(isFront ? 0.39 : 0.405, isFront ? 0.39 : 0.405, 0.32, 20),
      wellMat
    );
    well.rotation.x = Math.PI / 2;
    well.position.set(x, isFront ? 0.355 : 0.37, z * 0.92);
    carGroup.add(well);

    const w = buildLuxuryWheel(tireMat, rimMat, brakeMat, caliperMat, isFront);
    w.position.set(x, isFront ? 0.355 : 0.37, z + (z > 0 ? 0.04 : -0.04));
    carGroup.add(w);
  });

  // Glowing Front Signature DRL Blades + Headlights + Additive Beam Cones
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: initialHeadlights ? 0.14 : 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const headSpotLights: THREE.SpotLight[] = [];
  const beamCones: THREE.Mesh[] = [];

  [-0.64, 0.64].forEach((z) => {
    const drlBlade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.036, 0.36), drlMat);
    drlBlade.position.set(2.34, 0.59, z);
    drlBlade.rotation.y = z > 0 ? -0.22 : 0.22;
    carGroup.add(drlBlade);

    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.095, 0.26), headlightMat);
    lamp.position.set(2.31, 0.635, z);
    lamp.rotation.y = z > 0 ? -0.22 : 0.22;
    carGroup.add(lamp);

    const coneGeo = new THREE.ConeGeometry(0.85, 4.2, 18, 1, true);
    coneGeo.rotateZ(Math.PI / 2);
    coneGeo.translate(2.1, 0, 0);
    const cone = new THREE.Mesh(coneGeo, beamMat);
    cone.position.set(2.35, 0.56, z);
    cone.rotation.z = -0.11;
    cone.visible = initialHeadlights;
    carGroup.add(cone);
    beamCones.push(cone);

    const spot = new THREE.SpotLight(0xe0f2fe, initialHeadlights ? 12 : 0, 14, Math.PI / 7, 0.65, 1.6);
    spot.position.set(2.35, 0.62, z);
    spot.target.position.set(8.5, 0, z * 1.15);
    carGroup.add(spot);
    carGroup.add(spot.target);
    headSpotLights.push(spot);
  });

  // Full-width rear LED taillight blade
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.075, 1.78), taillightMat);
  tailBar.position.set(-2.39, 0.84, 0);
  carGroup.add(tailBar);

  // Rotate nose (+X) to face +Z (straight down the showroom tunnel!)
  carGroup.rotation.y = -Math.PI / 2;
  vehicleAnchor.add(carGroup);
  scene.add(vehicleAnchor);

  let customGlbRoot: THREE.Object3D | null = null;
  let glbLoadCounter = 0;

  // Render pacing & camera flight state
  let animatingPreset = false;
  let autoOrbitActive = false;
  let frameId = 0;
  let renderBusy = false;
  let renderDirty = false;
  let disposed = false;
  let lastTime = performance.now();
  const timerState = { id: 0, cancelled: false };

  function requestRender() {
    if (disposed || renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = requestAnimationFrame(() => {
      if (disposed) return;
      renderDirty = false;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (autoOrbitActive && !isSoftwareGl) {
        _orbitVec.copy(camera.position).sub(controls.target);
        _orbitVec.applyAxisAngle(THREE.Object3D.DEFAULT_UP, dt * 0.38);
        camera.position.copy(controls.target).add(_orbitVec);
        renderDirty = true;
      } else if (animatingPreset) {
        const alpha = 1 - Math.exp(-6.2 * Math.max(dt, 0.016));
        camera.position.lerp(_targetPos, alpha);
        controls.target.lerp(_targetLook, alpha);
        if (
          camera.position.distanceTo(_targetPos) < 0.025 &&
          controls.target.distanceTo(_targetLook) < 0.025
        ) {
          camera.position.copy(_targetPos);
          controls.target.copy(_targetLook);
          animatingPreset = false;
        } else {
          renderDirty = true;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const finish = () => {
        renderBusy = false;
        if (renderDirty && !disposed) {
          requestRender();
        }
      };
      if (isSoftwareGl) {
        afterDraw(renderer, finish, timerState);
      } else {
        finish();
      }
    });
  }

  let currentPaintId: CarPaintId = initialPaint;
  let currentLightWell: CarLightWellMode = initialLightWell;

  function syncLightingAndBackdrop() {
    const p = getCarPaint(currentPaintId);
    const well = resolveLightWellHex(currentPaintId, currentLightWell);
    archLedMat.color.set(well.archHex);
    archLedMat.emissive.set(well.archHex);
    drlMat.color.set(well.drlHex);
    drlMat.emissive.set(well.drlHex);
    stripeGroup.visible = well.showStripes;
    accentRimLight.color.set(p.accentGlowHex);
    caliperMat.color.set(p.accentGlowHex);
    if (backdropCtx) {
      drawBackdropTitle(backdropCtx, p.accentGlowHex);
      backdropTex.needsUpdate = true;
    }
  }

  const onControlsStart = () => {
    animatingPreset = false;
    autoOrbitActive = false;
  };
  const onControlsChange = () => {
    requestRender();
  };
  controls.addEventListener('start', onControlsStart);
  controls.addEventListener('change', onControlsChange);

  const resizeObserver = new ResizeObserver(() => {
    if (disposed) return;
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    requestRender();
  });
  resizeObserver.observe(container);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }
  requestRender();

  return {
    setPaint(paintId: CarPaintId) {
      currentPaintId = paintId;
      const p = getCarPaint(paintId);
      paintMat.color.set(p.hex);
      paintMat.metalness = p.metalness;
      paintMat.roughness = p.roughness;
      paintMat.clearcoat = p.clearcoat;
      paintMat.clearcoatRoughness = p.clearcoatRoughness;
      paintMat.needsUpdate = true;
      syncLightingAndBackdrop();
      requestRender();
    },
    setLightWellMode(mode: CarLightWellMode) {
      currentLightWell = mode;
      syncLightingAndBackdrop();
      requestRender();
    },
    setHeadlights(on: boolean) {
      headlightMat.emissiveIntensity = on ? 3.5 : 0.05;
      taillightMat.emissiveIntensity = on ? 2.6 : 0.85;
      beamMat.opacity = on ? 0.14 : 0;
      beamCones.forEach((c) => {
        c.visible = on;
      });
      headSpotLights.forEach((l) => {
        l.intensity = on ? 12 : 0;
      });
      requestRender();
    },
    setCameraPreset(presetId: CarCameraPresetId) {
      const preset = getCarCameraPreset(presetId);
      _targetPos.set(...preset.position);
      _targetLook.set(...preset.target);
      autoOrbitActive = Boolean(preset.autoOrbit) && !isSoftwareGl;
      if (isSoftwareGl) {
        camera.position.copy(_targetPos);
        controls.target.copy(_targetLook);
        animatingPreset = false;
      } else if (autoOrbitActive) {
        camera.position.copy(_targetPos);
        controls.target.copy(_targetLook);
        animatingPreset = false;
        lastTime = performance.now();
      } else {
        animatingPreset = true;
        lastTime = performance.now();
      }
      requestRender();
    },
    async loadGlbUrl(url: string) {
      const trimmed = url.trim();
      if (!trimmed) {
        return { ok: false, error: 'Please enter a valid .glb URL.' };
      }
      const reqId = ++glbLoadCounter;
      const draco = new DRACOLoader();
      draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
      const loader = new GLTFLoader();
      loader.setDRACOLoader(draco);

      return new Promise((resolve) => {
        loader.load(
          trimmed,
          (gltf) => {
            draco.dispose();
            if (disposed || reqId !== glbLoadCounter) {
              disposeGroup(gltf.scene);
              resolve({ ok: false, error: 'Cancelled' });
              return;
            }
            const wrapper = new THREE.Group();
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z, 0.001);
            const scale = 4.2 / maxDim;
            model.scale.setScalar(scale);
            model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
            wrapper.add(model);

            if (customGlbRoot) {
              vehicleAnchor.remove(customGlbRoot);
              disposeGroup(customGlbRoot);
            }
            customGlbRoot = wrapper;
            carGroup.visible = false;
            vehicleAnchor.add(wrapper);
            requestRender();
            resolve({ ok: true });
          },
          undefined,
          () => {
            draco.dispose();
            resolve({
              ok: false,
              error: 'Could not load .glb URL. Showing built-in RR GT coupe.',
            });
          }
        );
      });
    },
    clearCustomGlb() {
      glbLoadCounter++;
      if (customGlbRoot) {
        vehicleAnchor.remove(customGlbRoot);
        disposeGroup(customGlbRoot);
        customGlbRoot = null;
      }
      carGroup.visible = true;
      requestRender();
    },
    dispose() {
      disposed = true;
      timerState.cancelled = true;
      glbLoadCounter++;
      cancelAnimationFrame(frameId);
      clearTimeout(timerState.id);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      disposeGroup(scene);
      archOuterGeo.dispose();
      archLedGeo.dispose();
      shadowTex.dispose();
      backdropTex.dispose();
      envTex.dispose();
      renderer.dispose();
      container.innerHTML = '';
    },
  };
}
