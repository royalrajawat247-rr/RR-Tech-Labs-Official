import type { LanguageCode } from './i18n';
import type { StudioModelId } from '../three/models';

export interface HeroHologramSlideSpec {
  id: string;
  image: string;
  glowColor: string;
  rimGradient: string;
  badgeClass: string;
  en: { tag: string; title: string; subtitle: string };
  hi: { tag: string; title: string; subtitle: string };
}

export const HERO_HOLOGRAM_SLIDES: HeroHologramSlideSpec[] = [
  {
    id: 'brand-core',
    image: '/src/assets/images/hero_brand_shield_1797274296628.jpg',
    glowColor: 'rgba(168, 85, 247, 0.35)',
    rimGradient: 'rgba(245, 158, 11, 0.22)',
    badgeClass: 'bg-purple-500/25 text-purple-100 border-purple-300/35',
    en: {
      tag: 'Company Brand Core · 01',
      title: 'RR Tech Labs Cyber-Shield',
      subtitle: 'Metallic titanium & neon gold-violet hologram emblem forged for private utilities.',
    },
    hi: {
      tag: 'कंपनी ब्रांड कोर · 01',
      title: 'RR Tech Labs साइबर-शील्ड',
      subtitle: 'प्राइवेट टूल्स के लिए मेटैलिक सिल्वर और नियॉन गोल्ड-पर्पल होलोग्राम एम्बलम।',
    },
  },
  {
    id: 'ai-spatial',
    image: '/src/assets/images/hero_ai_processor_1797274296954.jpg',
    glowColor: 'rgba(34, 211, 238, 0.34)',
    rimGradient: 'rgba(168, 85, 247, 0.22)',
    badgeClass: 'bg-cyan-500/25 text-cyan-100 border-cyan-300/35',
    en: {
      tag: 'AI & Spatial Tech · 02',
      title: 'Neural Edge Processor Core',
      subtitle: 'On-device AI ATS parsing and spatial WebGL graphics running with zero cloud lag.',
    },
    hi: {
      tag: 'AI एवं स्पैशियल टेक · 02',
      title: 'न्यूरल एज प्रोसेसर कोर',
      subtitle: 'ऑन-डिवाइस AI पार्सिंग और स्पैशियल WebGL रेंडरिंग बिना क्लाउड विलंब के।',
    },
  },
  {
    id: 'royal-vault',
    image: '/src/assets/images/hero_royal_vault_1797274298344.jpg',
    glowColor: 'rgba(245, 158, 11, 0.34)',
    rimGradient: 'rgba(251, 191, 36, 0.2)',
    badgeClass: 'bg-amber-500/25 text-amber-100 border-amber-300/35',
    en: {
      tag: 'Royal Vault Preview · 03',
      title: 'Titanium Dual-PIN Vault',
      subtitle: 'Full scientific calculator surface masking an AES-encrypted local privacy chamber.',
    },
    hi: {
      tag: 'रॉयल वॉल्ट प्रीव्यू · 03',
      title: 'टाइटेनियम डुअल-पिन वॉल्ट',
      subtitle: 'बाहरी कैलकुलेटर इंटरफ़ेस के भीतर AES-एन्क्रिप्टेड निजी स्टोरेज सुरक्षा।',
    },
  },
  {
    id: 'jobready-cv',
    image: '/src/assets/images/hero_jobready_cv_1797274297696.jpg',
    glowColor: 'rgba(16, 185, 129, 0.32)',
    rimGradient: 'rgba(56, 189, 248, 0.2)',
    badgeClass: 'bg-emerald-500/25 text-emerald-100 border-emerald-300/35',
    en: {
      tag: 'JobReady CV Preview · 04',
      title: 'Holographic Executive Folio',
      subtitle: '98% ATS readability scorer with crisp zero-watermark 300 DPI PDF resume exports.',
    },
    hi: {
      tag: 'JobReady CV प्रीव्यू · 04',
      title: 'होलोग्राफिक एग्जीक्यूटिव फ़ोलियो',
      subtitle: '98% ATS स्कोरिंग और बिना वॉटरमार्क के HD PDF रिज्यूमे एक्सपोर्ट।',
    },
  },
  {
    id: 'pure-pdf',
    image: '/src/assets/images/hero_pure_pdf_1797274299472.jpg',
    glowColor: 'rgba(56, 189, 248, 0.34)',
    rimGradient: 'rgba(34, 211, 238, 0.22)',
    badgeClass: 'bg-sky-500/25 text-sky-100 border-sky-300/35',
    en: {
      tag: 'PurePDF Preview · 05',
      title: 'Optical Glass Laser Scanner',
      subtitle: 'Instant 4-corner perspective warp, shadow removal & offline PIN PDF locker.',
    },
    hi: {
      tag: 'PurePDF प्रीव्यू · 05',
      title: 'ऑप्टिकल ग्लास लेज़र स्कैनर',
      subtitle: 'तुरंत पर्सपेक्टिव सुधार, शैडो रिमूवल और ऑफलाइन पिन लॉक सुरक्षा।',
    },
  },
];

export const STUDIO_HOLOGRAM_RENDERS: Record<
  StudioModelId,
  { image: string; accentHex: string }
> = {
  'rr-crown': {
    image: '/src/assets/images/hero_brand_shield_1797274296628.jpg',
    accentHex: '#c084fc',
  },
  'quantum-dna': {
    image: '/src/assets/images/studio_dna_reactor_1797274323088.jpg',
    accentHex: '#2dd4bf',
  },
  'celestial-astrolabe': {
    image: '/src/assets/images/studio_tourbillon_watch_1797274324172.jpg',
    accentHex: '#fbbf24',
  },
  'holo-earth': {
    image: '/src/assets/images/studio_holo_earth_1797274311810.jpg',
    accentHex: '#22d3ee',
  },
  'neural-lotus': {
    image: '/src/assets/images/studio_ai_brain_1797274310708.jpg',
    accentHex: '#a855f7',
  },
  'wormhole-vortex': {
    image: '/src/assets/images/studio_cyber_reactor_1797274325392.jpg',
    accentHex: '#38bdf8',
  },
  'fusion-reactor': {
    image: '/src/assets/images/hero_ai_processor_1797274296954.jpg',
    accentHex: '#22d3ee',
  },
  'sri-yantra': {
    image: '/src/assets/images/hero_royal_vault_1797274298344.jpg',
    accentHex: '#fbbf24',
  },
  'spiral-nebula': {
    image: '/src/assets/images/studio_cyber_drone_1797274324493.jpg',
    accentHex: '#c084fc',
  },
  'diamond-prism': {
    image: '/src/assets/images/studio_glass_villa_1797274324764.jpg',
    accentHex: '#38bdf8',
  },
};

export function getHeroHologramSlides(lang: LanguageCode) {
  return HERO_HOLOGRAM_SLIDES.map((s) => ({
    ...s,
    ...s[lang],
  }));
}
