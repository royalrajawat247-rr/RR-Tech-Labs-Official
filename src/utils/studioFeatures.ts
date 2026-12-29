import { SUPPORT_EMAIL, WHATSAPP_CHANNEL_URL } from '../data/verifiedApps';
import type { StudioModelId } from '../three/models';

export type StudioDrawerTabId = 'brand' | 'look' | 'stage' | 'export';

export type MaterialFinishId =
  | 'original'
  | 'royal-gold'
  | 'cyber-titanium'
  | 'emerald-glass'
  | 'obsidian-neon';

export interface MaterialFinishSpec {
  id: Exclude<MaterialFinishId, 'original'>;
  labelEn: string;
  labelHi: string;
  swatchHex: string;
  colorHex: string;
  metalness: number;
  roughness: number;
  emissiveHex: string;
  emissiveIntensity: number;
}

export const MATERIAL_FINISHES: readonly MaterialFinishSpec[] = [
  {
    id: 'royal-gold',
    labelEn: 'Royal Gold',
    labelHi: 'रॉयल गोल्ड',
    swatchHex: '#FBBF24',
    colorHex: '#F59E0B',
    metalness: 0.94,
    roughness: 0.16,
    emissiveHex: '#78350F',
    emissiveIntensity: 0.25,
  },
  {
    id: 'cyber-titanium',
    labelEn: 'Cyber Titanium',
    labelHi: 'साइबर टाइटेनियम',
    swatchHex: '#38BDF8',
    colorHex: '#CBD5E1',
    metalness: 0.92,
    roughness: 0.2,
    emissiveHex: '#0284C7',
    emissiveIntensity: 0.3,
  },
  {
    id: 'emerald-glass',
    labelEn: 'Emerald Glass',
    labelHi: 'एमराल्ड ग्लास',
    swatchHex: '#34D399',
    colorHex: '#10B981',
    metalness: 0.35,
    roughness: 0.08,
    emissiveHex: '#059669',
    emissiveIntensity: 0.38,
  },
  {
    id: 'obsidian-neon',
    labelEn: 'Obsidian Neon',
    labelHi: 'ऑब्सिडियन नियॉन',
    swatchHex: '#C084FC',
    colorHex: '#1E1B2E',
    metalness: 0.78,
    roughness: 0.26,
    emissiveHex: '#A855F7',
    emissiveIntensity: 0.65,
  },
];

export type CameraAnglePresetId = 'front' | 'top' | 'hero-45' | 'auto-orbit';

export interface CameraAnglePreset {
  id: CameraAnglePresetId;
  labelEn: string;
  labelHi: string;
  pos: [number, number, number];
  target: [number, number, number];
  autoRotate: boolean;
}

export const CAMERA_ANGLE_PRESETS: readonly CameraAnglePreset[] = [
  {
    id: 'front',
    labelEn: 'Front',
    labelHi: 'फ्रंट',
    pos: [0, 0.35, 5.2],
    target: [0, 0.2, 0],
    autoRotate: false,
  },
  {
    id: 'top',
    labelEn: 'Top',
    labelHi: 'टॉप व्यू',
    pos: [0, 5.0, 0.85],
    target: [0, 0.2, 0],
    autoRotate: false,
  },
  {
    id: 'hero-45',
    labelEn: 'Hero 45°',
    labelHi: 'हीरो 45°',
    pos: [3.4, 2.35, 4.1],
    target: [0, 0.15, 0],
    autoRotate: false,
  },
  {
    id: 'auto-orbit',
    labelEn: 'Auto Orbit',
    labelHi: 'ऑटो ऑर्बिट',
    pos: [2.5, 1.4, 4.6],
    target: [0, 0.15, 0],
    autoRotate: true,
  },
];

/**
 * Converts Kelvin studio color temperature (3200K warm gold -> 5600K daylight -> 9000K icy cyan)
 * into clean hex colors for key and rim studio lights while keeping #000000 backdrop pure.
 */
export function kelvinToStudioColors(kelvin: number): {
  clampedK: number;
  keyHex: string;
  rimHex: string;
} {
  const clampedK = Math.min(9000, Math.max(3200, Math.round(kelvin)));
  const t = (clampedK - 3200) / (9000 - 3200); // 0 = warm gold, 0.41 = neutral, 1 = icy cyan

  const lerpChannel = (a: number, b: number, ratio: number) =>
    Math.round(a + (b - a) * ratio);

  // Key color: #FFBE76 (3200K) -> #F8FAFC (5800K) -> #BAE6FD (9000K)
  let kr: number;
  let kg: number;
  let kb: number;
  if (t <= 0.45) {
    const u = t / 0.45;
    kr = lerpChannel(255, 248, u);
    kg = lerpChannel(190, 250, u);
    kb = lerpChannel(118, 252, u);
  } else {
    const u = (t - 0.45) / 0.55;
    kr = lerpChannel(248, 186, u);
    kg = lerpChannel(250, 230, u);
    kb = lerpChannel(252, 253, u);
  }

  // Rim color: #FB923C (3200K) -> #C084FC (5800K) -> #22D3EE (9000K)
  let rr: number;
  let rg: number;
  let rb: number;
  if (t <= 0.45) {
    const u = t / 0.45;
    rr = lerpChannel(251, 192, u);
    rg = lerpChannel(146, 132, u);
    rb = lerpChannel(60, 252, u);
  } else {
    const u = (t - 0.45) / 0.55;
    rr = lerpChannel(192, 34, u);
    rg = lerpChannel(132, 211, u);
    rb = lerpChannel(252, 238, u);
  }

  const toHex = (r: number, g: number, b: number) =>
    `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b
      .toString(16)
      .padStart(2, '0')}`;

  return {
    clampedK,
    keyHex: toHex(kr, kg, kb),
    rimHex: toHex(rr, rg, rb),
  };
}

export function computeKeyLightPosition(
  angleDeg: number,
  radius = 5.6,
  elevation = 5.2
): { x: number; y: number; z: number } {
  const rad = ((angleDeg % 360) * Math.PI) / 180;
  return {
    x: Number((Math.cos(rad) * radius).toFixed(3)),
    y: elevation,
    z: Number((Math.sin(rad) * radius).toFixed(3)),
  };
}

export interface SavedStudioLook {
  modelId: StudioModelId;
  brandName: string;
  finishId: MaterialFinishId;
  colorTempK: number;
  keyLightDeg: number;
  cameraPreset: CameraAnglePresetId;
  explodedPct: number;
  savedAt: string;
  thumbnailDataUrl?: string;
}

export const STUDIO_SAVED_LOOK_KEY = 'rr-studio-saved-look-v1';
export const STUDIO_TRANSFER_LOOK_KEY = 'rr-studio-transfer-look-v1';

export function serializeSavedLook(look: SavedStudioLook): string {
  return JSON.stringify(look);
}

export function parseSavedLook(raw: string | null): SavedStudioLook | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedStudioLook>;
    if (!parsed || typeof parsed.modelId !== 'string') return null;
    const thumbnailDataUrl =
      typeof parsed.thumbnailDataUrl === 'string' &&
      parsed.thumbnailDataUrl.startsWith('data:image/')
        ? parsed.thumbnailDataUrl
        : undefined;
    return {
      modelId: parsed.modelId as StudioModelId,
      brandName: typeof parsed.brandName === 'string' ? parsed.brandName : '',
      finishId: (parsed.finishId as MaterialFinishId) || 'original',
      colorTempK:
        typeof parsed.colorTempK === 'number'
          ? Math.min(9000, Math.max(3200, parsed.colorTempK))
          : 5600,
      keyLightDeg:
        typeof parsed.keyLightDeg === 'number' ? ((parsed.keyLightDeg % 360) + 360) % 360 : 45,
      cameraPreset: (parsed.cameraPreset as CameraAnglePresetId) || 'hero-45',
      explodedPct:
        typeof parsed.explodedPct === 'number'
          ? Math.min(100, Math.max(0, parsed.explodedPct))
          : 0,
      savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : '',
      thumbnailDataUrl,
    };
  } catch {
    return null;
  }
}

export interface StudioEmbedInput {
  modelId: StudioModelId;
  modelName: string;
  brandName: string;
  finishLabel: string;
  colorTempK: number;
}

export function buildStudioEmbedSnippet(input: StudioEmbedInput): string {
  const safeBrand = input.brandName.trim() || 'RR Tech Labs Studio';
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  return `<div style="max-width:440px;padding:18px;border-radius:18px;background:#000000;border:1px solid rgba(255,255,255,0.14);color:#e2e8f0;font-family:system-ui,sans-serif;">
  <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;font-weight:700;">${esc(safeBrand)}</div>
  <h3 style="margin:6px 0 4px;font-size:18px;background:linear-gradient(90deg,#38BDF8,#C084FC,#FB923C,#34D399);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${esc(input.modelName)}</h3>
  <p style="margin:0 0 12px;font-size:12px;color:#94a3b8;">Finish: ${esc(input.finishLabel)} • Lighting: ${input.colorTempK}K</p>
  <a href="https://rrtechlabs.in/#3d-lab?model=${encodeURIComponent(input.modelId)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;border-radius:10px;background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.5);color:#e0f2fe;font-size:12px;font-weight:600;text-decoration:none;">Inspect Interactive 3D Model →</a>
</div>`;
}

export interface StudioProjectTransfer {
  modelId: StudioModelId;
  modelName: string;
  brandName: string;
  finishLabel: string;
  colorTempK: number;
}

export function buildStudioInquiryTransferDraft(
  transfer: StudioProjectTransfer,
  lang: 'en' | 'hi'
): {
  requirementText: string;
  mailtoHref: string;
  whatsappHref: string;
} {
  const brandPart = transfer.brandName.trim()
    ? lang === 'hi'
      ? ` • ब्रांड नाम: "${transfer.brandName.trim()}"`
      : ` • Brand Emboss: "${transfer.brandName.trim()}"`
    : '';

  const requirementText =
    lang === 'hi'
      ? `चुना गया 3D लुक: ${transfer.modelName} (${transfer.finishLabel}, ${transfer.colorTempK}K)${brandPart} — मुझे अपनी वेबसाइट / ऐप के लिए ऐसा ही कस्टम 3D प्रोजेक्ट बनवाना है।`
      : `Selected 3D Look: ${transfer.modelName} (${transfer.finishLabel}, ${transfer.colorTempK}K)${brandPart} — Please quote a custom interactive 3D build with this style.`;

  const subject = encodeURIComponent(
    `[RR Tech Labs 3D Project] ${transfer.modelName} (${transfer.finishLabel})`
  );
  const body = encodeURIComponent(
    `Project Type: 3D Website\nCapability: 3D Showcase & Portfolio\n\n${requirementText}\n\nOfficial Channel: ${WHATSAPP_CHANNEL_URL}`
  );
  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  const whatsappHref =
    'https://wa.me/?text=' +
    encodeURIComponent(
      `Hi RR Tech Labs!\n${requirementText}\nOfficial Channel: ${WHATSAPP_CHANNEL_URL}`
    );

  return {
    requirementText,
    mailtoHref,
    whatsappHref,
  };
}

export function pickSupportedVideoMimeType(
  isSupported: (mime: string) => boolean
): string {
  const candidates = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  return candidates.find((c) => isSupported(c)) || '';
}
