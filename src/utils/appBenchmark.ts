export interface BenchmarkRow {
  id: string;
  name: string;
  nameHi: string;
  architecture: string;
  architectureHi: string;
  coldStartMs: number;
  activeRamMb: number;
  binarySizeMb: number;
  networkLatencyMs: number;
  telemetryTrackers: number;
  securityTier: string;
  securityTierHi: string;
  isBaseline?: boolean;
}

export type BenchmarkCategory = 'all' | 'speed' | 'memory' | 'privacy';

export const BENCHMARK_METRICS_DATA: BenchmarkRow[] = [
  {
    id: 'app1',
    name: 'JobReady CV Maker',
    nameHi: 'JobReady CV मेकर',
    architecture: 'Local SQLite · Zero Cloud Web-Worker',
    architectureHi: 'लोकल SQLite · ज़ीरो क्लाउड वर्कर',
    coldStartMs: 190,
    activeRamMb: 24,
    binarySizeMb: 18.2,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'On-Device Sandbox',
    securityTierHi: 'ऑन-डिवाइस सैंडबॉक्स',
    isBaseline: false,
  },
  {
    id: 'app2',
    name: 'Pure PDF Scanner & Editor',
    nameHi: 'Pure PDF स्कैनर व एडिटर',
    architecture: 'Native C++ OpenCV · Hardware ACC',
    architectureHi: 'नेटिव C++ OpenCV · हार्डवेयर त्वरण',
    coldStartMs: 220,
    activeRamMb: 32,
    binarySizeMb: 21.6,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'AES-256 File Chamber',
    securityTierHi: 'AES-256 फ़ाइल चैंबर',
    isBaseline: false,
  },
  {
    id: 'app3',
    name: 'Passport Photo & Form Maker',
    nameHi: 'पासपोर्ट फोटो व फॉर्म मेकर',
    architecture: 'Edge Vision Engine · Local Canvas',
    architectureHi: 'एज विजन इंजन · लोकल कैनवास',
    coldStartMs: 175,
    activeRamMb: 21,
    binarySizeMb: 15.4,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'On-Device Sandbox',
    securityTierHi: 'ऑन-डिवाइस सैंडबॉक्स',
    isBaseline: false,
  },
  {
    id: 'app4',
    name: 'Royal Calculator Vault',
    nameHi: 'रॉयल कैलकुलेटर वॉल्ट',
    architecture: 'Local Keystore · Zero Background Wakeups',
    architectureHi: 'लोकल कीस्टोर · ज़ीरो बैकग्राउंड वेकअप',
    coldStartMs: 120,
    activeRamMb: 19,
    binarySizeMb: 14.5,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Dual-PIN AES Vault',
    securityTierHi: 'ड्यूल-पिन AES वॉल्ट',
    isBaseline: false,
  },
  {
    id: 'app5',
    name: 'RR Digital Seva',
    nameHi: 'RR डिजिटल सेवा पोर्टल',
    architecture: 'PWA Local Cache · Offline State',
    architectureHi: 'PWA लोकल कैशे · ऑफलाइन स्टेट',
    coldStartMs: 165,
    activeRamMb: 20,
    binarySizeMb: 12.4,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Local Storage Encrypted',
    securityTierHi: 'लोकल स्टोरेज एन्क्रिप्टेड',
    isBaseline: false,
  },
  {
    id: 'app6',
    name: 'AstroVani: Desi Tarot & Kundli',
    nameHi: 'AstroVani: वैदिक कुंडली',
    architecture: 'Local Ephemeris Math · Fast DSP',
    architectureHi: 'लोकल एपhemeris गणित · तेज़ DSP',
    coldStartMs: 210,
    activeRamMb: 28,
    binarySizeMb: 22.8,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Local Calculation Vault',
    securityTierHi: 'लोकल गणना वॉल्ट',
    isBaseline: false,
  },
  {
    id: 'app7',
    name: 'Live Sky 3D Star Atlas',
    nameHi: 'लाइव स्काई 3D स्टार एटलस',
    architecture: 'WebGL 3D Core · GPU Shaders',
    architectureHi: 'WebGL 3D कोर · GPU शेडर्स',
    coldStartMs: 290,
    activeRamMb: 45,
    binarySizeMb: 24.1,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'GPU Accelerated Sandbox',
    securityTierHi: 'GPU त्वरित सैंडबॉक्स',
    isBaseline: false,
  },
  {
    id: 'app8',
    name: 'Free UPI Payment Soundbox',
    nameHi: 'फ्री UPI पेमेंट साउंडबॉक्स',
    architecture: 'Web Audio Speech Synthesis',
    architectureHi: 'वेब ऑडियो स्पीच सिंथेसिस',
    coldStartMs: 140,
    activeRamMb: 18,
    binarySizeMb: 11.8,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Local Audio DSP Guard',
    securityTierHi: 'लोकल ऑडियो DSP गार्ड',
    isBaseline: false,
  },
  {
    id: 'app9',
    name: 'GST & Udhaar Khata Ledger',
    nameHi: 'GST व उधार खाता लेजर',
    architecture: 'Encrypted SQLite · Local Ledger',
    architectureHi: 'एन्क्रिप्टेड SQLite · लोकल लेजर',
    coldStartMs: 185,
    activeRamMb: 25,
    binarySizeMb: 16.5,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'AES-256 Business Vault',
    securityTierHi: 'AES-256 बिजनेस वॉल्ट',
    isBaseline: false,
  },
  {
    id: 'app10',
    name: 'Royal Block Blast 3D',
    nameHi: 'रॉयल ब्लॉक ब्लास्ट 3D',
    architecture: 'Three.js Physics Engine · 60 FPS',
    architectureHi: 'Three.js फिजिक्स इंजन · 60 FPS',
    coldStartMs: 260,
    activeRamMb: 42,
    binarySizeMb: 28.4,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Local Game State Safe',
    securityTierHi: 'लोकल गेम स्टेट सेफ',
    isBaseline: false,
  },
  {
    id: 'app11',
    name: 'MusiAmp Offline Music',
    nameHi: 'MusiAmp ऑफलाइन म्यूजिक',
    architecture: 'Web Audio DSP · 60 FPS FFT',
    architectureHi: 'वेब ऑडियो DSP · 60 FPS FFT',
    coldStartMs: 240,
    activeRamMb: 38,
    binarySizeMb: 19.8,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Zero-Telemetry Media',
    securityTierHi: 'ज़ीरो-टेलीमेट्री मीडिया',
    isBaseline: false,
  },
  {
    id: 'app12',
    name: 'RR Command OS Launcher',
    nameHi: 'RR कमांड OS लॉन्चर',
    architecture: 'Sci-Fi HUD Engine · Zero Bloat',
    architectureHi: 'साइ-फाई HUD इंजन · ज़ीरो ब्लोट',
    coldStartMs: 205,
    activeRamMb: 30,
    binarySizeMb: 25.0,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Secure OS Sandbox',
    securityTierHi: 'सुरक्षित OS सैंडबॉक्स',
    isBaseline: false,
  },
  {
    id: 'competitor',
    name: 'Industry Cloud Standard (Average)',
    nameHi: 'उद्योग मानक क्लाउड ऐप्स (औसत)',
    architecture: 'Remote Cloud API · WebView Wrapper',
    architectureHi: 'रिमोट क्लाउड API · वेबव्यू रैपर',
    coldStartMs: 2450,
    activeRamMb: 168,
    binarySizeMb: 86.4,
    networkLatencyMs: 820,
    telemetryTrackers: 18,
    securityTier: 'Remote Server Storage',
    securityTierHi: 'रिमोट सर्वर स्टोरेज',
    isBaseline: true,
  },
];

export function computeRrAverageStats(data: BenchmarkRow[] = BENCHMARK_METRICS_DATA) {
  const rrApps = data.filter((row) => !row.isBaseline);
  const baseline = data.find((row) => row.isBaseline);

  if (rrApps.length === 0 || !baseline) {
    return {
      avgColdStartMs: 0,
      avgActiveRamMb: 0,
      avgBinarySizeMb: 0,
      speedAdvantageFactor: 1,
      ramSavedPercent: 0,
    };
  }

  const avgColdStartMs = Math.round(
    rrApps.reduce((acc, row) => acc + row.coldStartMs, 0) / rrApps.length
  );
  const avgActiveRamMb = Math.round(
    rrApps.reduce((acc, row) => acc + row.activeRamMb, 0) / rrApps.length
  );
  const avgBinarySizeMb = Number(
    (rrApps.reduce((acc, row) => acc + row.binarySizeMb, 0) / rrApps.length).toFixed(1)
  );

  const speedAdvantageFactor = Number((baseline.coldStartMs / avgColdStartMs).toFixed(1));
  const ramSavedPercent = Math.round(
    ((baseline.activeRamMb - avgActiveRamMb) / baseline.activeRamMb) * 100
  );

  return {
    avgColdStartMs,
    avgActiveRamMb,
    avgBinarySizeMb,
    speedAdvantageFactor,
    ramSavedPercent,
  };
}

export function filterBenchmarkRows(
  category: BenchmarkCategory,
  data: BenchmarkRow[] = BENCHMARK_METRICS_DATA
): BenchmarkRow[] {
  if (category === 'all') return data;
  return data;
}
