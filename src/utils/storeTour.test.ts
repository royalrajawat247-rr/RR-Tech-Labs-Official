import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORE_TOUR_STEPS,
  clampTourStep,
  getNextTourStep,
  getPrevTourStep,
  shouldAutoShowTour,
} from './storeTour';

test('STORE_TOUR_STEPS contains exactly 5 guided steps covering all flagship apps', () => {
  assert.equal(STORE_TOUR_STEPS.length, 5);
  const stepNumbers = STORE_TOUR_STEPS.map((s) => s.stepNumber);
  assert.deepEqual(stepNumbers, [1, 2, 3, 4, 5]);

  assert.equal(STORE_TOUR_STEPS[0].id, 'welcome-offline');
  assert.equal(STORE_TOUR_STEPS[1].appAnchor, 'app1');
  assert.equal(STORE_TOUR_STEPS[2].appAnchor, 'app2');
  assert.equal(STORE_TOUR_STEPS[3].appAnchor, 'app3');
  assert.equal(STORE_TOUR_STEPS[4].appAnchor, 'app4');
});

test('every tour step provides non-empty bilingual titles, descriptions and bullets', () => {
  for (const step of STORE_TOUR_STEPS) {
    assert.ok(step.titleEn.length > 5);
    assert.ok(step.titleHi.length > 5);
    assert.ok(step.subtitleEn.length > 10);
    assert.ok(step.subtitleHi.length > 10);
    assert.ok(step.bulletsEn.length >= 3);
    assert.ok(step.bulletsHi.length >= 3);
    assert.ok(step.highlightEn.length > 5);
    assert.ok(step.highlightHi.length > 5);
  }
});

test('tour navigation progression clamps and advances cleanly', () => {
  assert.equal(getNextTourStep(1, 5), 2);
  assert.equal(getNextTourStep(4, 5), 5);
  assert.equal(getNextTourStep(5, 5), 5);

  assert.equal(getPrevTourStep(5), 4);
  assert.equal(getPrevTourStep(2), 1);
  assert.equal(getPrevTourStep(1), 1);

  assert.equal(clampTourStep(0, 5), 1);
  assert.equal(clampTourStep(3, 5), 3);
  assert.equal(clampTourStep(99, 5), 5);
  assert.equal(clampTourStep(Number.NaN, 5), 1);
});

test('shouldAutoShowTour resolves true only for uncompleted visitors', () => {
  assert.equal(shouldAutoShowTour(false), true);
  assert.equal(shouldAutoShowTour(true), false);
});
