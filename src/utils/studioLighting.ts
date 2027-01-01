export type StudioEnvId =
  | 'studio-daylight'
  | 'obsidian-rim'
  | 'warm-atelier'
  | 'cobalt-lab';

export interface StudioEnvPreset {
  id: StudioEnvId;
  labelEn: string;
  labelHi: string;
  swatchHex: string;
  roomBgHex: string;
  fogHex: string;
  fogNear: number;
  fogFar: number;
  exposure: number;
  hemiSkyHex: string;
  hemiGroundHex: string;
  hemiIntensity: number;
  keyTintHex: string;
  keyIntensity: number;
  rimIntensity: number;
  rimColorHex: string;
  fillIntensity: number;
  fillColorHex: string;
  envMapIntensity: number;
  shadowOpacity: number;
  /** How strongly the preset overrides/blends with the active model's key light color (0 = pure model tint, 1 = pure preset tint) */
  keyTintMix: number;
}

export const LIGHTING_INTENSITY_MIN = 0.4;
export const LIGHTING_INTENSITY_MAX = 1.8;
export const LIGHTING_INTENSITY_DEFAULT = 1.0;

export const STUDIO_ENV_PRESETS: readonly StudioEnvPreset[] = [
  {
    id: 'studio-daylight',
    labelEn: 'Studio Daylight',
    labelHi: 'स्टूडियो डेलाइट',
    swatchHex: '#E2E8F0',
    roomBgHex: '#DFE4EB',
    fogHex: '#DFE4EB',
    fogNear: 9.5,
    fogFar: 22,
    exposure: 1.02,
    hemiSkyHex: '#F8FAFC',
    hemiGroundHex: '#94A3B8',
    hemiIntensity: 1.05,
    keyTintHex: '#FFFFFF',
    keyIntensity: 2.35,
    rimIntensity: 1.35,
    rimColorHex: '#E0F2FE',
    fillIntensity: 0.95,
    fillColorHex: '#F1F5F9',
    envMapIntensity: 1.15,
    shadowOpacity: 0.34,
    keyTintMix: 0.78,
  },
  {
    id: 'obsidian-rim',
    labelEn: 'Obsidian Rim',
    labelHi: 'ऑब्सिडियन रिम',
    swatchHex: '#94A3B8',
    roomBgHex: '#0A0D14',
    fogHex: '#0A0D14',
    fogNear: 8.5,
    fogFar: 19,
    exposure: 1.05,
    hemiSkyHex: '#64748B',
    hemiGroundHex: '#05070B',
    hemiIntensity: 0.48,
    keyTintHex: '#E2E8F0',
    keyIntensity: 1.75,
    rimIntensity: 3.15,
    rimColorHex: '#F8FAFC',
    fillIntensity: 1.25,
    fillColorHex: '#94A3B8',
    envMapIntensity: 1.05,
    shadowOpacity: 0.56,
    keyTintMix: 0.72,
  },
  {
    id: 'warm-atelier',
    labelEn: 'Warm Atelier',
    labelHi: 'वार्म एटेलियर',
    swatchHex: '#FDBA74',
    roomBgHex: '#33261B',
    fogHex: '#33261B',
    fogNear: 9.0,
    fogFar: 21,
    exposure: 1.08,
    hemiSkyHex: '#FEF3C7',
    hemiGroundHex: '#3F2B1D',
    hemiIntensity: 0.85,
    keyTintHex: '#FFD59E',
    keyIntensity: 2.55,
    rimIntensity: 1.9,
    rimColorHex: '#FDBA74',
    fillIntensity: 0.95,
    fillColorHex: '#E7C8A3',
    envMapIntensity: 1.22,
    shadowOpacity: 0.46,
    keyTintMix: 0.85,
  },
  {
    id: 'cobalt-lab',
    labelEn: 'Cobalt Lab',
    labelHi: 'कोबाल्ट लैब',
    swatchHex: '#60A5FA',
    roomBgHex: '#0C1A30',
    fogHex: '#0C1A30',
    fogNear: 8.5,
    fogFar: 20,
    exposure: 1.06,
    hemiSkyHex: '#93C5FD',
    hemiGroundHex: '#0A1628',
    hemiIntensity: 0.76,
    keyTintHex: '#DBEAFE',
    keyIntensity: 2.1,
    rimIntensity: 2.75,
    rimColorHex: '#60A5FA',
    fillIntensity: 1.35,
    fillColorHex: '#38BDF8',
    envMapIntensity: 1.18,
    shadowOpacity: 0.5,
    keyTintMix: 0.8,
  },
];

export function getStudioEnvPreset(id: StudioEnvId): StudioEnvPreset {
  return STUDIO_ENV_PRESETS.find((p) => p.id === id) ?? STUDIO_ENV_PRESETS[0];
}

export function clampLightingIntensity(value: number): number {
  if (!Number.isFinite(value)) return LIGHTING_INTENSITY_DEFAULT;
  const clamped = Math.max(
    LIGHTING_INTENSITY_MIN,
    Math.min(LIGHTING_INTENSITY_MAX, value)
  );
  return Math.round(clamped * 20) / 20;
}

export function formatLightingMultiplier(value: number): string {
  return `${clampLightingIntensity(value).toFixed(2).replace(/\.?0+$/, '')}x`;
}
