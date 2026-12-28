import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Download,
  Eye,
  Layers,
  Share2,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { OFFICIAL_APPS } from '../data/catalog';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import {
  computeAnalyticsSummary,
  getRecordTotalUsage,
  sortAppIdsByMetric,
  type AnalyticsSortKey,
  type AnalyticsStatusFilter,
  type AppAnalyticsMap,
} from '../utils/appAnalytics';
import type { AppAnchorId } from '../utils/router';
import { AnimatedCounter } from './AnimatedCounter';
import { AppAnalyticsCharts } from './AppAnalyticsCharts';

interface AppAnalyticsBoardProps {
  metrics: AppAnalyticsMap;
  copy: SiteDictionary;
  lang: LanguageCode;
  isLoading: boolean;
  isOfflineFallback?: boolean;
  onSelectApp?: (appId: AppAnchorId) => void;
}

export function AppAnalyticsBoard({
  metrics,
  copy,
  lang,
  isLoading,
  isOfflineFallback = false,
  onSelectApp,
}: AppAnalyticsBoardProps) {
  const [statusFilter, setStatusFilter] = useState<AnalyticsStatusFilter>('all');
  const [sortBy, setSortBy] = useState<AnalyticsSortKey>('catalog');

  const summary = computeAnalyticsSummary(metrics);
  const t = copy.apps.analytics;

  const liveCount = OFFICIAL_APPS.filter((a) => !a.comingSoon).length;
  const upcomingCount = OFFICIAL_APPS.length - liveCount;
  const topAppName = copy.apps.items[summary.topAppId].name;

  const displayedApps = sortAppIdsByMetric(
    OFFICIAL_APPS,
    metrics,
    statusFilter,
    sortBy
  );

  const handleCardJump = (appId: AppAnchorId) => {
    onSelectApp?.(appId);
    const el = document.getElementById(appId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      aria-label={t.heading}
      data-testid="app-analytics-board"
      className="mt-5 rounded-2xl border border-[var(--border-hairline)] theme-surface p-3.5 sm:p-5"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-[var(--border-hairline)]">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent-ink)] shrink-0">
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] tracking-tight">
                {t.heading}
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 text-[10.5px] font-semibold ${
                  isOfflineFallback
                    ? 'text-amber-500'
                    : isLoading
                    ? 'text-[var(--ink-muted)]'
                    : 'text-emerald-500'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isOfflineFallback
                      ? 'bg-amber-500'
                      : isLoading
                      ? 'bg-[var(--ink-muted)] animate-pulse'
                      : 'bg-emerald-500 animate-pulse'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {isOfflineFallback
                    ? t.offlineLabel
                    : isLoading
                    ? t.syncingLabel
                    : t.liveLabel}
                </span>
              </span>
            </div>
            <p className="text-[11px] text-[var(--ink-muted)] mt-0.5 leading-snug">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Most Active Summary Callout */}
        <div className="flex items-center gap-2 text-[11px] text-[var(--ink-muted)] bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)] rounded-lg px-2.5 py-1.5 self-start sm:self-auto shrink-0">
          <TrendingUp className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0" aria-hidden="true" />
          <span className="font-medium">{t.topAppLabel}:</span>
          <span
            data-testid="analytics-top-app"
            className="font-semibold text-[var(--ink-primary)] truncate max-w-[140px]"
          >
            {summary.totalEngagement > 0 ? topAppName : '—'}
          </span>
        </div>
      </div>

      {/* Aggregate KPI Strip */}
      <div className="mt-3.5 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Download className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0" aria-hidden="true" />
            <span className="truncate">{t.totalDownloads}</span>
          </div>
          <div
            data-testid="analytics-total-downloads"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            <AnimatedCounter value={summary.totalDownloads} />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Eye className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.totalViews}</span>
          </div>
          <div
            data-testid="analytics-total-views"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            <AnimatedCounter value={summary.totalViews} />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Layers className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.totalUsage}</span>
          </div>
          <div
            data-testid="analytics-total-usage"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            <AnimatedCounter value={summary.totalEngagement} />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Share2 className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.totalShares}</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <span
              data-testid="analytics-total-shares"
              className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
            >
              <AnimatedCounter value={summary.totalShares} />
            </span>
            <span className="text-[10.5px] font-mono text-[var(--ink-muted)] tabular-nums whitespace-nowrap">
              {t.slidesShort}: <AnimatedCounter value={summary.totalSlideInteractions} durationMs={480} />
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Recharts Deployment Charts */}
      <AppAnalyticsCharts metrics={metrics} copy={copy} lang={lang} />

      {/* Controls Bar: Breakdown Title, Status Filter, Sort Toggle */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-muted)]">
          <Activity className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>{t.catalogBreakdown}</span>
          <span className="font-mono text-[10.5px] tabular-nums">
            ({liveCount} {t.statusLive} · {upcomingCount} {t.statusSoon})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div
            role="group"
            aria-label="Filter telemetry by app status"
            className="inline-flex items-center p-0.5 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)]"
          >
            {(
              [
                { id: 'all', label: `${t.filterAll} (${OFFICIAL_APPS.length})` },
                { id: 'live', label: `${t.filterLive} (${liveCount})` },
                { id: 'upcoming', label: `${t.filterUpcoming} (${upcomingCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`analytics-filter-${opt.id}`}
                onClick={() => setStatusFilter(opt.id)}
                aria-pressed={statusFilter === opt.id}
                className={`px-2 py-1 text-[10.5px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  statusFilter === opt.id
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sort Mode */}
          <div
            role="group"
            aria-label="Sort telemetry cards"
            className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)]"
          >
            <SlidersHorizontal
              className="w-3 h-3 text-[var(--ink-muted)] ml-1.5 shrink-0"
              aria-hidden="true"
            />
            {(
              [
                { id: 'catalog', label: t.sortCatalog },
                { id: 'downloads', label: t.sortDownloads },
                { id: 'engagement', label: t.sortEngagement },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`analytics-sort-${opt.id}`}
                onClick={() => setSortBy(opt.id)}
                aria-pressed={sortBy === opt.id}
                className={`px-2 py-1 text-[10.5px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sortBy === opt.id
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Per-App Real-Time Breakdown across all 8 Apps */}
      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {displayedApps.map((app) => {
          const rec = metrics[app.id];
          const localized = copy.apps.items[app.id];
          const totalUsage = getRecordTotalUsage(rec);
          const pct = summary.perAppSharesPct[app.id];

          return (
            <button
              key={app.id}
              type="button"
              data-testid={`analytics-row-${app.id}`}
              onClick={() => handleCardJump(app.id)}
              className="text-left rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]/75 hover:border-[var(--accent)]/60 hover:bg-[var(--bg-surface-muted)] transition-colors px-3 py-2.5 flex flex-col justify-between cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-semibold text-[var(--ink-muted)] tabular-nums shrink-0">
                      {localized.indexLabel}
                    </span>
                    <span className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] transition-colors truncate">
                      {localized.name}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[9.5px] font-semibold uppercase tracking-wide shrink-0 ${
                    app.comingSoon
                      ? 'text-[var(--accent-ink)]'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {app.comingSoon ? t.statusSoon : t.statusLive}
                </span>
              </div>

              {/* Share Progress Bar */}
              <div className="mt-2 flex items-center gap-2 w-full">
                <div className="flex-1 h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${Math.max(pct, totalUsage > 0 ? 4 : 0)}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono font-semibold text-[var(--accent-ink)] tabular-nums shrink-0 w-7 text-right">
                  <AnimatedCounter value={pct} durationMs={480} formatter={(v) => `${v}%`} />
                </span>
              </div>

              {/* Compact 4-Metric Grid */}
              <div className="mt-2 grid grid-cols-4 gap-1 w-full text-[10px] text-[var(--ink-muted)] tabular-nums">
                <div className="min-w-0">
                  <div className="truncate">{t.downloadsShort}</div>
                  <div className="font-mono font-semibold text-[11px] text-[var(--ink-primary)]">
                    <AnimatedCounter value={rec.downloads} durationMs={520} />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="truncate">{t.viewsShort}</div>
                  <div className="font-mono font-semibold text-[11px] text-[var(--ink-primary)]">
                    <AnimatedCounter value={rec.views} durationMs={520} />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="truncate">{t.sharesShort}</div>
                  <div className="font-mono font-semibold text-[11px] text-[var(--ink-primary)]">
                    <AnimatedCounter value={rec.shares} durationMs={520} />
                  </div>
                </div>
                <div className="min-w-0 text-right">
                  <div className="truncate">{t.slidesShort}</div>
                  <div className="font-mono font-semibold text-[11px] text-[var(--ink-primary)]">
                    <AnimatedCounter value={rec.slideInteractions} durationMs={520} />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
