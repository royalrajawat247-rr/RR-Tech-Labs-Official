import type { LanguageCode } from './i18n';

export type HeroSculptureId =
  | 'crown-gyro'
  | 'neural-sphere'
  | 'vault-tesseract'
  | 'prism-matrix'
  | 'orbital-ring';

export interface HeroSculptureMeta {
  id: HeroSculptureId;
  indexLabel: string;
  glowColor: string;
  rimGradient: string;
  badgeClass: string;
  stageAccentHex: number;
  en: { tag: string; title: string; subtitle: string };
  hi: { tag: string; title: string; subtitle: string };
}

export const HERO_SCULPTURES: HeroSculptureMeta[] = [
  {
    id: 'crown-gyro',
    indexLabel: '01',
    glowColor: 'rgba(168, 85, 247, 0.34)',
    rimGradient: 'rgba(251, 191, 36, 0.24)',
    badgeClass: 'bg-purple-950/90 text-purple-100 border-purple-400/45',
    stageAccentHex: 0xa855f7,
    en: {
      tag: 'Live WebGL 3D · 01',
      title: 'RR Crown Gyro Core',
      subtitle:
        'Metallic gold & neon purple RR monogram crown suspended inside interlocking gyroscope rings.',
    },
    hi: {
      tag: 'लाइव WebGL 3D · 01',
      title: 'RR क्राउन जाइरो कोर',
      subtitle:
        'मेटैलिक गोल्ड और नियॉन पर्पल RR मोनोग्राम क्राउन और इंटरलॉकिंग जाइरोस्कोप रिंग्स।',
    },
  },
  {
    id: 'neural-sphere',
    indexLabel: '02',
    glowColor: 'rgba(34, 211, 238, 0.34)',
    rimGradient: 'rgba(168, 85, 247, 0.24)',
    badgeClass: 'bg-cyan-950/90 text-cyan-100 border-cyan-400/45',
    stageAccentHex: 0x22d3ee,
    en: {
      tag: 'Live WebGL 3D · 02',
      title: 'Neural AI Quantum Sphere',
      subtitle:
        'Geodesic wireframe cage with Fresnel plasma core, synaptic nodes & fiber-optic rings.',
    },
    hi: {
      tag: 'लाइव WebGL 3D · 02',
      title: 'न्यूरल AI क्वांटम स्फीयर',
      subtitle:
        'फ्रेस्नेल प्लाज़्मा कोर, सिनेप्टिक नोड्स और फाइबर-ऑप्टिक रिंग्स वाला जियोडेसिक मॉडल।',
    },
  },
  {
    id: 'vault-tesseract',
    indexLabel: '03',
    glowColor: 'rgba(245, 158, 11, 0.32)',
    rimGradient: 'rgba(16, 185, 129, 0.22)',
    badgeClass: 'bg-amber-950/90 text-amber-100 border-amber-400/45',
    stageAccentHex: 0xfbbf24,
    en: {
      tag: 'Live WebGL 3D · 03',
      title: 'Cyber Vault Tesseract',
      subtitle:
        'Nested titanium & gold hypercube chassis guarding an encrypted crystal cipher prism.',
    },
    hi: {
      tag: 'लाइव WebGL 3D · 03',
      title: 'साइबर वॉल्ट टेसेरैक्ट',
      subtitle:
        'एन्क्रिप्टेड क्रिस्टल प्रिज्म की सुरक्षा करता टाइटेनियम और गोल्ड हाइपरक्यूब चैंबर।',
    },
  },
  {
    id: 'prism-matrix',
    indexLabel: '04',
    glowColor: 'rgba(192, 132, 252, 0.34)',
    rimGradient: 'rgba(56, 189, 248, 0.22)',
    badgeClass: 'bg-violet-950/90 text-violet-100 border-violet-400/45',
    stageAccentHex: 0xc084fc,
    en: {
      tag: 'Live WebGL 3D · 04',
      title: 'Holographic Prism Matrix',
      subtitle:
        'Cut-sapphire optical crystal lattice calibrated inside precision gold gimbal bearings.',
    },
    hi: {
      tag: 'लाइव WebGL 3D · 04',
      title: 'होलोग्राफिक प्रिज्म मैट्रिक्स',
      subtitle:
        'सटीक गोल्ड जिम्बल रिंग्स में स्थित कट-सैफायर ऑप्टिकल क्रिस्टल और लेज़र मैट्रिक्स।',
    },
  },
  {
    id: 'orbital-ring',
    indexLabel: '05',
    glowColor: 'rgba(56, 189, 248, 0.32)',
    rimGradient: 'rgba(251, 191, 36, 0.22)',
    badgeClass: 'bg-sky-950/90 text-sky-100 border-sky-400/45',
    stageAccentHex: 0x38bdf8,
    en: {
      tag: 'Live WebGL 3D · 05',
      title: 'Orbital Data Ring',
      subtitle:
        'Multi-axis telemetry orbit rings with three solar-winged micro-satellites in flight.',
    },
    hi: {
      tag: 'लाइव WebGL 3D · 05',
      title: 'ऑर्बिटल डेटा रिंग',
      subtitle:
        'तीन सोलर माइक्रो-सैटेलाइट्स और मल्टी-एक्सिस टेलीमेट्री ऑर्बिट रिंग्स।',
    },
  },
];

export function getHeroSculptureSlides(lang: LanguageCode) {
  return HERO_SCULPTURES.map((s) => ({
    ...s,
    ...s[lang],
  }));
}
