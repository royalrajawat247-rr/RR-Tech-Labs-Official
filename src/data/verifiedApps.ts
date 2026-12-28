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
  slideImages?: readonly (string | undefined)[];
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
  slideImages?: readonly (string | undefined)[];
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
    slideImages: [
      '/src/assets/images/cv_1_folio_3d_1798449599672.jpg',
      '/src/assets/images/cv_2_ats_dial_3d_1798449599434.jpg',
      '/src/assets/images/cv_3_templates_3d_1798449599793.jpg',
      '/src/assets/images/cv_4_pdf_plate_3d_1798449602814.jpg',
      '/src/assets/images/cv_5_vault_box_3d_1798449599700.jpg',
    ],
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
    slideImages: [
      undefined, // Keep Slide 1/5 "Desk Viewfinder Auto-Crop" college notes canvas untouched
      '/src/assets/images/pdf_2_laser_split_3d_1798449601586.jpg',
      undefined, // Unified straight-aligned A4 Ring-Binder Copy (pdf-3)
      '/src/assets/images/pdf_4_compress_gauge_3d_1798449601879.jpg',
      undefined, // Unified gold padlock + centered 4-key metal keypad (pdf-5)
    ],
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
    slideImages: [
      '/src/assets/images/rv_1_calc_slab_3d_1798449627301.jpg',
      '/src/assets/images/rv_2_vault_wheel_3d_1798449624037.jpg',
      '/src/assets/images/rv_3_photo_grid_3d_1798449628190.jpg',
      undefined, // Unified brushed-emerald security ledger plate (rv-4)
      '/src/assets/images/rv_5_autolock_shield_3d_1798449630165.jpg',
    ],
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
    slideImages: [
      '/src/assets/images/ds_1_scheme_plates_3d_1798449668537.jpg',
      '/src/assets/images/ds_2_checklist_slate_3d_1798449630502.jpg',
      '/src/assets/images/ds_3_eligibility_box_3d_1798449630325.jpg',
      '/src/assets/images/ds_4_portal_plaques_3d_1798449668851.jpg',
      '/src/assets/images/ds_5_offline_case_3d_1798449630230.jpg',
    ],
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
    slideImages: [
      '/src/assets/images/sf_1_unicode_bars_3d_1798449692791.jpg',
      '/src/assets/images/sf_2_clan_plaques_3d_1798449692380.jpg',
      undefined, // Unified upright smartphone screen with locked bio (sf-3)
      '/src/assets/images/sf_4_copied_plate_3d_1798449693673.jpg',
      '/src/assets/images/sf_5_favorites_tray_3d_1798449694564.jpg',
    ],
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
    slideImages: [
      '/src/assets/images/bb_1_gst_invoice_v2_1798449719878.jpg',
      undefined, // Unified stitched physical Udhaar Khata register (bb-2)
      '/src/assets/images/bb_3_whatsapp_card_3d_1798449695956.jpg',
      undefined, // Unified countertop POS billing machine + straight printed GST copy (bb-4)
      '/src/assets/images/bb_5_json_backup_3d_1798449695853.jpg',
    ],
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
    slideImages: [
      '/src/assets/images/ludo_board_3d_1798449008390.jpg',
      '/src/assets/images/ludo_tokens_3d_1798449007240.jpg',
      '/src/assets/images/ludo_dice_3d_1798449008500.jpg',
      '/src/assets/images/ludo_trophy_3d_1798449008508.jpg',
      '/src/assets/images/ludo_tabletop_3d_1798449029783.jpg',
    ],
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
    slideImages: [
      '/src/assets/images/astro_kundli_3d_1798449008198.jpg',
      '/src/assets/images/astro_tarot_3d_1798449008966.jpg',
      '/src/assets/images/astro_armillary_3d_1798449027084.jpg',
      '/src/assets/images/astro_dossier_3d_1798449030149.jpg',
      '/src/assets/images/astro_vault_3d_1798449028238.jpg',
    ],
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
    slideImages: [
      '/src/assets/images/quicktools_grid_3d_1798449031123.jpg',
      '/src/assets/images/quicktools_core_3d_1798449027622.jpg',
      '/src/assets/images/quicktools_dial_3d_1798449052930.jpg',
      '/src/assets/images/quicktools_json_3d_1798449056278.jpg',
      '/src/assets/images/quicktools_speed_3d_1798449058019.jpg',
    ],
  },
];

export const INSTAGRAM_HANDLE = 'rrtechlabs_official';
export const INSTAGRAM_URL = 'https://www.' + 'instagram.com/' + INSTAGRAM_HANDLE + '/';
export const TELEGRAM_SLUG = 'rrtechlabs_official';
export const TELEGRAM_URL = 'https://' + 't.me/' + TELEGRAM_SLUG;
export const WHATSAPP_CHANNEL_ID = '0029VbAJ6Hf7j6gE2eUF6a2Z';
export const WHATSAPP_CHANNEL_URL = 'https://' + 'whatsapp.com/channel/' + WHATSAPP_CHANNEL_ID;
export const SUPPORT_EMAIL = 'royalrajawat247@gmail.com';

export const OFFICIAL_SOCIAL_LINKS = {
  instagram: {
    host: 'instagram.com',
    path: '/' + INSTAGRAM_HANDLE + '/',
    url: INSTAGRAM_URL,
    handle: '@' + INSTAGRAM_HANDLE,
    label: 'Follow • @' + INSTAGRAM_HANDLE,
  },
  telegram: {
    host: 't.me',
    path: '/' + TELEGRAM_SLUG,
    url: TELEGRAM_URL,
    label: 'Join • RR Free Tech & AI Tools',
    handle: 'RR Free Tech & AI Tools',
  },
  whatsappChannel: {
    host: 'whatsapp.com',
    path: '/channel/' + WHATSAPP_CHANNEL_ID,
    url: WHATSAPP_CHANNEL_URL,
    label: 'Join • WhatsApp Channel',
    handle: 'WhatsApp Channel',
  },
  supportEmail: SUPPORT_EMAIL,
} as const;

export function buildVerifiedAppUrl(host: string): string {
  return 'https://' + host + '/';
}
