import type { AppAnchorId } from '../utils/router';

export type AppCategory = 'all' | 'mystic' | 'office' | 'finance' | 'security' | 'games';

export interface ProductApp {
  id: AppAnchorId;
  indexLabel: string;
  name: string;
  tagline: string;
  category: Exclude<AppCategory, 'all'>;
  categoryLabel: string;
  platformNote: string;
  sizeNote: string;
  image: string;
  imageAlt: string;
  features: string[];
  launchHash: `#${AppAnchorId}`;
  liveUrl: string;
  comingSoon?: boolean;
  storeTargets: string;
  releaseSummary: string;
}

export const COMPANY_INFO = {
  brand: 'RR Tech Labs',
  founder: 'Royal Rajawat',
  founderRole: 'Founder & Principal Architect',
  email: 'royalrajawat247@gmail.com',
  address: 'Digital-First Software Studio • India (Global Operations)',
  hqImage: '/src/assets/images/studio_hq_architecture_1796537135295.jpg',
  hqImageAlt:
    'Architectural glass and white limestone pavilion representing RR Tech Labs studio aesthetic',
};

export const HOME_PILLARS = [
  { value: '100% Offline', label: 'Local-First Architecture' },
  { value: 'Zero Cloud', label: 'Complete Data Privacy' },
  { value: 'WebGL 3D', label: '60 FPS Spatial UI' },
];

export const OFFICIAL_APPS: ProductApp[] = [
  {
    id: 'app1',
    indexLabel: '01',
    name: 'JobReady CV Maker',
    tagline: 'AI ATS Resume Builder, Zero Watermark',
    category: 'office',
    categoryLabel: 'Office & Career',
    platformNote: 'Android & Web · Offline Capable',
    sizeNote: '18.2 MB',
    image: '/src/assets/images/app_jobready_cv_1796537133691.jpg',
    imageAlt: 'Crisp modern resume and CV document layout on a desk for JobReady CV Maker',
    features: [
      'Real-time ATS keyword compatibility scorer',
      'Clean typography templates with zero watermarks',
      'Instant vector PDF export stored privately on device',
      'Section-by-section bullet impact guidance',
    ],
    launchHash: '#app1',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Firebase App Distribution · Indus Appstore · Amazon Appstore',
    releaseSummary:
      'Engineered to help candidates pass automated Applicant Tracking Systems without paywalls, forced sign-ins, or exported watermarks.',
  },
  {
    id: 'app2',
    indexLabel: '02',
    name: 'Pure PDF Scanner & Editor',
    tagline: 'Offline Document Scanner & Locker',
    category: 'office',
    categoryLabel: 'Office & Career',
    platformNote: 'Android & Web · 100% Offline',
    sizeNote: '21.6 MB',
    image: '/src/assets/images/app_pdf_scanner_1796537133528.jpg',
    imageAlt: 'Smartphone scanning a sharp printed document into PDF for Pure PDF Scanner',
    features: [
      'Automatic perspective warp and shadow removal',
      'Multi-page PDF merge, reorder, and lossless compression',
      'On-device PIN locker for sensitive identity documents',
      'Zero cloud uploads or third-party document telemetry',
    ],
    launchHash: '#app2',
    liveUrl: 'https://purepdf-offline-pdf-scan-72f70.web.app/',
    storeTargets: 'Firebase App Distribution · Indus Appstore · Amazon Appstore',
    releaseSummary:
      'Built for rapid on-device capture and document signing without uploading tax forms, contracts, or IDs to external servers.',
  },
  {
    id: 'app3',
    indexLabel: '03',
    name: 'Passport Photo & Form Maker',
    tagline: 'Biometric ID Photo & Official Form Studio',
    category: 'office',
    categoryLabel: 'Office & Career',
    platformNote: 'Android & Web · 100% Offline',
    sizeNote: '15.4 MB',
    image: '/src/assets/images/app_quicktools_hub_1797423084328.jpg',
    imageAlt: 'Passport photo background removal and government form sizing tool',
    features: [
      'Automatic background removal and official ID cropping',
      'Preset dimensions for passport, visa & job applications',
      'High-res printable sheet generator on device',
      'Zero biometric face upload to external servers',
    ],
    launchHash: '#app3',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play · Indus Appstore',
    releaseSummary:
      'Instant passport photo formatting, background cleanup, and multi-photo sheet generation complying with international ID standards.',
  },
  {
    id: 'app4',
    indexLabel: '04',
    name: 'Royal Calculator Vault',
    tagline: 'Dual-Layer Privacy Vault',
    category: 'security',
    categoryLabel: 'Security & Power',
    platformNote: 'Android & Web · Encrypted Local Vault',
    sizeNote: '14.5 MB',
    image: '/src/assets/images/app_calculator_vault_1796537134397.jpg',
    imageAlt: 'Metallic high-security digital combination vault lock for Royal Calculator Vault',
    features: [
      'Full scientific calculator interface on the surface layer',
      'Dual-PIN architecture with isolated decoy vault space',
      'AES-encrypted media, notes, and private file chamber',
      'Instant auto-lock on app switch with zero background trace',
    ],
    launchHash: '#app4',
    liveUrl: 'https://calculator-royal-vault.web.app/',
    storeTargets: 'Firebase App Distribution · Indus Appstore · Amazon Appstore',
    releaseSummary:
      'Combines an everyday precision calculator with a hardware-grade encrypted local chamber protected by dual-PIN access control.',
  },
  {
    id: 'app5',
    indexLabel: '05',
    name: 'RR Digital Seva',
    tagline: 'Sarkari Yojana & Citizen Service Portal',
    category: 'office',
    categoryLabel: 'Office & Career',
    platformNote: 'Web & PWA · Live Service Desk',
    sizeNote: '12.4 MB',
    image: '/src/assets/images/app_seva_sarkari_1797423086139.jpg',
    imageAlt: 'Indian citizen digital service desk and government scheme portal interface',
    features: [
      'Instant status tracker for central & state Sarkari Yojana schemes',
      'Direct offline document checklist for Aadhaar, PAN & ration cards',
      'Bilingual Hindi and English guidance with 1-tap assistant',
      'Secure local storage with zero intermediary data collection',
    ],
    launchHash: '#app5',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Web PWA · Firebase Hosting',
    releaseSummary:
      'Empowering citizens with transparent access to government welfare schemes, digital document assistance, and scheme eligibility checks.',
  },
  {
    id: 'app6',
    indexLabel: '06',
    name: 'AstroVani: Desi Tarot & Kundli AI',
    tagline: 'Vedic Kundli Charts & Offline Astrology Insights',
    category: 'mystic',
    categoryLabel: 'Mystic & Astronomy',
    platformNote: 'Android & Web · Ephemeris Engine',
    sizeNote: '22.8 MB',
    image: '/src/assets/images/app_astro_vani_1797423084848.jpg',
    imageAlt: 'Glowing golden Vedic Kundli chart and celestial astrolabe for AstroVani',
    features: [
      'Precise Vedic Janam Kundli and Dasha calculations',
      'Daily personal horoscope and tarot card draws',
      '100% offline ephemeris data custody',
      'Bilingual predictions in Hindi, Sanskrit and English',
    ],
    launchHash: '#app6',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play Store · Amazon Appstore',
    releaseSummary:
      'Discover astrological insights, Kundli matching, and daily horoscope guidance powered by high-speed local mathematical algorithms.',
  },
  {
    id: 'app7',
    indexLabel: '07',
    name: 'Live Sky 3D Star Atlas',
    tagline: 'Interactive Planetarium & Constellation Finder',
    category: 'mystic',
    categoryLabel: 'Mystic & Astronomy',
    platformNote: 'Web & PWA · WebGL 3D',
    sizeNote: '24.1 MB',
    image: '/src/assets/images/app_astro_vani_1797423084848.jpg',
    imageAlt: '3D star map and planetarium constellation tracker',
    features: [
      'Real-time celestial coordinate mapping in 3D WebGL',
      'Constellation mythology and planet tracking',
      'Offline night sky mode with red-light conservation',
      'Smooth touch orbit and zoom controls',
    ],
    launchHash: '#app7',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Web PWA · Firebase Hosting',
    releaseSummary:
      'Explore the night sky, constellations, and planetary orbits rendered in real-time 3D WebGL directly inside your browser.',
  },
  {
    id: 'app8',
    indexLabel: '08',
    name: 'Free UPI Payment Soundbox',
    tagline: 'Instant QR Audio Alert & Merchant Receiver',
    category: 'finance',
    categoryLabel: 'Finance & Merchants',
    platformNote: 'Android & Web · Audio DSP',
    sizeNote: '11.8 MB',
    image: '/src/assets/images/app_quicktools_hub_1797423084328.jpg',
    imageAlt: 'UPI payment soundbox speaker receiving digital collections',
    features: [
      'Instant voice confirmation for incoming UPI payments',
      'Dynamic QR code generation for shops & merchants',
      'Daily collection ledger with offline SQLite backup',
      'Zero gateway commission or hidden transaction fees',
    ],
    launchHash: '#app8',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play · Indus Appstore',
    releaseSummary:
      'Empower retail shops and street merchants with instant voice payment alerts and zero-fee QR collection tracking.',
  },
  {
    id: 'app9',
    indexLabel: '09',
    name: 'GST & Udhaar Khata Ledger',
    tagline: 'Merchant Credit Book & Tax Calculator Suite',
    category: 'finance',
    categoryLabel: 'Finance & Merchants',
    platformNote: 'Android & Web · 100% Offline',
    sizeNote: '16.5 MB',
    image: '/src/assets/images/app_quicktools_hub_1797423084328.jpg',
    imageAlt: 'Business ledger and GST invoice calculator workspace',
    features: [
      'Customer credit (Udhaar) tracking with WhatsApp reminders',
      'Automatic GST invoice generation and tax summary report',
      'Local-first SQLite encryption with password lock',
      'Export PDF statements instantly without cloud syncing',
    ],
    launchHash: '#app9',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play · Amazon Appstore',
    releaseSummary:
      'Comprehensive business ledger and tax assistant designed for Indian MSMEs to manage daily cash flow and customer credit securely.',
  },
  {
    id: 'app10',
    indexLabel: '10',
    name: 'Royal Block Blast 3D',
    tagline: 'Immersive Puzzle Game & Brain Teaser',
    category: 'games',
    categoryLabel: 'Games & Media',
    platformNote: 'Android & Web · 60 FPS WebGL',
    sizeNote: '28.4 MB',
    image: '/src/assets/images/app_ludo_apex_1797423084481.jpg',
    imageAlt: 'Colorful 3D block puzzle matching game board',
    features: [
      'Smooth 3D physics block placement and glowing particle FX',
      'Endless offline puzzle mode with zero banner ads',
      'Cyberpunk neon dark themes and satisfying audio feedback',
      'Local high-score vault stored securely on device',
    ],
    launchHash: '#app10',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play · Web PWA',
    releaseSummary:
      'Addictive 3D block matching puzzle game featuring buttery-smooth 60 FPS WebGL animations and zero intrusive advertisements.',
  },
  {
    id: 'app11',
    indexLabel: '11',
    name: 'MusiAmp Offline Music Player',
    tagline: 'Audiophile Equalizer & Local FLAC Player',
    category: 'games',
    categoryLabel: 'Games & Media',
    platformNote: 'Android & Web · Web Audio DSP',
    sizeNote: '19.8 MB',
    image: '/src/assets/images/app_astro_vani_1797423084848.jpg',
    imageAlt: 'High-end audio equalizer and spectrum analyzer for MusiAmp',
    features: [
      'Lossless FLAC, WAV & MP3 local audio playback',
      '10-band graphic equalizer with spatial bass boost',
      'Real-time 60 FPS hardware frequency spectrum visualizer',
      'Zero cloud streaming battery drain or subscription lock',
    ],
    launchHash: '#app11',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play · Amazon Appstore',
    releaseSummary:
      'High-fidelity offline music player engineered with professional audio DSP equalization and real-time WebGL frequency spectrums.',
  },
  {
    id: 'app12',
    indexLabel: '12',
    name: 'RR Command OS Launcher',
    tagline: 'Cyberpunk Sci-Fi HUD & Custom Tool Suite',
    category: 'security',
    categoryLabel: 'Security & Power',
    platformNote: 'Android & Web · Sci-Fi HUD',
    sizeNote: '25.0 MB',
    image: '/src/assets/images/app_royal_guard_1797423085356.jpg',
    imageAlt: 'Futuristic command center HUD and system utility launcher',
    features: [
      'Immersive sci-fi holographic launcher interface',
      'Quick hardware RAM monitor and battery saver mode',
      'Customizable neon theme accents and sound FX',
      'Encrypted app shortcut drawer and privacy locker',
    ],
    launchHash: '#app12',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Google Play · Indus Appstore',
    releaseSummary:
      'Transform your device into an elite futuristic command center with real-time system widgets, secure app lockers, and neon HUD themes.',
  },
];

export const TECH_STACK = [
  {
    title: 'WebGL & Three.js Spatial Core',
    description:
      'Physically based rendering pipelines with procedural studio environment maps and hardware-accelerated 60 FPS kinematics.',
  },
  {
    title: 'Local-First Encryption & Storage',
    description:
      'AES-grade device sandboxing ensuring PDFs, resumes, and vault files remain strictly under user custody.',
  },
  {
    title: 'Edge Computer Vision & ATS Parsing',
    description:
      'Deterministic document edge detection and structured resume parsing running directly on mobile silicon.',
  },
  {
    title: 'Firebase & Multi-Store Compliance',
    description:
      'Cloud-ready static deployment paired with Udyam, Indus Appstore, and Amazon Appstore privacy compliance.',
  },
];
