import type { LanguageCode } from '../data/i18n';
import type { ServicePackageItem } from './servicePackages';

export interface PackageSlideSpec {
  id: string;
  titleEn: string;
  titleHi: string;
  captionEn: string;
  captionHi: string;
}

export const PACKAGE_SLIDES: Record<ServicePackageItem['id'], readonly PackageSlideSpec[]> = {
  'digital-card': [
    {
      id: 'dc-1',
      titleEn: 'Verified Storefront Profile',
      titleHi: 'वेरिफ़ाइड शॉप प्रोफ़ाइल पेज',
      captionEn: 'Verma Electronics • Hero photo & verified badge',
      captionHi: 'वर्मा इलेक्ट्रॉनिक्स • स्टोरफ़्रंट फ़ोटो व वेरिफ़ाइड बैज',
    },
    {
      id: 'dc-2',
      titleEn: 'Embedded Map Route Pin',
      titleHi: 'गूगल मैप लोकेशन और रूट',
      captionEn: 'Gomti Nagar, Lucknow • Live distance & Directions',
      captionHi: 'गोमती नगर, लखनऊ • लाइव दूरी और डायरेक्शन बटन',
    },
    {
      id: 'dc-3',
      titleEn: 'Service List & Open Hours',
      titleHi: 'पूरी सर्विस लिस्ट व समय',
      captionEn: 'AC Repair, LED TV, Inverter • 10:00 AM – 9:30 PM',
      captionHi: 'AC रिपेयर, LED TV, इन्वर्टर • Open Now',
    },
    {
      id: 'dc-4',
      titleEn: '1-Tap Call & WhatsApp',
      titleHi: '1-टैप कॉल व WhatsApp बटन',
      captionEn: 'Thumb-ready Call Now & green WhatsApp chat actions',
      captionHi: 'तुरंत कॉल व हरे WhatsApp चैट बटन',
    },
    {
      id: 'dc-5',
      titleEn: 'Counter QR Standee Scan',
      titleHi: 'काउंटर QR स्टैंडी स्कैन',
      captionEn: 'Printed QR standee opening the live digital card',
      captionHi: 'दुकान काउंटर QR से तुरंत खुलने वाला डिजिटल कार्ड',
    },
  ],
  'catalog-webapp': [
    {
      id: 'cw-1',
      titleEn: 'Mobile-First Storefront',
      titleHi: 'मोबाइल-फर्स्ट स्टोरफ़्रंट ऐप',
      captionEn: 'Dual phones with photos, tabs & sticky bottom bar',
      captionHi: 'प्रोडक्ट फ़ोटो, टैब्स व स्टिकी बॉटम बार',
    },
    {
      id: 'cw-2',
      titleEn: 'Live Light & Dark Themes',
      titleHi: 'लाइट और डार्क थीम स्विचर',
      captionEn: 'Daylight & AMOLED modes on the exact same rate list',
      captionHi: 'एक ही रेट-लिस्ट पर लाइट व डार्क थीम तुलना',
    },
    {
      id: 'cw-3',
      titleEn: '2x2 Product Catalog Grid',
      titleHi: '2x2 प्रोडक्ट कैटलॉग कार्ड',
      captionEn: 'Real electronics photos, ₹ prices & stock badges',
      captionHi: 'असली फ़ोटो, ₹ कीमतें और स्टॉक बैज',
    },
    {
      id: 'cw-4',
      titleEn: 'Detail Sheet & WhatsApp Order',
      titleHi: 'क्वांटिटी और WhatsApp ऑर्डर',
      captionEn: 'Live ₹ total math & pre-filled WhatsApp order',
      captionHi: 'लाइव टोटल और प्री-फ़िल्ड WhatsApp ऑर्डर',
    },
    {
      id: 'cw-5',
      titleEn: 'Instant Search & Filter',
      titleHi: 'तेज़ सर्च व कैटगरी फ़िल्टर',
      captionEn: 'Chargers, Audio & Cables loading smoothly',
      captionHi: 'चार्जर, ऑडियो और केबल तुरंत फ़िल्टर',
    },
  ],
  'custom-portfolio': [
    {
      id: 'cp-1',
      titleEn: 'Clinic & Coaching Portal',
      titleHi: 'क्लिनिक व कोचिंग पोर्टल',
      captionEn: 'Apex Care • Faculty cards & batch timings',
      captionHi: 'एपेक्स केयर • फ़ैकल्टी कार्ड व बैच समय',
    },
    {
      id: 'cp-2',
      titleEn: 'Interactive Estimator Tool',
      titleHi: 'कस्टम एस्टीमेटर टूल',
      captionEn: 'Live sliders, instant ₹ readout & printable summary',
      captionHi: 'लाइव स्लाइडर, तुरंत बजट और प्रिंटेबल सारांश',
    },
    {
      id: 'cp-3',
      titleEn: 'Showcase Gallery & Lightbox',
      titleHi: 'शोकेस गैलरी व लाइटबॉक्स',
      captionEn: 'Interior photography grid with fullscreen preview',
      captionHi: 'हाई-कंट्रास्ट फ़ोटो ग्रिड व फुल-स्क्रीन प्रीव्यू',
    },
    {
      id: 'cp-4',
      titleEn: 'Appointment & Inquiry Form',
      titleHi: 'अपॉइंटमेंट व इन्क्वायरी फॉर्म',
      captionEn: 'Date/slot picker with instant confirmation card',
      captionHi: 'तारीख/स्लॉट चयन और तुरंत बुकिंग कन्फ़र्मेशन',
    },
    {
      id: 'cp-5',
      titleEn: 'Responsive Trio & SEO Ready',
      titleHi: 'तीनों स्क्रीन पर तेज़ व SEO-रेडी',
      captionEn: 'Desktop, tablet & phone • 99 speed • custom domain',
      captionHi: 'डेस्कटॉप, टैबलेट व फ़ोन • 99 स्पीड • कस्टम डोमेन',
    },
  ],
};

export function cycleSlideIndex(current: number, delta: 1 | -1, total = 5): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

export function getPackageShortId(pkg: ServicePackageItem): '01' | '02' | '03' {
  if (pkg.id === 'digital-card') return '01';
  if (pkg.id === 'catalog-webapp') return '02';
  return '03';
}

export function getLocalizedSlideTitle(spec: PackageSlideSpec, lang: LanguageCode): string {
  return lang === 'hi' ? spec.titleHi : spec.titleEn;
}

export function getLocalizedSlideCaption(spec: PackageSlideSpec, lang: LanguageCode): string {
  return lang === 'hi' ? spec.captionHi : spec.captionEn;
}

/* ── Client Testimonials Data (Horizontal Slider) ────────────────────────── */
export interface ClientTestimonial {
  id: string;
  clientName: string;
  businessEn: string;
  businessHi: string;
  packageTag: 'Package 01' | 'Package 02' | 'Package 03';
  rating: string;
  quoteEn: string;
  quoteHi: string;
  locationEn: string;
  locationHi: string;
}

export const CLIENT_TESTIMONIALS: readonly ClientTestimonial[] = [
  {
    id: 'verma-elec',
    clientName: 'Rajesh Verma',
    businessEn: 'Verma Electronics',
    businessHi: 'वर्मा इलेक्ट्रॉनिक्स',
    packageTag: 'Package 01',
    rating: '5.0',
    quoteEn:
      'Customers scan our counter QR or tap the link on WhatsApp and get shop directions and rates in one second. Best investment under ₹1,500.',
    quoteHi:
      'ग्राहक हमारे काउंटर QR या WhatsApp लिंक से 1 सेकंड में दुकान का रास्ता व रेट देख लेते हैं। ₹1,500 के अंदर सबसे बेहतरीन डिजिटल कार्ड।',
    locationEn: 'Gomti Nagar, Lucknow',
    locationHi: 'गोमती नगर, लखनऊ',
  },
  {
    id: 'sharma-mart',
    clientName: 'Ankit Sharma',
    businessEn: 'Sharma Mobile & Accessories',
    businessHi: 'शर्मा मोबाइल एंड एक्सेसरीज़',
    packageTag: 'Package 02',
    rating: '4.9',
    quoteEn:
      'Our entire charger and earbuds rate list loads instantly on any phone. Customers pick items themselves and send formatted orders on WhatsApp.',
    quoteHi:
      'हमारी पूरी चार्जर व ईयरबड्स रेट-लिस्ट हर फोन पर तुरंत खुलती है। ग्राहक खुद आइटम चुनकर WhatsApp पर तैयार ऑर्डर भेज देते हैं।',
    locationEn: 'Indore, MP',
    locationHi: 'इंदौर, म.प्र.',
  },
  {
    id: 'apex-academy',
    clientName: 'Dr. Kavita Nair',
    businessEn: 'Apex Care Clinic & Academy',
    businessHi: 'एपेक्स केयर क्लिनिक व एकेडमी',
    packageTag: 'Package 03',
    rating: '5.0',
    quoteEn:
      'The dark-studio portal with slot booking and instant speed transformed how parents and patients book consultations every morning.',
    quoteHi:
      'स्लॉट बुकिंग और फ़ास्ट लोड वाले डार्क-स्टूडियो पोर्टल ने मरीज़ों व छात्रों की ऑनलाइन बुकिंग को बेहद आसान बना दिया है।',
    locationEn: 'Jaipur, RJ',
    locationHi: 'जयपुर, राज.',
  },
  {
    id: 'malhotra-traders',
    clientName: 'Vikram Malhotra',
    businessEn: 'Malhotra Hardware Hub',
    businessHi: 'मल्होत्रा हार्डवेयर हब',
    packageTag: 'Package 02',
    rating: '4.9',
    quoteEn:
      'Light and dark mode works seamlessly for outdoor contractors, and updating item prices takes zero hassle. Super clean delivery by RR Tech Labs.',
    quoteHi:
      'लाइट और डार्क थीम धूप में भी साफ़ दिखती है और रेट अपडेट करना बेहद आसान है। RR Tech Labs की डिलीवरी शानदार रही।',
    locationEn: 'Kanpur, UP',
    locationHi: 'कानपुर, उ.प्र.',
  },
  {
    id: 'sankalp-classes',
    clientName: 'Prashant Tiwari',
    businessEn: 'Sankalp Career Institute',
    businessHi: 'संकल्प करियर इंस्टीट्यूट',
    packageTag: 'Package 03',
    rating: '5.0',
    quoteEn:
      'Parents loved the batch timing cards and fee estimator tool. Inquiries doubled within two weeks of sharing the link in local groups.',
    quoteHi:
      'बैच टाइमिंग व फीस एस्टीमेट टूल सबको खूब पसंद आया। लोकल ग्रुप में लिंक शेयर करने के दो हफ्ते के भीतर ही इन्क्वायरी दोगुनी हो गई।',
    locationEn: 'Prayagraj, UP',
    locationHi: 'प्रयागराज, उ.प्र.',
  },
];
