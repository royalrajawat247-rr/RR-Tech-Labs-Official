import { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Calendar,
  Download,
  Eye,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { LanguageCode } from '../data/i18n';
import {
  getDownloadGrowthEvents,
  getOfflineDownloadCounts,
  getWebGLModelViewCounts,
} from '../services/appAnalyticsService';
import { VERIFIED_LIVE_APPS } from '../data/verifiedApps';
import { STUDIO_MODELS } from '../three/models';
import {
  buildDownloadGrowthSeries,
  DOWNLOAD_GROWTH_STORAGE_KEY,
  type DownloadGrowthEvent,
  type DownloadGrowthPoint,
} from '../utils/clientAnalyticsGrowth';
import { AnimatedCounter } from './AnimatedCounter';

interface CustomTooltipProps {
  active?: boolean;
  payload?: readonly {
    value?: number;
    name?: string;
    dataKey?: string;
    payload?: DownloadGrowthPoint;
    color?: string;
  }[];
  label?: string;
  lang: LanguageCode;
}

function DownloadGrowthCustomTooltip({ active, payload, lang }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const point =
    (payload[0]?.payload as DownloadGrowthPoint | undefined) ??
    (payload[1]?.payload as DownloadGrowthPoint | undefined);
  if (!point) return null;

  const isHi = lang === 'hi';
  const dailyCount = point.downloads;
  const cumulativeCount = point.cumulative;

  return (
    <div
      data-testid="analytics-custom-tooltip"
      className="rounded-xl border border-white/15 bg-black/95 backdrop-blur-md p-3 sm:p-3.5 shadow-2xl min-w-[210px] text-xs pointer-events-none transition-all duration-150"
      style={{
        boxShadow:
          '0 12px 32px -4px rgba(0, 0, 0, 0.8), 0 0 16px rgba(56, 189, 248, 0.15)',
      }}
    >
      {/* Date Header with Calendar icon & UTC Key */}
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10">
        <div className="flex items-center gap-1.5 min-w-0">
          <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
          <span
            data-testid="analytics-tooltip-date"
            className="font-bold text-white tracking-tight truncate"
          >
            {point.fullDate || point.label}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10 shrink-0">
          {point.dateKey}
        </span>
      </div>

      {/* Row 1: Daily Downloads with precise count */}
      <div className="flex items-center justify-between gap-3 py-1">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8] shrink-0 shadow-[0_0_8px_rgba(56,189,248,0.4)]" />
          <span className="text-slate-300 text-[11.5px]">
            {isHi ? 'दैनिक डाउनलोड' : 'Daily Downloads'}
          </span>
        </div>
        <span
          data-testid="analytics-tooltip-daily-count"
          className="font-mono font-bold text-sky-300 tabular-nums text-xs px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-400/25 shrink-0"
        >
          {dailyCount}{' '}
          <span className="font-normal text-[10.5px] opacity-80">
            {dailyCount === 1 ? (isHi ? 'ऐप' : 'app') : (isHi ? 'ऐप्स' : 'apps')}
          </span>
        </span>
      </div>

      {/* Row 2: Cumulative Total with precise count */}
      <div className="flex items-center justify-between gap-3 py-1">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#C084FC] shrink-0 shadow-[0_0_8px_rgba(192,132,252,0.4)]" />
          <span className="text-slate-300 text-[11.5px]">
            {isHi ? 'संचयी कुल' : 'Cumulative Total'}
          </span>
        </div>
        <span
          data-testid="analytics-tooltip-cumulative-count"
          className="font-mono font-bold text-purple-300 tabular-nums text-xs px-1.5 py-0.5 rounded bg-purple-500/10 border border-purple-400/25 shrink-0"
        >
          {cumulativeCount}{' '}
          <span className="font-normal text-[10.5px] opacity-80">
            {isHi ? 'कुल' : 'total'}
          </span>
        </span>
      </div>

      {/* Subtle Micro-Telemetry Footer */}
      <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
        <span>{isHi ? 'सत्यापित ऐप्स (6)' : 'Verified Apps (6)'}</span>
        <span className="text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          {isHi ? 'ऑफ़लाइन रेडी' : 'Offline Ready'}
        </span>
      </div>
    </div>
  );
}

interface ClientAnalyticsDashboardProps {
  lang: LanguageCode;
}

export function ClientAnalyticsDashboard({ lang }: ClientAnalyticsDashboardProps) {
  const isHi = lang === 'hi';
  const [downloads, setDownloads] = useState<Record<string, number>>({});
  const [modelViews, setModelViews] = useState<Record<string, number>>({});
  const [growthEvents, setGrowthEvents] = useState<DownloadGrowthEvent[]>([]);
  const [lastRefreshed, setLastRefreshed] = useState<string>('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const loadData = () => {
    setDownloads(getOfflineDownloadCounts());
    setModelViews(getWebGLModelViewCounts());
    setGrowthEvents(getDownloadGrowthEvents());
    setLastRefreshed(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    loadData();

    const mq =
      typeof window !== 'undefined'
        ? window.matchMedia?.('(prefers-reduced-motion: reduce)')
        : null;
    if (mq) {
      setPrefersReducedMotion(mq.matches);
    }
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mq?.addEventListener?.('change', handleMotionChange);

    const handleDownloads = () => {
      setDownloads(getOfflineDownloadCounts());
      setGrowthEvents(getDownloadGrowthEvents());
      setLastRefreshed(new Date().toLocaleTimeString());
    };
    const handleModelViews = () => {
      setModelViews(getWebGLModelViewCounts());
      setLastRefreshed(new Date().toLocaleTimeString());
    };
    const handleStorage = (e: StorageEvent) => {
      if (
        e.key === 'rr-offline-downloads-v1' ||
        e.key === 'rr-model-views-v1' ||
        e.key === DOWNLOAD_GROWTH_STORAGE_KEY
      ) {
        loadData();
      }
    };

    window.addEventListener('rr-downloads-updated', handleDownloads as EventListener);
    window.addEventListener('rr-modelviews-updated', handleModelViews as EventListener);
    window.addEventListener('storage', handleStorage);

    return () => {
      mq?.removeEventListener?.('change', handleMotionChange);
      window.removeEventListener('rr-downloads-updated', handleDownloads as EventListener);
      window.removeEventListener('rr-modelviews-updated', handleModelViews as EventListener);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setIsSyncing(true);
      window.setTimeout(() => {
        setIsSyncing(false);
      }, 750);
    }, 12000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const totalDownloadsCount = Object.values(downloads).reduce((a, b) => a + b, 0);
  const totalModelViewsCount = Object.values(modelViews).reduce((a, b) => a + b, 0);

  const growthSeries = useMemo(
    () => buildDownloadGrowthSeries(growthEvents, totalDownloadsCount, lang),
    [growthEvents, totalDownloadsCount, lang]
  );

  return (
    <section
      aria-label="Client Analytics Dashboard"
      data-testid="client-analytics-dashboard"
      className="mt-6 rounded-2xl border border-white/12 bg-black p-4 sm:p-6 shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-300 shrink-0 shadow-inner">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display text-base sm:text-lg font-bold rr-gradient-text-soft tracking-tight">
                {isHi ? 'क्लाइंट-साइड एनालिटिक्स डैशबोर्ड' : 'Client-Side Analytics Dashboard'}
              </h2>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {isHi ? 'स्थानीय' : 'Local-First'}
              </span>
              <span
                data-testid="analytics-telemetry-status"
                className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                title={isHi ? 'स्थानीय टेलीमेट्री सिंक सक्रिय (0 KB क्लाउड ट्रांसमिशन)' : 'Simulated live telemetry sync active'}
              >
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${
                      prefersReducedMotion ? '' : 'animate-ping duration-1000'
                    }`}
                  />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                <span className="font-medium">{isHi ? 'लाइव सिंक' : 'Live Sync'}</span>
                <span className="text-[9px] text-slate-400 border-l border-white/15 pl-1.5">
                  {isSyncing ? (isHi ? 'सिंक...' : 'Syncing...') : (isHi ? 'सक्रिय' : 'Active')}
                </span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {isHi
                ? 'ऑफ़लाइन ऐप डाउनलोड और WebGL 3D मॉडल व्यू की वास्तविक समय ट्रैकिंग'
                : 'Real-time tracking of offline app downloads & WebGL 3D model view counts'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {lastRefreshed && (
            <span className="text-[10.5px] font-mono text-slate-400">
              {isHi ? 'अपडेट:' : 'Synced:'} {lastRefreshed}
            </span>
          )}
          <button
            type="button"
            onClick={loadData}
            title={isHi ? 'रीफ्रेश करें' : 'Refresh Data'}
            aria-label={isHi ? 'डेटा रीफ्रेश करें' : 'Refresh Analytics Data'}
            className="p-2 rounded-xl bg-[#0e1018] border border-white/15 hover:border-sky-400/50 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Offline App Downloads KPI */}
        <div className="rounded-xl border border-white/12 bg-[#0e1018]/90 p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-sky-500/15 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Download className="w-4 h-4 text-sky-400" aria-hidden="true" />
              <span>{isHi ? 'कुल ऑफ़लाइन ऐप डाउनलोड' : 'Total Offline App Downloads'}</span>
            </div>
            <span className="text-xs font-mono font-bold text-sky-300 px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/30">
              <AnimatedCounter value={Object.keys(downloads).length} durationMs={520} />{' '}
              {isHi ? 'ऐप्स' : 'Apps'}
            </span>
          </div>
          <div
            data-testid="analytics-total-downloads"
            className="mt-3 font-display text-2xl sm:text-3xl font-bold tabular-nums"
          >
            <AnimatedCounter
              value={totalDownloadsCount}
              durationMs={600}
              className="rr-gradient-text-soft"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isHi ? 'PWA शॉर्टकट और HTML पैकेज डाउनलोड' : 'PWA shortcuts and HTML bundles downloaded offline'}
          </p>
        </div>

        {/* WebGL Model View Counts KPI */}
        <div className="rounded-xl border border-white/12 bg-[#0e1018]/90 p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/15 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Eye className="w-4 h-4 text-purple-400" aria-hidden="true" />
              <span>{isHi ? 'कुल WebGL 3D मॉडल व्यू' : 'Total WebGL Model View Counts'}</span>
            </div>
            <span className="text-xs font-mono font-bold text-purple-300 px-2 py-0.5 rounded bg-purple-500/15 border border-purple-400/30">
              <AnimatedCounter value={Object.keys(modelViews).length} durationMs={520} />{' '}
              {isHi ? 'मॉडल' : 'Models'}
            </span>
          </div>
          <div
            data-testid="analytics-total-model-views"
            className="mt-3 font-display text-2xl sm:text-3xl font-bold tabular-nums"
          >
            <AnimatedCounter
              value={totalModelViewsCount}
              durationMs={600}
              className="rr-gradient-text-soft"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isHi ? '3D स्टूडियो और स्मूथनेस चेक में इंटरैक्शन' : 'Spatial interactions in 3D studio & smoothness check'}
          </p>
        </div>
      </div>

      {/* Recharts BarChart: Download Growth Over Time (7-Day Trend) */}
      <div
        data-testid="analytics-download-growth-chart"
        className="mt-4 rounded-xl border border-white/12 bg-[#0e1018]/90 p-3.5 sm:p-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <h3 className="text-xs sm:text-sm font-bold rr-gradient-text-soft tracking-tight">
              {isHi ? 'समय के साथ डाउनलोड ग्रोथ (7 दिन)' : 'Download Growth Over Time (7 Days)'}
            </h3>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-300 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" />
              {isHi ? 'दैनिक' : 'Daily'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#C084FC]" />
              {isHi ? 'संचयी कुल' : 'Cumulative'}
            </span>
          </div>
        </div>

        <div className="w-full h-[210px] sm:h-[230px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={growthSeries}
              margin={{ top: 8, right: 8, left: -20, bottom: 2 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.08)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                allowDecimals={false}
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                content={<DownloadGrowthCustomTooltip lang={lang} />}
                cursor={{ fill: 'rgba(56, 189, 248, 0.08)' }}
              />
              <Bar
                dataKey="downloads"
                name={isHi ? 'दैनिक डाउनलोड' : 'Daily Downloads'}
                fill="#38BDF8"
                radius={[5, 5, 0, 0]}
                isAnimationActive={!prefersReducedMotion}
              />
              <Bar
                dataKey="cumulative"
                name={isHi ? 'संचयी कुल' : 'Cumulative Total'}
                fill="#C084FC"
                radius={[5, 5, 0, 0]}
                isAnimationActive={!prefersReducedMotion}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Breakdowns */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Offline Downloads Breakdown */}
        <div className="rounded-xl border border-white/12 bg-[#0e1018]/70 p-3.5">
          <h3 className="text-xs font-bold rr-gradient-text-soft uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span>{isHi ? 'ऐप डाउनलोड विवरण' : 'App Download Breakdown'}</span>
          </h3>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {VERIFIED_LIVE_APPS.map((app) => {
              const count = downloads[app.id] || 0;
              const pct = totalDownloadsCount > 0 ? Math.round((count / totalDownloadsCount) * 100) : 0;
              return (
                <div
                  key={app.id}
                  data-testid={`analytics-app-row-${app.id}`}
                  className="flex items-center justify-between gap-3 text-xs bg-black/80 p-2 rounded-lg border border-white/10"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] text-slate-400">{app.id}</span>
                    <span className="font-medium text-slate-100 truncate">
                      {isHi ? app.nameHi : app.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden hidden sm:block">
                      <div
                        className="h-full bg-gradient-to-r from-[#38BDF8] to-[#34D399] rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${Math.max(pct, count > 0 ? 8 : 0)}%` }}
                      />
                    </div>
                    <span className="font-mono font-bold text-sky-300 tabular-nums">
                      <AnimatedCounter value={count} durationMs={520} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* WebGL Model Views Breakdown */}
        <div className="rounded-xl border border-white/12 bg-[#0e1018]/70 p-3.5">
          <h3 className="text-xs font-bold rr-gradient-text-soft uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span>{isHi ? '3D मॉडल व्यू विवरण' : '3D Model View Breakdown'}</span>
          </h3>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {STUDIO_MODELS.map((model) => {
              const count = modelViews[model.id] || 0;
              const pct = totalModelViewsCount > 0 ? Math.round((count / totalModelViewsCount) * 100) : 0;
              return (
                <div
                  key={model.id}
                  data-testid={`analytics-model-row-${model.id}`}
                  className="flex items-center justify-between gap-3 text-xs bg-black/80 p-2 rounded-lg border border-white/10"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] text-sky-400">{model.id}</span>
                    <span className="font-medium text-slate-100 truncate">{model.name}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden hidden sm:block">
                      <div
                        className="h-full bg-gradient-to-r from-[#C084FC] to-[#38BDF8] rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${Math.max(pct, count > 0 ? 8 : 0)}%` }}
                      />
                    </div>
                    <span className="font-mono font-bold text-purple-300 tabular-nums">
                      <AnimatedCounter value={count} durationMs={520} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
