import type { LanguageCode } from '../data/i18n';
import type { ProjectOrderType } from './supportForm';

export const RR_WHATSAPP_NUMBER = '91XXXXXXXXXX';
export const RR_CONTACT_EMAIL = 'royalrajawat247@gmail.com';

export interface ServicePackageItem {
  id: 'digital-card' | 'catalog-webapp' | 'custom-portfolio';
  orderType: ProjectOrderType;
  priceRange: string;
  en: {
    name: string;
    shortBadge: string;
    features: string[];
  };
  hi: {
    name: string;
    shortBadge: string;
    features: string[];
  };
}

export const SERVICE_PACKAGES: ServicePackageItem[] = [
  {
    id: 'digital-card',
    orderType: 'Custom UI',
    priceRange: '₹799 – ₹1,499',
    en: {
      name: 'Digital Business Card + WhatsApp Link Page',
      shortBadge: 'Starter Package',
      features: [
        'Shop / office name & hero photo',
        'Google Map location embed & directions',
        'Complete service list & timings',
        'Direct 1-tap Call & WhatsApp buttons',
      ],
    },
    hi: {
      name: 'डिजिटल बिज़नेस कार्ड + WhatsApp लिंक पेज',
      shortBadge: 'स्टार्टर पैकेज',
      features: [
        'दुकान / ऑफिस का नाम व फोटो',
        'Google Map लोकेशन व डायरेक्शन लिंक',
        'पूरी सर्विस लिस्ट व समय विवरण',
        'डायरेक्ट कॉल और WhatsApp बटन',
      ],
    },
  },
  {
    id: 'catalog-webapp',
    orderType: 'Mobile App',
    priceRange: '₹2,000 – ₹3,500',
    en: {
      name: 'Catalog / Rate-List Web App',
      shortBadge: 'Most Popular',
      features: [
        'App-like mobile-first responsive layout',
        'Light & Dark theme switcher included',
        'Full product / service rate list cards',
        'Fast loading with direct order links',
      ],
    },
    hi: {
      name: 'कैटलॉग / रेट-लिस्ट वेब-ऐप',
      shortBadge: 'सबसे लोकप्रिय',
      features: [
        'ऐप जैसा मोबाइल-फर्स्ट रिस्पॉन्सिव लेआउट',
        'लाइट और डार्क थीम स्विचर शामिल',
        'पूरी प्रोडक्ट / सर्विस रेट-लिस्ट कार्ड',
        'तेज़ लोडिंग और डायरेक्ट ऑर्डर लिंक',
      ],
    },
  },
  {
    id: 'custom-portfolio',
    orderType: '3D Website',
    priceRange: '₹4,000 – ₹6,000',
    en: {
      name: 'Custom Tool / Portfolio Website',
      shortBadge: 'Pro Studio',
      features: [
        'Multi-section layout for coaching, clinics & offices',
        'Custom interactive tool or showcase gallery',
        'Direct project & appointment inquiry form',
        'SEO-ready mobile & desktop deployment',
      ],
    },
    hi: {
      name: 'कस्टम टूल / पोर्टफोलियो वेबसाइट',
      shortBadge: 'प्रो स्टूडियो',
      features: [
        'कोचिंग, क्लिनिक व ऑफिस के लिए मल्टी-सेक्शन लेआउट',
        'कस्टम इंटरैक्टिव टूल या शोकेस गैलरी',
        'डायरेक्ट प्रोजेक्ट व अपॉइंटमेंट इन्क्वायरी फॉर्म',
        'SEO-रेडी मोबाइल व डेस्कटॉप डिप्लॉयमेंट',
      ],
    },
  },
];

export function buildPackageMailto(
  pkg: ServicePackageItem,
  lang: LanguageCode,
  recipient = RR_CONTACT_EMAIL
): string {
  const pkgName = pkg[lang].name;
  const subject = encodeURIComponent(
    `[RR Tech Labs Order] ${pkg.en.name} (${pkg.priceRange})`
  );
  const body =
    lang === 'hi'
      ? `नमस्ते RR Tech Labs,\n\nमुझे निम्न पैकेज बनवाना है:\nपैकेज: ${pkgName}\nकीमत: ${pkg.priceRange}\n\nमेरा विवरण:\n- नाम: [आपका नाम]\n- बिज़नेस / दुकान का नाम: [बिज़नेस का नाम]\n- फोन / WhatsApp नंबर: [आपका मोबाइल नंबर]\n- अतिरिक्त जानकारी: [अपनी आवश्यकता लिखें]`
      : `Hello RR Tech Labs,\n\nI would like to order the following package:\nPackage: ${pkgName}\nPrice: ${pkg.priceRange}\n\nMy Details:\n- Customer Name: [Your Name]\n- Business Name: [Your Business / Shop Name]\n- Phone Number: [Your Mobile Number]\n- Notes: [Share any specific requirements]`;

  return `mailto:${recipient}?subject=${subject}&body=${encodeURIComponent(body)}`;
}

export function buildPackageWhatsAppUrl(
  pkg: ServicePackageItem,
  lang: LanguageCode,
  whatsappNumber = RR_WHATSAPP_NUMBER
): string {
  const pkgName = pkg[lang].name;
  const message =
    lang === 'hi'
      ? `नमस्ते RR Tech Labs! मुझे "${pkgName}" (${pkg.priceRange}) पैकेज ऑर्डर करना है।\nनाम: [आपका नाम]\nबिज़नेस: [बिज़नेस का नाम]\nफोन: [मोबाइल नंबर]`
      : `Hi RR Tech Labs! I want to order "${pkgName}" (${pkg.priceRange}).\nName: [Your Name]\nBusiness: [Business Name]\nPhone: [Phone Number]`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPackageInquiryPrefill(
  pkg: ServicePackageItem,
  lang: LanguageCode
): string {
  const pkgName = pkg[lang].name;
  return lang === 'hi'
    ? `पैकेज: ${pkgName} (${pkg.priceRange}) — मुझे यह वेबसाइट/वेब-ऐप अपने बिज़नेस के लिए बनवानी है।`
    : `Package: ${pkgName} (${pkg.priceRange}) — Interested in this package for my business.`;
}
