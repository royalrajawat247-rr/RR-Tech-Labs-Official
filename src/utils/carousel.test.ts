import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  formatSlideCounter,
  nextSlideIndex,
  prevSlideIndex,
  resolveSwipeDirection,
} from './carousel';
import { APP_SLIDES } from '../data/appSlides';
import { CORPORATE_SLIDES } from '../data/corporateSlides';
import { HERO_HOLOGRAM_SLIDES, STUDIO_HOLOGRAM_RENDERS } from '../data/hologramRenders';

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

test('All 4 apps use 40 unique high-resolution Unsplash studio photographs with photo renderMode', () => {
  const allApps = Object.values(APP_SLIDES);
  assert.equal(allApps.length, 4);
  for (const list of allApps) {
    assert.equal(list.length, 10);
    for (const slide of list) {
      assert.equal(slide.renderMode, 'photo');
      assert.ok(slide.image, `Slide ${slide.id} must have image URL`);
      assert.ok(
        slide.image.startsWith('https://images.unsplash.com/photo-'),
        `Expected Unsplash URL, got ${slide.image}`
      );
    }
  }

  const allSlideUrls = allApps.flatMap((list) => list.map((s) => s.image ?? ''));
  assert.equal(allSlideUrls.length, 40);

  const uniqueUrls = new Set(allSlideUrls);
  assert.equal(uniqueUrls.size, 40, 'All 40 app slides must use unique photographic URLs');

  const blockedUrls = new Set([
    ...CORPORATE_SLIDES.map((s) => s.image),
    ...HERO_HOLOGRAM_SLIDES.map((s) => s.image),
    ...Object.values(STUDIO_HOLOGRAM_RENDERS).map((s) => s.image),
  ]);

  for (const url of allSlideUrls) {
    assert.equal(blockedUrls.has(url), false, `Overlapping About/3D Studio photo detected: ${url}`);
  }
});
