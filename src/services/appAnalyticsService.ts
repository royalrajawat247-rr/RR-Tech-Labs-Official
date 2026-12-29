import {
  createDefaultAnalyticsMap,
  FLAGSHIP_APP_IDS,
  isValidFlagshipAppId,
  type AppAnalyticsMap,
  type AppMetricField,
} from '../utils/appAnalytics';
import type { AppAnchorId } from '../utils/router';
import {
  DOWNLOAD_GROWTH_STORAGE_KEY,
  parseDownloadGrowthEvents,
  type DownloadGrowthEvent,
} from '../utils/clientAnalyticsGrowth';

const STORAGE_KEY_ANALYTICS = 'rr-client-analytics-v2';
const STORAGE_KEY_MODEL_VIEWS = 'rr-model-views-v1';
const STORAGE_KEY_OFFLINE_DOWNLOADS = 'rr-offline-downloads-v1';

export function getStoredAnalyticsMap(): AppAnalyticsMap {
  if (typeof window === 'undefined') return createDefaultAnalyticsMap();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_ANALYTICS);
    if (raw) {
      const parsed = JSON.parse(raw);
      const next = createDefaultAnalyticsMap();
      for (const id of FLAGSHIP_APP_IDS) {
        if (parsed[id]) {
          next[id] = {
            appId: id,
            downloads: Number(parsed[id].downloads) || 0,
            views: Number(parsed[id].views) || 0,
            shares: Number(parsed[id].shares) || 0,
            slideInteractions: Number(parsed[id].slideInteractions) || 0,
            updatedAtMs: Number(parsed[id].updatedAtMs) || Date.now(),
          };
        }
      }
      return next;
    }
  } catch {
    // fallback
  }
  return createDefaultAnalyticsMap();
}

export function saveStoredAnalyticsMap(map: AppAnalyticsMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent('rr-analytics-updated', { detail: map }));
  } catch {
    // ignore
  }
}

export function subscribeAllAppMetrics(
  onData: (metrics: AppAnalyticsMap) => void,
  _onError?: (error: Error) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  onData(getStoredAnalyticsMap());

  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY_ANALYTICS) {
      onData(getStoredAnalyticsMap());
    }
  };

  const handleCustom = () => {
    onData(getStoredAnalyticsMap());
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener('rr-analytics-updated', handleCustom as EventListener);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener('rr-analytics-updated', handleCustom as EventListener);
  };
}

export async function trackAppMetric(
  appId: AppAnchorId,
  field: AppMetricField
): Promise<void> {
  if (!isValidFlagshipAppId(appId)) return;
  const map = getStoredAnalyticsMap();
  const current = map[appId] ?? {
    appId,
    downloads: 0,
    views: 0,
    shares: 0,
    slideInteractions: 0,
    updatedAtMs: null,
  };

  current[field] = (current[field] || 0) + 1;
  current.updatedAtMs = Date.now();
  map[appId] = current;
  saveStoredAnalyticsMap(map);
}

export function trackSessionAppViews(appIds: readonly AppAnchorId[] = FLAGSHIP_APP_IDS): void {
  if (typeof window === 'undefined') return;
  const viewedKey = 'rr-analytics-viewed-session-v1';
  let viewedSet = new Set<string>();
  try {
    const raw = window.sessionStorage.getItem(viewedKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) viewedSet = new Set(parsed);
    }
  } catch {
    viewedSet = new Set();
  }

  const pending: AppAnchorId[] = [];
  for (const id of appIds) {
    if (isValidFlagshipAppId(id) && !viewedSet.has(id)) {
      viewedSet.add(id);
      pending.push(id);
    }
  }

  if (pending.length === 0) return;

  try {
    window.sessionStorage.setItem(viewedKey, JSON.stringify(Array.from(viewedSet)));
  } catch {}

  for (const id of pending) {
    void trackAppMetric(id, 'views');
  }
}

export function getDownloadGrowthEvents(): DownloadGrowthEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    return parseDownloadGrowthEvents(window.localStorage.getItem(DOWNLOAD_GROWTH_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function getOfflineDownloadCounts(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_OFFLINE_DOWNLOADS);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

export function trackOfflineDownload(appId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const counts = getOfflineDownloadCounts();
    counts[appId] = (counts[appId] || 0) + 1;
    window.localStorage.setItem(STORAGE_KEY_OFFLINE_DOWNLOADS, JSON.stringify(counts));

    const events = getDownloadGrowthEvents();
    events.push({ appId, timestampMs: Date.now() });
    window.localStorage.setItem(DOWNLOAD_GROWTH_STORAGE_KEY, JSON.stringify(events.slice(-250)));

    window.dispatchEvent(new CustomEvent('rr-downloads-updated', { detail: counts }));
    if (isValidFlagshipAppId(appId as AppAnchorId)) {
      void trackAppMetric(appId as AppAnchorId, 'downloads');
    }
  } catch {}
}

export function getWebGLModelViewCounts(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_MODEL_VIEWS);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

export function trackWebGLModelView(modelId: string): void {
  if (typeof window === 'undefined' || !modelId) return;
  try {
    const views = getWebGLModelViewCounts();
    views[modelId] = (views[modelId] || 0) + 1;
    window.localStorage.setItem(STORAGE_KEY_MODEL_VIEWS, JSON.stringify(views));
    window.dispatchEvent(new CustomEvent('rr-modelviews-updated', { detail: views }));
  } catch {}
}
