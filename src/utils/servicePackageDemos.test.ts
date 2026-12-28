import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLIENT_TESTIMONIALS,
  cycleSlideIndex,
  PACKAGE_SLIDES,
} from './servicePackageDemos';

test('PACKAGE_SLIDES provides 5 genuinely distinct studio scenes for each of the 3 packages', () => {
  const pkgIds = ['digital-card', 'catalog-webapp', 'custom-portfolio'] as const;
  for (const id of pkgIds) {
    const slides = PACKAGE_SLIDES[id];
    assert.equal(slides.length, 5);
    const uniqueTitles = new Set(slides.map((s) => s.titleEn));
    assert.equal(uniqueTitles.size, 5);
    for (const slide of slides) {
      assert.ok(slide.captionEn.length > 0 && slide.captionHi.length > 0);
    }
  }
});

test('cycleSlideIndex wraps cleanly between 0 and total - 1 in both directions', () => {
  assert.equal(cycleSlideIndex(0, 1, 5), 1);
  assert.equal(cycleSlideIndex(4, 1, 5), 0);
  assert.equal(cycleSlideIndex(0, -1, 5), 4);
  assert.equal(cycleSlideIndex(3, -1, 5), 2);
});

test('CLIENT_TESTIMONIALS contains realistic bilingual feedback covering all 3 packages', () => {
  assert.ok(CLIENT_TESTIMONIALS.length >= 4);
  const packagesCovered = new Set(CLIENT_TESTIMONIALS.map((t) => t.packageTag));
  assert.ok(packagesCovered.has('Package 01'));
  assert.ok(packagesCovered.has('Package 02'));
  assert.ok(packagesCovered.has('Package 03'));
  for (const item of CLIENT_TESTIMONIALS) {
    assert.ok(item.quoteEn.length > 20 && item.quoteHi.length > 20);
  }
});
