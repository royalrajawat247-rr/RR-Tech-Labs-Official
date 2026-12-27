import type { LanguageCode } from '../data/i18n';
import type { PageRoute } from './router';

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  canonicalHash: string;
}

export const SITE_BASE_URL = 'https://web.app/';

const SEO_TABLE: Record<PageRoute, Record<LanguageCode, RouteSeoMeta>> = {
  home: {
    en: {
      title: 'RR Tech Labs — Offline Apps, Web Tools & 3D WebGL Studio',
      description:
        'Digital-first software studio building lightweight offline mobile utilities, custom web apps, and interactive 3D WebGL websites.',
      ogTitle: 'RR Tech Labs — Offline Apps, Web Tools & 3D WebGL Studio',
      ogDescription:
        'Explore offline-first apps, performance benchmarks, transparent service packages, and direct project inquiries.',
      canonicalHash: '#home',
    },
    hi: {
      title: 'RR Tech Labs — ऑफ़लाइन ऐप्स, वेब टूल्स और 3D वेब स्टूडियो',
      description:
        'हल्के ऑफ़लाइन मोबाइल ऐप्स, कस्टम वेब-ऐप और इंटरैक्टिव 3D वेबसाइट बनाने वाला डिजिटल-फ़र्स्ट सॉफ्टवेयर स्टूडियो।',
      ogTitle: 'RR Tech Labs — ऑफ़लाइन ऐप्स, वेब टूल्स और 3D वेब स्टूडियो',
      ogDescription:
        'ऑफ़लाइन ऐप्स, परफॉर्मेंस बेंचमार्क, सर्विस पैकेज और सीधा प्रोजेक्ट ऑर्डर एक्सप्लोर करें।',
      canonicalHash: '#home',
    },
  },
  apps: {
    en: {
      title: 'Apps Store — RR Tech Labs | JobReady CV, PurePDF & Royal Vault',
      description:
        'Browse lightweight offline-first apps from RR Tech Labs including JobReady CV Maker, PurePDF Scanner, Royal Calculator Vault, and RR Digital Seva.',
      ogTitle: 'RR Tech Labs Official Offline App Store',
      ogDescription:
        'Fast, privacy-first utilities with live telemetry charts and direct launch links.',
      canonicalHash: '#apps',
    },
    hi: {
      title: 'ऐप्स स्टोर — RR Tech Labs | JobReady CV, PurePDF और Royal Vault',
      description:
        'RR Tech Labs के हल्के ऑफ़लाइन ऐप्स देखें: JobReady CV Maker, PurePDF Scanner, Royal Calculator Vault और RR Digital Seva।',
      ogTitle: 'RR Tech Labs ऑफिशियल ऑफ़लाइन ऐप स्टोर',
      ogDescription:
        'तेज़, प्राइवेसी-फ़र्स्ट यूटिलिटी ऐप्स और लाइव उपयोग चार्ट्स।',
      canonicalHash: '#apps',
    },
  },
  '3d-lab': {
    en: {
      title: '3D Studio — RR Tech Labs | 3D Car Configurator & Sleeper Bus',
      description:
        'Experience smooth Three.js WebGL demos: customize a 3D sports coupe and walk inside an interactive 3D sleeper bus cabin.',
      ogTitle: 'RR Tech Labs 3D Studio — Interactive WebGL Demos',
      ogDescription:
        'Real-time 3D Car Configurator and 3D Sleeper Bus Walkthrough built with lightweight procedural Three.js geometry.',
      canonicalHash: '#3d-lab',
    },
    hi: {
      title: '3D स्टूडियो — RR Tech Labs | 3D कार कॉन्फ़िगरेटर और स्लीपर बस',
      description:
        'स्मूथ Three.js WebGL डेमो देखें: 3D स्पोर्ट्स कार कस्टमाइज़ करें और 3D स्लीपर बस के केबिन के अंदर घूमें।',
      ogTitle: 'RR Tech Labs 3D स्टूडियो — इंटरैक्टिव WebGL डेमो',
      ogDescription:
        'हल्के Three.js ज्योमेट्री के साथ लाइव 3D कार कॉन्फ़िगरेटर और 3D स्लीपर बस वॉकथ्रू।',
      canonicalHash: '#3d-lab',
    },
  },
  about: {
    en: {
      title: 'About — RR Tech Labs | Founder Royal Rajawat & Studio Stack',
      description:
        'Learn about RR Tech Labs, founded by Royal Rajawat, and our local-first software architecture and WebGL engineering stack.',
      ogTitle: 'About RR Tech Labs & Founder Royal Rajawat',
      ogDescription:
        'Digital-First Software Studio • India (Global Operations). Building fast, private software products.',
      canonicalHash: '#about',
    },
    hi: {
      title: 'हमारे बारे में — RR Tech Labs | संस्थापक Royal Rajawat',
      description:
        'RR Tech Labs और संस्थापक Royal Rajawat के बारे में जानें — हमारा लोकल-फ़र्स्ट सॉफ्टवेयर और WebGL इंजीनियरिंग स्टैक।',
      ogTitle: 'RR Tech Labs और संस्थापक Royal Rajawat के बारे में',
      ogDescription:
        'डिजिटल-फ़र्स्ट सॉफ्टवेयर स्टूडियो • भारत (ग्लोबल ऑपरेशंस)।',
      canonicalHash: '#about',
    },
  },
  legal: {
    en: {
      title: 'Legal & Support — RR Tech Labs | Privacy Policy & Contact',
      description:
        'Privacy guarantees, zero-telemetry commitments, terms of use, and direct email support for RR Tech Labs apps and web projects.',
      ogTitle: 'Legal & Support — RR Tech Labs',
      ogDescription:
        'Zero-tracking privacy commitment and direct support at royalrajawat247@gmail.com.',
      canonicalHash: '#legal',
    },
    hi: {
      title: 'लीगल व सपोर्ट — RR Tech Labs | प्राइवेसी और संपर्क',
      description:
        'RR Tech Labs ऐप्स और वेब प्रोजेक्ट्स के लिए प्राइवेसी गारंटी, नियम व शर्तें और सीधा ईमेल सपोर्ट।',
      ogTitle: 'लीगल और सपोर्ट — RR Tech Labs',
      ogDescription:
        'ज़ीरो-ट्रैकिंग प्राइवेसी वादा और सीधा सपोर्ट: royalrajawat247@gmail.com।',
      canonicalHash: '#legal',
    },
  },
  'not-found': {
    en: {
      title: 'Page Not Found — RR Tech Labs',
      description: 'The requested page could not be found on RR Tech Labs. Return home to explore our offline apps and 3D Studio.',
      ogTitle: 'Page Not Found — RR Tech Labs',
      ogDescription: 'Looks like you are lost. Head back to RR Tech Labs home.',
      canonicalHash: '#home',
    },
    hi: {
      title: 'पेज नहीं मिला — RR Tech Labs',
      description: 'आप जिस पेज को खोज रहे हैं वह उपलब्ध नहीं है। होम पेज पर वापस जाएं।',
      ogTitle: 'पेज नहीं मिला — RR Tech Labs',
      ogDescription: 'लगता है आप गलत पेज पर आ गए हैं। होम पर वापस जाएं।',
      canonicalHash: '#home',
    },
  },
};

export function getSeoMetadata(route: PageRoute, lang: LanguageCode): RouteSeoMeta {
  return SEO_TABLE[route]?.[lang] ?? SEO_TABLE.home.en;
}

export function buildCanonicalUrl(route: PageRoute, baseUrl?: string): string {
  const cleanBase = (baseUrl || SITE_BASE_URL).replace(/#.*$/, '');
  const normalizedBase = cleanBase.endsWith('/') ? cleanBase : `${cleanBase}/`;
  const hash = SEO_TABLE[route]?.en.canonicalHash ?? '#home';
  return route === 'home' ? normalizedBase : `${normalizedBase}${hash}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeoMetadata(route: PageRoute, lang: LanguageCode): void {
  if (typeof document === 'undefined') return;
  const meta = getSeoMetadata(route, lang);
  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:title', meta.ogTitle);
  upsertMeta('property', 'og:description', meta.ogDescription);
  upsertMeta('name', 'twitter:title', meta.ogTitle);
  upsertMeta('name', 'twitter:description', meta.ogDescription);

  const origin =
    typeof window !== 'undefined' && /^https?:/.test(window.location.origin)
      ? `${window.location.origin}${window.location.pathname}`
      : SITE_BASE_URL;
  const canonicalUrl = buildCanonicalUrl(route, origin);
  upsertMeta('property', 'og:url', canonicalUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}
