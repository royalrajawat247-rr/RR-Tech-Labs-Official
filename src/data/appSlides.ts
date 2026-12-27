import type { AppAnchorId } from '../utils/router';
import type { LanguageCode } from './i18n';

export type JobReadyScreenId =
  | 'cv-exec-blue'
  | 'cv-tech-dev'
  | 'cv-fresher'
  | 'cv-banking'
  | 'cv-ats'
  | 'cv-designer'
  | 'cv-govt'
  | 'cv-hindi'
  | 'cv-cover'
  | 'cv-export';

export type PurePdfScreenId =
  | 'pdf-scanner'
  | 'pdf-filter'
  | 'pdf-merge'
  | 'pdf-compress'
  | 'pdf-sign'
  | 'pdf-lock'
  | 'pdf-batch'
  | 'pdf-ocr'
  | 'pdf-reorder'
  | 'pdf-viewer';

export type RoyalVaultScreenId =
  | 'vault-calc'
  | 'vault-pin'
  | 'vault-photos'
  | 'vault-video'
  | 'vault-notes'
  | 'vault-decoy'
  | 'vault-panic'
  | 'vault-theme'
  | 'vault-lang'
  | 'vault-aes';

export type MusiAmpScreenId =
  | 'musi-vinyl'
  | 'musi-eq'
  | 'musi-8d'
  | 'musi-bass'
  | 'musi-fft'
  | 'musi-scanner'
  | 'musi-presets'
  | 'musi-timer'
  | 'musi-themes'
  | 'musi-privacy';

export type AppScreenId =
  | JobReadyScreenId
  | PurePdfScreenId
  | RoyalVaultScreenId
  | MusiAmpScreenId;

export interface AppSlideSpec {
  id: AppScreenId;
  renderMode: 'ui-card' | 'photo';
  image?: string;
  accentTone: 'indigo' | 'emerald' | 'amber' | 'violet' | 'sky' | 'rose';
  en: { title: string; subtitle: string; stat: string };
  hi: { title: string; subtitle: string; stat: string };
}

export const APP_SLIDES: Record<AppAnchorId, AppSlideSpec[]> = {
  app1: [
    {
      id: 'cv-exec-blue',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'Executive Corporate Blue CV',
        subtitle: 'Executive workspace with polished resume on dark oak desk',
        stat: 'Executive Desk',
      },
      hi: {
        title: 'एग्जीक्यूटिव कॉर्पोरेट ब्लू CV',
        subtitle: 'डार्क ओक डेस्क पर तैयार प्रोफेशनल एग्जीक्यूटिव रिज्यूमे',
        stat: 'कॉर्पोरेट डेस्क',
      },
    },
    {
      id: 'cv-tech-dev',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: 'Modern Tech Developer CV',
        subtitle: 'Minimalist developer laptop workspace with mechanical keyboard',
        stat: 'Tech Workspace',
      },
      hi: {
        title: 'मॉडर्न टेक डेवलपर CV',
        subtitle: 'डेवलपर वर्कस्पेस और इंजीनियरिंग कोडिंग लैपटॉप सेटअप',
        stat: 'टेक वर्कस्पेस',
      },
    },
    {
      id: 'cv-fresher',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'Minimalist Fresher Resume',
        subtitle: 'Clean portfolio document with luxury pen and graduate credentials',
        stat: 'Clean Portfolio',
      },
      hi: {
        title: 'मिनिमलिस्ट फ्रेशर रिज्यूमे',
        subtitle: 'क्लीन पोर्टफोलियो पेपर और फ्रेशर कैंडिडेट वर्कस्पेस',
        stat: 'क्लीन पोर्टफोलियो',
      },
    },
    {
      id: 'cv-banking',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'Banking & Finance CV',
        subtitle: 'Executive financial ledger charts, fountain pen and analytical reports',
        stat: 'Finance Desk',
      },
      hi: {
        title: 'बैंकिंग व फाइनेंस CV',
        subtitle: 'वित्तीय विश्लेषक रिपोर्ट, पेन और फॉर्मल बैंकिंग वर्कस्पेस',
        stat: 'फाइनेंस डेस्क',
      },
    },
    {
      id: 'cv-ats',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: '98% ATS Score Analyzer Screen',
        subtitle: 'Corporate recruitment interview panel reviewing ATS-verified resume',
        stat: '98% ATS Match',
      },
      hi: {
        title: '98% ATS स्कोर एनालाइज़र स्क्रीन',
        subtitle: 'रिक्रूटमेंट इंटरव्यू पैनल द्वारा रिज्यूमे प्रोफाइल रिव्यू',
        stat: '98% ATS मैच',
      },
    },
    {
      id: 'cv-designer',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: {
        title: 'Creative Designer CV',
        subtitle: 'Designer studio desk with creative portfolio and architectural display',
        stat: 'Designer Studio',
      },
      hi: {
        title: 'क्रिएटिव डिज़ाइनर CV',
        subtitle: 'डिज़ाइनर स्टूडियो डेस्क और आधुनिक पोर्टफोलियो सेटअप',
        stat: 'स्टूडियो सेटअप',
      },
    },
    {
      id: 'cv-govt',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1586282391129-76a6df230234?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'One-Page Govt / PSU Bio-Data',
        subtitle: 'Official executive document on dark clipboard with sign-off pen',
        stat: 'Govt Bio-Data',
      },
      hi: {
        title: 'एक-पेज सरकारी / PSU बायो-डाटा',
        subtitle: 'ऑफिशियल क्लिपबोर्ड पर तैयार औपचारिक सरकारी बायो-डाटा',
        stat: 'PSU बायो-डाटा',
      },
    },
    {
      id: 'cv-hindi',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'Bilingual हिंदी / English CV Preview',
        subtitle: 'Executive meeting table with bilingual corporate resume review',
        stat: 'Bilingual Desk',
      },
      hi: {
        title: 'द्विभाषी हिंदी / English CV प्रीव्यू',
        subtitle: 'कॉर्पोरेट मीटिंग में हिंदी और अंग्रेज़ी CV का अवलोकन',
        stat: 'द्विभाषी डेस्क',
      },
    },
    {
      id: 'cv-cover',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: 'Cover Letter Template',
        subtitle: 'Executive stationery letter, premium dark fountain pen and laptop',
        stat: 'Executive Letter',
      },
      hi: {
        title: 'कवर लेटर टेम्पलेट',
        subtitle: 'फॉर्मल कवर लेटर, लग्जरी पेन और प्रोफेशनल स्टेशनरी',
        stat: 'कवर लेटर',
      },
    },
    {
      id: 'cv-export',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'Instant HD PDF Export Screen',
        subtitle: 'Modern laptop displaying ready-to-dispatch 300 DPI vector PDF',
        stat: '300 DPI Export',
      },
      hi: {
        title: 'इंस्टेंट HD PDF एक्सपोर्ट स्क्रीन',
        subtitle: 'लैपटॉप स्क्रीन पर तैयार 300 DPI वेक्टर PDF एक्सपोर्ट',
        stat: 'HD PDF रेडी',
      },
    },
  ],
  app2: [
    {
      id: 'pdf-scanner',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: 'Auto-Edge Document Scanner',
        subtitle: 'Smartphone optical scanning over paper documents on dark desk',
        stat: 'Desk Scanner',
      },
      hi: {
        title: 'ऑटो-एज डॉक्यूमेंट स्कैनर',
        subtitle: 'डार्क डेस्क पर स्मार्टफोन द्वारा कागज स्कैनिंग का सटीक दृश्य',
        stat: 'ऑटो-एज स्कैन',
      },
    },
    {
      id: 'pdf-filter',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'Magic HD Color & B&W Filter',
        subtitle: 'Fountain pen ink on crisp printed document with shadow removal',
        stat: 'Magic Clarity',
      },
      hi: {
        title: 'मैजिक HD कलर व B&W फ़िल्टर',
        subtitle: 'कागज़ पर स्याही की गहरी स्पष्टता और छाया रहित फ़िल्टर',
        stat: 'क्रिस्टल क्लियर',
      },
    },
    {
      id: 'pdf-merge',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'Multi-Page PDF Merger',
        subtitle: 'Neatly organized office folders and multi-sheet business packet',
        stat: 'Multi-Page File',
      },
      hi: {
        title: 'मल्टी-पेज PDF मर्जर',
        subtitle: 'व्यवस्थित ऑफिस फाइलें और कई पेजों का संयुक्त दस्तावेज',
        stat: 'मल्टी-पेज फाइल',
      },
    },
    {
      id: 'pdf-compress',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'Smart PDF File Compressor',
        subtitle: 'Organized document binders compacted for fast digital sharing',
        stat: '12MB → 800KB',
      },
      hi: {
        title: 'स्मार्ट PDF फ़ाइल कम्प्रेसर',
        subtitle: 'बड़े दस्तावेज़ों का गुणवत्ता बनाए रखते हुए हल्का डिजिटल आकार',
        stat: '12MB → 800KB',
      },
    },
    {
      id: 'pdf-sign',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: {
        title: 'Digital E-Signature Pad',
        subtitle: 'Executive signing official legal agreement with premium pen',
        stat: 'Legal E-Sign',
      },
      hi: {
        title: 'डिजिटल ई-सिग्नेचर पैड',
        subtitle: 'लीगल एग्रीमेंट पर पेन से औपचारिक डिजिटल हस्ताक्षर',
        stat: 'लीगल ई-साइन',
      },
    },
    {
      id: 'pdf-lock',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=900&q=80',
      accentTone: 'rose',
      en: {
        title: 'Password-Protected PDF Lock',
        subtitle: 'Encrypted document vault security on modern executive laptop',
        stat: 'AES-256 Vault',
      },
      hi: {
        title: 'पासवर्ड-प्रोटेक्टेड PDF लॉक',
        subtitle: 'लैपटॉप पर पासवर्ड-संरक्षित एन्क्रिप्टेड दस्तावेज़ वॉल्ट',
        stat: 'AES-256 लॉक',
      },
    },
    {
      id: 'pdf-batch',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'Image-to-PDF Batch Converter',
        subtitle: 'Modern desk with multi-device photo batch conversion layout',
        stat: 'Batch Convert',
      },
      hi: {
        title: 'इमेज-टू-PDF बैच कन्वर्टर',
        subtitle: 'मल्टी-डिवाइस वर्कस्पेस में फोटो से एक क्लिक में PDF निर्माण',
        stat: 'बैच कन्वर्ट',
      },
    },
    {
      id: 'pdf-ocr',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: 'OCR Text Extractor',
        subtitle: 'Document analysis and offline character recognition workspace',
        stat: '99.4% OCR Text',
      },
      hi: {
        title: 'OCR टेक्स्ट एक्सट्रैक्टर',
        subtitle: 'दस्तावेज़ से ऑफलाइन टेक्स्ट स्कैन और निष्कर्षण कार्यप्रणाली',
        stat: '99.4% OCR',
      },
    },
    {
      id: 'pdf-reorder',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'Page Reorder & Rotate Tool',
        subtitle: 'Organized documents and sheets sequenced on dark desk',
        stat: 'Rotate & Sort',
      },
      hi: {
        title: 'पेज रीऑर्डर व रोटेट टूल',
        subtitle: 'डार्क डेस्क पर दस्तावेज़ पन्नों का सही क्रम और रोटेशन',
        stat: 'रोटेट व सॉर्ट',
      },
    },
    {
      id: 'pdf-viewer',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'Zero-Watermark HD PDF Viewer',
        subtitle: 'Pristine office tablet displaying full-page vector document',
        stat: 'Clean HD Viewer',
      },
      hi: {
        title: 'ज़ीरो-वॉटरमार्क HD PDF व्यूअर',
        subtitle: 'टैबलेट पर विज्ञापन और वॉटरमार्क रहित क्रिस्टल स्पष्ट PDF डिस्प्ले',
        stat: 'HD रीडर',
      },
    },
  ],
  app3: [
    {
      id: 'vault-calc',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1648201637025-1c77b9be3013?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'Surface Scientific Calculator',
        subtitle: 'Authentic dark-gold math keypad hiding secret PIN trigger',
        stat: 'Stealth Cover',
      },
      hi: {
        title: 'सरफेस साइंटिफिक कैलकुलेटर',
        subtitle: 'डार्क-गोल्ड गणित कीपैड जिसमें गुप्त वॉल्ट पिन छिपा रहता है',
        stat: 'स्टील्थ कवर',
      },
    },
    {
      id: 'vault-pin',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1598912592915-26ac8f20d44e?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: {
        title: 'Secret 4-Digit PIN Unlock',
        subtitle: 'Press "=" after your private PIN to morph into encrypted vault',
        stat: 'PIN + "="',
      },
      hi: {
        title: 'गुप्त 4-अंक पिन अनलॉक एनिमेशन',
        subtitle: 'गुप्त पिन के बाद "=" दबाते ही एन्क्रिप्टेड वॉल्ट खुल जाता है',
        stat: 'पिन + "="',
      },
    },
    {
      id: 'vault-photos',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1668930185267-1f3c19851b5b?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'Hidden Encrypted Photo Gallery',
        subtitle: 'AES-sealed private image grid invisible to Android gallery',
        stat: 'Hidden Media',
      },
      hi: {
        title: 'छिपी हुई एन्क्रिप्टेड फ़ोटो गैलरी',
        subtitle: 'डिवाइस की सामान्य गैलरी से पूरी तरह अदृश्य निजी फ़ोटो ग्रिड',
        stat: 'गुप्त गैलरी',
      },
    },
    {
      id: 'vault-video',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1768839722988-91767bb82b10?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: 'Private Offline Video Player',
        subtitle: 'Built-in hardware-accelerated 4K player inside vault sandbox',
        stat: '4K Vault Play',
      },
      hi: {
        title: 'प्राइवेट ऑफलाइन वीडियो प्लेयर',
        subtitle: 'वॉल्ट सैंडबॉक्स के अंदर ही सुरक्षित 4K वीडियो प्लेबैक',
        stat: '4K प्लेयर',
      },
    },
    {
      id: 'vault-notes',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'Secret Notes & Password Manager',
        subtitle: 'Zero-sync offline credential cards, bank PINs & memos',
        stat: 'Key Vault',
      },
      hi: {
        title: 'सीक्रेट नोट्स व पासवर्ड मैनेजर',
        subtitle: 'ऑफलाइन पासवर्ड कार्ड, बैंक पिन और निजी नोट्स का सुरक्षित संग्रह',
        stat: 'की वॉल्ट',
      },
    },
    {
      id: 'vault-decoy',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'Dual-PIN Decoy Space Setup',
        subtitle: 'Separate secondary PIN unlocks a harmless decoy shell',
        stat: 'Decoy Space',
      },
      hi: {
        title: 'डुअल-पिन डिकॉय स्पेस सेटअप',
        subtitle: 'दूसरे पिन से वैकल्पिक नकली वॉल्ट स्पेस खोलने की सुविधा',
        stat: 'डिकॉय स्पेस',
      },
    },
    {
      id: 'vault-panic',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1618060932014-4deda4932554?auto=format&fit=crop&w=900&q=80',
      accentTone: 'rose',
      en: {
        title: 'Panic Shake-to-Lock Security',
        subtitle: 'Shake or flip phone face-down for instant 0ms calculator lock',
        stat: '0ms Re-Lock',
      },
      hi: {
        title: 'पैनिक शेक-टू-लॉक सुरक्षा टॉगल',
        subtitle: 'फोन हिलाते ही 0ms में वॉल्ट तुरंत कैलकुलेटर में बदल जाता है',
        stat: '0ms री-लॉक',
      },
    },
    {
      id: 'vault-theme',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: {
        title: 'One-Tap 3D Theme Switch',
        subtitle: 'Switch vault skin between AMOLED Neon & Emerald Gold',
        stat: 'Dual Skins',
      },
      hi: {
        title: 'वन-टैप 3D थीम स्विच',
        subtitle: 'AMOLED नियॉन और एमराल्ड गोल्ड थीम के बीच तुरंत बदलाव',
        stat: 'डुअल थीम',
      },
    },
    {
      id: 'vault-lang',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1603985529862-9e12198c9a60?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'Bilingual Hindi / English Settings',
        subtitle: 'Complete vault navigation & security prompts in EN or हिंदी',
        stat: 'EN · हिंदी',
      },
      hi: {
        title: 'द्विभाषी हिंदी / अंग्रेज़ी सेटिंग्स',
        subtitle: 'हिंदी और अंग्रेज़ी दोनों में संपूर्ण वॉल्ट कंट्रोल और निर्देश',
        stat: 'हिंदी · EN',
      },
    },
    {
      id: 'vault-aes',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1615985250204-b48c0936d4fc?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'AES-256 & Zero-Cloud Guarantee',
        subtitle: 'Hardware-backed local key custody verified by RR Tech Labs',
        stat: 'AES-256 Local',
      },
      hi: {
        title: 'AES-256 व ज़ीरो-क्लाउड गारंटी',
        subtitle: 'RR Tech Labs की ओर से बिना सर्वर के स्थानीय एन्क्रिप्शन सुरक्षा',
        stat: 'AES-256 सेफ़',
      },
    },
  ],
  app4: [
    {
      id: 'musi-vinyl',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: {
        title: '3D Holographic Vinyl Turntable',
        subtitle: 'Glowing gold & neon-purple tilted 3D record spinning with beat particles',
        stat: '3D Turntable',
      },
      hi: {
        title: '3D होलोग्राफिक विनाइल टर्नटेबल',
        subtitle: 'बीट पार्टिकल्स के साथ घूमता चमकदार गोल्ड व नियॉन-पर्पल 3D रिकॉर्ड',
        stat: '3D विनाइल',
      },
    },
    {
      id: 'musi-eq',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: 'Hardware 5-Band Pro Equalizer',
        subtitle: '60Hz Sub-Bass to 14kHz Sparkle precision hardware sliders',
        stat: '60Hz–14kHz',
      },
      hi: {
        title: 'हार्डवेयर 5-बैंड प्रो इक्वलाइज़र',
        subtitle: '60Hz सब-बास से 14kHz स्पार्कल तक सटीक 5-बैंड स्लाइडर कंट्रोल',
        stat: '5-बैंड EQ',
      },
    },
    {
      id: 'musi-8d',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: '8D Auto-Pan Spatial Audio',
        subtitle: '360-degree headphone surround sound wave visualization',
        stat: '360° 8D Audio',
      },
      hi: {
        title: '8D ऑटो-पैन स्पैशियल ऑडियो',
        subtitle: 'हेडफोन के लिए 360-डिग्री सराउंड साउंड वेव विज़ुअलाइज़ेशन',
        stat: '8D साउंड',
      },
    },
    {
      id: 'musi-bass',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1574169411236-be48f751eb90?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: '200% Mega Bass & Preamp Booster',
        subtitle: 'Glowing circular bass boost dial with distortion-free preamp',
        stat: '200% Bass',
      },
      hi: {
        title: '200% मेगा बास व प्रीएम्प बूस्टर',
        subtitle: 'क्रिस्टल-क्लियर आउटपुट के साथ चमकता सर्कुलर बास बूस्ट डायल',
        stat: '200% बास',
      },
    },
    {
      id: 'musi-fft',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1485120750507-a3bf477acd63?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: {
        title: 'Real-Time 3D FFT Spectrum Visualizer',
        subtitle: 'Neon frequency bars dancing live to every beat',
        stat: '60 FPS FFT',
      },
      hi: {
        title: 'रियल-टाइम 3D FFT स्पेक्ट्रम विज़ुअलाइज़र',
        subtitle: 'हर बीट पर लाइव थिरकने वाले नियॉन फ़्रीक्वेंसी बार्स',
        stat: 'लाइव FFT',
      },
    },
    {
      id: 'musi-scanner',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1535406208535-1429839cfd13?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: 'Instant Local Music Library Scanner',
        subtitle: 'Fast zero-lag offline MP3/FLAC track & folder browser',
        stat: 'MP3 · FLAC',
      },
      hi: {
        title: 'इंस्टेंट लोकल म्यूज़िक स्कैनर',
        subtitle: 'बिना किसी लैग के तेज़ ऑफलाइन MP3 और FLAC ट्रैक ब्राउज़र',
        stat: 'MP3 · FLAC',
      },
    },
    {
      id: 'musi-presets',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: {
        title: 'VIP DJ Sound Presets',
        subtitle: 'One-tap Club Arena, 8D Spatial, Deep Sub-Bass & Lo-Fi Warm modes',
        stat: '4 VIP Modes',
      },
      hi: {
        title: 'VIP DJ साउंड प्रीसेट्स',
        subtitle: 'वन-टैप Club Arena, 8D Spatial, Deep Sub-Bass और Lo-Fi मोड्स',
        stat: 'DJ प्रीसेट',
      },
    },
    {
      id: 'musi-timer',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: {
        title: 'Smart Sleep Timer & Playback Speed',
        subtitle: '0.5x to 2.0x precision tempo control with auto fade-out timer',
        stat: '0.5x–2.0x',
      },
      hi: {
        title: 'स्मार्ट स्लीप टाइमर व प्लेबैक स्पीड',
        subtitle: '0.5x से 2.0x सटीक टेम्पो कंट्रोल और ऑटो स्लीप टाइमर',
        stat: '0.5x–2.0x',
      },
    },
    {
      id: 'musi-themes',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: {
        title: '3-Mode Live Themes & Bilingual UI',
        subtitle: 'Cosmic 3D, Light Mode & instant हिंदी / EN language switch',
        stat: 'EN · हिंदी',
      },
      hi: {
        title: '3-मोड लाइव थीम व द्विभाषी UI',
        subtitle: 'Cosmic 3D, लाइट मोड और तुरंत हिंदी / EN भाषा परिवर्तन',
        stat: 'हिंदी · EN',
      },
    },
    {
      id: 'musi-privacy',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: {
        title: '100% Offline & Zero-Cloud Privacy',
        subtitle: 'Ad-free local audio playback with zero data collection',
        stat: 'Zero Cloud',
      },
      hi: {
        title: '100% ऑफलाइन व ज़ीरो-क्लाउड प्राइवेसी',
        subtitle: 'बिना विज्ञापन और शून्य डेटा संग्रह के साथ सुरक्षित लोकल प्लेबैक',
        stat: 'ज़ीरो क्लाउड',
      },
    },
  ],
  app5: [
    {
      id: 'musi-vinyl',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: { title: '3D Glossy Ludo Board', subtitle: 'Immersive 3D physics dice roll and colorful pawns', stat: '3D Physics' },
      hi: { title: '3D ग्लॉसी लूडो बोर्ड', subtitle: 'इमर्सिव 3D भौतिकी पासा और रंगीन गोटियां', stat: '3D फिजिक्स' }
    },
    {
      id: 'musi-eq',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: { title: 'Local Pass-and-Play', subtitle: 'Up to 4 players on a single device without internet', stat: '4 Players' },
      hi: { title: 'लोकल पास-एंड-प्ले', subtitle: 'बिना इंटरनेट एक ही डिवाइस पर 4 खिलाड़ी', stat: '4 खिलाड़ी' }
    },
    {
      id: 'musi-8d',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: 'Royal Gold & Neon Boards', subtitle: 'Stunning customizable themes and smooth animations', stat: 'Gold Themes' },
      hi: { title: 'रॉयल गोल्ड और नियॉन बोर्ड्स', subtitle: 'आकर्षक कस्टमाइज़ेबल थीम और स्मूथ एनिमेशन', stat: 'गोल्ड थीम' }
    },
    {
      id: 'musi-bass',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'Zero Interruptions', subtitle: 'Ad-free match sequences and high-speed local play', stat: 'Zero Ads' },
      hi: { title: 'शून्य व्यवधान', subtitle: 'बिنا विज्ञापन के सुचारू मैच और लोकल प्ले', stat: 'ज़ीरो विज्ञापन' }
    },
  ],
  app6: [
    {
      id: 'musi-vinyl',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: { title: 'Vedic Janam Kundli', subtitle: 'Precise astrological calculations and Dasha charts', stat: 'Vedic Charts' },
      hi: { title: 'वैदिक जन्म कुंडली', subtitle: 'सटीक ज्योतिषीय गणना और दशा चार्ट', stat: 'वैदिक चार्ट' }
    },
    {
      id: 'musi-eq',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: 'Daily Horoscope & Tarot', subtitle: 'Personal daily forecasts and tarot card draws', stat: 'Daily Tarot' },
      hi: { title: 'दैनिक राशिफल व टैरो', subtitle: 'व्यक्तिगत दैनिक भविष्यवाणियां और टैरो कार्ड', stat: 'दैनिक टैरो' }
    },
    {
      id: 'musi-8d',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: '100% Offline Ephemeris', subtitle: 'Complete astrological data custody on device', stat: 'Offline Core' },
      hi: { title: '100% ऑफलाइन पंचांग', subtitle: 'डिवाइस पर संपूर्ण ज्योतिषीय डेटा सुरक्षा', stat: 'ऑफलाइन कोर' }
    },
    {
      id: 'musi-bass',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: { title: 'Bilingual Predictions', subtitle: 'Insightful readings in Hindi, Sanskrit & English', stat: 'हिंदी / EN' },
      hi: { title: 'द्विभाषी भविष्यवाणियां', subtitle: 'हिंदी, संस्कृत और अंग्रेजी में सटीक मार्गदर्शन', stat: 'हिंदी / EN' }
    },
  ],
  app7: [
    {
      id: 'musi-vinyl',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: 'QR Code & Barcode Scanner', subtitle: 'Lightning-fast optical scanner for everyday codes', stat: 'QR Scanner' },
      hi: { title: 'QR कोड व बारकोड स्कैनर', subtitle: 'दैनिक उपयोग के लिए सुपर-फास्ट ऑप्टिकल स्कैनर', stat: 'QR स्कैनर' }
    },
    {
      id: 'musi-eq',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1583521214690-73421a1829a9?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'Batch Image Compressor', subtitle: 'Quickly compress and convert image formats locally', stat: 'Batch Compressor' },
      hi: { title: 'बैच इमेज कम्प्रेसर', subtitle: 'स्थानीय रूप से छवियों को तेज़ी से कंप्रेस करें', stat: 'कम्प्रेसर' }
    },
    {
      id: 'musi-8d',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: { title: 'GST & Financial Calculators', subtitle: 'Precision unit converter, GST and EMI tools', stat: 'GST & EMI' },
      hi: { title: 'GST व फाइनेंशियल कैलकुलेटर', subtitle: 'सटीक यूनिट कन्वर्टर, GST और EMI उपकरण', stat: 'GST व EMI' }
    },
    {
      id: 'musi-bass',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: { title: 'Lightweight Native Suite', subtitle: 'Zero battery drain and instant offline utility launch', stat: 'Zero Bloat' },
      hi: { title: 'लाइटवेट नेटिव सुइट', subtitle: 'शून्य बैटरी खपत और तुरंत ऑफलाइन लॉन्च', stat: 'ज़ीरो ब्लोट' }
    },
  ],
  app8: [
    {
      id: 'musi-vinyl',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: 'Instant UPI Soundbox', subtitle: 'Voice payment confirmation for retail stores', stat: 'Voice Alerts' },
      hi: { title: 'इंस्टेंट UPI साउंडबॉक्स', subtitle: 'रिटेल स्टोर्स के लिए वॉइस पेमेंट कन्फर्मेशन', stat: 'वॉइस अलर्ट' }
    },
    {
      id: 'musi-eq',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: { title: 'Dynamic QR Generator', subtitle: 'Instant merchant payment code receiver', stat: 'QR Receiver' },
      hi: { title: 'डायनेमिक QR जनरेटर', subtitle: 'तत्काल मर्चेंट पेमेंट कोड रिसीवर', stat: 'QR रिसीवर' }
    },
    {
      id: 'musi-8d',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: 'Daily Collection Ledger', subtitle: 'Offline SQLite ledger with zero commission', stat: '0% Commission' },
      hi: { title: 'दैनिक कलेक्शन लेजर', subtitle: 'शून्य कमीशन के साथ ऑफलाइन SQLite लेजर', stat: '0% कमीशन' }
    },
    {
      id: 'musi-bass',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'Zero Fee Operations', subtitle: 'Direct bank settlement with no hidden fees', stat: 'Zero Fees' },
      hi: { title: 'शून्य शुल्क संचालन', subtitle: 'बिना किसी छिपे शुल्क के सीधा बैंक सेटलमेंट', stat: 'ज़ीरो फीस' }
    },
  ],
  app9: [
    {
      id: 'cv-exec-blue',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: { title: 'Udhaar Credit Tracker', subtitle: 'Customer credit books with WhatsApp reminders', stat: 'Credit Ledger' },
      hi: { title: 'उधार क्रेडिट ट्रैकर', subtitle: 'WhatsApp रिमाइंडर के साथ कस्टमर क्रेडिट बुक', stat: 'क्रेडिट लेजर' }
    },
    {
      id: 'cv-tech-dev',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'GST Invoice Generator', subtitle: 'Automatic tax summary reports & invoices', stat: 'GST Invoices' },
      hi: { title: 'GST चालान जनरेटर', subtitle: 'स्वचालित टैक्स सारांश रिपोर्ट और चालान', stat: 'GST चालान' }
    },
    {
      id: 'cv-fresher',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: 'Local SQLite Vault', subtitle: 'Password-locked local business records', stat: 'Password Lock' },
      hi: { title: 'लोकल SQLite वॉल्ट', subtitle: 'पासवर्ड-लॉक स्थानीय व्यावसायिक रिकॉर्ड', stat: 'पासवर्ड लॉक' }
    },
    {
      id: 'cv-export',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: 'Instant PDF Statements', subtitle: 'Export financial reports without cloud sync', stat: 'PDF Export' },
      hi: { title: 'इंस्टेंट PDF स्टेटमेंट', subtitle: 'क्लाउड सिंक के बिना वित्तीय रिपोर्ट एक्सपोर्ट करें', stat: 'PDF एक्सपोर्ट' }
    },
  ],
  app10: [
    {
      id: 'pdf-scanner',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: '60 FPS 3D Block Puzzle', subtitle: 'Immersive physics block placement & glow FX', stat: '60 FPS WebGL' },
      hi: { title: '60 FPS 3D ब्लॉक पहेली', subtitle: 'इमर्सिव फिजिक्स ब्लॉक प्लेसमेंट और ग्लो FX', stat: '60 FPS WebGL' }
    },
    {
      id: 'pdf-filter',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: { title: 'Endless Offline Mode', subtitle: 'Play anywhere with zero banner advertisements', stat: 'Zero Ads' },
      hi: { title: 'अंतहीन ऑफलाइन मोड', subtitle: 'शून्य बैनर विज्ञापनों के साथ कहीं भी खेलें', stat: 'ज़ीरो विज्ञापन' }
    },
    {
      id: 'pdf-merge',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: 'Cyberpunk Neon Themes', subtitle: 'Stunning visual effects & audio feedback', stat: 'Neon Themes' },
      hi: { title: 'साइबरपंक नियॉन थीम', subtitle: 'शानदार दृश्य प्रभाव और ऑडियो फीडबैक', stat: 'नियॉन थीम' }
    },
    {
      id: 'pdf-lock',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'Local High-Score Vault', subtitle: 'Secure local storage for personal records', stat: 'Local Scores' },
      hi: { title: 'लोकल हाई-स्कोर वॉल्ट', subtitle: 'व्यक्तिगत रिकॉर्ड के लिए सुरक्षित स्थानीय भंडारण', stat: 'लोकल स्कोर' }
    },
  ],
  app11: [
    {
      id: 'musi-vinyl',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
      accentTone: 'amber',
      en: { title: 'Lossless FLAC Player', subtitle: 'Audiophile grade local audio playback', stat: 'Lossless FLAC' },
      hi: { title: 'लॉसलेस FLAC प्लेयर', subtitle: 'ऑडियोफाइल ग्रेड लोकल ऑडियो प्लेबैक', stat: 'लॉसलेस FLAC' }
    },
    {
      id: 'musi-eq',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: '10-Band Graphic Equalizer', subtitle: 'Spatial bass boost & custom audio presets', stat: '10-Band EQ' },
      hi: { title: '10-बैंड ग्राफिक इक्वलाइजऱ', subtitle: 'स्पेशियल बास बूस्ट और कस्टम ऑडियो प्रीसेट', stat: '10-बैंड EQ' }
    },
    {
      id: 'musi-8d',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: '60 FPS Spectrum Visualizer', subtitle: 'Real-time hardware frequency spectrums', stat: 'Spectrum FX' },
      hi: { title: '60 FPS स्पेक्ट्रम विजुअलाइज़र', subtitle: 'रीयल-टाइम हार्डवेयर फ्रीक्वेंसी स्पेक्ट्रम', stat: 'स्पेक्ट्रम FX' }
    },
    {
      id: 'musi-bass',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'Zero Cloud Battery Drain', subtitle: 'Play local music without subscription locks', stat: '0% Cloud Drain' },
      hi: { title: 'शून्य क्लाउड बैटरी खपत', subtitle: 'सब्सक्रिप्शन लॉक के बिना लोकल संगीत बजाएं', stat: '0% क्लाउड ड्रेन' }
    },
  ],
  app12: [
    {
      id: 'vault-calc',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
      accentTone: 'violet',
      en: { title: 'Sci-Fi Holographic HUD', subtitle: 'Immersive cyberpunk launcher interface', stat: 'Sci-Fi HUD' },
      hi: { title: 'Sci-Fi होलोग्राफिक HUD', subtitle: 'इमर्सिव साइबरपंक लॉन्चर इंटरफ़ेस', stat: 'Sci-Fi HUD' }
    },
    {
      id: 'vault-pin',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
      accentTone: 'sky',
      en: { title: 'Quick RAM & Battery Monitor', subtitle: 'Real-time device performance widgets', stat: 'Hardware HUD' },
      hi: { title: 'त्वरित RAM व बैटरी मॉनिटर', subtitle: 'रीयल-टाइम डिवाइस प्रदर्शन विजेट', stat: 'हार्डवेयर HUD' }
    },
    {
      id: 'vault-photos',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
      accentTone: 'indigo',
      en: { title: 'Neon Accent Themes', subtitle: 'Customizable sound FX and cyber themes', stat: 'Neon Themes' },
      hi: { title: 'नियॉन Accent थीम', subtitle: 'कस्टमाइज़ करने योग्य साउंड FX और साइबर थीम', stat: 'नियॉन थीम' }
    },
    {
      id: 'vault-notes',
      renderMode: 'photo',
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
      accentTone: 'emerald',
      en: { title: 'Encrypted App Drawer', subtitle: 'Secure application shortcuts & privacy locker', stat: 'Secure Drawer' },
      hi: { title: 'एन्क्रिप्टेड ऐप ड्रॉअर', subtitle: 'सुरक्षित एप्लिकेशन शॉर्टकट और गोपनीयता लॉकर', stat: 'सुरक्षित ड्रॉअर' }
    },
  ],
};

export function getLocalizedSlides(appId: AppAnchorId, lang: LanguageCode) {
  return APP_SLIDES[appId].map((s) => ({
    id: s.id,
    renderMode: s.renderMode,
    image: s.image,
    accentTone: s.accentTone,
    ...s[lang],
  }));
}
