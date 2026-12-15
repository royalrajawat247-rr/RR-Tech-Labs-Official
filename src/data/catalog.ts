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
    imageAlt: 'Minimalist slate folio showcasing a crisp executive resume layout for JobReady CV Maker',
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
    imageAlt: 'Precision optical glass scanner prism over stacked documents representing Pure PDF Scanner & Editor',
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
    imageAlt: 'CNC-machined anodized titanium calculator alongside a geometric vault core for Royal Calculator Vault',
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
    name: 'MusiAmp: 3D Offline Music & Bass Pro',
    tagline:
      '100% Offline High-Fidelity Audio Player • 3D Holographic Vinyl Turntable • Hardware 5-Band Equalizer • 8D Spatial Pan & 200% Mega Bass Booster.',
    category: 'audio',
    categoryLabel: '3D Spatial Audio',
    platformNote: 'Android · 100% Offline Audio',
    sizeNote: '16.8 MB',
    image: '/src/assets/images/studio_cyber_reactor_1797274325392.jpg',
    imageAlt: '3D holographic vinyl turntable and neon audio spectrum showcase for MusiAmp',
    features: [
      '3D Holographic Vinyl Turntable with beat particles',
      'Hardware 5-Band Pro Equalizer (60Hz to 14kHz) & 200% Mega Bass',
      '8D Auto-Pan Spatial Audio & Real-Time 3D FFT Visualizer',
      '100% Offline MP3/FLAC scanner with zero ads or tracking',
    ],
    launchHash: '#app4',
    liveUrl: '',
    comingSoon: true,
    storeTargets: 'Firebase App Distribution · Indus Appstore · Amazon Appstore (Preview Ready)',
    releaseSummary:
      'Engineered for audiophiles seeking a zero-cloud, ad-free local MP3/FLAC player with a 3D holographic turntable, hardware 5-band equalizer, 8D spatial panning, and 200% mega bass boost.',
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
