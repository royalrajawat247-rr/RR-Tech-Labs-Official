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
      titleEn: 'Matte-Black NFC Card',
      titleHi: 'मैट-ब्लैक NFC बिज़नेस कार्ड',
      captionEn: 'Verma Electronics • Gomti Nagar, Lucknow',
      captionHi: 'वर्मा इलेक्ट्रॉनिक्स • गोमती नगर, लखनऊ',
    },
    {
      id: 'dc-2',
      titleEn: '1-Tap Action Glass Hub',
      titleHi: '1-टैप कॉल, WhatsApp और मैप',
      captionEn: 'Instant Call, WhatsApp & Directions buttons',
      captionHi: 'सीधा कॉल, WhatsApp और डायरेक्शन ग्लास बटन',
    },
    {
      id: 'dc-3',
      titleEn: 'Engraved Brass Counter QR',
      titleHi: 'लेज़र-एनग्रेव्ड ब्रास QR स्टैंड',
      captionEn: 'Laser-etched brass & obsidian counter stand',
      captionHi: 'दुकान काउंटर के लिए प्रीमियम ब्रास QR स्टैंड',
    },
    {
      id: 'dc-4',
      titleEn: 'Dark Map Route & Hours',
      titleHi: 'डार्क मैप रूट और समय कार्ड',
      captionEn: 'Gomti Nagar route & 10:00 AM - 9:30 PM hours',
      captionHi: 'लोकेशन रूट और 10:00 AM - 9:30 PM समय',
    },
    {
      id: 'dc-5',
      titleEn: 'Shareable vCard Contact',
      titleHi: 'सीधा फोन कॉन्टैक्ट vCard सेव',
      captionEn: 'One-tap .VCF save into phone contacts',
      captionHi: '1-टैप में सीधे फोन कॉन्टैक्ट्स में सेव',
    },
  ],
  'catalog-webapp': [
    {
      id: 'cw-1',
      titleEn: '2x2 Rate-List Phone Flat-Lay',
      titleHi: '2x2 प्रोडक्ट रेट-लिस्ट फ़्लैट-ले',
      captionEn: 'Dark studio phone displaying ₹ rate-list grid',
      captionHi: '₹ कीमतों के साथ 2x2 रेट-लिस्ट ग्रिड',
    },
    {
      id: 'cw-2',
      titleEn: 'Category Filter Bar',
      titleHi: 'कैटगरी फ़िल्टर बार शोकेस',
      captionEn: 'Chargers, Audio, Power Banks & Cables tabs',
      captionHi: 'चार्जर, ऑडियो, पावर बैंक व केबल फ़िल्टर',
    },
    {
      id: 'cw-3',
      titleEn: 'Smoked-Glass Cart Summary',
      titleHi: 'स्मोक-ग्लास कार्ट टोटल स्लैब',
      captionEn: 'Itemized ₹ subtotal & instant total slab',
      captionHi: 'आइटम लिस्ट और कुल ₹ बिल सारांश',
    },
    {
      id: 'cw-4',
      titleEn: '1-Tap WhatsApp Order Slip',
      titleHi: '1-टैप WhatsApp ऑर्डर स्लिप',
      captionEn: 'Auto-formatted WhatsApp slip on obsidian glass',
      captionHi: 'ऑब्सिडियन ग्लास पर तैयार WhatsApp ऑर्डर पर्ची',
    },
    {
      id: 'cw-5',
      titleEn: 'Light & Dark Split Slab',
      titleHi: 'लाइट / डार्क थीम स्प्लिट प्रीव्यू',
      captionEn: 'Daylight & AMOLED dual-theme split view',
      captionHi: 'डेलाइट व AMOLED डार्क थीम तुलना स्लैब',
    },
  ],
  'custom-portfolio': [
    {
      id: 'cp-1',
      titleEn: 'Anodized Studio Monitor',
      titleHi: 'स्टूडियो मॉनिटर पोर्टफोलियो साइट',
      captionEn: 'Multi-section clinic & coaching portal',
      captionHi: 'क्लिनिक व कोचिंग के लिए मल्टी-सेक्शन पोर्टल',
    },
    {
      id: 'cp-2',
      titleEn: 'Appointment Slot Calendar',
      titleHi: 'ग्लास अपॉइंटमेंट स्लॉट कैलेंडर',
      captionEn: 'Sculpted dark glass selectable time slots',
      captionHi: 'चुने जा सकने वाले टाइम स्लॉट्स वाला डार्क कैलेंडर',
    },
    {
      id: 'cp-3',
      titleEn: 'Project Estimate Meter',
      titleHi: 'प्रोजेक्ट एस्टीमेट मीटर स्लैब',
      captionEn: 'Interactive scope tiers & cost gauge',
      captionHi: 'स्पष्ट स्कोप टियर और प्रोजेक्ट बजट मीटर',
    },
    {
      id: 'cp-4',
      titleEn: '3-Device Responsive Trio',
      titleHi: 'फ़ोन + टैबलेट + डेस्कटॉप तिकड़ी',
      captionEn: 'Phone, tablet & desktop on brushed slate',
      captionHi: 'ब्रश्ड डार्क स्लेट पर तीनों स्क्रीन का रेस्पॉन्सिव प्रीव्यू',
    },
    {
      id: 'cp-5',
      titleEn: 'SEO & Speed Plaque',
      titleHi: 'SEO और फ़ास्ट-लोड प्लेक',
      captionEn: '0.7s load • Mobile Ready performance plaque',
      captionHi: '0.7s लोड • मोबाइल-रेडी परफॉर्मेंस प्लेक',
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
