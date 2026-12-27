export type CarPaintId =
  | 'pearl-white'
  | 'racing-yellow'
  | 'crimson-red'
  | 'neon-purple'
  | 'stealth-black';

export type CarLightWellMode = 'match-paint' | 'pure-white' | 'racing-stripes';

export type CarCameraPresetId =
  | 'three-quarter'
  | 'front'
  | 'side'
  | 'rear'
  | 'top'
  | 'walk-around';

export interface CarPaintOption {
  id: CarPaintId;
  labelEn: string;
  labelHi: string;
  hex: string;
  swatchHex: string;
  accentGlowHex: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
}

export interface CarLightWellOption {
  id: CarLightWellMode;
  labelEn: string;
  labelHi: string;
}

export interface CarCameraPreset {
  id: CarCameraPresetId;
  labelEn: string;
  labelHi: string;
  position: [number, number, number];
  target: [number, number, number];
  autoOrbit?: boolean;
}

export interface CarSpecItem {
  id: string;
  labelEn: string;
  labelHi: string;
  value: string;
}

export const CAR_PAINTS: readonly CarPaintOption[] = [
  {
    id: 'neon-purple',
    labelEn: 'Neon Purple',
    labelHi: 'नियॉन पर्पल',
    hex: '#7B2CBF',
    swatchHex: '#9D4EDD',
    accentGlowHex: '#A855F7',
    metalness: 0.55,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  },
  {
    id: 'pearl-white',
    labelEn: 'Pearl White',
    labelHi: 'पर्ल व्हाइट',
    hex: '#ECEFF4',
    swatchHex: '#F8FAFC',
    accentGlowHex: '#93C5FD',
    metalness: 0.55,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  },
  {
    id: 'racing-yellow',
    labelEn: 'Racing Yellow',
    labelHi: 'रेसिंग येलो',
    hex: '#EAB308',
    swatchHex: '#FACC15',
    accentGlowHex: '#FDE047',
    metalness: 0.55,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  },
  {
    id: 'crimson-red',
    labelEn: 'Crimson Red',
    labelHi: 'क्रिमसन रेड',
    hex: '#C81E3A',
    swatchHex: '#EF4444',
    accentGlowHex: '#F87171',
    metalness: 0.55,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  },
  {
    id: 'stealth-black',
    labelEn: 'Stealth Black',
    labelHi: 'स्टेल्थ ब्लैक',
    hex: '#14151A',
    swatchHex: '#27272A',
    accentGlowHex: '#9D4EDD',
    metalness: 0.55,
    roughness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  },
];

export const CAR_LIGHT_WELL_MODES: readonly CarLightWellOption[] = [
  { id: 'match-paint', labelEn: 'Match Paint', labelHi: 'पेंट मैच' },
  { id: 'pure-white', labelEn: 'Pure White', labelHi: 'शुद्ध सफ़ेद' },
  { id: 'racing-stripes', labelEn: 'Racing Stripes', labelHi: 'रेसिंग स्ट्राइप्स' },
];

export const CAR_CAMERA_PRESETS: readonly CarCameraPreset[] = [
  {
    id: 'three-quarter',
    labelEn: 'Three Quarter',
    labelHi: 'थ्री क्वार्टर',
    position: [4.35, 1.55, 4.95],
    target: [0, 0.62, 0],
  },
  {
    id: 'front',
    labelEn: 'Front',
    labelHi: 'आगे से',
    position: [0.0, 1.25, 6.2],
    target: [0, 0.58, 0],
  },
  {
    id: 'side',
    labelEn: 'Side',
    labelHi: 'साइड से',
    position: [6.7, 1.38, 0.0],
    target: [0, 0.58, 0],
  },
  {
    id: 'rear',
    labelEn: 'Rear',
    labelHi: 'पीछे से',
    position: [-2.6, 1.65, -5.8],
    target: [0, 0.62, 0],
  },
  {
    id: 'top',
    labelEn: 'Top',
    labelHi: 'ऊपर से',
    position: [0.2, 7.6, 1.6],
    target: [0, 0.3, 0],
  },
  {
    id: 'walk-around',
    labelEn: 'Walk Around',
    labelHi: 'चारों ओर घूमें',
    position: [4.9, 1.85, 4.4],
    target: [0, 0.6, 0],
    autoOrbit: true,
  },
];

export const CAR_SPECS: readonly CarSpecItem[] = [
  { id: 'power', labelEn: 'Power', labelHi: 'पावर', value: '740 HP' },
  { id: 'accel', labelEn: '0–100 km/h', labelHi: '0–100 किमी/घं', value: '2.6 s' },
  { id: 'top-speed', labelEn: 'Top Speed', labelHi: 'टॉप स्पीड', value: '342 km/h' },
  { id: 'torque', labelEn: 'Torque', labelHi: 'टॉर्क', value: '820 Nm' },
];

export function getCarPaint(id: CarPaintId): CarPaintOption {
  return CAR_PAINTS.find((p) => p.id === id) ?? CAR_PAINTS[0];
}

export function getCarCameraPreset(id: CarCameraPresetId): CarCameraPreset {
  return CAR_CAMERA_PRESETS.find((c) => c.id === id) ?? CAR_CAMERA_PRESETS[0];
}

export function resolveLightWellHex(
  paintId: CarPaintId,
  mode: CarLightWellMode
): { archHex: string; drlHex: string; showStripes: boolean } {
  const paint = getCarPaint(paintId);
  if (mode === 'pure-white') {
    return { archHex: '#F8FAFC', drlHex: '#FFFFFF', showStripes: false };
  }
  if (mode === 'racing-stripes') {
    return { archHex: paint.accentGlowHex, drlHex: '#F8FAFC', showStripes: true };
  }
  return { archHex: paint.accentGlowHex, drlHex: paint.accentGlowHex, showStripes: false };
}

// ---------- Sleeper Bus Walkthrough ----------

export type BusViewMode = 'exterior' | 'interior';
export type BusDeck = 'lower' | 'upper';
export type BusSide = 'left' | 'right';

export interface BusBerth {
  id: string;
  code: string;
  deck: BusDeck;
  side: BusSide;
  row: number; // 0 = front, 1 = mid, 2 = rear
  fareInr: number;
  labelEn: string;
  labelHi: string;
  position: [number, number, number];
}

export const BUS_DIMENSIONS = {
  length: 9.6,
  width: 2.55,
  height: 3.15,
  floorY: 0.92,
  aisleWidth: 0.9,
  berthWidth: 0.72,
  berthLength: 2.1,
} as const;

const ROW_Z_CENTERS = [2.45, -0.1, -2.65] as const;

export const BUS_BERTHS: readonly BusBerth[] = (() => {
  const list: BusBerth[] = [];
  const leftX = -(BUS_DIMENSIONS.aisleWidth / 2 + BUS_DIMENSIONS.berthWidth / 2);
  const rightX = BUS_DIMENSIONS.aisleWidth / 2 + BUS_DIMENSIONS.berthWidth / 2;

  (['lower', 'upper'] as const).forEach((deck) => {
    const y = deck === 'lower' ? BUS_DIMENSIONS.floorY + 0.36 : BUS_DIMENSIONS.floorY + 1.46;
    const prefix = deck === 'lower' ? 'L' : 'U';
    const deckEn = deck === 'lower' ? 'Lower' : 'Upper';
    const deckHi = deck === 'lower' ? 'लोअर' : 'अपर';

    ROW_Z_CENTERS.forEach((z, row) => {
      const leftNum = row * 2 + 1;
      const rightNum = row * 2 + 2;
      list.push({
        id: `${prefix}${leftNum}`,
        code: `${prefix}${leftNum}`,
        deck,
        side: 'left',
        row,
        fareInr: deck === 'lower' ? 1299 + row * 50 : 1099 + row * 50,
        labelEn: `${deckEn} Window Left (${prefix}${leftNum})`,
        labelHi: `${deckHi} बायाँ विंडो (${prefix}${leftNum})`,
        position: [leftX, y, z],
      });
      list.push({
        id: `${prefix}${rightNum}`,
        code: `${prefix}${rightNum}`,
        deck,
        side: 'right',
        row,
        fareInr: deck === 'lower' ? 1299 + row * 50 : 1099 + row * 50,
        labelEn: `${deckEn} Window Right (${prefix}${rightNum})`,
        labelHi: `${deckHi} दायाँ विंडो (${prefix}${rightNum})`,
        position: [rightX, y, z],
      });
    });
  });

  return list;
})();

export function getBerthById(id: string): BusBerth | undefined {
  return BUS_BERTHS.find((b) => b.id === id);
}

export function formatBusFare(fareInr: number): string {
  return `₹${fareInr.toLocaleString('en-IN')}`;
}

export function getBusCameraForView(
  mode: BusViewMode,
  selectedBerthId?: string
): { position: [number, number, number]; target: [number, number, number] } {
  if (mode === 'exterior') {
    return {
      position: [8.4, 3.25, 8.8],
      target: [0, 1.55, 0],
    };
  }
  const berth = selectedBerthId ? getBerthById(selectedBerthId) : undefined;
  const targetZ = berth ? berth.position[2] : -1.2;
  const camZ = Math.min(3.95, Math.max(targetZ + 2.55, -0.35));
  const targetX = berth ? berth.position[0] * 0.62 : 0;
  const targetY = berth ? berth.position[1] + 0.08 : BUS_DIMENSIONS.floorY + 1.05;
  return {
    position: [0, BUS_DIMENSIONS.floorY + 1.28, camZ],
    target: [targetX, targetY, targetZ],
  };
}
