import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  BUS_BERTHS,
  BUS_DIMENSIONS,
  getBusCameraForView,
  type BusViewMode,
} from '../utils/studioDemos';
import { afterDraw, createStudioRenderer, detectSoftwareGl } from './webglSupport';

export interface SleeperBusController {
  setViewMode: (mode: BusViewMode) => void;
  setSelectedBerth: (berthId: string) => void;
  setThemeDark: (isDark: boolean) => void;
  dispose: () => void;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

function createDestinationTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#09070f';
    ctx.fillRect(0, 0, 512, 96);
    ctx.strokeStyle = '#9D4EDD';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 88);
    ctx.fillStyle = '#F59E0B';
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RR ROYAL SLEEPER · AC', 256, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBerthBadgeTexture(code: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#181326';
    ctx.fillRect(0, 0, 128, 64);
    ctx.strokeStyle = '#9D4EDD';
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 122, 58);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 64, 34);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 64, 18, 128, 64, 120);
    grad.addColorStop(0, 'rgba(0,0,0,0.65)');
    grad.addColorStop(0.7, 'rgba(0,0,0,0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildBusWheel(
  tireMat: THREE.MeshStandardMaterial,
  rimMat: THREE.MeshStandardMaterial
): THREE.Group {
  const g = new THREE.Group();
  const radius = 0.46;
  const width = 0.28;
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20), tireMat);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  g.add(tire);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.02, 16), rimMat);
  rim.rotation.z = Math.PI / 2;
  g.add(rim);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, width + 0.05, 10), tireMat);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  g.position.y = radius;
  return g;
}

export function mountSleeperBusScene(
  container: HTMLElement,
  initialView: BusViewMode,
  initialBerthId: string,
  initialDark: boolean,
  onSelectBerth?: (berthId: string) => void
): SleeperBusController {
  const isSoftwareGl = detectSoftwareGl();
  const width = Math.max(1, container.clientWidth || 800);
  const height = Math.max(1, container.clientHeight || 420);

  const renderer = createStudioRenderer(width, height, isSoftwareGl, false);
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const initBg = initialDark ? 0x070511 : 0xeaf0f6;
  scene.background = new THREE.Color(initBg);
  scene.fog = new THREE.FogExp2(initBg, 0.026);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const initCam = getBusCameraForView(initialView, initialBerthId);
  const camera = new THREE.PerspectiveCamera(initialView === 'interior' ? 58 : 40, width / height, 0.1, 100);
  camera.position.set(...initCam.position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...initCam.target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = initialView === 'interior' ? 0.6 : 4.2;
  controls.maxDistance = initialView === 'interior' ? 6.5 : 18.5;
  controls.maxPolarAngle = initialView === 'interior' ? Math.PI * 0.72 : Math.PI * 0.49;
  controls.update();

  // Studio lights
  const hemi = new THREE.HemisphereLight(
    initialDark ? 0xc4b5fd : 0xe0f2fe,
    initialDark ? 0x111827 : 0x94a3b8,
    initialDark ? 0.95 : 1.15
  );
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
  keyLight.position.set(10, 14, 12);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -8;
  keyLight.shadow.camera.right = 8;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -8;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9d4edd, 1.1);
  rimLight.position.set(-9, 6, -10);
  scene.add(rimLight);

  // Interior warm cabin lights along aisle ceiling (3 lightweight unshadowed lights)
  const cabinLights: THREE.PointLight[] = [];
  [-2.6, 0, 2.6].forEach((z) => {
    const pt = new THREE.PointLight(0xf3e8ff, 3.6, 7.5, 1.6);
    pt.position.set(0, BUS_DIMENSIONS.height - 0.16, z);
    scene.add(pt);
    cabinLights.push(pt);
  });

  // Ground asphalt & contact shadow
  const groundMat = new THREE.MeshStandardMaterial({
    color: initialDark ? 0x0b0a14 : 0xd9e1ec,
    roughness: 0.82,
    metalness: 0.08,
  });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(34, 48), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const gridHelper = new THREE.GridHelper(
    28,
    28,
    initialDark ? 0x4c1d95 : 0x94a3b8,
    initialDark ? 0x1e1b2e : 0xcbd5e1
  );
  gridHelper.position.y = 0.006;
  const gridMat = gridHelper.material as THREE.Material;
  gridMat.transparent = true;
  gridMat.opacity = 0.28;
  scene.add(gridHelper);

  const shadowTex = createContactShadowTexture();
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.0, 11.2),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.62,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.012;
  scene.add(shadowPlane);

  // -------- Bus Assembly Group --------
  const busGroup = new THREE.Group();
  const L = BUS_DIMENSIONS.length;
  const W = BUS_DIMENSIONS.width;
  const H = BUS_DIMENSIONS.height;
  const floorY = BUS_DIMENSIONS.floorY;

  const hullMat = new THREE.MeshPhysicalMaterial({
    color: 0x161224,
    metalness: 0.55,
    roughness: 0.28,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0x9d4edd,
    emissive: 0x6b21a8,
    emissiveIntensity: 0.55,
    roughness: 0.3,
    metalness: 0.4,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1f222c, roughness: 0.65, metalness: 0.25 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const wheelTireMat = new THREE.MeshStandardMaterial({ color: 0x131417, roughness: 0.9, metalness: 0.05 });
  const wheelRimMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 });

  // Lower chassis belly skirt (visible both exterior & supports floor)
  const belly = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.56, L - 0.2), hullMat);
  belly.position.y = 0.64;
  belly.castShadow = true;
  belly.receiveShadow = true;
  busGroup.add(belly);

  // Interior Cabin Floor + Center Aisle Carpet
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x1c192b, roughness: 0.85, metalness: 0.05 });
  const cabinFloor = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.08, L - 0.3), floorMat);
  cabinFloor.position.y = floorY;
  cabinFloor.receiveShadow = true;
  busGroup.add(cabinFloor);

  const aisleMat = new THREE.MeshStandardMaterial({ color: 0x2d1f47, roughness: 0.92, metalness: 0.02 });
  const aisleCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(BUS_DIMENSIONS.aisleWidth - 0.06, L - 1.1),
    aisleMat
  );
  aisleCarpet.rotation.x = -Math.PI / 2;
  aisleCarpet.position.set(0, floorY + 0.045, -0.15);
  busGroup.add(aisleCarpet);

  // Neon purple LED aisle guide strips
  const ledStripMat = new THREE.MeshStandardMaterial({
    color: 0xd8b4fe,
    emissive: 0xa855f7,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });
  [-(BUS_DIMENSIONS.aisleWidth / 2 - 0.02), BUS_DIMENSIONS.aisleWidth / 2 - 0.02].forEach((x) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.022, L - 1.2), ledStripMat);
    strip.position.set(x, floorY + 0.05, -0.15);
    busGroup.add(strip);
  });

  // Left & Right side lower walls + window glass + roof ceiling
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x231d36,
    roughness: 0.72,
    metalness: 0.15,
    side: THREE.DoubleSide,
  });

  [-1, 1].forEach((sideSign) => {
    const x = sideSign * (W / 2 - 0.04);
    // Exterior flank lower panel
    const sideLower = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, L - 0.2), hullMat);
    sideLower.position.set(x, floorY + 0.44, 0);
    sideLower.castShadow = true;
    busGroup.add(sideLower);

    // Metallic neon purple racing stripe
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.14, L - 0.4), stripeMat);
    stripe.position.set(x + sideSign * 0.008, floorY + 0.12, 0);
    busGroup.add(stripe);

    // Upper window pillars & panoramic tinted side windows
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.38, L - 0.9), glassMat);
    sideGlass.position.set(x, floorY + 1.56, -0.08);
    sideGlass.renderOrder = 2;
    busGroup.add(sideGlass);

    [-3.7, -1.35, 1.15, 3.65].forEach((z) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.48, 0.18), trimMat);
      pillar.position.set(x, floorY + 1.55, z);
      busGroup.add(pillar);
    });

    // Side roof cant rail
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, L - 0.2), hullMat);
    rail.position.set(x, H + 0.08, 0);
    busGroup.add(rail);

    // Interior side panel liner
    const liner = new THREE.Mesh(new THREE.PlaneGeometry(L - 0.4, 0.9), wallMat);
    liner.rotation.y = sideSign > 0 ? -Math.PI / 2 : Math.PI / 2;
    liner.position.set(x - sideSign * 0.045, floorY + 0.48, 0);
    busGroup.add(liner);
  });

  // Roof deck & interior ceiling LED cove lights
  const roof = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, L - 0.18), hullMat);
  roof.position.y = H + 0.12;
  roof.castShadow = true;
  busGroup.add(roof);

  // Rooftop dual AC pods
  const acMat = new THREE.MeshStandardMaterial({ color: 0x262138, roughness: 0.45, metalness: 0.35 });
  const acPod = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.28, 2.35), acMat);
  acPod.position.set(0, H + 0.34, 0.8);
  acPod.castShadow = true;
  busGroup.add(acPod);

  // Ceiling warm-white LED strips inside cabin
  const coveMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xfde68a,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });
  [-0.36, 0.36].forEach((x) => {
    const cove = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, L - 1.4), coveMat);
    cove.position.set(x, H - 0.01, -0.1);
    busGroup.add(cove);
  });

  // Rear bulkhead wall + taillights
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.38, 0.14), hullMat);
  rearWall.position.set(0, 0.38 + (H - 0.38) / 2, -L / 2 + 0.07);
  busGroup.add(rearWall);

  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0xef4444,
    emissiveIntensity: 2.0,
  });
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(W - 0.35, 0.11, 0.08), tailMat);
  tailBar.position.set(0, 0.92, -L / 2 - 0.01);
  busGroup.add(tailBar);

  // Front fascia group (we hide this when walking inside so camera sees straight down aisle cleanly!)
  const frontFasciaGroup = new THREE.Group();
  const frontLower = new THREE.Mesh(new THREE.BoxGeometry(W, 1.15, 0.22), hullMat);
  frontLower.position.set(0, 0.92, L / 2 - 0.05);
  frontFasciaGroup.add(frontLower);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(W - 0.18, 1.38, 0.08), glassMat);
  windshield.position.set(0, 2.15, L / 2 + 0.01);
  windshield.renderOrder = 2;
  frontFasciaGroup.add(windshield);

  const destTex = createDestinationTexture();
  const destBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.58, 0.28),
    new THREE.MeshBasicMaterial({ map: destTex })
  );
  destBoard.position.set(0, 2.98, L / 2 + 0.07);
  frontFasciaGroup.add(destBoard);

  const headMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe0f2fe,
    emissiveIntensity: 2.4,
  });
  [-0.86, 0.86].forEach((x) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.15, 0.1), headMat);
    lamp.position.set(x, 0.72, L / 2 + 0.06);
    frontFasciaGroup.add(lamp);

    // Side mirrors
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.08), trimMat);
    arm.position.set(x > 0 ? W / 2 + 0.12 : -(W / 2 + 0.12), 2.12, L / 2 - 0.15);
    frontFasciaGroup.add(arm);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.12), trimMat);
    mirror.position.set(x > 0 ? W / 2 + 0.24 : -(W / 2 + 0.24), 1.98, L / 2 - 0.12);
    frontFasciaGroup.add(mirror);
  });
  frontFasciaGroup.visible = initialView === 'exterior';
  busGroup.add(frontFasciaGroup);

  // 6 grounded wheels (2 front steer + 4 rear dual-axle visual)
  const wheelCoords: [number, number][] = [
    [-W / 2 + 0.1, 2.95],
    [W / 2 - 0.1, 2.95],
    [-W / 2 + 0.1, -2.05],
    [W / 2 - 0.1, -2.05],
    [-W / 2 + 0.1, -3.2],
    [W / 2 - 0.1, -3.2],
  ];
  wheelCoords.forEach(([x, z]) => {
    const w = buildBusWheel(wheelTireMat, wheelRimMat);
    w.position.x = x;
    w.position.z = z;
    busGroup.add(w);
  });

  // -------- Build 12 Interactive Sleeper Berths --------
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x262338, roughness: 0.65, metalness: 0.35 });
  const pillowMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.82, metalness: 0.02 });
  const blanketAvailMat = new THREE.MeshStandardMaterial({ color: 0x3b2f63, roughness: 0.88, metalness: 0.02 });
  const blanketSelectedMat = new THREE.MeshStandardMaterial({
    color: 0x9d4edd,
    emissive: 0x7b2cbf,
    emissiveIntensity: 0.75,
    roughness: 0.45,
  });
  const curtainMat = new THREE.MeshStandardMaterial({
    color: 0x312548,
    roughness: 0.9,
    transparent: true,
    opacity: 0.68,
    side: THREE.DoubleSide,
  });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.25, metalness: 0.85 });

  interface BerthVisual {
    id: string;
    mattressMat: THREE.MeshStandardMaterial;
    blanket: THREE.Mesh;
    lampMat: THREE.MeshStandardMaterial;
    hitMesh: THREE.Mesh;
  }

  const berthVisuals = new Map<string, BerthVisual>();
  const clickableMeshes: THREE.Mesh[] = [];
  const badgeTextures: THREE.CanvasTexture[] = [];

  BUS_BERTHS.forEach((berth) => {
    const bGroup = new THREE.Group();
    const [bx, by, bz] = berth.position;
    bGroup.position.set(bx, by, bz);

    const bw = BUS_DIMENSIONS.berthWidth;
    const bl = BUS_DIMENSIONS.berthLength;

    // Bunk platform frame
    const base = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.04, 0.08, bl), frameMat);
    base.position.y = -0.1;
    bGroup.add(base);

    // Individual mattress material so selection updates cleanly
    const isSel = berth.id === initialBerthId;
    const mattressMat = new THREE.MeshStandardMaterial({
      color: isSel ? 0xa855f7 : 0x475569,
      emissive: isSel ? 0x7b2cbf : 0x000000,
      emissiveIntensity: isSel ? 0.55 : 0,
      roughness: 0.78,
      metalness: 0.04,
    });
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.02, 0.14, bl - 0.06), mattressMat);
    mattress.userData.berthId = berth.id;
    bGroup.add(mattress);

    // Pillow at +Z end
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.68, 0.11, 0.34), pillowMat);
    pillow.position.set(0, 0.11, bl * 0.34);
    bGroup.add(pillow);

    // Folded blanket
    const blanket = new THREE.Mesh(
      new THREE.BoxGeometry(bw - 0.03, 0.075, bl * 0.52),
      isSel ? blanketSelectedMat : blanketAvailMat
    );
    blanket.position.set(0, 0.085, -bl * 0.16);
    blanket.userData.berthId = berth.id;
    bGroup.add(blanket);

    // Safety guard rail facing aisle
    const aisleSign = berth.side === 'left' ? 1 : -1;
    const guardRail = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, bl * 0.6), railMat);
    guardRail.position.set(aisleSign * (bw / 2), 0.24, 0);
    bGroup.add(guardRail);

    // Partial privacy curtain panel near rear edge
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.82), curtainMat);
    curtain.rotation.y = Math.PI / 2;
    curtain.position.set(aisleSign * (bw / 2 + 0.02), 0.34, -bl * 0.34);
    bGroup.add(curtain);

    // Warm reading lamp
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: isSel ? 0xe879f9 : 0xfde68a,
      emissiveIntensity: isSel ? 2.8 : 1.2,
    });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.1), lampMat);
    lamp.position.set(aisleSign * -(bw * 0.32), 0.62, bl * 0.42);
    bGroup.add(lamp);

    // Berth code plaque facing aisle
    const badgeTex = createBerthBadgeTexture(berth.code);
    badgeTextures.push(badgeTex);
    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 0.14),
      new THREE.MeshBasicMaterial({ map: badgeTex })
    );
    badge.rotation.y = aisleSign > 0 ? Math.PI / 2 : -Math.PI / 2;
    badge.position.set(aisleSign * (bw / 2 + 0.035), 0.06, bl * 0.34);
    bGroup.add(badge);

    // Support posts for upper berths
    if (berth.deck === 'upper') {
      [-bl / 2 + 0.06, bl / 2 - 0.06].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.15, 0.045), frameMat);
        post.position.set(aisleSign * (bw / 2), -0.62, pz);
        bGroup.add(post);
      });
    }

    clickableMeshes.push(mattress, blanket);
    berthVisuals.set(berth.id, {
      id: berth.id,
      mattressMat,
      blanket,
      lampMat,
      hitMesh: mattress,
    });
    busGroup.add(bGroup);
  });

  scene.add(busGroup);

  let currentView: BusViewMode = initialView;
  let currentBerthId = initialBerthId;
  let animating = false;
  let frameId = 0;
  let renderBusy = false;
  let renderDirty = false;
  let disposed = false;
  let lastTime = performance.now();
  const timerState = { id: 0, cancelled: false };

  function updateBerthHighlights(selectedId: string) {
    berthVisuals.forEach((vis, id) => {
      const sel = id === selectedId;
      vis.mattressMat.color.setHex(sel ? 0xa855f7 : 0x475569);
      vis.mattressMat.emissive.setHex(sel ? 0x7b2cbf : 0x000000);
      vis.mattressMat.emissiveIntensity = sel ? 0.55 : 0;
      vis.blanket.material = sel ? blanketSelectedMat : blanketAvailMat;
      vis.lampMat.emissive.setHex(sel ? 0xe879f9 : 0xfde68a);
      vis.lampMat.emissiveIntensity = sel ? 2.8 : 1.2;
    });
  }

  function applyCameraGoal(mode: BusViewMode, berthId: string) {
    const goal = getBusCameraForView(mode, berthId);
    _targetPos.set(...goal.position);
    _targetLook.set(...goal.target);
    camera.fov = mode === 'interior' ? 58 : 40;
    camera.updateProjectionMatrix();
    controls.minDistance = mode === 'interior' ? 0.5 : 4.2;
    controls.maxDistance = mode === 'interior' ? 6.5 : 18.5;
    controls.maxPolarAngle = mode === 'interior' ? Math.PI * 0.72 : Math.PI * 0.49;
    frontFasciaGroup.visible = mode === 'exterior';

    if (isSoftwareGl) {
      camera.position.copy(_targetPos);
      controls.target.copy(_targetLook);
      animating = false;
    } else {
      animating = true;
      lastTime = performance.now();
    }
    requestRender();
  }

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

      if (animating) {
        const alpha = 1 - Math.exp(-5.8 * Math.max(dt, 0.016));
        camera.position.lerp(_targetPos, alpha);
        controls.target.lerp(_targetLook, alpha);
        if (
          camera.position.distanceTo(_targetPos) < 0.03 &&
          controls.target.distanceTo(_targetLook) < 0.03
        ) {
          camera.position.copy(_targetPos);
          controls.target.copy(_targetLook);
          animating = false;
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

  // Lightweight click/tap raycast to select berths inside the 3D cabin
  const raycaster = new THREE.Raycaster();
  let downX = 0;
  let downY = 0;
  const onPointerDown = (e: PointerEvent) => {
    downX = e.clientX;
    downY = e.clientY;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    if (!onSelectBerth) return;
    const rect = renderer.domElement.getBoundingClientRect();
    _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(_pointerNdc, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length > 0) {
      const berthId = hits[0].object.userData?.berthId as string | undefined;
      if (berthId) {
        onSelectBerth(berthId);
      }
    }
  };
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);

  const onControlsStart = () => {
    animating = false;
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
    setViewMode(mode: BusViewMode) {
      currentView = mode;
      applyCameraGoal(mode, currentBerthId);
    },
    setSelectedBerth(berthId: string) {
      currentBerthId = berthId;
      updateBerthHighlights(berthId);
      if (currentView === 'interior') {
        applyCameraGoal('interior', berthId);
      } else {
        requestRender();
      }
    },
    setThemeDark(isDark: boolean) {
      const nextBg = isDark ? 0x070511 : 0xeaf0f6;
      scene.background = new THREE.Color(nextBg);
      scene.fog = new THREE.FogExp2(nextBg, 0.026);
      groundMat.color.set(isDark ? 0x0b0a14 : 0xd9e1ec);
      hemi.color.set(isDark ? 0xc4b5fd : 0xe0f2fe);
      hemi.groundColor.set(isDark ? 0x111827 : 0x94a3b8);
      hemi.intensity = isDark ? 0.95 : 1.15;
      requestRender();
    },
    dispose() {
      disposed = true;
      timerState.cancelled = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerState.id);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m?.dispose());
        }
      });
      blanketAvailMat.dispose();
      blanketSelectedMat.dispose();
      gridHelper.geometry.dispose();
      gridMat.dispose();
      destTex.dispose();
      shadowTex.dispose();
      badgeTextures.forEach((t) => t.dispose());
      envTex.dispose();
      renderer.dispose();
      container.innerHTML = '';
    },
  };
}
