import {
  collection,
  doc,
  getDoc,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  buildInitialMetricCreatePayload,
  createDefaultAnalyticsMap,
  FLAGSHIP_APP_IDS,
  isValidFlagshipAppId,
  normalizeAppMetricDoc,
  type AppAnalyticsMap,
  type AppMetricField,
} from '../utils/appAnalytics';
import type { AppAnchorId } from '../utils/router';

const APP_METRICS_COLLECTION = 'appMetrics';
const SESSION_VIEWS_STORAGE_KEY = 'rr-analytics-viewed-v1';

export function subscribeAllAppMetrics(
  onData: (metrics: AppAnalyticsMap) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const metricsQuery = query(collection(db, APP_METRICS_COLLECTION), limit(10));

  return onSnapshot(
    metricsQuery,
    (snapshot) => {
      const next = createDefaultAnalyticsMap();
      for (const docSnap of snapshot.docs) {
        const normalized = normalizeAppMetricDoc(docSnap.id, docSnap.data());
        if (normalized) {
          next[normalized.appId] = normalized;
        }
      }
      onData(next);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, APP_METRICS_COLLECTION);
      } catch (wrappedError) {
        if (onError && wrappedError instanceof Error) {
          onError(wrappedError);
        }
      }
    }
  );
}

export async function trackAppMetric(
  appId: AppAnchorId,
  field: AppMetricField
): Promise<void> {
  if (!isValidFlagshipAppId(appId)) return;

  const docPath = `${APP_METRICS_COLLECTION}/${appId}`;
  const docRef = doc(db, APP_METRICS_COLLECTION, appId);

  try {
    const snap = await getDoc(docRef);
    if (!snap.exists()) {
      const seedPayload = buildInitialMetricCreatePayload(appId, field);
      await setDoc(docRef, {
        ...seedPayload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        [field]: increment(1),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error: unknown) {
    try {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    } catch {
      return;
    }
  }
}

export function trackSessionAppViews(appIds: readonly AppAnchorId[] = FLAGSHIP_APP_IDS): void {
  if (typeof window === 'undefined') return;

  let viewedSet = new Set<string>();
  try {
    const raw = window.sessionStorage.getItem(SESSION_VIEWS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        viewedSet = new Set(parsed.filter((item): item is string => typeof item === 'string'));
      }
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
    window.sessionStorage.setItem(
      SESSION_VIEWS_STORAGE_KEY,
      JSON.stringify(Array.from(viewedSet))
    );
  } catch {
    // Ignore storage quota errors in restricted frames
  }

  for (const id of pending) {
    void trackAppMetric(id, 'views');
  }
}
