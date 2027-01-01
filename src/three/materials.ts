import * as THREE from 'three';
import { createBrushedMetalTexture } from './webglSupport';

export type StudioAnimateFn = (elapsed: number, dt: number, speed: number) => void;

export interface StudioMaterialKit {
  brushedTitanium: THREE.MeshPhysicalMaterial;
  darkSlateMetal: THREE.MeshStandardMaterial;
  anodizedCarbon: THREE.MeshStandardMaterial;
  polishedGold: THREE.MeshPhysicalMaterial;
  warmCopper: THREE.MeshStandardMaterial;
  limestone: THREE.MeshStandardMaterial;
  waterReflective: THREE.MeshPhysicalMaterial;
  cyanEmissive: THREE.MeshStandardMaterial;
  purpleEmissive: THREE.MeshStandardMaterial;
  amberEmissive: THREE.MeshStandardMaterial;
  crimsonEmissive: THREE.MeshStandardMaterial;
  cobaltEmissive: THREE.MeshStandardMaterial;
  emeraldEmissive: THREE.MeshStandardMaterial;
  sapphireGlass: THREE.MeshPhysicalMaterial;
  holoWireCyan: THREE.MeshBasicMaterial;
  holoWirePurple: THREE.MeshBasicMaterial;
}

export function createStudioMaterialKit(isSoftwareGl: boolean): StudioMaterialKit {
  const brushedMap = createBrushedMetalTexture();

  const brushedTitanium = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    metalness: 0.92,
    roughness: 0.28,
    bumpMap: brushedMap,
    bumpScale: 0.012,
    anisotropy: 0.75,
    clearcoat: 0.16,
    clearcoatRoughness: 0.34,
    envMapIntensity: 0.68,
  });

  const darkSlateMetal = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.86,
    roughness: 0.34,
    bumpMap: brushedMap,
    bumpScale: 0.01,
    envMapIntensity: 0.65,
  });

  const anodizedCarbon = new THREE.MeshStandardMaterial({
    color: 0x0b101d,
    metalness: 0.72,
    roughness: 0.4,
    bumpMap: brushedMap,
    bumpScale: 0.012,
    envMapIntensity: 0.6,
  });

  const polishedGold = new THREE.MeshPhysicalMaterial({
    color: 0xd99b26,
    metalness: 0.92,
    roughness: 0.25,
    bumpMap: brushedMap,
    bumpScale: 0.008,
    anisotropy: 0.75,
    clearcoat: 0.2,
    clearcoatRoughness: 0.32,
    envMapIntensity: 0.72,
  });

  const warmCopper = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    metalness: 0.9,
    roughness: 0.28,
    bumpMap: brushedMap,
    bumpScale: 0.008,
    envMapIntensity: 0.68,
  });

  const limestone = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.1,
    roughness: 0.78,
    envMapIntensity: 0.55,
  });

  const waterReflective = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    metalness: 0.22,
    roughness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14,
    envMapIntensity: 0.65,
  });

  const cyanEmissive = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0891b2,
    emissiveIntensity: 0.72,
    metalness: 0.42,
    roughness: 0.26,
  });

  const purpleEmissive = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x7e22ce,
    emissiveIntensity: 0.72,
    metalness: 0.42,
    roughness: 0.26,
  });

  const amberEmissive = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.68,
    metalness: 0.42,
    roughness: 0.28,
  });

  const crimsonEmissive = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xbe123c,
    emissiveIntensity: 0.72,
    metalness: 0.38,
    roughness: 0.28,
  });

  const cobaltEmissive = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.68,
    metalness: 0.45,
    roughness: 0.28,
  });

  const emeraldEmissive = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x047857,
    emissiveIntensity: 0.68,
    metalness: 0.38,
    roughness: 0.28,
  });

  const sapphireGlass = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    metalness: 0.08,
    roughness: 0.12,
    transmission: isSoftwareGl ? 0 : 0.84,
    transparent: true,
    opacity: isSoftwareGl ? 0.28 : 1,
    ior: 1.52,
    thickness: 1.0,
    attenuationColor: new THREE.Color(0x60a5fa),
    attenuationDistance: 2.2,
    clearcoat: 0.35,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.62,
    depthWrite: false,
  });

  const holoWireCyan = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    wireframe: true,
    transparent: true,
    opacity: 0.32,
  });

  const holoWirePurple = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    wireframe: true,
    transparent: true,
    opacity: 0.34,
  });

  return {
    brushedTitanium,
    darkSlateMetal,
    anodizedCarbon,
    polishedGold,
    warmCopper,
    limestone,
    waterReflective,
    cyanEmissive,
    purpleEmissive,
    amberEmissive,
    crimsonEmissive,
    cobaltEmissive,
    emeraldEmissive,
    sapphireGlass,
    holoWireCyan,
    holoWirePurple,
  };
}

/**
 * Custom GLSL Fresnel hologram aura shader material with pulsing time uniform
 */
export function createFresnelHologramMaterial(
  baseHex = 0x1e1b4b,
  rimHex = 0x22d3ee,
  opacity = 0.56
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color(baseHex) },
      uRimColor: { value: new THREE.Color(rimHex) },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      varying vec3 vNormalDir;
      varying vec3 vWorldPos;
      void main() {
        vNormalDir = normalize(normalMatrix * normal);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uRimColor;
      uniform float uOpacity;
      varying vec3 vNormalDir;
      varying vec3 vWorldPos;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float ndotv = clamp(abs(dot(viewDir, normalize(vNormalDir))), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.7);
        float scan = 0.88 + 0.12 * sin(vWorldPos.y * 16.0 - uTime * 3.0);
        vec3 col = mix(uBaseColor, uRimColor * 0.78, fresnel) * scan;
        gl_FragColor = vec4(col, clamp(uOpacity * (0.24 + fresnel * 0.66), 0.12, 0.72));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

/**
 * Floating luminous micro-particle field for luxury 3D hologram chambers
 */
export function createOrbitingParticles(
  count = 140,
  minRadius = 1.45,
  maxRadius = 2.65,
  colorHex = 0xc084fc
): THREE.Points {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = minRadius + ((i * 37) % 100) / 100 * (maxRadius - minRadius);
    positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    positions[i * 3 + 1] = Math.cos(phi) * r * 0.72;
    positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: colorHex,
    size: 0.032,
    transparent: true,
    opacity: 0.56,
    sizeAttenuation: true,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

export function buildGearMesh(
  radius: number,
  toothCount: number,
  thickness: number,
  mat: THREE.Material
): THREE.Mesh {
  const shape = new THREE.Shape();
  const innerR = radius * 0.86;
  const outerR = radius * 1.06;
  const step = (Math.PI * 2) / toothCount;

  for (let i = 0; i < toothCount; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.35;
    const a3 = a0 + step * 0.65;
    const a4 = a0 + step * 0.8;
    if (i === 0) {
      shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    } else {
      shape.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    }
    shape.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, radius * 0.34, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: Math.min(0.015, thickness * 0.15),
    bevelSize: Math.min(0.012, radius * 0.04),
    bevelSegments: 2,
  });
  geo.center();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

export function disposeObject3D(root: THREE.Object3D): void {
  const disposedGeos = new Set<THREE.BufferGeometry>();
  const disposedMats = new Set<THREE.Material>();
  const disposedTexs = new Set<THREE.Texture>();

  root.traverse((obj) => {
    if (
      obj instanceof THREE.Mesh ||
      obj instanceof THREE.InstancedMesh ||
      obj instanceof THREE.Points ||
      obj instanceof THREE.Line ||
      obj instanceof THREE.LineSegments
    ) {
      if (obj.geometry && !disposedGeos.has(obj.geometry)) {
        disposedGeos.add(obj.geometry);
        obj.geometry.dispose();
      }
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m || disposedMats.has(m)) return;
        disposedMats.add(m);
        const std = m as THREE.MeshPhysicalMaterial;
        [
          std.map,
          std.bumpMap,
          std.roughnessMap,
          std.normalMap,
          std.metalnessMap,
          std.emissiveMap,
          std.alphaMap,
          std.clearcoatNormalMap,
        ].forEach((tex) => {
          if (tex && !disposedTexs.has(tex)) {
            disposedTexs.add(tex);
            tex.dispose();
          }
        });
        m.dispose();
      });
    }
  });
}
