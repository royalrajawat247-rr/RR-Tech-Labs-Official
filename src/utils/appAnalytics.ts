import type { AppAnchorId } from './router';

export type AppMetricField = 'downloads' | 'views' | 'shares' | 'slideInteractions';

export const FLAGSHIP_APP_IDS: readonly AppAnchorId[] = [
  'app1',
  'app2',
  'app3',
  'app4',
  'app5',
  'app6',
  'app7',
  'app8',
  'app9',
  'app10',
  'app11',
  'app12',
] as const;
export const APP_ID_PATTERN = /^app([1-9]|1[0-2])$/;

export interface AppAnalyticsRecord {
  appId: AppAnchorId;
  downloads: number;
  views: number;
  shares: number;
  slideInteractions: number;
  updatedAtMs: number | null;
}

export type AppAnalyticsMap = Record<AppAnchorId, AppAnalyticsRecord>;

export interface AppAnalyticsSummary {
  totalDownloads: number;
  totalViews: number;
  totalShares: number;
  totalSlideInteractions: number;
  totalEngagement: number;
  topAppId: AppAnchorId;
  perAppSharesPct: Record<AppAnchorId, number>;
}

export function isValidFlagshipAppId(value: string): value is AppAnchorId {
  return (
    typeof value === 'string' &&
    value.length >= 4 &&
    value.length <= 16 &&
    APP_ID_PATTERN.test(value)
  );
}

export function sanitizeMetricCount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.floor(value);
}

export function createEmptyAppMetric(appId: AppAnchorId): AppAnalyticsRecord {
  return {
    appId,
    downloads: 0,
    views: 0,
    shares: 0,
    slideInteractions: 0,
    updatedAtMs: null,
  };
}

export function createDefaultAnalyticsMap(): AppAnalyticsMap {
  return {
    app1: createEmptyAppMetric('app1'),
    app2: createEmptyAppMetric('app2'),
    app3: createEmptyAppMetric('app3'),
    app4: createEmptyAppMetric('app4'),
    app5: createEmptyAppMetric('app5'),
    app6: createEmptyAppMetric('app6'),
    app7: createEmptyAppMetric('app7'),
    app8: createEmptyAppMetric('app8'),
    app9: createEmptyAppMetric('app9'),
    app10: createEmptyAppMetric('app10'),
    app11: createEmptyAppMetric('app11'),
    app12: createEmptyAppMetric('app12'),
  };
}

export function buildInitialMetricCreatePayload(
  appId: AppAnchorId,
  initialField: AppMetricField
): {
  appId: AppAnchorId;
  downloads: number;
  views: number;
  shares: number;
  slideInteractions: number;
} {
  if (!isValidFlagshipAppId(appId)) {
    throw new Error(`Invalid flagship appId: ${String(appId)}`);
  }
  return {
    appId,
    downloads: initialField === 'downloads' ? 1 : 0,
    views: initialField === 'views' ? 1 : 0,
    shares: initialField === 'shares' ? 1 : 0,
    slideInteractions: initialField === 'slideInteractions' ? 1 : 0,
  };
}

export function normalizeAppMetricDoc(
  appId: string,
  raw: Record<string, unknown> | undefined
): AppAnalyticsRecord | null {
  if (!isValidFlagshipAppId(appId)) return null;
  if (!raw) return createEmptyAppMetric(appId);

  let updatedAtMs: number | null = null;
  const ts = raw.updatedAt as { toMillis?: () => number } | undefined;
  if (ts && typeof ts.toMillis === 'function') {
    updatedAtMs = ts.toMillis();
  }

  return {
    appId,
    downloads: sanitizeMetricCount(raw.downloads),
    views: sanitizeMetricCount(raw.views),
    shares: sanitizeMetricCount(raw.shares),
    slideInteractions: sanitizeMetricCount(raw.slideInteractions),
    updatedAtMs,
  };
}

export function getRecordTotalUsage(rec: AppAnalyticsRecord): number {
  return rec.downloads + rec.views + rec.shares + rec.slideInteractions;
}

export function computeAnalyticsSummary(map: AppAnalyticsMap): AppAnalyticsSummary {
  let totalDownloads = 0;
  let totalViews = 0;
  let totalShares = 0;
  let totalSlideInteractions = 0;
  let topAppId: AppAnchorId = 'app1';
  let topScore = -1;

  for (const id of FLAGSHIP_APP_IDS) {
    const rec = map[id];
    totalDownloads += rec.downloads;
    totalViews += rec.views;
    totalShares += rec.shares;
    totalSlideInteractions += rec.slideInteractions;

    const score = rec.downloads * 3 + rec.shares * 2 + rec.views + rec.slideInteractions;
    if (score > topScore) {
      topScore = score;
      topAppId = id;
    }
  }

  const totalEngagement =
    totalDownloads + totalViews + totalShares + totalSlideInteractions;

  const perAppSharesPct: Record<AppAnchorId, number> = {
    app1: 0,
    app2: 0,
    app3: 0,
    app4: 0,
    app5: 0,
    app6: 0,
    app7: 0,
    app8: 0,
    app9: 0,
    app10: 0,
    app11: 0,
    app12: 0,
  };

  for (const id of FLAGSHIP_APP_IDS) {
    const recUsage = getRecordTotalUsage(map[id]);
    perAppSharesPct[id] =
      totalEngagement > 0 ? Math.round((recUsage / totalEngagement) * 100) : 0;
  }

  return {
    totalDownloads,
    totalViews,
    totalShares,
    totalSlideInteractions,
    totalEngagement,
    topAppId,
    perAppSharesPct,
  };
}

export function formatMetricCount(value: number): string {
  const safe = sanitizeMetricCount(value);
  if (safe >= 1_000_000) {
    return `${(safe / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (safe >= 10_000) {
    return `${(safe / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return safe.toLocaleString('en-US');
}

export type AnalyticsSortKey = 'catalog' | 'downloads' | 'views' | 'engagement';
export type AnalyticsStatusFilter = 'all' | 'live' | 'upcoming';

export function applyOptimisticMetricIncrement(
  map: AppAnalyticsMap,
  appId: AppAnchorId,
  field: AppMetricField
): AppAnalyticsMap {
  if (!isValidFlagshipAppId(appId)) return map;
  const current = map[appId] ?? createEmptyAppMetric(appId);
  return {
    ...map,
    [appId]: {
      ...current,
      [field]: sanitizeMetricCount(current[field]) + 1,
      updatedAtMs: Date.now(),
    },
  };
}

export function sortAppIdsByMetric<T extends { id: AppAnchorId; comingSoon?: boolean }>(
  apps: readonly T[],
  metrics: AppAnalyticsMap,
  statusFilter: AnalyticsStatusFilter,
  sortBy: AnalyticsSortKey
): T[] {
  const filtered = apps.filter((app) => {
    if (statusFilter === 'live') return !app.comingSoon;
    if (statusFilter === 'upcoming') return Boolean(app.comingSoon);
    return true;
  });

  if (sortBy === 'catalog') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const recA = metrics[a.id];
    const recB = metrics[b.id];
    if (sortBy === 'downloads') {
      return recB.downloads - recA.downloads || getRecordTotalUsage(recB) - getRecordTotalUsage(recA);
    }
    if (sortBy === 'views') {
      return recB.views - recA.views || getRecordTotalUsage(recB) - getRecordTotalUsage(recA);
    }
    return getRecordTotalUsage(recB) - getRecordTotalUsage(recA);
  });
}

