import * as THREE from 'three';
import {
  registerCutawayTargets,
  type CutawayBuiltScene,
  type CutawayEquipmentTarget,
} from '../cutawayRegistry';
import { disposeObject3D } from '../materials';
import {
  createLightOakCutaway1024,
  createLoungeFabric1024,
  createPouredConcreteCutaway1024,
  createShowroomScreenTex512,
  createShowroomTerrazzoTile1024,
} from '../cutawayTextures';

function makeRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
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

function makeRoundedBox(
  w: number,
  h: number,
  d: number,
  r: number,
  bevel: number,
  mat: THREE.Material
): THREE.Mesh {
  const geo = new THREE.ExtrudeGeometry(makeRoundedRectShape(w, h, r), {
    depth: Math.max(0.008, d - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.center();
  return new THREE.Mesh(geo, mat);
}

function enableShowroomShadows(root: THREE.Object3D, isSoftwareGl: boolean): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
      const m = obj.material as THREE.MeshPhysicalMaterial;
      if (m && (m.transparent || m.transmission > 0)) {
        obj.castShadow = false;
        obj.receiveShadow = false;
      } else {
        obj.castShadow = !isSoftwareGl;
        obj.receiveShadow = !isSoftwareGl;
      }
    }
  });
}

/**
 * 1:1 Isometric Architectural Cutaway — Electronics & Mobile Showroom:
 * - Compact square cutaway room centered cleanly on a warm-grey poured-concrete floor
 * - Upper-right diagonal window sunlight + dark contact shadows under outer walls
 * - Two full-height back walls with recessed warm-LED light-oak shelves + dark charcoal portals
 * - Two low beveled off-white front cutaway walls with open front-left entry gap
 * - Interior terrazzo tile floor
 * - Center light-oak & charcoal phone/laptop demo tables
 * - Left & right clear glass vitrine accessory display counters
 * - Long waterfall billing & service counter with POS terminals, barstools & hanging matte dome lights
 * - Front customer lounge with 3 rounded taupe armchairs & round oak coffee table
 */
export function buildElectronicsShowroomCutaway(
  isSoftwareGl: boolean,
  maxAnisotropy: number
): CutawayBuiltScene {
  const root = new THREE.Group();

  // 1024×1024 architectural PBR textures
  const concrete = createPouredConcreteCutaway1024(maxAnisotropy, 6, 6);
  const terrazzo = createShowroomTerrazzoTile1024(maxAnisotropy, 3, 3);
  const oak = createLightOakCutaway1024(maxAnisotropy, 1, 1);
  const loungeFabric = createLoungeFabric1024(maxAnisotropy, '#b8aea2');
  const phoneTex = createShowroomScreenTex512(maxAnisotropy, 'phone');
  const laptopTex = createShowroomScreenTex512(maxAnisotropy, 'laptop');
  const posTex = createShowroomScreenTex512(maxAnisotropy, 'pos');
  const wallTvTex = createShowroomScreenTex512(maxAnisotropy, 'wall-tv');

  // Showroom architectural materials
  const studioConcreteMat = new THREE.MeshStandardMaterial({
    map: concrete.map,
    bumpMap: concrete.bumpMap,
    bumpScale: 0.018,
    roughnessMap: concrete.roughnessMap,
    roughness: 0.92,
    metalness: 0.02,
    envMapIntensity: 0.3,
  });

  const terrazzoMat = new THREE.MeshStandardMaterial({
    map: terrazzo.map,
    bumpMap: terrazzo.bumpMap,
    bumpScale: 0.012,
    roughnessMap: terrazzo.roughnessMap,
    roughness: 0.48,
    metalness: 0.04,
    envMapIntensity: 0.48,
  });

  const offWhiteWallMat = new THREE.MeshStandardMaterial({
    color: 0xebe8e1,
    roughness: 0.9,
    metalness: 0.01,
    envMapIntensity: 0.34,
  });

  const plinthGreyMat = new THREE.MeshStandardMaterial({
    color: 0x9c9890,
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.3,
  });

  const charcoalMat = new THREE.MeshStandardMaterial({
    color: 0x35393f,
    roughness: 0.56,
    metalness: 0.14,
    envMapIntensity: 0.52,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x1b1e23,
    roughness: 0.42,
    metalness: 0.35,
  });

  const oakMat = new THREE.MeshStandardMaterial({
    map: oak.map,
    bumpMap: oak.bumpMap,
    bumpScale: 0.016,
    roughnessMap: oak.roughnessMap,
    roughness: 0.62,
    metalness: 0.02,
    envMapIntensity: 0.42,
  });

  const creamCabinetMat = new THREE.MeshStandardMaterial({
    color: 0xe4dfd6,
    roughness: 0.58,
    metalness: 0.02,
    envMapIntensity: 0.4,
  });

  const loungeFabricMat = new THREE.MeshPhysicalMaterial({
    map: loungeFabric.map,
    bumpMap: loungeFabric.bumpMap,
    bumpScale: 0.022,
    roughnessMap: loungeFabric.roughnessMap,
    roughness: 0.9,
    metalness: 0.0,
    sheen: 0.38,
    sheenColor: new THREE.Color(0xdad2c7),
    sheenRoughness: 0.72,
    envMapIntensity: 0.35,
  });

  const steelMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd2da,
    metalness: 0.9,
    roughness: 0.24,
    clearcoat: 0.2,
    envMapIntensity: 1.1,
  });

  const vitrineGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6f2f6,
    metalness: 0.04,
    roughness: 0.07,
    transparent: true,
    opacity: isSoftwareGl ? 0.34 : 0.42,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    ior: 1.52,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const warmLedMat = new THREE.MeshStandardMaterial({
    color: 0xfff5de,
    emissive: 0xffc978,
    emissiveIntensity: 1.35,
    roughness: 0.2,
  });

  const phoneScreenMat = new THREE.MeshStandardMaterial({
    map: phoneTex,
    emissive: 0xffffff,
    emissiveMap: phoneTex,
    emissiveIntensity: 0.65,
    roughness: 0.16,
  });

  const laptopScreenMat = new THREE.MeshStandardMaterial({
    map: laptopTex,
    emissive: 0xffffff,
    emissiveMap: laptopTex,
    emissiveIntensity: 0.68,
    roughness: 0.16,
  });

  const posScreenMat = new THREE.MeshStandardMaterial({
    map: posTex,
    emissive: 0xffffff,
    emissiveMap: posTex,
    emissiveIntensity: 0.65,
    roughness: 0.18,
  });

  const wallTvScreenMat = new THREE.MeshStandardMaterial({
    map: wallTvTex,
    emissive: 0xffffff,
    emissiveMap: wallTvTex,
    emissiveIntensity: 0.45,
    roughness: 0.2,
  });

  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x4f7856,
    roughness: 0.8,
  });

  // ------------------------------------------------------------------
  // 1. WIDE WARM-GREY POURED-CONCRETE STUDIO FLOOR & DIAGONAL SUNLIGHT
  // ------------------------------------------------------------------
  const studioFloor = new THREE.Mesh(new THREE.CircleGeometry(28, 64), studioConcreteMat);
  studioFloor.rotation.x = -Math.PI / 2;
  studioFloor.position.y = 0;
  studioFloor.receiveShadow = !isSoftwareGl;
  root.add(studioFloor);

  // Soft feathered diagonal natural window light from upper-right across grey concrete
  const sunCanvas = document.createElement('canvas');
  sunCanvas.width = 512;
  sunCanvas.height = 512;
  const sCtx = sunCanvas.getContext('2d');
  if (sCtx) {
    sCtx.clearRect(0, 0, 512, 512);
    const beams = [
      { x: 356, y: 150, rx: 195, ry: 82, rot: -0.58, a: 0.38 },
      { x: 295, y: 245, rx: 185, ry: 72, rot: -0.58, a: 0.34 },
      { x: 180, y: 118, rx: 140, ry: 60, rot: -0.58, a: 0.24 },
    ];
    for (const b of beams) {
      sCtx.save();
      sCtx.translate(b.x, b.y);
      sCtx.rotate(b.rot);
      sCtx.scale(1, b.ry / b.rx);
      const rg = sCtx.createRadialGradient(0, 0, 6, 0, 0, b.rx);
      rg.addColorStop(0, `rgba(255,248,232,${b.a})`);
      rg.addColorStop(0.55, `rgba(255,244,224,${b.a * 0.45})`);
      rg.addColorStop(1, 'rgba(255,244,224,0)');
      sCtx.fillStyle = rg;
      sCtx.beginPath();
      sCtx.arc(0, 0, b.rx, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.restore();
    }
  }
  const sunPatchTex = new THREE.CanvasTexture(sunCanvas);
  sunPatchTex.colorSpace = THREE.SRGBColorSpace;
  const sunPatch = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshBasicMaterial({ map: sunPatchTex, transparent: true, depthWrite: false, opacity: 0.85 })
  );
  sunPatch.rotation.x = -Math.PI / 2;
  sunPatch.position.set(1.3, 0.004, -0.4);
  root.add(sunPatch);

  // Dark grounded shadow texture for sharp perimeter wall & interior furniture contrast
  const aoCanvas = document.createElement('canvas');
  aoCanvas.width = 256;
  aoCanvas.height = 256;
  const aoCtx = aoCanvas.getContext('2d');
  if (aoCtx) {
    const sg = aoCtx.createRadialGradient(128, 128, 18, 128, 128, 124);
    sg.addColorStop(0, 'rgba(22,22,24,0.68)');
    sg.addColorStop(0.58, 'rgba(22,22,24,0.34)');
    sg.addColorStop(1, 'rgba(22,22,24,0)');
    aoCtx.fillStyle = sg;
    aoCtx.fillRect(0, 0, 256, 256);
  }
  const aoTex = new THREE.CanvasTexture(aoCanvas);
  const addContactShadow = (x: number, y: number, z: number, sx: number, sz: number, opacity = 0.72) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(sx, sz),
      new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, opacity })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    root.add(m);
  };

  // Sharp grounded dark perimeter contact shadow under outer walls (front-left/front-right direction)
  addContactShadow(-0.62, 0.005, 0.45, 7.2, 6.8, isSoftwareGl ? 0.92 : 0.6);

  // ------------------------------------------------------------------
  // 2. SQUARE ARCHITECTURAL CUTAWAY SHELL + OPEN FRONT ENTRY GAP
  // ------------------------------------------------------------------
  const roomW = 4.9;
  const roomD = 4.9;
  const halfW = roomW / 2; // 2.45
  const halfD = roomD / 2; // 2.45
  const slabH = 0.14;
  const wallT = 0.22;
  const backH = 2.22;
  const frontH = 0.56;
  const floorY = slabH;
  const wallX = -halfW + wallT; // -2.23
  const wallZ = -halfD + wallT; // -2.23

  // Raised architectural base plinth (grey concrete skirt visible around all 4 outer faces)
  const slab = new THREE.Mesh(new THREE.BoxGeometry(roomW, slabH, roomD), plinthGreyMat);
  slab.position.set(0, slabH / 2, 0);
  root.add(slab);

  // Warm speckled terrazzo square tile floor inside showroom + clean threshold into entry
  const terrazzoFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(roomW - wallT * 2 + 0.04, roomD - wallT * 2 + 0.04),
    terrazzoMat
  );
  terrazzoFloor.rotation.x = -Math.PI / 2;
  terrazzoFloor.position.set(0, floorY + 0.003, 0);
  root.add(terrazzoFloor);

  // Entry threshold terrazzo strip flush through the front-left entry gap
  const threshold = new THREE.Mesh(new THREE.PlaneGeometry(1.06, wallT + 0.02), terrazzoMat);
  threshold.rotation.x = -Math.PI / 2;
  threshold.position.set(-0.34, floorY + 0.004, halfD - wallT / 2);
  root.add(threshold);

  // Full-height Left Back Wall (x = -2.34)
  const leftBackWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, backH, roomD), offWhiteWallMat);
  leftBackWall.position.set(-halfW + wallT / 2, floorY + backH / 2, 0);
  root.add(leftBackWall);

  // Full-height Right Back Wall (z = -2.34)
  const rightBackWall = new THREE.Mesh(new THREE.BoxGeometry(roomW - wallT, backH, wallT), offWhiteWallMat);
  rightBackWall.position.set(wallT / 2, floorY + backH / 2, -halfD + wallT / 2);
  root.add(rightBackWall);

  // Front-Left low beveled cutaway wall WITH OPEN ENTRY GAP (-0.86 to +0.18)
  const flLeftSeg = makeRoundedBox(1.58, frontH, wallT, 0.014, 0.012, offWhiteWallMat);
  flLeftSeg.position.set(-halfW + 1.58 / 2, floorY + frontH / 2, halfD - wallT / 2);
  const flRightSeg = makeRoundedBox(2.26, frontH, wallT, 0.014, 0.012, offWhiteWallMat);
  flRightSeg.position.set(halfW - 2.26 / 2, floorY + frontH / 2, halfD - wallT / 2);
  root.add(flLeftSeg, flRightSeg);

  // Front-Right low beveled cutaway wall (clean non-overlapping span between back-right wall and front corner)
  const frontRightWall = makeRoundedBox(wallT, frontH, roomD - wallT * 2, 0.014, 0.012, offWhiteWallMat);
  frontRightWall.position.set(halfW - wallT / 2, floorY + frontH / 2, 0);
  root.add(frontRightWall);

  // Crisp subtle interior wall baseboards
  const baseL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, roomD - wallT * 2), plinthGreyMat);
  baseL.position.set(wallX + 0.01, floorY + 0.04, 0);
  const baseR = new THREE.Mesh(new THREE.BoxGeometry(roomW - wallT * 2, 0.08, 0.02), plinthGreyMat);
  baseR.position.set(0, floorY + 0.04, wallZ + 0.01);
  root.add(baseL, baseR);

  // ------------------------------------------------------------------
  // 3. WALL ACCESSORY RACKS + CHARCOAL SERVICE ALCOVE (LEFT & RIGHT BACK WALLS)
  // ------------------------------------------------------------------
  const racksGroup = new THREE.Group();
  root.add(racksGroup);

  const retailBoxColors = [0xf4f1eb, 0x262a31, 0xd4cdc2, 0x3b6e8c, 0x9e3b38, 0x397062];

  // Helper to populate recessed oak display bays cleanly with shelves & retail boxes
  const buildOakDisplayBay = (
    alongLeftWall: boolean,
    centerCoord: number,
    span: number,
    includeShelves: boolean,
    includeTv = false
  ) => {
    const bay = new THREE.Group();
    const depth = 0.28;
    const bayBottom = 0.36;
    const bayTop = 1.92;
    const bayH = bayTop - bayBottom;

    // Lower & upper white architectural cabinetry headers/plinths
    const lowCab = new THREE.Mesh(
      alongLeftWall
        ? new THREE.BoxGeometry(depth, bayBottom, span)
        : new THREE.BoxGeometry(span, bayBottom, depth),
      creamCabinetMat
    );
    lowCab.position.set(
      alongLeftWall ? wallX + depth / 2 : centerCoord,
      floorY + bayBottom / 2,
      alongLeftWall ? centerCoord : wallZ + depth / 2
    );
    const upCab = new THREE.Mesh(
      alongLeftWall
        ? new THREE.BoxGeometry(depth, 0.3, span)
        : new THREE.BoxGeometry(span, 0.3, depth),
      offWhiteWallMat
    );
    upCab.position.set(
      alongLeftWall ? wallX + depth / 2 : centerCoord,
      floorY + bayTop + 0.15,
      alongLeftWall ? centerCoord : wallZ + depth / 2
    );
    bay.add(lowCab, upCab);

    // Warm light-oak surround frame + inner backboard
    const backBoard = new THREE.Mesh(
      alongLeftWall
        ? new THREE.BoxGeometry(0.03, bayH, span - 0.04)
        : new THREE.BoxGeometry(span - 0.04, bayH, 0.03),
      oakMat
    );
    backBoard.position.set(
      alongLeftWall ? wallX + 0.015 : centerCoord,
      floorY + bayBottom + bayH / 2,
      alongLeftWall ? centerCoord : wallZ + 0.015
    );
    bay.add(backBoard);

    for (const side of [-1, 1]) {
      const stile = new THREE.Mesh(
        alongLeftWall
          ? new THREE.BoxGeometry(depth, bayH, 0.045)
          : new THREE.BoxGeometry(0.045, bayH, depth),
        oakMat
      );
      stile.position.set(
        alongLeftWall ? wallX + depth / 2 : centerCoord + side * (span / 2 - 0.022),
        floorY + bayBottom + bayH / 2,
        alongLeftWall ? centerCoord + side * (span / 2 - 0.022) : wallZ + depth / 2
      );
      bay.add(stile);
    }

    // Warm recessed top cove LED strip glow
    const ledBar = new THREE.Mesh(
      alongLeftWall
        ? new THREE.BoxGeometry(0.08, 0.02, span - 0.1)
        : new THREE.BoxGeometry(span - 0.1, 0.02, 0.08),
      warmLedMat
    );
    ledBar.position.set(
      alongLeftWall ? wallX + depth - 0.05 : centerCoord,
      floorY + bayTop - 0.02,
      alongLeftWall ? centerCoord : wallZ + depth - 0.05
    );
    bay.add(ledBar);

    if (includeShelves) {
      // 3 warm light-oak shelves + dense stock of boxed phones & hanging accessory packs
      for (let sIdx = 0; sIdx < 3; sIdx++) {
        const sy = floorY + 0.72 + sIdx * 0.38;
        const shelf = new THREE.Mesh(
          alongLeftWall
            ? new THREE.BoxGeometry(depth - 0.04, 0.028, span - 0.08)
            : new THREE.BoxGeometry(span - 0.08, 0.028, depth - 0.04),
          oakMat
        );
        shelf.position.set(
          alongLeftWall ? wallX + (depth - 0.04) / 2 : centerCoord,
          sy,
          alongLeftWall ? centerCoord : wallZ + (depth - 0.04) / 2
        );
        bay.add(shelf);

        const count = 8;
        for (let i = 0; i < count; i++) {
          const offset = -span * 0.41 + (i / (count - 1)) * (span * 0.82);
          const colHex = retailBoxColors[(i + sIdx * 2) % retailBoxColors.length];
          const boxMat = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.55 });
          const bh = 0.16 + ((i + sIdx) % 3) * 0.035;
          const bw = 0.085;
          const bd = 0.06;
          const item = new THREE.Mesh(
            alongLeftWall ? new THREE.BoxGeometry(bd, bh, bw) : new THREE.BoxGeometry(bw, bh, bd),
            boxMat
          );
          item.position.set(
            alongLeftWall ? wallX + 0.12 : centerCoord + offset,
            sy + 0.015 + bh / 2,
            alongLeftWall ? centerCoord + offset : wallZ + 0.12
          );
          bay.add(item);
        }
      }
    }

    if (includeTv) {
      const tvW = 0.54;
      const tvH = 0.34;
      const tvGroup = new THREE.Group();
      tvGroup.position.set(centerCoord - 0.12, floorY + 1.44, wallZ + 0.055);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(tvW, tvH, 0.026), darkTrimMat);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(tvW - 0.03, tvH - 0.03), wallTvScreenMat);
      screen.position.z = 0.015;
      tvGroup.add(frame, screen);
      bay.add(tvGroup);

      // Accessory packs hanging beside the wall TV + lower ledge tablets
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          const px = centerCoord + 0.25 + c * 0.105;
          const py = floorY + 1.18 + r * 0.28;
          const pack = new THREE.Mesh(
            new THREE.BoxGeometry(0.075, 0.16, 0.04),
            new THREE.MeshStandardMaterial({
              color: retailBoxColors[(r * 4 + c) % retailBoxColors.length],
              roughness: 0.55,
            })
          );
          pack.position.set(px, py, wallZ + 0.07);
          bay.add(pack);
        }
      }
      // Bottom oak ledge with upright tablet displays
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(span - 0.08, 0.04, depth), oakMat);
      ledge.position.set(centerCoord, floorY + 0.4, wallZ + depth / 2);
      bay.add(ledge);
      for (let t = 0; t < 4; t++) {
        const tab = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.014), darkTrimMat);
        tab.position.set(centerCoord - 0.36 + t * 0.24, floorY + 0.5, wallZ + 0.14);
        tab.rotation.x = -0.18;
        bay.add(tab);
      }
    }

    racksGroup.add(bay);
  };

  // Left Wall Bays: front oak rack + rear oak rack
  buildOakDisplayBay(true, 1.38, 1.32, true, false);
  buildOakDisplayBay(true, -1.42, 1.38, true, false);

  // Left Wall Center Charcoal Accent Service Bench Portal (z = -0.68 to +0.68)
  const leftArch = new THREE.Group();
  const archSpan = 1.34;
  const archDepth = 0.32;
  const lArchHeader = new THREE.Mesh(new THREE.BoxGeometry(archDepth, 0.24, archSpan), charcoalMat);
  lArchHeader.position.set(wallX + archDepth / 2, floorY + 2.1, 0);
  leftArch.add(lArchHeader);
  for (const dz of [-archSpan / 2 + 0.06, archSpan / 2 - 0.06]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(archDepth, 2.22, 0.12), charcoalMat);
    col.position.set(wallX + archDepth / 2, floorY + 1.11, dz);
    leftArch.add(col);
  }
  const benchBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, archSpan - 0.26), creamCabinetMat);
  benchBase.position.set(wallX + 0.23, floorY + 0.36, 0);
  const benchTop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, archSpan - 0.24), oakMat);
  benchTop.position.set(wallX + 0.25, floorY + 0.74, 0);
  const benchShelf = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, archSpan - 0.28), oakMat);
  benchShelf.position.set(wallX + 0.14, floorY + 1.48, 0);
  const benchLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, archSpan - 0.32), warmLedMat);
  benchLed.position.set(wallX + 0.22, floorY + 1.96, 0);
  // Tech repair laptop & oscilloscope on service bench
  const repairPad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.44), darkTrimMat);
  repairPad.position.set(wallX + 0.28, floorY + 0.77, 0.05);
  const scope = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.22), charcoalMat);
  scope.position.set(wallX + 0.22, floorY + 0.84, -0.34);
  leftArch.add(benchBase, benchTop, benchShelf, benchLed, repairPad, scope);
  racksGroup.add(leftArch);

  // Right Back Wall Bays: back-corner accessory rack + far-right TV/accessory bay
  buildOakDisplayBay(false, -1.38, 1.38, true, false);
  buildOakDisplayBay(false, 1.52, 1.3, false, true);

  registerCutawayTargets(racksGroup, 'wall-accessory-racks');

  // ------------------------------------------------------------------
  // 4. BILLING COUNTER + CHARCOAL BACK PORTAL + BARSTOOLS + PENDANTS (BACK-RIGHT)
  // ------------------------------------------------------------------
  const billingGroup = new THREE.Group();
  root.add(billingGroup);

  // Back-right charcoal portal credenza (x = -0.62 to +0.80) behind billing counter
  const rArchSpan = 1.38;
  const rArchX = 0.09;
  const rArchHeader = new THREE.Mesh(new THREE.BoxGeometry(rArchSpan, 0.24, 0.3), charcoalMat);
  rArchHeader.position.set(rArchX, floorY + 2.1, wallZ + 0.15);
  billingGroup.add(rArchHeader);
  for (const dx of [-rArchSpan / 2 + 0.06, rArchSpan / 2 - 0.06]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.22, 0.3), charcoalMat);
    col.position.set(rArchX + dx, floorY + 1.11, wallZ + 0.15);
    billingGroup.add(col);
  }
  const backCredenza = new THREE.Mesh(new THREE.BoxGeometry(rArchSpan - 0.26, 0.72, 0.44), creamCabinetMat);
  backCredenza.position.set(rArchX, floorY + 0.36, wallZ + 0.22);
  const backCreTop = new THREE.Mesh(new THREE.BoxGeometry(rArchSpan - 0.24, 0.036, 0.46), oakMat);
  backCreTop.position.set(rArchX, floorY + 0.74, wallZ + 0.23);
  const backCreLed = new THREE.Mesh(new THREE.BoxGeometry(rArchSpan - 0.32, 0.018, 0.06), warmLedMat);
  backCreLed.position.set(rArchX, floorY + 1.96, wallZ + 0.22);
  const receiptPrinter = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.2), darkTrimMat);
  receiptPrinter.position.set(rArchX + 0.26, floorY + 0.83, wallZ + 0.22);
  billingGroup.add(backCredenza, backCreTop, backCreLed, receiptPrinter);

  // Main long Billing & Service Counter (two-tone charcoal base + white L-waterfall counter)
  const bCounterX = 0.24;
  const bCounterZ = -1.04;
  const bCore = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.84, 0.56), charcoalMat);
  bCore.position.set(bCounterX, floorY + 0.42, bCounterZ);
  const bWrapTop = makeRoundedBox(1.5, 0.08, 0.64, 0.018, 0.008, offWhiteWallMat);
  bWrapTop.position.set(bCounterX, floorY + 0.88, bCounterZ);
  const bSideLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.86, 0.64), offWhiteWallMat);
  bSideLeg.position.set(bCounterX - 0.71, floorY + 0.43, bCounterZ);
  billingGroup.add(bCore, bWrapTop, bSideLeg);

  // Dual POS touch checkout terminals + card reader + tiny desk plant
  for (const px of [bCounterX - 0.34, bCounterX + 0.28]) {
    const posStand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.032, 0.14, 14), darkTrimMat);
    posStand.position.set(px, floorY + 0.99, bCounterZ + 0.02);
    const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.17, 0.018), darkTrimMat);
    posScreen.position.set(px, floorY + 1.1, bCounterZ + 0.04);
    posScreen.rotation.x = 0.26;
    const posUi = new THREE.Mesh(new THREE.PlaneGeometry(0.23, 0.14), posScreenMat);
    posUi.position.set(px, floorY + 1.1, bCounterZ + 0.052);
    posUi.rotation.x = 0.26;
    const tapTerminal = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.03, 0.11), darkTrimMat);
    tapTerminal.position.set(px + 0.18, floorY + 0.935, bCounterZ + 0.12);
    billingGroup.add(posStand, posScreen, posUi, tapTerminal);
  }

  // 2 sleek dark charcoal barstools in front of the billing counter
  for (const sx of [bCounterX - 0.24, bCounterX + 0.26]) {
    const stool = new THREE.Group();
    stool.position.set(sx, floorY, bCounterZ + 0.52);
    const seat = makeRoundedBox(0.32, 0.055, 0.3, 0.05, 0.012, charcoalMat);
    seat.position.y = 0.6;
    for (const [lx, lz] of [
      [-0.12, -0.11],
      [0.12, -0.11],
      [-0.12, 0.11],
      [0.12, 0.11],
    ]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.011, 0.58, 10), darkTrimMat);
      leg.position.set(lx, 0.29, lz);
      stool.add(leg);
    }
    const ring = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.22), darkTrimMat);
    ring.position.y = 0.22;
    stool.add(seat, ring);
    billingGroup.add(stool);
  }

  // 2 dark matte dome pendant lamps hanging directly over the billing counter
  for (const lx of [bCounterX - 0.28, bCounterX + 0.34]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.65, 8), darkTrimMat);
    cord.position.set(lx, floorY + 1.98, bCounterZ + 0.04);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      charcoalMat
    );
    dome.position.set(lx, floorY + 1.66, bCounterZ + 0.04);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), warmLedMat);
    bulb.position.set(lx, floorY + 1.64, bCounterZ + 0.04);
    billingGroup.add(cord, dome, bulb);
  }

  addContactShadow(bCounterX, floorY + 0.009, bCounterZ + 0.08, 1.75, 1.15, 0.58);
  registerCutawayTargets(billingGroup, 'billing-counter');

  // ------------------------------------------------------------------
  // 5. GLASS DISPLAY CASES (LEFT & RIGHT ACCESSORY VITRINES)
  // ------------------------------------------------------------------
  const glassCasesGroup = new THREE.Group();
  root.add(glassCasesGroup);

  const buildGlassVitrine = (
    x: number,
    z: number,
    rotY: number,
    w: number,
    d: number,
    baseMat: THREE.Material
  ) => {
    const g = new THREE.Group();
    g.position.set(x, floorY, z);
    g.rotation.y = rotY;

    const baseH = 0.48;
    const glassH = 0.42;
    const plinth = makeRoundedBox(w, baseH, d, 0.014, 0.008, baseMat);
    plinth.position.y = baseH / 2;
    g.add(plinth);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(w - 0.05, 0.025, d - 0.05), creamCabinetMat);
    deck.position.y = baseH + 0.014;
    g.add(deck);

    // Clear illuminated vitrine enclosure + slim dark metallic edge rails
    const glassBox = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, glassH, d - 0.04), vitrineGlassMat);
    glassBox.position.y = baseH + 0.02 + glassH / 2;
    glassBox.renderOrder = 4;
    const topCap = new THREE.Mesh(new THREE.BoxGeometry(w - 0.03, 0.016, d - 0.03), vitrineGlassMat);
    topCap.position.y = baseH + 0.02 + glassH;
    g.add(glassBox, topCap);

    // Vertical slim steel corner posts on glass vitrine
    for (const [cx, cz] of [
      [-(w - 0.045) / 2, -(d - 0.045) / 2],
      [(w - 0.045) / 2, -(d - 0.045) / 2],
      [-(w - 0.045) / 2, (d - 0.045) / 2],
      [(w - 0.045) / 2, (d - 0.045) / 2],
    ]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, glassH, 8), steelMat);
      post.position.set(cx, baseH + 0.02 + glassH / 2, cz);
      g.add(post);
    }

    // Accessories inside glass case (earbuds cases, watches & gold/titanium flagships)
    for (let i = 0; i < 4; i++) {
      const ix = -w * 0.32 + i * (w * 0.21);
      const pod = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.05, d * 0.45),
        i % 2 === 0 ? steelMat : darkTrimMat
      );
      pod.position.set(ix, baseH + 0.05, 0);
      g.add(pod);
    }

    glassCasesGroup.add(g);
    addContactShadow(x, floorY + 0.009, z, w + 0.35, d + 0.35, 0.56);
  };

  // Left-front charcoal-base glass vitrine showcase
  buildGlassVitrine(-1.32, 0.92, 0, 0.92, 0.46, charcoalMat);
  // Right-front light-oak/white accessory display & glass case counter
  buildGlassVitrine(1.18, 0.94, 0, 0.96, 0.46, oakMat);

  registerCutawayTargets(glassCasesGroup, 'glass-display-cases');

  // ------------------------------------------------------------------
  // 6. CENTER PHONE DEMO TABLES (PHONES, TABLETS & LAPTOPS ON ISLANDS)
  // ------------------------------------------------------------------
  const demoTablesGroup = new THREE.Group();
  root.add(demoTablesGroup);

  const addPhonesToTable = (
    parent: THREE.Group,
    tableW: number,
    tableY: number,
    rows: number,
    cols: number,
    useLaptops: boolean
  ) => {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = -tableW * 0.34 + (cols > 1 ? (c / (cols - 1)) * (tableW * 0.68) : 0);
        const pz = (r === 0 ? -1 : 1) * 0.14;
        if (useLaptops) {
          const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.012, 0.13), steelMat);
          lapBase.position.set(px, tableY + 0.008, pz);
          const lapLid = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.125, 0.01), steelMat);
          lapLid.position.set(px, tableY + 0.068, pz - 0.06);
          lapLid.rotation.x = -0.24;
          const lapUi = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.105), laptopScreenMat);
          lapUi.position.set(px, tableY + 0.068, pz - 0.053);
          lapUi.rotation.x = -0.24;
          parent.add(lapBase, lapLid, lapUi);
        } else {
          const stand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.036, 0.05), creamCabinetMat);
          stand.position.set(px, tableY + 0.018, pz);
          const phone = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.115, 0.01), darkTrimMat);
          phone.position.set(px, tableY + 0.068, pz);
          phone.rotation.x = -0.45;
          const ui = new THREE.Mesh(new THREE.PlaneGeometry(0.062, 0.102), phoneScreenMat);
          ui.position.set(px, tableY + 0.071, pz + 0.006);
          ui.rotation.x = -0.45;
          parent.add(stand, phone, ui);
        }
      }
    }
  };

  // Island 1 (back-left center): Dark charcoal pedestal + light-oak chamfered top + phones/tablets
  const island1 = new THREE.Group();
  island1.position.set(-0.76, floorY, -0.48);
  const i1Base = makeRoundedBox(1.12, 0.66, 0.56, 0.018, 0.01, charcoalMat);
  i1Base.position.y = 0.33;
  const i1Top = makeRoundedBox(1.2, 0.06, 0.64, 0.02, 0.008, oakMat);
  i1Top.position.y = 0.69;
  island1.add(i1Base, i1Top);
  addPhonesToTable(island1, 1.04, 0.72, 2, 3, false);
  demoTablesGroup.add(island1);
  addContactShadow(-0.76, floorY + 0.009, -0.48, 1.5, 0.9, 0.58);

  // Island 2 (front-left center): Charcoal legs + off-white top + smartphone stands
  const island2 = new THREE.Group();
  island2.position.set(-0.32, floorY, 0.88);
  for (const dx of [-0.46, 0.46]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.5), charcoalMat);
    leg.position.set(dx, 0.35, 0);
    island2.add(leg);
  }
  const i2Top = makeRoundedBox(1.08, 0.055, 0.56, 0.018, 0.008, offWhiteWallMat);
  i2Top.position.y = 0.72;
  island2.add(i2Top);
  addPhonesToTable(island2, 0.94, 0.75, 2, 3, false);
  demoTablesGroup.add(island2);
  addContactShadow(-0.32, floorY + 0.009, 0.88, 1.38, 0.82, 0.56);

  // Island 3 (center): Full light-oak slab legs & top + laptops showcase
  const island3 = new THREE.Group();
  island3.position.set(0.38, floorY, 0.14);
  for (const dx of [-0.46, 0.46]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.5), oakMat);
    leg.position.set(dx, 0.35, 0);
    island3.add(leg);
  }
  const i3Top = makeRoundedBox(1.08, 0.055, 0.56, 0.018, 0.008, oakMat);
  i3Top.position.y = 0.72;
  island3.add(i3Top);
  addPhonesToTable(island3, 0.9, 0.75, 2, 2, true);
  demoTablesGroup.add(island3);
  addContactShadow(0.38, floorY + 0.009, 0.14, 1.38, 0.82, 0.56);

  // High consultation bar table + 2 oak stools on right side
  const barTable = new THREE.Group();
  barTable.position.set(1.56, floorY, -0.36);
  for (const dx of [-0.36, 0.36]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 0.4), oakMat);
    leg.position.set(dx, 0.45, 0);
    barTable.add(leg);
  }
  const barTop = makeRoundedBox(0.92, 0.05, 0.48, 0.016, 0.008, offWhiteWallMat);
  barTop.position.y = 0.92;
  barTable.add(barTop);
  addPhonesToTable(barTable, 0.78, 0.945, 2, 2, false);
  for (const sx of [-0.2, 0.2]) {
    const bSeat = makeRoundedBox(0.24, 0.04, 0.24, 0.04, 0.008, creamCabinetMat);
    bSeat.position.set(sx, 0.62, 0.34);
    const bStem = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.58, 0.18), oakMat);
    bStem.position.set(sx, 0.31, 0.34);
    barTable.add(bSeat, bStem);
  }
  demoTablesGroup.add(barTable);
  addContactShadow(1.56, floorY + 0.009, -0.3, 1.15, 0.86, 0.52);

  registerCutawayTargets(demoTablesGroup, 'phone-demo-tables');

  // ------------------------------------------------------------------
  // 7. CUSTOMER LOUNGE (3 ROUNDED ARMCHAIRS + ROUND COFFEE TABLE NEAR ENTRY)
  // ------------------------------------------------------------------
  const loungeGroup = new THREE.Group();
  const lx = 0.46;
  const lz = 1.62;
  loungeGroup.position.set(lx, floorY, lz);
  root.add(loungeGroup);

  // Round light-oak coffee table
  const cTop = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.036, 28), oakMat);
  cTop.position.y = 0.38;
  const cPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 0.37, 20), oakMat);
  cPedestal.position.y = 0.185;
  // Demo tablet + mini table plant on coffee table
  const cTablet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.19), darkTrimMat);
  cTablet.position.set(0.06, 0.405, 0.02);
  cTablet.rotation.y = 0.45;
  const cPot = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.065, 14), creamCabinetMat);
  cPot.position.set(-0.08, 0.43, -0.05);
  const cPlant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), foliageMat);
  cPlant.position.set(-0.08, 0.48, -0.05);
  loungeGroup.add(cTop, cPedestal, cTablet, cPot, cPlant);

  // 3 Plush rounded warm-taupe upholstered armchairs facing coffee table
  const buildArmchair = (px: number, pz: number, rotY: number) => {
    const ch = new THREE.Group();
    ch.position.set(px, 0, pz);
    ch.rotation.y = rotY;
    for (const [ax, az] of [
      [-0.17, -0.15],
      [0.17, -0.15],
      [-0.17, 0.15],
      [0.17, 0.15],
    ]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.01, 0.16, 10), oakMat);
      leg.position.set(ax, 0.08, az);
      ch.add(leg);
    }
    const baseCushion = makeRoundedBox(0.46, 0.15, 0.44, 0.14, 0.035, loungeFabricMat);
    baseCushion.position.y = 0.24;
    const backShell = makeRoundedBox(0.46, 0.34, 0.14, 0.12, 0.035, loungeFabricMat);
    backShell.position.set(0, 0.42, -0.16);
    for (const sx of [-0.2, 0.2]) {
      const arm = makeRoundedBox(0.11, 0.24, 0.36, 0.05, 0.025, loungeFabricMat);
      arm.position.set(sx, 0.35, -0.02);
      ch.add(arm);
    }
    ch.add(baseCushion, backShell);
    loungeGroup.add(ch);
  };

  buildArmchair(-0.56, -0.04, Math.PI * 0.48);
  buildArmchair(0.04, -0.44, 0.05);
  buildArmchair(0.56, -0.02, -Math.PI * 0.48);

  addContactShadow(lx, floorY + 0.009, lz - 0.12, 1.45, 1.15, 0.56);
  registerCutawayTargets(loungeGroup, 'customer-lounge');

  enableShowroomShadows(root, isSoftwareGl);

  const focusTargets: CutawayEquipmentTarget[] = [
    {
      id: 'phone-demo-tables',
      labelEn: 'Phone Demo Tables',
      labelHi: 'फोन डेमो टेबल',
      cameraPosition: [2.15, 2.55, 2.45],
      target: [-0.15, 0.65, 0.15],
    },
    {
      id: 'wall-accessory-racks',
      labelEn: 'Wall Accessory Racks',
      labelHi: 'वॉल एक्सेसरी रैक',
      cameraPosition: [1.35, 2.5, 1.45],
      target: [-1.45, 1.2, -0.85],
    },
    {
      id: 'billing-counter',
      labelEn: 'Billing Counter',
      labelHi: 'बिलिंग काउंटर',
      cameraPosition: [1.7, 2.45, 1.2],
      target: [0.22, 0.92, -1.15],
    },
    {
      id: 'glass-display-cases',
      labelEn: 'Glass Display Cases',
      labelHi: 'ग्लास डिस्प्ले केस',
      cameraPosition: [1.4, 2.15, 2.65],
      target: [-0.15, 0.68, 0.94],
    },
    {
      id: 'customer-lounge',
      labelEn: 'Customer Lounge',
      labelHi: 'कस्टमर लाउंज',
      cameraPosition: [1.95, 2.05, 3.25],
      target: [0.46, 0.52, 1.54],
    },
  ];

  return {
    root,
    // Exact compact isometric scale so ALL 4 outer walls & corners fit with clear concrete margin
    defaultCamera: {
      position: [7.45, 6.35, 7.45],
      target: [0.0, 0.82, 0.0],
    },
    focusTargets,
    animate: (elapsed: number) => {
      warmLedMat.emissiveIntensity = 1.3 + Math.sin(elapsed * 1.6) * 0.06;
    },
    dispose: () => {
      disposeObject3D(root);
      sunPatchTex.dispose();
      aoTex.dispose();
    },
  };
}
