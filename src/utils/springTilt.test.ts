import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTiltTarget,
  createTiltSpringState,
  DEFAULT_TILT_CONFIG,
  REST_TILT_VECTOR,
  stepSpringTilt,
} from './springTilt';

test('computeTiltTarget tilts smoothly toward pointer corners and clamps bounds', () => {
  const rect = { left: 100, top: 200, width: 200, height: 100 };

  const center = computeTiltTarget(200, 250, rect);
  assert.equal(center.rx, 0);
  assert.equal(center.ry, 0);
  assert.equal(center.tz, DEFAULT_TILT_CONFIG.hoverLiftPx);
  assert.equal(center.gx, 50);
  assert.equal(center.gy, 50);

  const topLeft = computeTiltTarget(100, 200, rect);
  assert.equal(topLeft.rx, DEFAULT_TILT_CONFIG.maxRotateDeg);
  assert.equal(topLeft.ry, -DEFAULT_TILT_CONFIG.maxRotateDeg);
  assert.equal(topLeft.gx, 0);
  assert.equal(topLeft.gy, 0);

  const outOfBounds = computeTiltTarget(9999, -9999, rect);
  assert.equal(outOfBounds.rx, DEFAULT_TILT_CONFIG.maxRotateDeg);
  assert.equal(outOfBounds.ry, DEFAULT_TILT_CONFIG.maxRotateDeg);
  assert.equal(outOfBounds.gx, 100);
  assert.equal(outOfBounds.gy, 0);
});

test('stepSpringTilt converges cleanly to target and then back to rest', () => {
  const state = createTiltSpringState();
  state.target = { rx: 6, ry: -5, tz: 5, gx: 20, gy: 15 };

  let settled = false;
  for (let i = 0; i < 120; i += 1) {
    settled = stepSpringTilt(state, 1 / 60);
    if (settled) break;
  }

  assert.equal(settled, true);
  assert.deepEqual(state.current, state.target);

  state.target = { ...REST_TILT_VECTOR };
  let returned = false;
  for (let i = 0; i < 120; i += 1) {
    returned = stepSpringTilt(state, 1 / 60);
    if (returned) break;
  }

  assert.equal(returned, true);
  assert.deepEqual(state.current, REST_TILT_VECTOR);
});

test('stepSpringTilt clamps huge delta times to prevent numerical blow-up', () => {
  const state = createTiltSpringState();
  state.target = { rx: 7, ry: 7, tz: 5, gx: 90, gy: 10 };

  stepSpringTilt(state, 5.0);
  assert.ok(Number.isFinite(state.current.rx));
  assert.ok(Math.abs(state.current.rx) < 15);
  assert.ok(Math.abs(state.current.ry) < 15);
});

test('computeSpecularMetrics computes dynamic reflection angle and shadow offset', async () => {
  const { computeSpecularMetrics } = await import('./springTilt');
  const rest = computeSpecularMetrics(REST_TILT_VECTOR);
  assert.equal(rest.intensity, 0);
  assert.equal(rest.sheenX, 50);
  assert.equal(rest.sheenY, 50);
  assert.equal(rest.shadowX, 0);

  const tilted = computeSpecularMetrics({
    rx: -DEFAULT_TILT_CONFIG.maxRotateDeg,
    ry: DEFAULT_TILT_CONFIG.maxRotateDeg,
    tz: DEFAULT_TILT_CONFIG.hoverLiftPx,
    gx: 92,
    gy: 88,
  });
  assert.equal(tilted.intensity, 1);
  assert.ok(tilted.sheenX < 15);
  assert.ok(tilted.sheenY < 20);
  assert.ok(tilted.shadowX < 0);
  assert.ok(tilted.sheenAngleDeg !== rest.sheenAngleDeg);
});

