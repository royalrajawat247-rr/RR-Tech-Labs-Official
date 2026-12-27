import { useState } from 'react';
import { Cpu, Gauge, ShieldCheck, Zap } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import {
  BENCHMARK_METRICS_DATA,
  computeRrAverageStats,
  type BenchmarkCategory,
} from '../utils/appBenchmark';

interface AppBenchmarkTableProps {
  lang: LanguageCode;
}

export function AppBenchmarkTable({ lang }: AppBenchmarkTableProps) {
  const [activeMetricTab, setActiveMetricTab] = useState<BenchmarkCategory>('all');
  const stats = computeRrAverageStats(BENCHMARK_METRICS_DATA);
  const rrApps = BENCHMARK_METRICS_DATA.filter((r) => !r.isBaseline);

  const isHindi = lang === 'hi';

  const t = {
    eyebrow: isHindi ? 'रियल हार्डवेयर बेंचमार्क्स' : 'Benchmarked on Real Hardware',
    heading: isHindi
      ? 'ऑफलाइन स्पीड व मेमोरी दक्षता तुलना'
      : 'Offline Speed & Memory Efficiency Benchmarks',
    subtitle: isHindi
      ? 'RR Tech Labs के लोकल-फर्स्ट आर्किटेक्चर की सामान्य क्लाउड ऐप्स के साथ लैब तुलना — तेज़ लॉन्च, कम रैम और 100% ऑफलाइन प्राइवेसी।'
      : 'Laboratory comparisons showing RR Tech Labs local-first mobile architecture versus standard cloud-wrapped utilities. Zero network delay, minimal RAM footprint, and complete privacy.',
    filterAll: isHindi ? 'सभी पैरामीटर्स' : 'All Parameters',
    filterSpeed: isHindi ? 'कोल्ड लॉन्च स्पीड' : 'Startup Speed',
    filterMemory: isHindi ? 'रैम व स्टोरेज' : 'RAM & Storage',
    filterPrivacy: isHindi ? 'नेटवर्क व प्राइवेसी' : 'Privacy & Network',
    colApp: isHindi ? 'एप्लीकेशन / आर्किटेक्चर' : 'Application & Architecture',
    colColdStart: isHindi ? 'कोल्ड लॉन्च (ms)' : 'Cold Launch (ms)',
    colSpeedDelta: isHindi ? 'स्पीड तुलना' : 'Launch vs Cloud',
    colRam: isHindi ? 'रैम उपयोग (MB)' : 'RAM Footprint (MB)',
    colSize: isHindi ? 'APK साइज़ (MB)' : 'APK Size (MB)',
    colNetworkMode: isHindi ? 'नेटवर्क मोड' : 'Network Mode',
    colLatency: isHindi ? 'क्लाउड विलंबता' : 'Network Lag',
    colTrackers: isHindi ? 'ट्रैकर्स' : 'Trackers',
    colSecurity: isHindi ? 'सुरक्षा टियर' : 'Security Tier',
    kpi1Title: isHindi
      ? `${stats.speedAdvantageFactor}× तेज़ कोल्ड स्टार्ट`
      : `${stats.speedAdvantageFactor}× Faster Cold Launch`,
    kpi1Desc: isHindi
      ? `औसत ${stats.avgColdStartMs}ms बनाम 2,450ms क्लाउड ऐप्स`
      : `Avg ${stats.avgColdStartMs}ms vs 2,450ms cloud apps`,
    kpi2Title: isHindi
      ? `${stats.ramSavedPercent}% कम रैम खपत`
      : `${stats.ramSavedPercent}% Lower RAM Footprint`,
    kpi2Desc: isHindi
      ? `औसत ${stats.avgActiveRamMb}MB बनाम 168MB ब्लॉटेड वेबव्यू`
      : `Avg ${stats.avgActiveRamMb}MB vs 168MB bloated webviews`,
    kpi3Title: isHindi ? '0.0ms नेटवर्क निर्भरता' : '0.0ms Network Roundtrip',
    kpi3Desc: isHindi
      ? '100% ऑफलाइन, शून्य डेटा ट्रांसमिशन'
      : '100% offline, zero data transmitted',
    offlineModeLabel: isHindi ? '100% ऑफलाइन' : '100% Offline',
    cloudModeLabel: isHindi ? 'क्लाउड निर्भर' : 'Cloud Required',
    tagRr: isHindi ? 'RR Tech Labs' : 'RR Tech Labs Native',
    tagCloud: isHindi ? 'क्लाउड बेंचमार्क' : 'Cloud Benchmark',
    detailSpeedTitle: isHindi ? 'ऐप स्टार्टअप टाइमिंग' : 'Per-App Startup Timing',
    detailMemoryTitle: isHindi ? 'ऐप मेमोरी व स्टोरेज' : 'Per-App Memory & Storage',
    detailPrivacyTitle: isHindi ? 'ऑफलाइन स्टोरेज स्थिति' : 'Offline Storage Status',
  };

  const showSpeed = activeMetricTab === 'all' || activeMetricTab === 'speed';
  const showMemory = activeMetricTab === 'all' || activeMetricTab === 'memory';
  const showPrivacy = activeMetricTab === 'all' || activeMetricTab === 'privacy';

  return (
    <section
      data-testid="home-performance-benchmarks"
      data-active-metric-tab={activeMetricTab}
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

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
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
          ).map((filter) => {
            const isActive = activeMetricTab === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                data-testid={`benchmark-tab-${filter.id}`}
                onClick={() => setActiveMetricTab(filter.id)}
                aria-selected={isActive}
                aria-pressed={isActive}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent)] text-white shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Metric Highlight Card(s) */}
      <div
        className={`mt-4 grid gap-3 ${
          activeMetricTab === 'all'
            ? 'grid-cols-1 sm:grid-cols-3'
            : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {showSpeed && (
          <div
            data-testid="benchmark-card-speed"
            className={`rounded-xl border p-3.5 bg-[var(--bg-surface-muted)] flex items-start gap-3 ${
              activeMetricTab === 'speed'
                ? 'border-emerald-500/50 lg:col-span-5'
                : ''
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400">
              <Zap className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
                {t.kpi1Title}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                {t.kpi1Desc}
              </div>
            </div>
          </div>
        )}

        {activeMetricTab === 'speed' && (
          <div
            data-testid="benchmark-detail-speed"
            className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
          >
            <div className="text-[11px] font-semibold text-[var(--ink-muted)] mb-2">
              {t.detailSpeedTitle}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
              {rrApps.map((app) => (
                <div
                  key={app.id}
                  className="rounded-lg bg-[var(--bg-surface-muted)] px-2.5 py-1.5 border border-[var(--border-hairline)]"
                >
                  <div className="text-[10.5px] text-[var(--ink-muted)] truncate">
                    {isHindi ? app.nameHi : app.name}
                  </div>
                  <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {app.coldStartMs} ms
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showMemory && (
          <div
            data-testid="benchmark-card-memory"
            className={`rounded-xl border p-3.5 bg-[var(--bg-surface-muted)] flex items-start gap-3 ${
              activeMetricTab === 'memory'
                ? 'border-sky-500/50 lg:col-span-5'
                : ''
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0 text-sky-600 dark:text-sky-400">
              <Cpu className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
                {t.kpi2Title}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                {t.kpi2Desc}
              </div>
            </div>
          </div>
        )}

        {activeMetricTab === 'memory' && (
          <div
            data-testid="benchmark-detail-memory"
            className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
          >
            <div className="text-[11px] font-semibold text-[var(--ink-muted)] mb-2">
              {t.detailMemoryTitle}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
              {rrApps.map((app) => (
                <div
                  key={app.id}
                  className="rounded-lg bg-[var(--bg-surface-muted)] px-2.5 py-1.5 border border-[var(--border-hairline)]"
                >
                  <div className="text-[10.5px] text-[var(--ink-muted)] truncate">
                    {isHindi ? app.nameHi : app.name}
                  </div>
                  <div className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                    {app.activeRamMb} MB · {app.binarySizeMb} MB
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showPrivacy && (
          <div
            data-testid="benchmark-card-privacy"
            className={`rounded-xl border p-3.5 bg-[var(--bg-surface-muted)] flex items-start gap-3 ${
              activeMetricTab === 'privacy'
                ? 'border-purple-500/50 lg:col-span-5'
                : ''
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0 text-purple-600 dark:text-purple-400">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-tight tabular-nums">
                {t.kpi3Title}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                {t.kpi3Desc}
              </div>
            </div>
          </div>
        )}

        {activeMetricTab === 'privacy' && (
          <div
            data-testid="benchmark-detail-privacy"
            className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
          >
            <div className="text-[11px] font-semibold text-[var(--ink-muted)] mb-2">
              {t.detailPrivacyTitle}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {rrApps.map((app) => (
                <div
                  key={app.id}
                  className="rounded-lg bg-[var(--bg-surface-muted)] px-2.5 py-1.5 border border-[var(--border-hairline)]"
                >
                  <div className="text-[10.5px] text-[var(--ink-muted)] truncate">
                    {isHindi ? app.nameHi : app.name}
                  </div>
                  <div className="text-[11px] font-semibold text-[var(--accent-ink)] truncate">
                    {t.offlineModeLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dynamic Benchmarking Comparison Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-all duration-300 hover:shadow-lg animate-in fade-in duration-300">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[11px] font-semibold text-[var(--ink-muted)]">
              <th scope="col" className="py-2.5 px-3 sm:px-4 font-medium">
                {t.colApp}
              </th>
              {showSpeed && (
                <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                  {t.colColdStart}
                </th>
              )}
              {activeMetricTab === 'speed' && (
                <th scope="col" className="py-2.5 px-3 sm:px-4 font-medium whitespace-nowrap">
                  {t.colSpeedDelta}
                </th>
              )}
              {showMemory && (
                <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                  {t.colRam}
                </th>
              )}
              {showMemory && (
                <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                  {t.colSize}
                </th>
              )}
              {activeMetricTab === 'privacy' && (
                <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                  {t.colNetworkMode}
                </th>
              )}
              {showPrivacy && (
                <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                  {t.colLatency}
                </th>
              )}
              {showPrivacy && (
                <th scope="col" className="py-2.5 px-3 font-medium whitespace-nowrap">
                  {t.colTrackers}
                </th>
              )}
              {showPrivacy && (
                <th scope="col" className="py-2.5 px-3 sm:px-4 font-medium whitespace-nowrap">
                  {t.colSecurity}
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)] font-mono text-[11.5px] tabular-nums">
            {BENCHMARK_METRICS_DATA.map((row) => {
              const isBase = row.isBaseline;
              const speedFactor = isBase
                ? '1.0×'
                : `${(2450 / row.coldStartMs).toFixed(1)}×`;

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
                  {showSpeed && (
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
                  )}

                  {/* Speed Factor Comparison (speed tab only) */}
                  {activeMetricTab === 'speed' && (
                    <td className="py-3 px-3 sm:px-4">
                      <span
                        className={`font-semibold ${
                          isBase
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isBase
                          ? isHindi
                            ? 'बेसलाइन (1.0×)'
                            : 'Baseline (1.0×)'
                          : isHindi
                          ? `${speedFactor} तेज़`
                          : `${speedFactor} faster`}
                      </span>
                    </td>
                  )}

                  {/* Active RAM (MB) */}
                  {showMemory && (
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
                  )}

                  {/* APK Size (MB) */}
                  {showMemory && (
                    <td className="py-3 px-3 font-medium text-[var(--ink-primary)]">
                      {row.binarySizeMb} MB
                    </td>
                  )}

                  {/* Network Mode (privacy tab only) */}
                  {activeMetricTab === 'privacy' && (
                    <td className="py-3 px-3 font-sans">
                      <span
                        className={`font-semibold ${
                          isBase
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isBase ? t.cloudModeLabel : t.offlineModeLabel}
                      </span>
                    </td>
                  )}

                  {/* Network Lag (ms) */}
                  {showPrivacy && (
                    <td className="py-3 px-3">
                      {row.networkLatencyMs === 0 ? (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          0.0 ms
                        </span>
                      ) : (
                        <span className="text-rose-600 dark:text-rose-400">
                          ~{row.networkLatencyMs} ms
                        </span>
                      )}
                    </td>
                  )}

                  {/* Telemetry Trackers */}
                  {showPrivacy && (
                    <td className="py-3 px-3">
                      {row.telemetryTrackers === 0 ? (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          {isHindi ? '0 (शून्य)' : '0 (Zero Leak)'}
                        </span>
                      ) : (
                        <span className="text-rose-600 dark:text-rose-400 font-semibold">
                          {row.telemetryTrackers} {isHindi ? 'ट्रैकर्स' : 'trackers'}
                        </span>
                      )}
                    </td>
                  )}

                  {/* Security Tier */}
                  {showPrivacy && (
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
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
