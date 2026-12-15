import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampRotationSpeed,
  clampZoomScale,
  computeNormalizedModelTransform,
  computeOrbitZoomDistance,
  computeZoomMultiplier,
  computeZoomPositionOffset,
  LIGHTING_PRESETS,
  STUDIO_NEON_FILTERS,
} from './studioMath';

test('computeNormalizedModelTransform scales and centers arbitrary bounding boxes', () => {
  const result = computeNormalizedModelTransform(
    { x: 10, y: 5, z: 2 },
    { x: 4, y: -2, z: 1 },
    2.5
  );
  assert.equal(result.scale, 0.25);
  assert.deepEqual(result.offset, { x: -1, y: 0.5, z: -0.25 });
});

test('computeNormalizedModelTransform handles degenerate zero-size geometry safely', () => {
  const result = computeNormalizedModelTransform(
    { x: 0, y: 0, z: 0 },
    { x: 3, y: 3, z: 3 },
    2.6
  );
  assert.equal(result.scale, 1);
  assert.deepEqual(result.offset, { x: 0, y: 0, z: 0 });
});

test('clampRotationSpeed enforces [0, 3] bounds and handles NaN', () => {
  assert.equal(clampRotationSpeed(-1), 0);
  assert.equal(clampRotationSpeed(5), 3);
  assert.equal(clampRotationSpeed(1.25), 1.25);
  assert.equal(clampRotationSpeed(Number.NaN), 0.6);
});

test('clampZoomScale enforces [1, 2.5] bounds and handles NaN', () => {
  assert.equal(clampZoomScale(0.2), 1);
  assert.equal(clampZoomScale(4.5), 2.5);
  assert.equal(clampZoomScale(1.75), 1.75);
  assert.equal(clampZoomScale(Number.NaN), 1);
});

test('computeOrbitZoomDistance zooms in/out and clamps within [min, max]', () => {
  assert.equal(computeOrbitZoomDistance(5, 'in', 2, 11, 0.8), 4);
  assert.equal(computeOrbitZoomDistance(4, 'out', 2, 11, 0.8), 5);
  assert.equal(computeOrbitZoomDistance(2.1, 'in', 2, 11, 0.8), 2);
  assert.equal(computeOrbitZoomDistance(10.5, 'out', 2, 11, 0.8), 11);
  assert.equal(computeOrbitZoomDistance(Number.NaN, 'in', 2, 10, 0.8), 6);
});

test('computeZoomPositionOffset moves camera radially along target vector', () => {
  const zoomedIn = computeZoomPositionOffset(
    { x: 0, y: 0, z: 5 },
    { x: 0, y: 0, z: 0 },
    'in',
    2,
    10,
    0.8
  );
  assert.deepEqual(zoomedIn, { x: 0, y: 0, z: 4 });

  const zoomedOut = computeZoomPositionOffset(
    { x: 0, y: 1, z: 5 },
    { x: 0, y: 1, z: 1 },
    'out',
    2,
    10,
    0.8
  );
  assert.deepEqual(zoomedOut, { x: 0, y: 1, z: 6 });

  const degenerate = computeZoomPositionOffset(
    { x: 1, y: 2, z: 3 },
    { x: 1, y: 2, z: 3 },
    'in',
    2,
    10,
    0.8
  );
  assert.deepEqual(degenerate, { x: 1, y: 2, z: 9 });
});

test('computeZoomMultiplier calculates crisp display ratio and handles zero safely', () => {
  assert.equal(computeZoomMultiplier(5.2, 5.2), 1);
  assert.equal(computeZoomMultiplier(2.6, 5.2), 2);
  assert.equal(computeZoomMultiplier(10.4, 5.2), 0.5);
  assert.equal(computeZoomMultiplier(0, 5.2), 1);
});

test('LIGHTING_PRESETS and STUDIO_NEON_FILTERS provide calibrated presets', () => {
  assert.ok(LIGHTING_PRESETS.daylight);
  assert.ok(LIGHTING_PRESETS.obsidian);
  assert.ok(LIGHTING_PRESETS.atelier);
  assert.ok(LIGHTING_PRESETS.cobalt);
  assert.ok(STUDIO_NEON_FILTERS['studio-daylight']);
  assert.ok(STUDIO_NEON_FILTERS['neon-purple']);
  assert.ok(STUDIO_NEON_FILTERS['royal-gold']);
  assert.ok(STUDIO_NEON_FILTERS['cyber-cyan']);
});

