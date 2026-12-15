import test from 'node:test';
import assert from 'node:assert/strict';
import { computeTiltParallax, REST_TILT_PARALLAX } from './tiltParallax';

test('computeTiltParallax computes opposite depth offsets for bg and fg layers', () => {
  const result = computeTiltParallax(300, 100, {
    left: 100,
    top: 100,
    width: 200,
    height: 200,
  });
  assert.equal(result.active, true);
  assert.equal(result.ry, 4);
  assert.equal(result.rx, 4);
  assert.equal(result.bgX, -8);
  assert.equal(result.bgY, 8);
  assert.equal(result.fgX, 3.5);
  assert.equal(result.fgY, -3.5);
  assert.equal(result.glareX, 100);
  assert.equal(result.glareY, 0);
});

test('computeTiltParallax returns rest state for zero-sized bounding boxes', () => {
  const result = computeTiltParallax(50, 50, {
    left: 0,
    top: 0,
    width: 0,
    height: 100,
  });
  assert.deepEqual(result, REST_TILT_PARALLAX);
});

test('computeTiltParallax clamps out-of-bounds pointer coordinates cleanly', () => {
  const result = computeTiltParallax(-500, 9999, {
    left: 0,
    top: 0,
    width: 200,
    height: 200,
  });
  assert.equal(result.ry, -4);
  assert.equal(result.rx, -4);
  assert.equal(result.glareX, 0);
  assert.equal(result.glareY, 100);
});
