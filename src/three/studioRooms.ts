import * as THREE from 'three';
import type { StudioEnvId } from '../utils/studioLighting';
import {
  createAnodizedGridMaps,
  createConcreteMaps,
  createContactShadowTexture,
  createSlateTileMaps,
  createTravertineMaps,
  createWalnutWoodMaps,
} from './productTextures';

export const STUDIO_FLOOR_Y = -0.92;

export interface BuiltStudioRoom {
  group: THREE.Group;
  contactShadow: THREE.Mesh;
  contactShadowMat: THREE.MeshBasicMaterial;
  skyColor: THREE.Color;
  fog: THREE.Fog;
  envScene: THREE.Scene;
  dispose: () => void;
}

function disposeRoomResources(group: THREE.Group, envScene: THREE.Scene): void {
  const disposeObj = (obj: THREE.Object3D) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
    for (const m of mats) {
      const anyMat = m as THREE.MeshStandardMaterial;
      anyMat.map?.dispose();
      anyMat.bumpMap?.dispose();
      anyMat.roughnessMap?.dispose();
      anyMat.dispose();
    }
  };
  group.traverse(disposeObj);
  envScene.traverse(disposeObj);
}

/** Build a matching lightweight PMREM reflection room scene for realistic metallic/glass reflections. */
function buildEnvReflectionScene(envId: StudioEnvId): THREE.Scene {
  const s = new THREE.Scene();
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);

  const addPanel = (
    color: number,
    intensity: number,
    pos: [number, number, number],
    scale: [number, number, number]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
    });
    const m = new THREE.Mesh(boxGeo, mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.scale.set(scale[0], scale[1], scale[2]);
    s.add(m);
  };

  if (envId === 'studio-daylight') {
    s.background = new THREE.Color('#dde4ed');
    addPanel(0xffffff, 2.2, [0, 6, 0], [10, 0.4, 8]);
    addPanel(0xffffff, 1.8, [-6, 3.5, 4], [0.4, 5, 6]);
    addPanel(0xe0f2fe, 1.6, [6, 3.0, 3], [0.4, 4, 6]);
    addPanel(0xf1f5f9, 1.0, [0, 2, -7], [14, 7, 0.4]);
    addPanel(0x9ca3af, 0.5, [0, -3, 0], [14, 0.4, 14]);
  } else if (envId === 'obsidian-rim') {
    s.background = new THREE.Color('#090d14');
    addPanel(0xf8fafc, 2.8, [-6, 2.5, -4], [0.25, 7, 0.25]);
    addPanel(0xf8fafc, 2.8, [6, 2.5, -4], [0.25, 7, 0.25]);
    addPanel(0x94a3b8, 2.2, [0, 5.5, -2], [8, 0.22, 0.8]);
    addPanel(0xcbd5e1, 1.5, [-5, 1.5, 5], [0.4, 4, 2]);
    addPanel(0x111827, 0.4, [0, -3, 0], [14, 0.4, 14]);
  } else if (envId === 'warm-atelier') {
    s.background = new THREE.Color('#2c2016');
    addPanel(0xffd28a, 2.6, [4, 4.5, 3], [6, 0.35, 5]);
    addPanel(0xfdba74, 2.0, [-5.5, 2.5, -3], [0.4, 5, 6]);
    addPanel(0xfef3c7, 1.8, [0, 5.5, -3], [8, 0.3, 2]);
    addPanel(0xb47b43, 0.9, [0, 2, -7], [14, 7, 0.4]);
    addPanel(0x3f2817, 0.45, [0, -3, 0], [14, 0.4, 14]);
  } else {
    s.background = new THREE.Color('#0a1628');
    addPanel(0x60a5fa, 2.8, [0, 5.5, -1.5], [9, 0.25, 0.7]);
    addPanel(0x93c5fd, 2.4, [0, 5.5, 2.2], [9, 0.25, 0.7]);
    addPanel(0x38bdf8, 2.0, [-6, 2.5, -2], [0.3, 5, 6]);
    addPanel(0xdbeafe, 1.8, [6, 2.5, 3], [0.3, 4.5, 4]);
    addPanel(0x0f1f3a, 0.5, [0, -3, 0], [14, 0.4, 14]);
  }

  return s;
}

/** Build one of the 4 completely distinct 3D architectural studio rooms. */
export function buildStudioRoom(
  envId: StudioEnvId,
  isSoftwareGl: boolean,
  anisotropy: number
): BuiltStudioRoom {
  const group = new THREE.Group();
  const fy = STUDIO_FLOOR_Y;

  let skyHex = '#dfe4eb';
  let fogHex = '#dfe4eb';
  let fogNear = 9.5;
  let fogFar = 22;
  let shadowOp = 0.34;

  // Shared soft grounded contact shadow plane right beneath every hero product
  const shadowTex = createContactShadowTexture();
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: shadowOp,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), contactShadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = fy + 0.012;
  contactShadow.renderOrder = 2;

  if (envId === 'studio-daylight') {
    skyHex = '#dfe4eb';
    fogHex = '#dfe4eb';
    fogNear = 10;
    fogFar = 23;
    shadowOp = 0.34;

    const concrete = createConcreteMaps(anisotropy);
    const floorMat = new THREE.MeshStandardMaterial({
      map: concrete.map,
      bumpMap: concrete.bumpMap,
      bumpScale: 0.012,
      roughnessMap: concrete.roughnessMap,
      roughness: 0.86,
      metalness: 0.04,
      envMapIntensity: 0.55,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = fy;
    floor.receiveShadow = !isSoftwareGl;
    group.add(floor);

    // Curved photo cyclorama soft-grey plaster wall sweeping up behind subject
    const cycPts: THREE.Vector2[] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const angle = (Math.PI / 2) * (1 - t);
      cycPts.push(new THREE.Vector2(Math.sin(angle) * 2.2 - 2.2, Math.cos(angle) * 2.2 - 2.2));
    }
    const cycGeo = new THREE.CylinderGeometry(8.6, 8.6, 9.5, 48, 1, true, Math.PI * 0.55, Math.PI * 0.9);
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xe6ebf2,
      roughness: 0.92,
      metalness: 0.02,
      side: THREE.BackSide,
      envMapIntensity: 0.45,
    });
    const cycWall = new THREE.Mesh(cycGeo, wallMat);
    cycWall.position.set(0, fy + 4.75, 0.4);
    cycWall.rotation.y = Math.PI;
    group.add(cycWall);

    // Curved cove fillet between floor and back wall
    const cove = new THREE.Mesh(
      new THREE.TorusGeometry(8.5, 0.85, 16, 48, Math.PI),
      wallMat
    );
    cove.rotation.x = Math.PI / 2;
    cove.rotation.z = Math.PI;
    cove.position.set(0, fy + 0.08, 0.35);
    group.add(cove);

    // Overhead diffused studio softbox panels with thin dark aluminum frames
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.6 });
    const panelEmitMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (const px of [-2.4, 0, 2.4]) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 2.6), frameMat);
      box.position.set(px, fy + 4.35, -0.8);
      group.add(box);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 2.42), panelEmitMat);
      glow.rotation.x = Math.PI / 2;
      glow.position.set(px, fy + 4.29, -0.8);
      group.add(glow);
    }

    // Subtle matte studio baseboard ring behind subject
    const curb = new THREE.Mesh(
      new THREE.RingGeometry(2.55, 2.6, 64),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.8, metalness: 0.08 })
    );
    curb.rotation.x = -Math.PI / 2;
    curb.position.y = fy + 0.006;
    group.add(curb);
  } else if (envId === 'obsidian-rim') {
    skyHex = '#0a0d14';
    fogHex = '#0a0d14';
    fogNear = 8.5;
    fogFar = 19;
    shadowOp = 0.56;

    const slate = createSlateTileMaps(anisotropy);
    const floorMat = new THREE.MeshPhysicalMaterial({
      map: slate.map,
      bumpMap: slate.bumpMap,
      bumpScale: 0.018,
      roughnessMap: slate.roughnessMap,
      roughness: 0.28,
      metalness: 0.28,
      clearcoat: 0.68,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.25,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = fy;
    floor.receiveShadow = !isSoftwareGl;
    group.add(floor);

    // Dark luxury architectural showroom walls (semi-enclosed bay)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x111621,
      roughness: 0.72,
      metalness: 0.22,
      envMapIntensity: 0.6,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 7.5, 0.3), wallMat);
    backWall.position.set(0, fy + 3.75, -6.2);
    group.add(backWall);

    const sideGeo = new THREE.BoxGeometry(0.3, 7.5, 14);
    const leftWall = new THREE.Mesh(sideGeo, wallMat);
    leftWall.position.set(-7.6, fy + 3.75, 0);
    const rightWall = new THREE.Mesh(sideGeo, wallMat);
    rightWall.position.set(7.6, fy + 3.75, 0);
    group.add(leftWall, rightWall);

    // Vertical silver-white LED strip columns on back wall
    const colMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.4, metalness: 0.8 });
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    const colXs = [-5.1, -2.55, 0, 2.55, 5.1];
    for (const x of colXs) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.28, 6.8, 0.24), colMat);
      col.position.set(x, fy + 3.4, -5.98);
      group.add(col);
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.055, 6.1, 0.05), ledMat);
      led.position.set(x, fy + 3.3, -5.85);
      group.add(led);
      // Floor reflection streak in front of each vertical column
      const refl = new THREE.Mesh(
        new THREE.PlaneGeometry(0.22, 3.2),
        new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.14, depthWrite: false })
      );
      refl.rotation.x = -Math.PI / 2;
      refl.position.set(x, fy + 0.008, -4.3);
      group.add(refl);
    }

    // Ceiling acoustic ribs + subtle silver halo ring above stage
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.025, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0xf1f5f9 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = fy + 4.05;
    group.add(halo);
  } else if (envId === 'warm-atelier') {
    skyHex = '#33261b';
    fogHex = '#33261b';
    fogNear = 9;
    fogFar = 21;
    shadowOp = 0.44;

    const walnut = createWalnutWoodMaps(anisotropy, 3.2, 3.2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: walnut.map,
      bumpMap: walnut.bumpMap,
      bumpScale: 0.016,
      roughnessMap: walnut.roughnessMap,
      roughness: 0.56,
      metalness: 0.06,
      envMapIntensity: 0.72,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = fy;
    floor.receiveShadow = !isSoftwareGl;
    group.add(floor);

    // Travertine stone backdrop wall
    const travertine = createTravertineMaps(anisotropy);
    const wallMat = new THREE.MeshStandardMaterial({
      map: travertine.map,
      bumpMap: travertine.bumpMap,
      bumpScale: 0.018,
      roughness: 0.78,
      metalness: 0.03,
      envMapIntensity: 0.65,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 7.6, 0.35), wallMat);
    backWall.position.set(0, fy + 3.8, -5.8);
    group.add(backWall);

    const sideGeo = new THREE.BoxGeometry(0.35, 7.6, 14);
    const leftWall = new THREE.Mesh(sideGeo, wallMat);
    leftWall.position.set(-7.6, fy + 3.8, 0);
    const rightWall = new THREE.Mesh(sideGeo, wallMat);
    rightWall.position.set(7.6, fy + 3.8, 0);
    group.add(leftWall, rightWall);

    // Brushed brass architectural trim frames & baseboard
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd9ab5f,
      metalness: 0.94,
      roughness: 0.22,
      envMapIntensity: 1.35,
    });
    const baseboard = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.14, 0.12), brassMat);
    baseboard.position.set(0, fy + 0.07, -5.6);
    group.add(baseboard);

    // Three tall arched-feel framed niches with warm tungsten washes
    const warmWashMat = new THREE.MeshBasicMaterial({ color: 0xffd59e, transparent: true, opacity: 0.14 });
    for (const nx of [-3.6, 0, 3.6]) {
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.07, 0.09), brassMat);
      topTrim.position.set(nx, fy + 4.9, -5.58);
      const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 4.75, 0.09), brassMat);
      leftTrim.position.set(nx - 1.2, fy + 2.52, -5.58);
      const rightTrim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 4.75, 0.09), brassMat);
      rightTrim.position.set(nx + 1.2, fy + 2.52, -5.58);
      group.add(topTrim, leftTrim, rightTrim);

      const wash = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 4.65), warmWashMat);
      wash.position.set(nx, fy + 2.52, -5.59);
      group.add(wash);
    }

    // Overhead warm tungsten gallery bar
    const lightBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 5.2, 16),
      new THREE.MeshBasicMaterial({ color: 0xffe4b5 })
    );
    lightBar.rotation.z = Math.PI / 2;
    lightBar.position.set(0, fy + 4.2, -1.2);
    group.add(lightBar);
  } else {
    // Cobalt Lab — futuristic precision hardware chamber
    skyHex = '#0c1a30';
    fogHex = '#0c1a30';
    fogNear = 8.5;
    fogFar = 20;
    shadowOp = 0.5;

    const grid = createAnodizedGridMaps(anisotropy);
    const floorMat = new THREE.MeshStandardMaterial({
      map: grid.map,
      bumpMap: grid.bumpMap,
      bumpScale: 0.015,
      roughnessMap: grid.roughnessMap,
      roughness: 0.36,
      metalness: 0.72,
      envMapIntensity: 1.2,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = fy;
    floor.receiveShadow = !isSoftwareGl;
    group.add(floor);

    // Frosted cool-blue glass wall panels framed with dark steel mullions
    const frostedMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      emissive: 0x0c2d5c,
      emissiveIntensity: 0.45,
      roughness: 0.38,
      metalness: 0.25,
      envMapIntensity: 1.0,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.32,
      metalness: 0.85,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 7.6, 0.2), frostedMat);
    backWall.position.set(0, fy + 3.8, -6.0);
    group.add(backWall);

    for (let mx = -6.0; mx <= 6.0; mx += 2.0) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.11, 7.6, 0.28), steelMat);
      mullion.position.set(mx, fy + 3.8, -5.92);
      group.add(mullion);
    }
    const midRail = new THREE.Mesh(new THREE.BoxGeometry(16, 0.12, 0.28), steelMat);
    midRail.position.set(0, fy + 2.6, -5.92);
    group.add(midRail);

    // Side frosted panels
    const sideBack = new THREE.Mesh(new THREE.BoxGeometry(0.2, 7.6, 14), frostedMat);
    const leftSide = sideBack.clone();
    leftSide.position.set(-7.6, fy + 3.8, 0);
    const rightSide = sideBack.clone();
    rightSide.position.set(7.6, fy + 3.8, 0);
    group.add(leftSide, rightSide);

    // Overhead cool-blue linear light bars
    const blueBarMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    for (const bz of [-3.2, -1.2, 0.8]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.1, 0.22), steelMat);
      housing.position.set(0, fy + 4.35, bz);
      const emit = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.04, 0.12), blueBarMat);
      emit.position.set(0, fy + 4.29, bz);
      group.add(housing, emit);
    }

    // Subtle test-chamber calibration ring on the floor
    const calRing = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 1.82, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
    );
    calRing.rotation.x = -Math.PI / 2;
    calRing.position.y = fy + 0.008;
    group.add(calRing);
  }

  contactShadowMat.opacity = shadowOp;
  group.add(contactShadow);

  const envScene = buildEnvReflectionScene(envId);

  return {
    group,
    contactShadow,
    contactShadowMat,
    skyColor: new THREE.Color(skyHex),
    fog: new THREE.Fog(fogHex, fogNear, fogFar),
    envScene,
    dispose: () => disposeRoomResources(group, envScene),
  };
}
