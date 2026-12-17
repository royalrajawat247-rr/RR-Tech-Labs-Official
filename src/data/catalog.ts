import type { AppAnchorId } from '../utils/router';

export type AppCategory = 'all' | 'productivity' | 'privacy' | 'audio';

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
    category: 'productivity',
    categoryLabel: 'Career Productivity',
    platformNote: 'Android · Offline Capable',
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
    category: 'productivity',
    categoryLabel: 'Document Engineering',
    platformNote: 'Android · 100% Offline',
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
    name: 'Royal Calculator Vault',
    tagline: 'Dual-Layer Privacy Vault',
    category: 'privacy',
    categoryLabel: 'Security & Privacy',
    platformNote: 'Android · Encrypted Local Vault',
    sizeNote: '14.5 MB',
    image: '/src/assets/images/app_calculator_vault_1796537134397.jpg',
    imageAlt: 'Metallic high-security digital combination vault lock for Royal Calculator Vault',
    features: [
      'Full scientific calculator interface on the surface layer',
      'Dual-PIN architecture with isolated decoy vault space',
      'AES-encrypted media, notes, and private file chamber',
      'Instant auto-lock on app switch with zero background trace',
    ],
    launchHash: '#app3',
    liveUrl: 'https://calculator-royal-vault.web.app/',
    storeTargets: 'Firebase App Distribution · Indus Appstore · Amazon Appstore',
    releaseSummary:
      'Combines an everyday precision calculator with a hardware-grade encrypted local chamber protected by dual-PIN access control.',
  },
  {
    id: 'app4',
    indexLabel: '04',
    name: 'RR Digital Seva',
    tagline: 'Sarkari Yojana & Citizen Service Portal',
    category: 'productivity',
    categoryLabel: 'Citizen Services',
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
    launchHash: '#app4',
    liveUrl: 'https://jobready-resume-cv-maker.web.app/',
    storeTargets: 'Web PWA · Firebase Hosting',
    releaseSummary:
      'Empowering citizens with transparent access to government welfare schemes, digital document assistance, and scheme eligibility checks.',
  },
  {
    id: 'app5',
    indexLabel: '05',
    name: 'Royal Ludo: Apex Edition',
    tagline: '3D Board Game & Multiplayer Pass-and-Play',
    category: 'audio',
    categoryLabel: '3D Board Game',
    platformNote: 'Android & Web · Coming Soon',
    sizeNote: '34.2 MB',
    image: '/src/assets/images/app_ludo_apex_1797423084481.jpg',
    imageAlt: 'Realistic glossy 3D Ludo board with colorful tokens and dice being played',
    features: [
      'Immersive 3D physics dice roll and smooth pawn sliding',
      'Local pass-and-play up to 4 players without internet',
      'Stunning Royal Gold & AMOLED neon cyberpunk boards',
      'Zero ads or interrupted match sequences',
    ],
    launchHash: '#app5',
    liveUrl: '',
    comingSoon: true,
    storeTargets: 'Google Play Store · Indus Appstore (Coming Soon)',
    releaseSummary:
      'The classic board game reimagined with 3D WebGL physics, gorgeous board skins, and seamless offline multiplayer sessions.',
  },
  {
    id: 'app6',
    indexLabel: '06',
    name: 'AstroVani: Desi Tarot & Kundli AI',
    tagline: 'Vedic Kundli Charts & Offline Astrology Insights',
    category: 'privacy',
    categoryLabel: 'Astrology & Insights',
    platformNote: 'Android & Web · Coming Soon',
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
    liveUrl: '',
    comingSoon: true,
    storeTargets: 'Google Play Store · Amazon Appstore (Coming Soon)',
    releaseSummary:
      'Discover astrological insights, Kundli matching, and daily horoscope guidance powered by high-speed local mathematical algorithms.',
  },
  {
    id: 'app7',
    indexLabel: '07',
    name: 'RR QuickTools Hub',
    tagline: 'Offline Utilities, QR Scanner & File Compressor Pack',
    category: 'productivity',
    categoryLabel: 'Multi-Utility Toolkit',
    platformNote: 'Android & Web · Coming Soon',
    sizeNote: '15.6 MB',
    image: '/src/assets/images/app_quicktools_hub_1797423084328.jpg',
    imageAlt: 'Sleek multi-utility digital toolkit workspace with image compressor and QR scanner',
    features: [
      'Lightning-fast QR code and barcode scanner',
      'Batch image compressor and format converter',
      'Unit converter, financial GST & EMI calculator suite',
      'Zero battery drain with lightweight native modules',
    ],
    launchHash: '#app7',
    liveUrl: '',
    comingSoon: true,
    storeTargets: 'Google Play Store · Indus Appstore (Coming Soon)',
    releaseSummary:
      'All essential everyday digital utilities packed into a single ultra-fast offline application with zero bloatware or background battery drain.',
  },
  {
    id: 'app8',
    indexLabel: '08',
    name: 'Royal Guard: 3D Smart Lock',
    tagline: 'Futuristic Biometric & Shield Vault Protection',
    category: 'privacy',
    categoryLabel: 'Security & Privacy',
    platformNote: 'Android & Web · Coming Soon',
    sizeNote: '19.4 MB',
    image: '/src/assets/images/app_royal_guard_1797423085356.jpg',
    imageAlt: 'Futuristic glowing shield padlock protecting a secure smartphone',
    features: [
      'Advanced biometric lock simulation and intruder snapshot',
      'AES-256 app locker for sensitive social and banking apps',
      'Custom cyber shield themes and alert sounds',
      'Complete local permission control with zero telemetry',
    ],
    launchHash: '#app8',
    liveUrl: '',
    comingSoon: true,
    storeTargets: 'Google Play Store · Amazon Appstore (Coming Soon)',
    releaseSummary:
      'Next-generation application locker and privacy defense suite engineered to keep personal messaging and finance apps secure.',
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
