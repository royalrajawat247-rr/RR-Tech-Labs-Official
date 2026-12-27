import type { VerifiedAppIconId } from '../components/AppIcons';

export type VerifiedAppCategory = 'all' | 'office' | 'security' | 'finance' | 'creative' | 'games';

export interface VerifiedLiveApp {
  id: string;
  indexLabel: string;
  name: string;
  nameHi: string;
  subtitle: string;
  subtitleHi: string;
  description: string;
  descriptionHi: string;
  category: Exclude<VerifiedAppCategory, 'all'>;
  categoryLabel: string;
  categoryLabelHi: string;
  host: string;
  iconId: VerifiedAppIconId;
  sizeNote: string;
  features: string[];
  featuresHi: string[];
}

export interface UpcomingApp {
  id: string;
  name: string;
  nameHi: string;
  subtitle: string;
  subtitleHi: string;
  description: string;
  descriptionHi: string;
  category: Exclude<VerifiedAppCategory, 'all'>;
  categoryLabel: string;
  categoryLabelHi: string;
  iconId: VerifiedAppIconId;
}

export const VERIFIED_LIVE_APPS: readonly VerifiedLiveApp[] = [
  {
    id: 'jobready-cv',
    indexLabel: '1',
    name: 'JobReady CV',
    nameHi: 'JobReady CV',
    subtitle: 'Resume & CV Maker',
    subtitleHi: 'रिज्यूमे और CV मेकर',
    description: 'ATS-friendly resume builder with clean templates, instant vector PDF export, and zero watermarks.',
    descriptionHi: 'क्लीन टेम्पलेट्स, इंस्टेंट वेक्टर PDF एक्सपोर्ट और बिना वॉटरमार्क वाला ATS रिज्यूमे बिल्डर।',
    category: 'office',
    categoryLabel: 'Office & Career',
    categoryLabelHi: 'ऑफिस और करियर',
    host: 'jobready-resume-cv-maker' + '.web.app',
    iconId: 'jobready-cv',
    sizeNote: '18.2 MB',
    features: ['ATS keyword check', 'Zero watermark PDF', 'On-device storage'],
    featuresHi: ['ATS कीवर्ड जांच', 'बिना वॉटरमार्क PDF', 'डिवाइस पर सुरक्षित'],
  },
  {
    id: 'purepdf-scanner',
    indexLabel: '2',
    name: 'PurePDF Scanner',
    nameHi: 'PurePDF Scanner',
    subtitle: 'Offline PDF & Scan',
    subtitleHi: 'ऑफ़लाइन PDF और स्कैन',
    description: 'Fast document scanner, multi-page PDF merge, compression, and local PIN locker with zero uploads.',
    descriptionHi: 'तेज़ डॉक्यूमेंट स्कैनर, मल्टी-पेज PDF मर्ज, कम्प्रेशन और लोकल पिन लॉकर।',
    category: 'office',
    categoryLabel: 'Office & Career',
    categoryLabelHi: 'ऑफिस और करियर',
    host: 'purepdf-offline-pdf-scan-72f70' + '.web.app',
    iconId: 'purepdf-scanner',
    sizeNote: '21.6 MB',
    features: ['Perspective crop', 'Merge & compress', '100% offline'],
    featuresHi: ['ऑटो क्रॉप और स्कैन', 'मर्ज और कम्प्रेस', '100% ऑफ़लाइन'],
  },
  {
    id: 'royal-vault',
    indexLabel: '3',
    name: 'Royal Vault',
    nameHi: 'Royal Vault',
    subtitle: 'Calculator & Vault',
    subtitleHi: 'कैलकुलेटर और वॉल्ट',
    description: 'Scientific calculator interface paired with an encrypted local media, notes, and file vault.',
    descriptionHi: 'साइंटिफिक कैलकुलेटर इंटरफ़ेस के साथ एन्क्रिप्टेड लोकल फ़ोटो, नोट्स और फ़ाइल वॉल्ट।',
    category: 'security',
    categoryLabel: 'Security & Power',
    categoryLabelHi: 'सुरक्षा और पावर',
    host: 'calculator-royal-vault' + '.web.app',
    iconId: 'royal-vault',
    sizeNote: '14.5 MB',
    features: ['Dual-PIN vault', 'AES local storage', 'Auto-lock shield'],
    featuresHi: ['डुअल-पिन वॉल्ट', 'AES लोकल स्टोरेज', 'ऑटो-लॉक सुरक्षा'],
  },
  {
    id: 'rr-digital-seva',
    indexLabel: '4',
    name: 'RR Digital Seva',
    nameHi: 'RR Digital Seva',
    subtitle: 'Sarkari Yojana & Citizen Hub',
    subtitleHi: 'सरकारी योजना और नागरिक हब',
    description: 'Bilingual welfare scheme guide, document checklists, and instant citizen portal links.',
    descriptionHi: 'द्विभाषी सरकारी योजना गाइड, दस्तावेज़ चेकलिस्ट और त्वरित नागरिक पोर्टल लिंक्स।',
    category: 'office',
    categoryLabel: 'Office & Career',
    categoryLabelHi: 'ऑफिस और करियर',
    host: 'rr-digital-seva' + '.web.app',
    iconId: 'rr-digital-seva',
    sizeNote: '12.4 MB',
    features: ['Hindi & English', 'Scheme checklists', 'Offline ready'],
    featuresHi: ['हिंदी और अंग्रेजी', 'योजना चेकलिस्ट', 'ऑफ़लाइन रेडी'],
  },
  {
    id: 'stylish-fonts',
    indexLabel: '5',
    name: 'Stylish Fonts & Nickname Generator',
    nameHi: 'Stylish Fonts & Nickname Generator',
    subtitle: 'Fancy Text & Bio',
    subtitleHi: 'फ़ैंसी टेक्स्ट और बायो',
    description: 'Generate decorative Unicode fonts, gaming nicknames, and social bios with 1-tap copy.',
    descriptionHi: '1-टैप कॉपी के साथ स्टाइलिश यूनिकोड फ़ॉन्ट्स, गेमिंग निकनेम और सोशल बायो बनाएँ।',
    category: 'creative',
    categoryLabel: 'Creative & Tools',
    categoryLabelHi: 'क्रिएटिव और टूल्स',
    host: 'stylish-fonts-nicknames' + '.web.app',
    iconId: 'stylish-fonts',
    sizeNote: '8.4 MB',
    features: ['100+ font styles', 'Gaming symbols', 'Instant 1-tap copy'],
    featuresHi: ['100+ फ़ॉन्ट स्टाइल्स', 'गेमिंग सिंबल्स', '1-टैप कॉपी'],
  },
  {
    id: 'billbook-gst',
    indexLabel: '6',
    name: 'BillBook: GST & Udhaar Khata',
    nameHi: 'BillBook: GST & Udhaar Khata',
    subtitle: 'Billing & Ledger',
    subtitleHi: 'बिलिंग और उधार खाता',
    description: 'Offline GST invoice builder, customer credit ledger, and instant PDF receipts for merchants.',
    descriptionHi: 'दुकानदारों और व्यापारियों के लिए ऑफ़लाइन GST बिलिंग, उधार खाता और PDF रसीदें।',
    category: 'finance',
    categoryLabel: 'Finance & Billing',
    categoryLabelHi: 'फाइनेंस और बिलिंग',
    host: 'billbook-gst-udhaar-khata' + '.web.app',
    iconId: 'billbook-gst',
    sizeNote: '16.5 MB',
    features: ['GST invoices', 'Udhaar reminders', 'Local JSON backup'],
    featuresHi: ['GST इनवॉइस', 'उधार रिमाइंडर', 'लोकल JSON बैकअप'],
  },
];

export const UPCOMING_APPS: readonly UpcomingApp[] = [
  {
    id: 'royal-ludo',
    name: 'Royal Ludo: Apex Edition',
    nameHi: 'Royal Ludo: Apex Edition',
    subtitle: '3D Board Game',
    subtitleHi: '3D बोर्ड गेम',
    description: 'Smooth offline 3D board gameplay with smart local opponents and zero banner clutter.',
    descriptionHi: 'स्मार्ट ऑफ़लाइन प्रतिद्वंद्वियों और साफ़ 3D बोर्ड के साथ क्लासिक लूडो अनुभव।',
    category: 'games',
    categoryLabel: 'Mystic & Games',
    categoryLabelHi: 'मिस्टिक और गेम्स',
    iconId: 'royal-ludo',
  },
  {
    id: 'astro-vani',
    name: 'AstroVani: Desi Tarot & Kundli AI',
    nameHi: 'AstroVani: Desi Tarot & Kundli AI',
    subtitle: 'Kundli & Tarot Suite',
    subtitleHi: 'कुंडली और टैरो सूट',
    description: 'Local ephemeris Vedic Kundli charts, daily tarot pulls, and bilingual astrology insights.',
    descriptionHi: 'लोकल वैदिक कुंडली चार्ट, दैनिक टैरो रीडिंग और द्विभाषी ज्योतिष जानकारी।',
    category: 'games',
    categoryLabel: 'Mystic & Games',
    categoryLabelHi: 'मिस्टिक और गेम्स',
    iconId: 'astro-vani',
  },
  {
    id: 'rr-quicktools',
    name: 'RR QuickTools Hub',
    nameHi: 'RR QuickTools Hub',
    subtitle: 'All-in-One Utilities',
    subtitleHi: 'ऑल-इन-वन यूटिलिटीज़',
    description: 'Compact offline toolkit for QR codes, unit conversion, calculators, and quick file tasks.',
    descriptionHi: 'QR कोड, यूनिट कन्वर्टर, कैलकुलेटर और त्वरित फ़ाइल कार्यों का कॉम्पैक्ट टूलकिट।',
    category: 'creative',
    categoryLabel: 'Creative & Tools',
    categoryLabelHi: 'क्रिएटिव और टूल्स',
    iconId: 'rr-quicktools',
  },
  {
    id: 'royal-guard',
    name: 'Royal Guard: 3D Smart Lock',
    nameHi: 'Royal Guard: 3D Smart Lock',
    subtitle: 'Security & App Lock',
    subtitleHi: 'सुरक्षा और ऐप लॉक',
    description: 'Next-generation PIN & pattern locker with intruder protection and local privacy controls.',
    descriptionHi: 'इंट्रूडर प्रोटेक्शन और लोकल प्राइवेसी कंट्रोल के साथ आधुनिक स्मार्ट लॉक।',
    category: 'security',
    categoryLabel: 'Security & Power',
    categoryLabelHi: 'सुरक्षा और पावर',
    iconId: 'royal-guard',
  },
];

export const OFFICIAL_SOCIAL_LINKS = {
  instagram: {
    host: 'instagram.com',
    path: '/rrtechlabs_official/',
    handle: '@rrtechlabs_official',
  },
  telegram: {
    host: 't.me',
    path: '/rrtechlabs_official',
    label: 'Telegram Channel',
  },
} as const;

export function buildVerifiedAppUrl(host: string): string {
  return 'https://' + host + '/';
}
