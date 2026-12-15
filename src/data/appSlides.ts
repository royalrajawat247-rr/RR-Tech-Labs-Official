import type { AppAnchorId } from '../utils/router';
import type { LanguageCode } from './i18n';

export type JobReadyScreenId =
  | 'cv-home'
  | 'cv-preview'
  | 'cv-templates'
  | 'cv-ats'
  | 'cv-autofill'
  | 'cv-cover'
  | 'cv-hindi'
  | 'cv-pin'
  | 'cv-export'
  | 'cv-settings';

export type PurePdfScreenId =
  | 'pdf-home'
  | 'pdf-scanner'
  | 'pdf-filter'
  | 'pdf-merge'
  | 'pdf-compress'
  | 'pdf-sign'
  | 'pdf-lock'
  | 'pdf-ocr'
  | 'pdf-viewer'
  | 'pdf-vault';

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
  accentTone: 'indigo' | 'emerald' | 'amber' | 'violet' | 'sky' | 'rose';
  en: { title: string; subtitle: string; stat: string };
  hi: { title: string; subtitle: string; stat: string };
}

export const APP_SLIDES: Record<AppAnchorId, AppSlideSpec[]> = {
  app1: [
    {
      id: 'cv-home',
      accentTone: 'indigo',
      en: {
        title: 'Create New Resume • 100% Offline',
        subtitle: 'App Home dashboard with instant draft sync & zero ads',
        stat: 'Home Hub',
      },
      hi: {
        title: 'नया रिज्यूमे बनाएं • 100% ऑफलाइन',
        subtitle: 'बिना विज्ञापन तुरंत रिज्यूमे निर्माण का होम डैशबोर्ड',
        stat: 'होम हब',
      },
    },
    {
      id: 'cv-preview',
      accentTone: 'sky',
      en: {
        title: 'Live Executive Resume Preview',
        subtitle: 'Crisp A4 ATS-structured formatting with zero watermark',
        stat: 'A4 Vector',
      },
      hi: {
        title: 'लाइव एग्जीक्यूटिव रिज्यूमे प्रीव्यू',
        subtitle: 'बिना वॉटरमार्क साफ A4 ATS-अनुकूल फॉर्मेटिंग',
        stat: 'A4 वेक्टर',
      },
    },
    {
      id: 'cv-templates',
      accentTone: 'violet',
      en: {
        title: '16+ Pro Templates Grid Selector',
        subtitle: 'Executive, Tech, Minimal & Academic layouts built in',
        stat: '16+ Styles',
      },
      hi: {
        title: '16+ प्रो टेम्पलेट्स ग्रिड सेलेक्टर',
        subtitle: 'एग्जीक्यूटिव, टेक, मिनिमल और अकादमिक लेआउट उपलब्ध',
        stat: '16+ स्टाइल',
      },
    },
    {
      id: 'cv-ats',
      accentTone: 'emerald',
      en: {
        title: '98% ATS Score Checker Gauge',
        subtitle: 'Circular parser gauge grading keywords & section metrics',
        stat: '98% ATS',
      },
      hi: {
        title: '98% ATS स्कोर चेकर गेज',
        subtitle: 'सर्कुलर मीटर से कीवर्ड मैच और पठनीयता स्कोर जांच',
        stat: '98% ATS',
      },
    },
    {
      id: 'cv-autofill',
      accentTone: 'amber',
      en: {
        title: '1-Click Job Role Auto-Fill',
        subtitle: 'Tailored bullet libraries for IT, Banking & Sales roles',
        stat: 'IT · Bank · Sales',
      },
      hi: {
        title: '1-क्लिक जॉब रोल ऑटो-फिल',
        subtitle: 'IT, बैंकिंग और सेल्स भूमिकाओं के लिए तैयार बुलेट पॉइंट्स',
        stat: 'ऑटो-फिल',
      },
    },
    {
      id: 'cv-cover',
      accentTone: 'indigo',
      en: {
        title: 'Instant Cover Letter Generator',
        subtitle: 'Matching typography letter paired with your active CV',
        stat: '1-Tap Letter',
      },
      hi: {
        title: 'इंस्टेंट कवर लेटर जनरेटर',
        subtitle: 'CV से मेल खाती स्टाइल में तुरंत कवर लेटर तैयार करें',
        stat: 'कवर लेटर',
      },
    },
    {
      id: 'cv-hindi',
      accentTone: 'amber',
      en: {
        title: 'Hindi / English Bilingual Switch',
        subtitle: 'Switch resume headings & UI cleanly between EN & हिंदी',
        stat: 'EN · हिंदी',
      },
      hi: {
        title: 'हिंदी / अंग्रेज़ी द्विभाषी स्विच',
        subtitle: 'EN और हिंदी के बीच पूरा रिज्यूमे और ऐप इंटरफ़ेस बदलें',
        stat: 'हिंदी · EN',
      },
    },
    {
      id: 'cv-pin',
      accentTone: 'rose',
      en: {
        title: '4-Digit PIN Privacy Lock',
        subtitle: 'Keep personal phone, email & salary drafts locked locally',
        stat: '4-Digit PIN',
      },
      hi: {
        title: '4-अंकीय पिन प्राइवेसी लॉक',
        subtitle: 'निजी मोबाइल, ईमेल और रिज्यूमे ड्राफ्ट को पिन से सुरक्षित रखें',
        stat: 'पिन लॉक',
      },
    },
    {
      id: 'cv-export',
      accentTone: 'emerald',
      en: {
        title: 'HD PDF Export & WhatsApp Share',
        subtitle: '300 DPI PDF generation with 1-tap WhatsApp & Email dispatch',
        stat: '300 DPI PDF',
      },
      hi: {
        title: 'HD PDF एक्सपोर्ट व WhatsApp शेयर',
        subtitle: '300 DPI PDF तैयार कर तुरंत WhatsApp या ईमेल से भेजें',
        stat: 'सीधा शेयर',
      },
    },
    {
      id: 'cv-settings',
      accentTone: 'sky',
      en: {
        title: 'Settings & RR Offline Guarantee',
        subtitle: '100% device-only storage verified by RR Tech Labs',
        stat: 'Zero Cloud',
      },
      hi: {
        title: 'सेटिंग्स व RR ऑफलाइन गारंटी',
        subtitle: 'RR Tech Labs द्वारा सत्यापित 100% लोकल डिवाइस स्टोरेज',
        stat: 'ज़ीरो क्लाउड',
      },
    },
  ],
  app2: [
    {
      id: 'pdf-home',
      accentTone: 'sky',
      en: {
        title: 'Scan Document • Image to PDF',
        subtitle: 'PurePDF Home hub for instant camera & gallery conversion',
        stat: 'Scan Hub',
      },
      hi: {
        title: 'स्कैन डॉक्यूमेंट • इमेज टू PDF',
        subtitle: 'तुरंत कैमरा स्कैन और गैलरी से PDF बनाने का होम स्क्रीन',
        stat: 'स्कैन हब',
      },
    },
    {
      id: 'pdf-scanner',
      accentTone: 'indigo',
      en: {
        title: 'Live Camera Auto-Edge Laser Grid',
        subtitle: 'Cyan-blue optical laser frame locking onto 4 paper corners',
        stat: 'Edge Lock',
      },
      hi: {
        title: 'लाइव कैमरा ऑटो-एज लेज़र ग्रिड',
        subtitle: 'दस्तावेज़ के 4 कोनों को लॉक करने वाला नीला लेज़र स्कैनर',
        stat: 'एज लॉक',
      },
    },
    {
      id: 'pdf-filter',
      accentTone: 'emerald',
      en: {
        title: 'Magic Color & Shadow Eraser',
        subtitle: 'Instant contrast boost & ambient shadow cleanup preview',
        stat: 'Shadow Erase',
      },
      hi: {
        title: 'मैजिक कलर व शैडो इरेज़र फ़िल्टर',
        subtitle: 'छाया हटाकर टेक्स्ट को क्रिस्टल-क्लियर बनाने वाला फ़िल्टर',
        stat: 'शैडो इरेज़र',
      },
    },
    {
      id: 'pdf-merge',
      accentTone: 'amber',
      en: {
        title: 'Multi-Page Reorder & Merge',
        subtitle: 'Drag-sort pages, rotate sheets & merge PDF packets offline',
        stat: 'Page Sort',
      },
      hi: {
        title: 'मल्टी-पेज रीऑर्डर व मर्ज मैनेजर',
        subtitle: 'पेजों को क्रम में लगाएं, घुमाएं और अलग PDF जोड़ें',
        stat: 'मर्ज मैनेजर',
      },
    },
    {
      id: 'pdf-compress',
      accentTone: 'emerald',
      en: {
        title: 'Lossless Compressor (14 MB → 1.2 MB)',
        subtitle: 'Shrink scan file size by 91% while keeping crisp text edges',
        stat: '1.2 MB Fit',
      },
      hi: {
        title: 'लॉसलेस कम्प्रेसर (14 MB → 1.2 MB)',
        subtitle: 'टेक्स्ट क्वालिटी बनाए रखते हुए फ़ाइल साइज 91% तक कम करें',
        stat: '1.2 MB फिट',
      },
    },
    {
      id: 'pdf-sign',
      accentTone: 'indigo',
      en: {
        title: 'Vector E-Signature Ink Pad',
        subtitle: 'Sign contracts & application forms directly on touch screen',
        stat: 'E-Sign Pad',
      },
      hi: {
        title: 'वेक्टर ई-सिग्नेचर इंक पैड',
        subtitle: 'स्क्रीन पर उंगली से सीधे हस्ताक्षर बनाएं और PDF पर लगाएं',
        stat: 'ई-सिग्नेचर',
      },
    },
    {
      id: 'pdf-lock',
      accentTone: 'rose',
      en: {
        title: 'PDF Password & Encryption Lock',
        subtitle: 'AES-256 document protection before sharing IDs or invoices',
        stat: 'AES-256',
      },
      hi: {
        title: 'PDF पासवर्ड व एन्क्रिप्शन लॉक',
        subtitle: 'शेयर करने से पहले दस्तावेज़ों को AES-256 पासवर्ड से लॉक करें',
        stat: 'AES-256',
      },
    },
    {
      id: 'pdf-ocr',
      accentTone: 'sky',
      en: {
        title: 'Offline OCR Text Extractor',
        subtitle: 'Copy editable text blocks directly from scanned pages locally',
        stat: 'On-Device OCR',
      },
      hi: {
        title: 'ऑफलाइन OCR टेक्स्ट एक्सट्रैक्टर',
        subtitle: 'स्कैन किए गए पन्नों से टेक्स्ट निकालकर सीधे कॉपी करें',
        stat: 'लोकल OCR',
      },
    },
    {
      id: 'pdf-viewer',
      accentTone: 'violet',
      en: {
        title: 'Zero-Watermark HD PDF Viewer',
        subtitle: 'Clean edge-to-edge reader with dark/day reading clarity',
        stat: 'No Watermark',
      },
      hi: {
        title: 'ज़ीरो-वॉटरमार्क HD PDF व्यूअर',
        subtitle: 'बिना किसी लोगो या वॉटरमार्क के साफ और शार्प PDF रीडर',
        stat: 'वॉटरमार्क-मुक्त',
      },
    },
    {
      id: 'pdf-vault',
      accentTone: 'amber',
      en: {
        title: 'Offline File Vault & Settings',
        subtitle: 'Private folder sandbox with zero third-party cloud telemetry',
        stat: '100% Private',
      },
      hi: {
        title: 'ऑफलाइन फ़ाइल वॉल्ट व सेटिंग्स',
        subtitle: 'बिना क्लाउड सिंक के पूरी तरह सुरक्षित लोकल दस्तावेज़ वॉल्ट',
        stat: '100% प्राइवेट',
      },
    },
  ],
  app3: [
    {
      id: 'vault-calc',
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
};

export function getLocalizedSlides(appId: AppAnchorId, lang: LanguageCode) {
  return APP_SLIDES[appId].map((s) => ({
    id: s.id,
    accentTone: s.accentTone,
    ...s[lang],
  }));
}
