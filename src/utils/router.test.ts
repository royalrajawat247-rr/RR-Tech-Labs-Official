import test from 'node:test';
import assert from 'node:assert/strict';
import { extractAppAnchor, formatRouteHash, parseHashRoute } from './router';

test('parseHashRoute resolves empty and valid page hashes', () => {
  assert.equal(parseHashRoute(''), 'home');
  assert.equal(parseHashRoute('#'), 'home');
  assert.equal(parseHashRoute('#home'), 'home');
  assert.equal(parseHashRoute('#apps'), 'apps');
  assert.equal(parseHashRoute('#3d-lab'), '3d-lab');
  assert.equal(parseHashRoute('#about'), 'about');
  assert.equal(parseHashRoute('#legal'), 'legal');
});

test('parseHashRoute maps product anchors to apps page and extracts anchor', () => {
  assert.equal(parseHashRoute('#app1'), 'apps');
  assert.equal(parseHashRoute('#app2'), 'apps');
  assert.equal(parseHashRoute('#app3'), 'apps');
  assert.equal(parseHashRoute('#app4'), 'apps');
  assert.equal(extractAppAnchor('#app2'), 'app2');
  assert.equal(extractAppAnchor('#app4'), 'app4');
  assert.equal(extractAppAnchor('#apps'), null);
});

test('parseHashRoute falls back to home for unknown hashes', () => {
  assert.equal(parseHashRoute('#nonexistent-section'), 'home');
  assert.equal(formatRouteHash('3d-lab'), '#3d-lab');
});
