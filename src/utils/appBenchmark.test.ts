import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BENCHMARK_METRICS_DATA,
  computeRrAverageStats,
  filterBenchmarkRows,
} from './appBenchmark';

test('BENCHMARK_METRICS_DATA defines all 4 RR Tech Labs apps plus 1 baseline competitor', () => {
  assert.equal(BENCHMARK_METRICS_DATA.length, 5);
  const rrApps = BENCHMARK_METRICS_DATA.filter((r) => !r.isBaseline);
  assert.equal(rrApps.length, 4);

  const baseline = BENCHMARK_METRICS_DATA.find((r) => r.isBaseline);
  assert.ok(baseline, 'Baseline competitor must exist');
  assert.ok(baseline.coldStartMs > 2000, 'Baseline cold start should exceed 2000ms');
  assert.ok(baseline.activeRamMb > 150, 'Baseline active RAM should exceed 150MB');
});

test('all RR Tech Labs apps exhibit zero network latency and zero telemetry trackers', () => {
  const rrApps = BENCHMARK_METRICS_DATA.filter((r) => !r.isBaseline);
  for (const app of rrApps) {
    assert.equal(app.networkLatencyMs, 0, `${app.name} must have 0ms network latency`);
    assert.equal(app.telemetryTrackers, 0, `${app.name} must have 0 telemetry trackers`);
    assert.ok(app.coldStartMs < 300, `${app.name} cold start must be under 300ms`);
    assert.ok(app.activeRamMb < 45, `${app.name} active RAM must be under 45MB`);
  }
});

test('computeRrAverageStats calculates significant speed and RAM advantages', () => {
  const stats = computeRrAverageStats(BENCHMARK_METRICS_DATA);
  assert.ok(stats.avgColdStartMs < 250);
  assert.ok(stats.avgActiveRamMb < 35);
  assert.ok(stats.speedAdvantageFactor >= 10, 'Expected >= 10x speed advantage');
  assert.ok(stats.ramSavedPercent >= 75, 'Expected >= 75% RAM savings');
});

test('filterBenchmarkRows returns data cleanly', () => {
  const rows = filterBenchmarkRows('all');
  assert.equal(rows.length, 5);
});
