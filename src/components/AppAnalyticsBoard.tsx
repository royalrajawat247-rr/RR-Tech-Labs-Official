import { BarChart3, Download, Eye, Layers, Share2 } from 'lucide-react';
import { OFFICIAL_APPS } from '../data/catalog';
import type { SiteDictionary } from '../data/i18n';
import {
  computeAnalyticsSummary,
  formatMetricCount,
  getRecordTotalUsage,
  type AppAnalyticsMap,
} from '../utils/appAnalytics';

interface AppAnalyticsBoardProps {
  metrics: AppAnalyticsMap;
  copy: SiteDictionary;
  isLoading: boolean;
}

export function AppAnalyticsBoard({
  metrics,
  copy,
  isLoading,
}: AppAnalyticsBoardProps) {
  const summary = computeAnalyticsSummary(metrics);
  const t = copy.apps.analytics;

  return (
    <section
      aria-label={t.heading}
      data-testid="app-analytics-board"
      className="mt-6 rounded-2xl border border-[var(--border-hairline)] theme-surface p-4 sm:p-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-[var(--border-hairline)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent-ink)] shrink-0">
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
              {t.heading}
            </h2>
            <p className="text-[11px] text-[var(--ink-muted)]">{t.subtitle}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-500 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
          <span>{isLoading ? t.syncingLabel : t.liveLabel}</span>
        </span>
      </div>

      {/* Aggregate KPI Strip */}
      <div className="mt-3.5 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Download className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
            <span>{t.totalDownloads}</span>
          </div>
          <div
            data-testid="analytics-total-downloads"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            {formatMetricCount(summary.totalDownloads)}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Eye className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
            <span>{t.totalViews}</span>
          </div>
          <div
            data-testid="analytics-total-views"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            {formatMetricCount(summary.totalViews)}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Layers className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
            <span>{t.totalUsage}</span>
          </div>
          <div
            data-testid="analytics-total-usage"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            {formatMetricCount(summary.totalEngagement)}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-muted)]">
            <Share2 className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            <span>{t.totalShares}</span>
          </div>
          <div
            data-testid="analytics-total-shares"
            className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tabular-nums"
          >
            {formatMetricCount(summary.totalShares)}
          </div>
        </div>
      </div>

      {/* Per-App Real-Time Breakdown across all 4 Flagship Apps */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {OFFICIAL_APPS.map((app) => {
          const rec = metrics[app.id];
          const appName = copy.apps.items[app.id].name;
          const totalUsage = getRecordTotalUsage(rec);
          const pct = summary.perAppSharesPct[app.id];

          return (
            <div
              key={app.id}
              data-testid={`analytics-row-${app.id}`}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]/70 px-3 py-2.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--ink-primary)] truncate">
                  {appName}
                </span>
                <span className="text-[10.5px] font-mono font-semibold text-[var(--accent-ink)] tabular-nums shrink-0">
                  {pct}%
                </span>
              </div>

              <div className="mt-1.5 h-1.5 w-full rounded-full bg-[var(--border-hairline)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${Math.max(pct, totalUsage > 0 ? 4 : 0)}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--ink-muted)] tabular-nums">
                <span>
                  {t.downloadsShort}:{' '}
                  <strong className="text-[var(--ink-primary)] font-semibold">
                    {formatMetricCount(rec.downloads)}
                  </strong>
                </span>
                <span>
                  {t.usageShort}:{' '}
                  <strong className="text-[var(--ink-primary)] font-semibold">
                    {formatMetricCount(totalUsage)}
                  </strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
