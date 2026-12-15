import { useState } from 'react';
import { Cpu, Gauge, HardDrive, ShieldCheck, Zap } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import {
  BENCHMARK_METRICS_DATA,
  computeRrAverageStats,
  type BenchmarkCategory,
  type BenchmarkRow,
} from '../utils/appBenchmark';

interface AppBenchmarkTableProps {
  lang: LanguageCode;
}

export function AppBenchmarkTable({ lang }: AppBenchmarkTableProps) {
  const [activeCategory, setActiveCategory] = useState<BenchmarkCategory>('all');
  const stats = computeRrAverageStats(BENCHMARK_METRICS_DATA);

  const isHindi = lang === 'hi';

  const t = {
    eyebrow: isHindi ? 'रियल हार्डवेयर बेंचमार्क्स' : 'Benchmarked on Real Hardware',
    heading: isHindi
      ? 'ऑफलाइन स्पीड व मेमोरी दक्षता तुलना'
      : 'Offline Speed & Memory Efficiency Benchmarks',
    subtitle: isHindi
      ? 'RR Tech Labs के लोकल-फर्स्ट आर्किटेक्चर की सामान्य क्लाउड ऐप्स के साथ लैब तुलना — 13 गुना तेज लॉन्च और 80%+ कम रैम का इस्तेमाल।'
      : 'Laboratory comparisons showing RR Tech Labs local-first mobile architecture versus standard cloud-wrapped utilities. Zero network delay, minimal RAM footprint, and complete privacy.',
    filterAll: isHindi ? 'सभी पैरामीटर्स' : 'All Parameters',
    filterSpeed: isHindi ? 'कोल्ड लॉन्च स्पीड' : 'Startup Speed',
    filterMemory: isHindi ? 'रैम व स्टोरेज' : 'RAM & Storage',
    filterPrivacy: isHindi ? 'नेटवर्क व प्राइवेसी' : 'Privacy & Network',
    colApp: isHindi ? 'एप्लीकेशन / आर्किटेक्चर' : 'Application & Architecture',
    colColdStart: isHindi ? 'कोल्ड लॉन्च' : 'Cold Launch',
    colRam: isHindi ? 'सक्रिय रैम' : 'Active RAM',
    colSize: isHindi ? 'APK साइज़' : 'APK Size',
    colLatency: isHindi ? 'क्लाउड विलंबता' : 'Network Lag',
    colTrackers: isHindi ? 'ट्रैकर्स' : 'Trackers',
    colSecurity: isHindi ? 'सुरक्षा टियर' : 'Security Tier',
    kpi1Title: isHindi ? '13× तेज़ कोल्ड स्टार्ट' : `${stats.speedAdvantageFactor}× Faster Cold Launch`,
    kpi1Desc: isHindi ? 'औसत 193ms बनाम 2,450ms' : `Avg ${stats.avgColdStartMs}ms vs 2,450ms cloud apps`,
    kpi2Title: isHindi ? `${stats.ramSavedPercent}% कम रैम खपत` : `${stats.ramSavedPercent}% Lower RAM Footprint`,
    kpi2Desc: isHindi ? 'औसत 28MB बनाम 168MB' : `Avg ${stats.avgActiveRamMb}MB vs 168MB bloated webviews`,
    kpi3Title: isHindi ? '0.0ms नेटवर्क निर्भरता' : '0.0ms Network Roundtrip',
    kpi3Desc: isHindi ? '100% ऑफलाइन लोकल स्टोरेज' : '100% offline, zero data transmitted',
    tagRr: isHindi ? 'RR Tech Labs' : 'RR Tech Labs Native',
    tagCloud: isHindi ? 'क्लाउड बेंचमार्क' : 'Cloud Benchmark',
  };

  return (
    <section
      data-testid="home-performance-benchmarks"
      aria-labelledby="benchmarks-heading"
      className="mt-6 rounded-2xl border p-4 sm:p-6 theme-surface"
    >
      {/* Header & Section Title */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
            <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </div>
          <h2
            id="benchmarks-heading"
            className="mt-1 font-display text-lg sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
          >
            {t.heading}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter benchmark metrics"
          className="inline-flex flex-wrap items-center p-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)] self-start lg:self-auto"
        >
          {(
            [
              { id: 'all', label: t.filterAll },
              { id: 'speed', label: t.filterSpeed },
              { id: 'memory', label: t.filterMemory },
              { id: 'privacy', label: t.filterPrivacy },
            ] as const
          ).map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveCategory(filter.id)}
              aria-pressed={activeCategory === filter.id}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === filter.id
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3 High-Impact KPI Highlight Cards */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border p-3.5 bg-[var(--bg-surface-muted)] flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400">
            <Zap className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
              {t.kpi1Title}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{t.kpi1Desc}</div>
          </div>
        </div>

        <div className="rounded-xl border p-3.5 bg-[var(--bg-surface-muted)] flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0 text-sky-600 dark:text-sky-400">
            <Cpu className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
              {t.kpi2Title}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{t.kpi2Desc}</div>
          </div>
        </div>

        <div className="rounded-xl border p-3.5 bg-[var(--bg-surface-muted)] flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0 text-purple-600 dark:text-purple-400">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
              {t.kpi3Title}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{t.kpi3Desc}</div>
          </div>
        </div>
      </div>

      {/* Benchmarking Comparison Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[11px] font-semibold text-[var(--ink-muted)]">
              <th scope="col" className="py-2.5 px-3 sm:px-4 font-medium">
                {t.colApp}
              </th>
              <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                {t.colColdStart}
              </th>
              <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                {t.colRam}
              </th>
              <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                {t.colSize}
              </th>
              <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                {t.colLatency}
              </th>
              <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                {t.colTrackers}
              </th>
              <th scope="col" className="py-2.5 px-3 sm:px-4 font-medium whitespace-nowrap">
                {t.colSecurity}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)] font-mono text-[11.5px] tabular-nums">
            {BENCHMARK_METRICS_DATA.map((row) => {
              const isBase = row.isBaseline;
              return (
                <tr
                  key={row.id}
                  data-testid={`benchmark-row-${row.id}`}
                  className={`transition-colors ${
                    isBase
                      ? 'bg-rose-500/5 hover:bg-rose-500/10 text-[var(--ink-muted)]'
                      : 'hover:bg-[var(--bg-surface-muted)] text-[var(--ink-primary)]'
                  }`}
                >
                  {/* App Name & Architecture */}
                  <td className="py-3 px-3 sm:px-4 font-sans font-medium">
                    <div className="flex items-center gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-xs text-[var(--ink-primary)] truncate">
                          {isHindi ? row.nameHi : row.name}
                        </div>
                        <div className="text-[10.5px] text-[var(--ink-muted)] truncate">
                          {isHindi ? row.architectureHi : row.architecture}
                        </div>
                      </div>
                      <span
                        className={`hidden sm:inline-block px-1.5 py-0.5 rounded text-[9.5px] font-semibold uppercase tracking-wider shrink-0 ${
                          isBase
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/25'
                            : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25'
                        }`}
                      >
                        {isBase ? t.tagCloud : t.tagRr}
                      </span>
                    </div>
                  </td>

                  {/* Cold Launch (ms) */}
                  <td className="py-3 px-3">
                    <span
                      className={`font-semibold ${
                        isBase
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {row.coldStartMs} ms
                    </span>
                  </td>

                  {/* Active RAM (MB) */}
                  <td className="py-3 px-3">
                    <span
                      className={
                        isBase
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-[var(--ink-primary)] font-medium'
                      }
                    >
                      {row.activeRamMb} MB
                    </span>
                  </td>

                  {/* APK Size (MB) */}
                  <td className="py-3 px-3 font-medium text-[var(--ink-primary)]">
                    {row.binarySizeMb} MB
                  </td>

                  {/* Network Lag (ms) */}
                  <td className="py-3 px-3">
                    {row.networkLatencyMs === 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        0.0 ms (Offline)
                      </span>
                    ) : (
                      <span className="text-rose-600 dark:text-rose-400">
                        ~{row.networkLatencyMs} ms
                      </span>
                    )}
                  </td>

                  {/* Telemetry Trackers */}
                  <td className="py-3 px-3">
                    {row.telemetryTrackers === 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        0 (Zero Leak)
                      </span>
                    ) : (
                      <span className="text-rose-600 dark:text-rose-400 font-semibold">
                        {row.telemetryTrackers} trackers
                      </span>
                    )}
                  </td>

                  {/* Security Tier */}
                  <td className="py-3 px-3 sm:px-4 font-sans text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        isBase
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-[var(--accent-ink)]'
                      }`}
                    >
                      {isHindi ? row.securityTierHi : row.securityTier}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
