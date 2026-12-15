import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  formatSlideCounter,
  nextSlideIndex,
  prevSlideIndex,
  resolveSwipeDirection,
} from './carousel';

test('clamps slide index cleanly within bounds', () => {
  assert.equal(clampSlideIndex(-3, 10), 0);
  assert.equal(clampSlideIndex(4, 10), 4);
  assert.equal(clampSlideIndex(15, 10), 9);
  assert.equal(clampSlideIndex(Number.NaN, 10), 0);
});

test('cycles forward and backward cleanly across 10 slides', () => {
  assert.equal(nextSlideIndex(0, 10), 1);
  assert.equal(nextSlideIndex(9, 10), 0);
  assert.equal(prevSlideIndex(0, 10), 9);
  assert.equal(prevSlideIndex(5, 10), 4);
});

test('resolves horizontal swipe gestures past threshold', () => {
  assert.equal(resolveSwipeDirection(-52), 'next');
  assert.equal(resolveSwipeDirection(48), 'prev');
  assert.equal(resolveSwipeDirection(-12), 'none');
  assert.equal(resolveSwipeDirection(18), 'none');
});

test('formats 1-based counter display string', () => {
  assert.equal(formatSlideCounter(0, 10), '1 / 10');
  assert.equal(formatSlideCounter(9, 10), '10 / 10');
});
