export interface Vec3Like {
  x: number;
  y: number;
  z: number;
}

export interface NormalizedTransform {
  scale: number;
  offset: Vec3Like;
}

export type LightingPresetId = 'daylight' | 'obsidian' | 'atelier' | 'cobalt';

export interface LightingPreset {
  id: LightingPresetId;
  label: string;
  keyColor: string;
  keyIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  rimColor: string;
  rimIntensity: number;
  exposure: number;
}

export const LIGHTING_PRESETS: Record<LightingPresetId, LightingPreset> = {
  daylight: {
    id: 'daylight',
    label: 'Studio Daylight',
    keyColor: '#f8fafc',
    keyIntensity: 1.35,
    hemiSky: '#dbeafe',
    hemiGround: '#475569',
    hemiIntensity: 0.62,
    rimColor: '#93c5fd',
    rimIntensity: 0.95,
    exposure: 0.86,
  },
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian Rim',
    keyColor: '#cbd5e1',
    keyIntensity: 1.15,
    hemiSky: '#64748b',
    hemiGround: '#0f172a',
    hemiIntensity: 0.42,
    rimColor: '#38bdf8',
    rimIntensity: 1.35,
    exposure: 0.88,
  },
  atelier: {
    id: 'atelier',
    label: 'Warm Atelier',
    keyColor: '#fde68a',
    keyIntensity: 1.4,
    hemiSky: '#fef3c7',
    hemiGround: '#334155',
    hemiIntensity: 0.52,
    rimColor: '#fb923c',
    rimIntensity: 1.05,
    exposure: 0.85,
  },
  cobalt: {
    id: 'cobalt',
    label: 'Cobalt Lab',
    keyColor: '#e2e8f0',
    keyIntensity: 1.25,
    hemiSky: '#93c5fd',
    hemiGround: '#1e293b',
    hemiIntensity: 0.58,
    rimColor: '#3b82f6',
    rimIntensity: 1.3,
    exposure: 0.88,
  },
};

export type NeonFilterId = 'studio-daylight' | 'neon-purple' | 'royal-gold' | 'cyber-cyan';

export interface StudioNeonFilterSpec {
  id: NeonFilterId;
  cssFilter: string;
  overlayGradient: string;
  rimGlow: string;
  swatchHex: string;
}

export const STUDIO_NEON_FILTERS: Record<NeonFilterId, StudioNeonFilterSpec> = {
  'studio-daylight': {
    id: 'studio-daylight',
    cssFilter: 'contrast(1.04) saturate(1.06) brightness(1.03)',
    overlayGradient:
      'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06), transparent 65%)',
    rimGlow: 'rgba(148, 163, 184, 0.25)',
    swatchHex: '#e2e8f0',
  },
  'neon-purple': {
    id: 'neon-purple',
    cssFilter: 'contrast(1.1) saturate(1.26) hue-rotate(-14deg)',
    overlayGradient:
      'radial-gradient(circle at 50% 45%, rgba(168,85,247,0.22), rgba(76,29,149,0.16) 55%, transparent 80%)',
    rimGlow: 'rgba(168, 85, 247, 0.45)',
    swatchHex: '#a855f7',
  },
  'royal-gold': {
    id: 'royal-gold',
    cssFilter: 'contrast(1.08) saturate(1.22) sepia(0.18) brightness(1.02)',
    overlayGradient:
      'radial-gradient(circle at 50% 45%, rgba(245,158,11,0.2), rgba(146,64,14,0.14) 58%, transparent 82%)',
    rimGlow: 'rgba(245, 158, 11, 0.45)',
    swatchHex: '#f59e0b',
  },
  'cyber-cyan': {
    id: 'cyber-cyan',
    cssFilter: 'contrast(1.1) saturate(1.25) hue-rotate(10deg)',
    overlayGradient:
      'radial-gradient(circle at 50% 45%, rgba(34,211,238,0.22), rgba(14,116,144,0.15) 58%, transparent 82%)',
    rimGlow: 'rgba(34, 211, 238, 0.45)',
    swatchHex: '#22d3ee',
  },
};

export function clampRotationSpeed(speed: number): number {
  if (!Number.isFinite(speed)) {
    return 0.6;
  }
  return Math.min(3, Math.max(0, Number(speed.toFixed(2))));
}

export function clampZoomScale(zoom: number): number {
  if (!Number.isFinite(zoom)) {
    return 1;
  }
  return Math.min(2.5, Math.max(1, Number(zoom.toFixed(2))));
}

export function computeNormalizedModelTransform(
  size: Vec3Like,
  center: Vec3Like,
  targetSize = 2.6
): NormalizedTransform {
  const maxDim = Math.max(size.x, size.y, size.z);
  if (!Number.isFinite(maxDim) || maxDim <= 1e-6) {
    return {
      scale: 1,
      offset: { x: 0, y: 0, z: 0 },
    };
  }
  const scale = targetSize / maxDim;
  return {
    scale,
    offset: {
      x: -center.x * scale,
      y: -center.y * scale,
      z: -center.z * scale,
    },
  };
}

export function computeOrbitZoomDistance(
  currentDistance: number,
  direction: 'in' | 'out',
  minDistance: number,
  maxDistance: number,
  factor = 0.8
): number {
  const safeMin = Number.isFinite(minDistance) && minDistance > 0 ? minDistance : 1;
  const safeMax = Number.isFinite(maxDistance) && maxDistance >= safeMin ? maxDistance : safeMin + 1;
  const safeFactor = Number.isFinite(factor) && factor > 0.1 && factor < 1 ? factor : 0.8;

  if (!Number.isFinite(currentDistance) || currentDistance <= 0) {
    return Number(((safeMin + safeMax) / 2).toFixed(3));
  }

  const next = direction === 'in' ? currentDistance * safeFactor : currentDistance / safeFactor;
  const clamped = Math.min(safeMax, Math.max(safeMin, next));
  return Number(clamped.toFixed(3));
}

export function computeZoomPositionOffset(
  cameraPos: Vec3Like,
  targetPos: Vec3Like,
  direction: 'in' | 'out',
  minDistance: number,
  maxDistance: number,
  factor = 0.8
): Vec3Like {
  const dx = cameraPos.x - targetPos.x;
  const dy = cameraPos.y - targetPos.y;
  const dz = cameraPos.z - targetPos.z;
  const dist = Math.hypot(dx, dy, dz);

  const nextDist = computeOrbitZoomDistance(dist, direction, minDistance, maxDistance, factor);

  if (!Number.isFinite(dist) || dist <= 1e-6) {
    return {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z + nextDist,
    };
  }

  const ratio = nextDist / dist;
  return {
    x: targetPos.x + dx * ratio,
    y: targetPos.y + dy * ratio,
    z: targetPos.z + dz * ratio,
  };
}

export function computeZoomMultiplier(currentDistance: number, defaultDistance: number): number {
  if (
    !Number.isFinite(currentDistance) ||
    !Number.isFinite(defaultDistance) ||
    currentDistance <= 1e-4 ||
    defaultDistance <= 1e-4
  ) {
    return 1;
  }
  return Number((defaultDistance / currentDistance).toFixed(1));
}

