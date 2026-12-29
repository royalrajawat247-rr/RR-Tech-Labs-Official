import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDownloadGrowthSeries,
  formatFullDateLabel,
  formatUtcDateKey,
  parseDownloadGrowthEvents,
} from './clientAnalyticsGrowth';

test('parseDownloadGrowthEvents sanitizes malformed JSON and retains valid timestamps', () => {
  assert.deepEqual(parseDownloadGrowthEvents(null), []);
  assert.deepEqual(parseDownloadGrowthEvents('not-json'), []);

  const valid = parseDownloadGrowthEvents(
    JSON.stringify([
      { appId: 'app1', timestampMs: 1700000000000 },
      { appId: 123, timestampMs: 'bad' },
      { appId: 'app2', timestampMs: -10 },
      { appId: 'app3', timestampMs: 1700086400000 },
    ])
  );
  assert.equal(valid.length, 2);
  assert.equal(valid[0].appId, 'app1');
  assert.equal(valid[1].appId, 'app3');
});

test('formatFullDateLabel formats human-readable calendar dates in EN and HI', () => {
  const ts = Date.UTC(2026, 11, 28, 12, 0, 0);
  assert.equal(formatFullDateLabel(ts, 'en'), 'December 28, 2026');
  assert.equal(formatFullDateLabel(ts, 'hi'), '28 दिसंबर 2026');
});

test('buildDownloadGrowthSeries buckets 7 days cleanly and accumulates totals', () => {
  const dayMs = 24 * 60 * 60 * 1000;
  const nowMs = Date.UTC(2026, 11, 28, 12, 0, 0);

  const events = [
    { appId: 'app1', timestampMs: nowMs - 8 * dayMs }, // prior to 7-day window
    { appId: 'app2', timestampMs: nowMs - 2 * dayMs },
    { appId: 'app3', timestampMs: nowMs - 2 * dayMs },
    { appId: 'app1', timestampMs: nowMs },
  ];

  const series = buildDownloadGrowthSeries(events, 5, 'en', nowMs, 7);
  assert.equal(series.length, 7);
  assert.equal(series[0].dateKey, formatUtcDateKey(nowMs - 6 * dayMs));
  assert.equal(series[4].downloads, 2);
  assert.equal(series[6].fullDate, 'December 28, 2026');
  // totalDownloads=5 while logged events=4 -> +1 reconciled into today's bar (now total today=2)
  assert.equal(series[6].downloads, 2);
  assert.equal(series[6].cumulative, 5);
});
