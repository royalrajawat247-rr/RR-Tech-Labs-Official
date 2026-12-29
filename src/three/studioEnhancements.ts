import * as THREE from 'three';
import { MATERIAL_FINISHES, type MaterialFinishId } from '../utils/studioFeatures';

export interface GeometryTelemetry {
  vertices: number;
  triangles: number;
}

/**
 * Downsamples a live WebGL canvas into a compact JPEG data URL for saved-look thumbnails.
 */
export function captureCanvasThumbnailDataUrl(
  sourceCanvas: HTMLCanvasElement | null | undefined,
  width = 144,
  height = 90
): string | undefined {
  if (!sourceCanvas || sourceCanvas.width === 0 || sourceCanvas.height === 0) {
    return undefined;
  }
  try {
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = width;
    thumbCanvas.height = height;
    const ctx = thumbCanvas.getContext('2d');
    if (!ctx) return undefined;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    const srcRatio = sourceCanvas.width / sourceCanvas.height;
    const dstRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (srcRatio > dstRatio) {
      drawW = height * srcRatio;
      offsetX = (width - drawW) / 2;
    } else {
      drawH = width / srcRatio;
      offsetY = (height - drawH) / 2;
    }

    ctx.drawImage(sourceCanvas, offsetX, offsetY, drawW, drawH);
    const dataUrl = thumbCanvas.toDataURL('image/jpeg', 0.82);
    return dataUrl.startsWith('data:image/') ? dataUrl : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Counts real vertices and triangles directly from active Three.js meshes
 * (including InstancedMesh instance multipliers), skipping temporary HUD overlays.
 */
export function computeObjectGeometryStats(root: THREE.Object3D | null): GeometryTelemetry {
  if (!root) return { vertices: 0, triangles: 0 };

  let vertices = 0;
  let triangles = 0;

  root.traverse((obj) => {
    if (obj.userData?.isStudioOverlay) return;

    if (obj instanceof THREE.InstancedMesh) {
      const pos = obj.geometry.getAttribute('position');
      if (!pos) return;
      const instanceCount = Math.max(1, obj.count);
      const vCount = pos.count * instanceCount;
      const tCount = obj.geometry.index
        ? (obj.geometry.index.count / 3) * instanceCount
        : (pos.count / 3) * instanceCount;
      vertices += vCount;
      triangles += tCount;
    } else if (obj instanceof THREE.Mesh) {
      const pos = obj.geometry.getAttribute('position');
      if (!pos) return;
      vertices += pos.count;
      triangles += obj.geometry.index ? obj.geometry.index.count / 3 : pos.count / 3;
    } else if (obj instanceof THREE.Points) {
      const pos = obj.geometry.getAttribute('position');
      if (pos) vertices += pos.count;
    }
  });

  return {
    vertices: Math.round(vertices),
    triangles: Math.round(triangles),
  };
}

/**
 * Creates a metallic 3D nameplate floating in front-bottom of the active model
 * using an sRGB CanvasTexture rendered with RR Tech Labs multi-color gradient ink.
 */
export function createBrandEmbossPlaque(initialText: string): THREE.Group {
  const group = new THREE.Group();
  group.name = 'rr-brand-emboss-plaque';
  group.userData.isStudioOverlay = true;

  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const frameGeo = new THREE.BoxGeometry(2.38, 0.56, 0.08);
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xd99b26,
    metalness: 0.92,
    roughness: 0.22,
    emissive: 0x3b2608,
    emissiveIntensity: 0.25,
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.userData.isStudioOverlay = true;
  group.add(frameMesh);

  const faceGeo = new THREE.PlaneGeometry(2.26, 0.48);
  const faceMat = new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.35,
    roughness: 0.25,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: 0.48,
  });
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  faceMesh.position.z = 0.043;
  faceMesh.userData.isStudioOverlay = true;
  group.add(faceMesh);

  group.position.set(0, -0.94, 1.38);
  group.scale.setScalar(0.84);
  group.rotation.x = -0.18;
  group.userData.plaqueCanvas = canvas;
  group.userData.plaqueTexture = texture;

  updateBrandEmbossPlaque(group, initialText);
  return group;
}

export function updateBrandEmbossPlaque(group: THREE.Group, rawText: string): void {
  const clean = rawText.trim();
  group.visible = clean.length > 0;
  if (!clean) return;

  const canvas = group.userData.plaqueCanvas as HTMLCanvasElement | undefined;
  const texture = group.userData.plaqueTexture as THREE.CanvasTexture | undefined;
  if (!canvas || !texture) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Obsidian brushed dark plate background
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  bgGrad.addColorStop(0, '#070911');
  bgGrad.addColorStop(0.5, '#0f1422');
  bgGrad.addColorStop(1, '#06080f');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle rim hairline
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

  // Top micro label
  ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CUSTOM 3D EDITION', canvas.width / 2, 46);

  // Main embossed multi-color gradient brand text
  const textGrad = ctx.createLinearGradient(90, 0, canvas.width - 90, 0);
  textGrad.addColorStop(0, '#38BDF8');
  textGrad.addColorStop(0.35, '#C084FC');
  textGrad.addColorStop(0.7, '#FB923C');
  textGrad.addColorStop(1, '#34D399');

  const displayText = clean.slice(0, 26);
  const fontSize = displayText.length > 16 ? 48 : 60;
  ctx.fillStyle = textGrad;
  ctx.font = `800 ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(displayText, canvas.width / 2, 114);

  texture.needsUpdate = true;
}

/**
 * Creates a rotating circular 3D medallion bearing an uploaded logo texture.
 */
export function createLogoStickerMedallion(logoTexture: THREE.Texture): THREE.Group {
  const group = new THREE.Group();
  group.name = 'rr-logo-sticker-medallion';
  group.userData.isStudioOverlay = true;

  logoTexture.colorSpace = THREE.SRGBColorSpace;
  logoTexture.needsUpdate = true;

  const rimGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.06, 40);
  rimGeo.rotateX(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.9,
    roughness: 0.2,
    emissive: 0x3b2608,
    emissiveIntensity: 0.22,
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.userData.isStudioOverlay = true;
  group.add(rimMesh);

  const decalGeo = new THREE.CircleGeometry(0.41, 40);
  const decalMat = new THREE.MeshStandardMaterial({
    map: logoTexture,
    roughness: 0.3,
    metalness: 0.15,
    emissive: 0xffffff,
    emissiveMap: logoTexture,
    emissiveIntensity: 0.35,
  });

  const front = new THREE.Mesh(decalGeo, decalMat);
  front.position.z = 0.032;
  front.userData.isStudioOverlay = true;
  group.add(front);

  const back = new THREE.Mesh(decalGeo, decalMat);
  back.position.z = -0.032;
  back.rotation.y = Math.PI;
  back.userData.isStudioOverlay = true;
  group.add(back);

  group.position.set(1.52, -0.45, 0.92);
  return group;
}

/**
 * Swaps or restores PBR material finish across the active model meshes cleanly,
 * caching originals in `mesh.userData.__origMat` and preserving transparent glass
 * casings and holographic wireframes so inner cores stay clearly visible.
 */
export function applyStudioMaterialFinish(
  root: THREE.Object3D | null,
  finishId: MaterialFinishId,
  wireframe: boolean
): void {
  if (!root) return;
  const spec =
    finishId === 'original'
      ? null
      : MATERIAL_FINISHES.find((f) => f.id === finishId) || null;

  root.traverse((obj) => {
    if (obj.userData?.isStudioOverlay) return;
    if (!(obj instanceof THREE.Mesh)) return;

    if (!obj.userData.__origMat) {
      obj.userData.__origMat = obj.material;
    }

    const origSingle = Array.isArray(obj.userData.__origMat)
      ? obj.userData.__origMat[0]
      : obj.userData.__origMat;

    const stdOrig = origSingle as THREE.MeshPhysicalMaterial | undefined;
    const isWireOrGlass =
      Boolean(stdOrig?.wireframe) ||
      Boolean(stdOrig?.transparent) ||
      (typeof stdOrig?.transmission === 'number' && stdOrig.transmission > 0.2);

    // Dispose any previously generated finish override material cleanly
    if (obj.userData.__finishMat) {
      const oldMat = obj.userData.__finishMat as THREE.Material;
      oldMat.dispose();
      obj.userData.__finishMat = null;
    }

    if (!spec || isWireOrGlass) {
      obj.material = obj.userData.__origMat;
    } else {
      const bumpMap =
        origSingle && 'bumpMap' in origSingle
          ? (origSingle as THREE.MeshStandardMaterial).bumpMap
          : null;

      const finishMat =
        finishId === 'emerald-glass'
          ? new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(spec.colorHex),
              metalness: spec.metalness,
              roughness: spec.roughness,
              emissive: new THREE.Color(spec.emissiveHex),
              emissiveIntensity: spec.emissiveIntensity,
              transparent: true,
              opacity: 0.82,
              clearcoat: 0.95,
              clearcoatRoughness: 0.08,
              ior: 1.52,
              wireframe,
            })
          : new THREE.MeshStandardMaterial({
              color: new THREE.Color(spec.colorHex),
              metalness: spec.metalness,
              roughness: spec.roughness,
              emissive: new THREE.Color(spec.emissiveHex),
              emissiveIntensity: spec.emissiveIntensity,
              bumpMap,
              bumpScale: bumpMap ? 0.01 : 0,
              wireframe,
            });

      obj.userData.__finishMat = finishMat;
      obj.material = finishMat;
    }

    const activeMats = Array.isArray(obj.material) ? obj.material : [obj.material];
    activeMats.forEach((m) => {
      if (m && 'wireframe' in m) {
        (m as THREE.MeshStandardMaterial).wireframe = wireframe;
      }
    });
  });
}

export function setObjectWireframe(root: THREE.Object3D | null, wireframe: boolean): void {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.userData?.isStudioOverlay) return;
    if (obj instanceof THREE.Mesh) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m && 'wireframe' in m) {
          (m as THREE.MeshStandardMaterial).wireframe = wireframe;
        }
      });
    }
  });
}

/**
 * Captures baseline positions & outward radial normals for Exploded View animation,
 * then smoothly damps displacement as `explodedPct` changes (0 -> 100%).
 */
export function prepareExplodeTargets(root: THREE.Object3D | null): void {
  if (!root) return;
  let idx = 0;
  const box = new THREE.Box3();
  const center = new THREE.Vector3();

  root.updateMatrixWorld(true);

  root.traverse((obj) => {
    if (obj === root || obj.userData?.isStudioOverlay || obj instanceof THREE.Points) return;
    if (!(obj instanceof THREE.Mesh)) return;

    if (!obj.userData.__explodeBasePos) {
      obj.userData.__explodeBasePos = obj.position.clone();
    }

    box.setFromObject(obj);
    box.getCenter(center);
    // Express offset relative to root center
    const rel = center.sub(root.position);
    if (rel.lengthSq() < 0.02) {
      const phi = (idx * 2.39996) % (Math.PI * 2);
      const yBias = ((idx % 5) - 2) * 0.45;
      rel.set(Math.cos(phi), yBias, Math.sin(phi));
    }
    rel.normalize();
    obj.userData.__explodeDir = rel;
    obj.userData.__explodeCurrent = 0;
    idx++;
  });
}

export function stepExplodeDisplacement(
  root: THREE.Object3D | null,
  explodedPct: number,
  dt: number
): void {
  if (!root) return;
  const targetAmount = (Math.min(100, Math.max(0, explodedPct)) / 100) * 1.35;

  root.traverse((obj) => {
    if (obj.userData?.isStudioOverlay || !(obj instanceof THREE.Mesh)) return;
    const base = obj.userData.__explodeBasePos as THREE.Vector3 | undefined;
    const dir = obj.userData.__explodeDir as THREE.Vector3 | undefined;
    if (!base || !dir) return;

    const current =
      typeof obj.userData.__explodeCurrent === 'number' ? obj.userData.__explodeCurrent : 0;
    const next = THREE.MathUtils.damp(current, targetAmount, 8, Math.max(dt, 0.008));
    obj.userData.__explodeCurrent = next;

    obj.position.set(
      base.x + dir.x * next,
      base.y + dir.y * next,
      base.z + dir.z * next
    );
  });
}

export interface ScatterCloudController {
  points: THREE.Points;
  progress: number;
}

/**
 * Samples model vertices into a vibrant multi-color magnetic THREE.Points cloud
 * for the Assemble / Disperse particle effect.
 */
export function createScatterCloud(root: THREE.Object3D): ScatterCloudController {
  const assembledList: number[] = [];
  const dispersedList: number[] = [];
  const colorList: number[] = [];

  const palette = [
    new THREE.Color('#38BDF8'),
    new THREE.Color('#C084FC'),
    new THREE.Color('#FB923C'),
    new THREE.Color('#34D399'),
  ];

  root.updateMatrixWorld(true);
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const tempMat = new THREE.Matrix4();
  const v = new THREE.Vector3();

  const maxPoints = 1500;
  let totalSampled = 0;

  root.traverse((obj) => {
    if (totalSampled >= maxPoints) return;
    if (obj.userData?.isStudioOverlay || !(obj instanceof THREE.Mesh)) return;
    const pos = obj.geometry.getAttribute('position');
    if (!pos || pos.count === 0) return;

    tempMat.multiplyMatrices(rootInv, obj.matrixWorld);
    const step = Math.max(1, Math.floor(pos.count / 120));

    for (let i = 0; i < pos.count && totalSampled < maxPoints; i += step) {
      v.fromBufferAttribute(pos, i).applyMatrix4(tempMat);
      assembledList.push(v.x, v.y, v.z);

      const dir = v.clone();
      if (dir.lengthSq() < 0.001) {
        dir.set(Math.sin(totalSampled), Math.cos(totalSampled * 1.3), Math.sin(totalSampled * 0.7));
      }
      dir.normalize();
      const burstDist = 2.4 + ((totalSampled * 43) % 100) / 38;
      const swirl = (totalSampled % 7) * 0.25;
      dispersedList.push(
        v.x + dir.x * burstDist + Math.cos(swirl) * 0.55,
        v.y + dir.y * burstDist + 0.35 * Math.sin(totalSampled),
        v.z + dir.z * burstDist + Math.sin(swirl) * 0.55
      );

      const col = palette[totalSampled % palette.length];
      colorList.push(col.r, col.g, col.b);
      totalSampled++;
    }
  });

  if (totalSampled === 0) {
    assembledList.push(0, 0, 0);
    dispersedList.push(0, 1.5, 0);
    colorList.push(0.22, 0.74, 0.97);
  }

  const livePositions = new Float32Array(assembledList);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(livePositions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colorList, 3));

  geo.userData.assembled = new Float32Array(assembledList);
  geo.userData.dispersed = new Float32Array(dispersedList);

  const mat = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.userData.isStudioOverlay = true;
  points.visible = false;

  return { points, progress: 0 };
}

export function stepScatterCloud(
  cloud: ScatterCloudController | null,
  root: THREE.Object3D | null,
  dispersed: boolean,
  dt: number
): void {
  if (!cloud || !root) return;
  const target = dispersed ? 1 : 0;
  cloud.progress = THREE.MathUtils.damp(cloud.progress, target, 5.5, Math.max(dt, 0.01));

  const p = cloud.progress;
  const showPoints = p > 0.02;
  cloud.points.visible = showPoints;

  const mat = cloud.points.material as THREE.PointsMaterial;
  mat.opacity = Math.min(0.95, p * 1.1);

  const showSolids = p < 0.35;
  root.traverse((obj) => {
    if (obj.userData?.isStudioOverlay || obj === cloud.points) return;
    if (obj instanceof THREE.Mesh) {
      obj.visible = showSolids;
    }
  });

  if (!showPoints) return;

  const posAttr = cloud.points.geometry.getAttribute('position') as THREE.BufferAttribute;
  const assembled = cloud.points.geometry.userData.assembled as Float32Array;
  const targetArr = cloud.points.geometry.userData.dispersed as Float32Array;
  const arr = posAttr.array as Float32Array;

  for (let i = 0; i < arr.length; i++) {
    arr[i] = assembled[i] + (targetArr[i] - assembled[i]) * p;
  }
  posAttr.needsUpdate = true;
}

/**
 * Interactive 3D Orbit Trail ribbon controller.
 */
export interface OrbitTrailController {
  line: THREE.Line;
  points: THREE.Vector3[];
}

export function createOrbitTrailController(): OrbitTrailController {
  const geo = new THREE.BufferGeometry();
  const maxVerts = 120;
  const pos = new Float32Array(maxVerts * 3);
  const cols = new Float32Array(maxVerts * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  geo.setDrawRange(0, 0);

  const mat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    linewidth: 2,
  });

  const line = new THREE.Line(geo, mat);
  line.userData.isStudioOverlay = true;
  line.frustumCulled = false;

  return { line, points: [] };
}

export function addOrbitTrailSample(
  ctrl: OrbitTrailController,
  ndcX: number,
  ndcY: number,
  camera: THREE.Camera
): void {
  const ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
  const sample = ray.ray.origin
    .clone()
    .add(ray.ray.direction.clone().multiplyScalar(4.35));

  // Keep distance around center organic
  const last = ctrl.points[ctrl.points.length - 1];
  if (last && last.distanceToSquared(sample) < 0.008) return;

  ctrl.points.push(sample);
  if (ctrl.points.length > 120) {
    ctrl.points.shift();
  }
  syncOrbitTrailGeometry(ctrl);
}

export function clearOrbitTrail(ctrl: OrbitTrailController): void {
  ctrl.points.length = 0;
  syncOrbitTrailGeometry(ctrl);
}

function syncOrbitTrailGeometry(ctrl: OrbitTrailController): void {
  const posAttr = ctrl.line.geometry.getAttribute('position') as THREE.BufferAttribute;
  const colAttr = ctrl.line.geometry.getAttribute('color') as THREE.BufferAttribute;
  const pos = posAttr.array as Float32Array;
  const cols = colAttr.array as Float32Array;

  const cStart = new THREE.Color('#38BDF8');
  const cMid = new THREE.Color('#C084FC');
  const cEnd = new THREE.Color('#34D399');
  const work = new THREE.Color();

  const count = ctrl.points.length;
  for (let i = 0; i < count; i++) {
    const pt = ctrl.points[i];
    pos[i * 3] = pt.x;
    pos[i * 3 + 1] = pt.y;
    pos[i * 3 + 2] = pt.z;

    const t = count > 1 ? i / (count - 1) : 1;
    if (t < 0.5) {
      work.copy(cStart).lerp(cMid, t * 2);
    } else {
      work.copy(cMid).lerp(cEnd, (t - 0.5) * 2);
    }
    cols[i * 3] = work.r;
    cols[i * 3 + 1] = work.g;
    cols[i * 3 + 2] = work.b;
  }

  posAttr.needsUpdate = true;
  colAttr.needsUpdate = true;
  ctrl.line.geometry.setDrawRange(0, count);
}
