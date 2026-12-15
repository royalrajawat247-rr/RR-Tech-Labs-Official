import test from 'node:test';
import assert from 'node:assert/strict';
import { getHeroSculptureSlides, HERO_SCULPTURES } from '../data/heroSculptures';

test('HERO_SCULPTURES exposes 5 unique bilingual 3D WebGL sculptures', () => {
  assert.equal(HERO_SCULPTURES.length, 5);
  const ids = new Set(HERO_SCULPTURES.map((s) => s.id));
  assert.equal(ids.size, 5);
  assert.equal(HERO_SCULPTURES[0].id, 'crown-gyro');
});

test('getHeroSculptureSlides returns localized metadata for en and hi', () => {
  const en = getHeroSculptureSlides('en');
  const hi = getHeroSculptureSlides('hi');
  assert.equal(en.length, 5);
  assert.equal(hi.length, 5);
  assert.match(en[0].title, /RR Crown Gyro Core/);
  assert.match(hi[0].title, /RR क्राउन/);
});
