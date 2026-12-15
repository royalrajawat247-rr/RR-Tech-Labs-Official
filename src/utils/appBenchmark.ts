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
    id: 'app4',
    name: 'MusiAmp: 3D Offline Music',
    nameHi: 'MusiAmp: 3D म्यूजिक प्रो',
    architecture: 'Web Audio DSP · 60 FPS Hardware FFT',
    architectureHi: 'वेब ऑडियो DSP · 60 FPS FFT',
    coldStartMs: 240,
    activeRamMb: 38,
    binarySizeMb: 16.8,
    networkLatencyMs: 0,
    telemetryTrackers: 0,
    securityTier: 'Zero-Telemetry Media',
    securityTierHi: 'ज़ीरो-टेलीमेट्री मीडिया',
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
