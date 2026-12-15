import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInitialMetricCreatePayload,
  computeAnalyticsSummary,
  createDefaultAnalyticsMap,
  formatMetricCount,
  isValidFlagshipAppId,
  normalizeAppMetricDoc,
} from './appAnalytics';

test('validates flagship appIds strictly matching app1-app4 pattern', () => {
  assert.equal(isValidFlagshipAppId('app1'), true);
  assert.equal(isValidFlagshipAppId('app4'), true);
  assert.equal(isValidFlagshipAppId('app5'), false);
  assert.equal(isValidFlagshipAppId('malicious_id'), false);
});

test('builds bounded initial metric payload conforming to blueprint schema', () => {
  const payload = buildInitialMetricCreatePayload('app2', 'downloads');
  assert.deepEqual(payload, {
    appId: 'app2',
    downloads: 1,
    views: 0,
    shares: 0,
    slideInteractions: 0,
  });
  assert.throws(() => buildInitialMetricCreatePayload('app9' as any, 'views'));
});

test('normalizes raw Firestore metric documents and sanitizes invalid counts', () => {
  const normalized = normalizeAppMetricDoc('app3', {
    appId: 'app3',
    downloads: 14,
    views: -5,
    shares: 'bad' as unknown as number,
    slideInteractions: 7.9,
  });

  assert.deepEqual(normalized, {
    appId: 'app3',
    downloads: 14,
    views: 0,
    shares: 0,
    slideInteractions: 7,
    updatedAtMs: null,
  });

  assert.equal(normalizeAppMetricDoc('invalid', {}), null);
});

test('computes cross-app analytics summary, percentages, and top performer', () => {
  const map = createDefaultAnalyticsMap();
  map.app1.downloads = 10;
  map.app1.views = 20;
  map.app2.downloads = 4;
  map.app2.shares = 6;
  map.app3.views = 10;

  const summary = computeAnalyticsSummary(map);
  assert.equal(summary.totalDownloads, 14);
  assert.equal(summary.totalViews, 30);
  assert.equal(summary.totalShares, 6);
  assert.equal(summary.totalEngagement, 50);
  assert.equal(summary.topAppId, 'app1');
  assert.equal(summary.perAppSharesPct.app1, 60);
  assert.equal(summary.perAppSharesPct.app2, 20);
  assert.equal(summary.perAppSharesPct.app3, 20);
  assert.equal(summary.perAppSharesPct.app4, 0);
});

test('formats metric numbers cleanly without overflow', () => {
  assert.equal(formatMetricCount(0), '0');
  assert.equal(formatMetricCount(1245), '1,245');
  assert.equal(formatMetricCount(14500), '14.5K');
  assert.equal(formatMetricCount(2100000), '2.1M');
});
