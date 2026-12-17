import type { AppAnchorId } from './router';

export interface StoreTourStep {
  id: string;
  stepNumber: number;
  appAnchor?: AppAnchorId;
  tagEn: string;
  tagHi: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  bulletsEn: string[];
  bulletsHi: string[];
  highlightEn: string;
  highlightHi: string;
}

export const STORE_TOUR_STEPS: StoreTourStep[] = [
  {
    id: 'welcome-offline',
    stepNumber: 1,
    tagEn: '100% Offline Promise',
    tagHi: '100% ऑफलाइन गारंटी',
    titleEn: 'Welcome to RR Tech Labs Offline App Store',
    titleHi: 'RR Tech Labs ऑफलाइन ऐप स्टोर में आपका स्वागत है',
    subtitleEn:
      'Explore precision productivity utilities and spatial 3D audio apps engineered to operate completely offline with zero watermarks, zero tracking, and local device custody.',
    subtitleHi:
      'बिना इंटरनेट और बिना किसी वॉटरमार्क के सीधे आपके डिवाइस पर सुरक्षित रूप से चलने वाले हाई-स्पीड प्रोडक्टिविटी और 3D ऑडियो ऐप्स का अनुभव करें।',
    bulletsEn: [
      '100% Offline Execution — No internet or sign-in needed',
      'Zero Cloud Telemetry — Your private data never leaves your device',
      'Instant Launch — 1-click web app launch or install as PWA',
    ],
    bulletsHi: [
      '100% ऑफलाइन कार्यप्रणाली — इंटरनेट या लॉगिन की कोई आवश्यकता नहीं',
      'ज़ीरो क्लाउड टेलीमेट्री — आपका डेटा कभी आपके फ़ोन से बाहर नहीं जाता',
      'तुरंत लॉन्च — एक क्लिक में वेब ऐप लॉन्च करें या PWA इंस्टॉल करें',
    ],
    highlightEn: '13× Faster Startup · 80% Less RAM · Zero Data Leak',
    highlightHi: '13 गुना तेज़ लॉन्च · 80% कम रैम · शून्य डेटा लीक',
  },
  {
    id: 'tour-cv',
    stepNumber: 2,
    appAnchor: 'app1',
    tagEn: 'Career Productivity',
    tagHi: 'कैरियर प्रोडक्टिविटी',
    titleEn: 'JobReady CV Maker — AI ATS Resume Builder',
    titleHi: 'JobReady CV मेकर — ATS रिज्यूमे बिल्डर',
    subtitleEn:
      'Build executive and fresher resumes with real-time ATS keyword compatibility scoring, 10 dark-studio template previews, and instant 300 DPI vector PDF export.',
    subtitleHi:
      'रियल-टाइम ATS कीवर्ड चेकर, कॉर्पोरेट ब्लू लेआउट और बिना किसी वॉटरमार्क के 300 DPI वेक्टर PDF एक्सपोर्ट के साथ प्रोफेशनल रिज्यूमे बनाएं।',
    bulletsEn: [
      'Real-time ATS keyword compatibility scanner',
      'Clean typography templates with zero watermarks',
      'Instant vector PDF export stored privately on device',
    ],
    bulletsHi: [
      'रियल-टाइम ATS कीवर्ड और फॉर्मेट कम्पैटिबिलिटी चेकर',
      'बिना किसी विज्ञापन या वॉटरमार्क के साफ A4 प्रिंट लेआउट',
      'डिवाइस पर ही तुरंत 300 DPI हाई-डेफिनिशन PDF एक्सपोर्ट',
    ],
    highlightEn: '98% ATS Match Scorer · 10 Executive Templates · Zero Watermark',
    highlightHi: '98% ATS स्कोरर · 10 एग्जीक्यूटिव टेम्पलेट · ज़ीरो वॉटरमार्क',
  },
  {
    id: 'tour-pdf',
    stepNumber: 3,
    appAnchor: 'app2',
    tagEn: 'Document Engineering',
    tagHi: 'डॉक्यूमेंट इंजीनियरिंग',
    titleEn: 'Pure PDF Scanner & Editor — Optical Deskew & Sign',
    titleHi: 'Pure PDF स्कैनर व एडिटर — ऑटो-एज व साइन',
    subtitleEn:
      'High-precision 4-corner document scanner with automatic shadow removal, multi-page merger, digital vector signature pad, and smart compression down to 800KB.',
    subtitleHi:
      'कागज़ के किनारों को तुरंत पहचानने वाला ऑप्टिकल स्कैनर, छाया रहित मैजिक फ़िल्टर, डिजिटल सिग्नेचर और भारी फाइलों को 800KB तक सिकोड़ने वाला कंप्रेसर।',
    bulletsEn: [
      'Automatic perspective warp and shadow removal',
      'Multi-page PDF merge, reorder, and lossless compression',
      'On-device PIN locker for sensitive identity documents',
    ],
    bulletsHi: [
      'ऑटो-एज 4-कॉर्नर अलाइनमेंट और शैडो रिमूवल फ़िल्टर',
      'कई पेजों को एक साफ फाइल में जोड़ना और आकार घटाना',
      'आधार और पैन कार्ड के लिए ऑन-डिवाइस सुरक्षित पासकी लॉक',
    ],
    highlightEn: '12MB → 800KB Compression · Vector E-Sign · 100% Local OpenCV',
    highlightHi: '12MB → 800KB कंप्रेसर · डिजिटल ई-साइन · 100% लोकल OpenCV',
  },
  {
    id: 'tour-vault',
    stepNumber: 4,
    appAnchor: 'app3',
    tagEn: 'Security & Privacy',
    tagHi: 'सुरक्षा व प्राइवेसी',
    titleEn: 'Royal Calculator Vault — Dual-PIN Stealth Security',
    titleHi: 'रॉयल कैलकुलेटर वॉल्ट — ड्यूल-पिन गुप्त सुरक्षा',
    subtitleEn:
      'Appears as a fully functional scientific calculator on the surface layer. Entering your private 4-digit PIN followed by "=" unlocks an encrypted sandbox vault.',
    subtitleHi:
      'ऊपरी सतह पर सामान्य साइंटिफिक कैलकुलेटर की तरह काम करता है, लेकिन गुप्त 4-अंक पिन और "=" दबाते ही निजी फ़ोटो, वीडियो और नोट्स का एन्क्रिप्टेड वॉल्ट खुलता है।',
    bulletsEn: [
      'Full scientific calculator interface on surface',
      'Dual-PIN architecture with isolated decoy vault space',
      'AES-encrypted media, notes, and private file chamber',
    ],
    bulletsHi: [
      'सतह पर असली साइंटिफिक गणित कीपैड और कैलकुलेटर',
      'दूसरों के लिए नकली स्पेस और असली वॉल्ट हेतु ड्यूल-पिन व्यवस्था',
      'डिवाइस गैलरी से पूरी तरह अदृश्य AES-256 निजी मीडिया चैंबर',
    ],
    highlightEn: 'PIN + "=" Morph · Decoy Space · Hardware-Backed Local Key',
    highlightHi: 'पिन + "=" मॉर्फ · डिकॉय स्पेस · हार्डवेयर-बैक्ड लोकल की',
  },
  {
    id: 'tour-launch',
    stepNumber: 5,
    appAnchor: 'app4',
    tagEn: '3D Spatial Audio & Launch',
    tagHi: '3D ऑडियो व ऐप लॉन्च',
    titleEn: 'MusiAmp 3D & 1-Tap Browser App Launch',
    titleHi: 'MusiAmp 3D और 1-क्लिक ऐप लॉन्च',
    subtitleEn:
      'Spin the 3D Holographic vinyl turntable with 5-band hardware EQ. Click "Launch / Install App" on any product card to run instantly or install on your home screen!',
    subtitleHi:
      'बीट पार्टिकल्स के साथ 3D विनाइल टर्नटेबल और 8D ऑडियो का आनंद लें। किसी भी कार्ड पर "Launch / Install App" दबाकर तुरंत ऐप चलाएं या अपने फोन पर इंस्टॉल करें!',
    bulletsEn: [
      '3D Holographic Vinyl Turntable with live beat particles',
      'Hardware 5-Band Pro Equalizer (60Hz–14kHz) & 200% Mega Bass',
      '1-Tap Direct Browser Launch — zero installation required',
    ],
    bulletsHi: [
      'लाइव बीट पार्टिकल्स और 3D विनाइल टर्नटेबल अनुभव',
      'हार्डवेयर 5-बैंड प्रो इक्वलाइज़र और 200% मेगा बास बूस्टर',
      '1-क्लिक डायरेक्ट ब्राउज़र लॉन्च — किसी भारी इंस्टॉलेशन की ज़रूरत नहीं',
    ],
    highlightEn: '60 FPS WebGL Audio · 1-Tap Direct Launch · Ready to Explore',
    highlightHi: '60 FPS WebGL ऑडियो · 1-टैप डायरेक्ट लॉन्च · स्टोर एक्सप्लोर करें',
  },
];

export const TOUR_STORAGE_KEY = 'rr_apps_tour_completed';

export function getNextTourStep(current: number, total: number = STORE_TOUR_STEPS.length): number {
  if (current >= total) return total;
  return current + 1;
}

export function getPrevTourStep(current: number): number {
  if (current <= 1) return 1;
  return current - 1;
}

export function clampTourStep(step: number, total: number = STORE_TOUR_STEPS.length): number {
  if (Number.isNaN(step) || step < 1) return 1;
  if (step > total) return total;
  return Math.floor(step);
}

export function shouldAutoShowTour(hasCompletedStorage: boolean): boolean {
  return !hasCompletedStorage;
}
