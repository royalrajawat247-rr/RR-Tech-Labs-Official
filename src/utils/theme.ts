export type VisualThemeId = 'light' | 'amoled' | 'royal-gold';

export type BackdropMode = 'daylight' | 'cosmic' | 'leaves';

export const THEME_ORDER: readonly VisualThemeId[] = [
  'light',
  'amoled',
  'royal-gold',
];

export interface VisualThemeMeta {
  id: VisualThemeId;
  backdropMode: BackdropMode;
  isDark: boolean;
  labelEn: string;
  labelHi: string;
  accentHex: string;
  rimHex: string;
  stageBgHex: string;
}

export const VISUAL_THEMES: Record<VisualThemeId, VisualThemeMeta> = {
  light: {
    id: 'light',
    backdropMode: 'daylight',
    isDark: false,
    labelEn: 'Clean Royal Daylight Studio',
    labelHi: 'रॉयल डेलाइट स्टूडियो',
    accentHex: '#4f46e5',
    rimHex: '#f59e0b',
    stageBgHex: '#f4f6fc',
  },
  amoled: {
    id: 'amoled',
    backdropMode: 'cosmic',
    isDark: true,
    labelEn: 'Cosmic Universe',
    labelHi: 'ब्रह्मांड थीम',
    accentHex: '#a855f7',
    rimHex: '#fbbf24',
    stageBgHex: '#03010a',
  },
  'royal-gold': {
    id: 'royal-gold',
    backdropMode: 'leaves',
    isDark: true,
    labelEn: 'Falling Golden & Emerald Leaves',
    labelHi: 'गिरती पत्तियाँ थीम',
    accentHex: '#10b981',
    rimHex: '#fbbf24',
    stageBgHex: '#02120c',
  },
};

export function parseVisualTheme(raw: string | null | undefined): VisualThemeId {
  if (raw === 'amoled' || raw === 'cosmic') {
    return 'amoled';
  }
  if (raw === 'royal-gold' || raw === 'leaves') {
    return 'royal-gold';
  }
  return 'light';
}

export function getNextVisualTheme(current: VisualThemeId): VisualThemeId {
  const idx = THEME_ORDER.indexOf(current);
  if (idx === -1) return 'light';
  return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
}
