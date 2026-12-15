import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextVisualTheme, parseVisualTheme, VISUAL_THEMES } from './theme';

test('getNextVisualTheme silently cycles Daylight -> Cosmic -> Leaves -> Daylight', () => {
  assert.equal(getNextVisualTheme('light'), 'amoled');
  assert.equal(getNextVisualTheme('amoled'), 'royal-gold');
  assert.equal(getNextVisualTheme('royal-gold'), 'light');
});

test('parseVisualTheme resolves canonical and alias values with light fallback', () => {
  assert.equal(parseVisualTheme('amoled'), 'amoled');
  assert.equal(parseVisualTheme('cosmic'), 'amoled');
  assert.equal(parseVisualTheme('royal-gold'), 'royal-gold');
  assert.equal(parseVisualTheme('leaves'), 'royal-gold');
  assert.equal(parseVisualTheme('invalid'), 'light');
  assert.equal(parseVisualTheme(null), 'light');
});

test('VISUAL_THEMES defines accurate backdrop modes, dark flags, and distinct accents', () => {
  assert.equal(VISUAL_THEMES.light.backdropMode, 'daylight');
  assert.equal(VISUAL_THEMES.light.isDark, false);

  assert.equal(VISUAL_THEMES.amoled.backdropMode, 'cosmic');
  assert.equal(VISUAL_THEMES.amoled.isDark, true);

  assert.equal(VISUAL_THEMES['royal-gold'].backdropMode, 'leaves');
  assert.equal(VISUAL_THEMES['royal-gold'].isDark, true);
  assert.equal(VISUAL_THEMES['royal-gold'].stageBgHex, '#02120c');

  assert.notEqual(
    VISUAL_THEMES.light.accentHex,
    VISUAL_THEMES.amoled.accentHex
  );
  assert.notEqual(
    VISUAL_THEMES.amoled.accentHex,
    VISUAL_THEMES['royal-gold'].accentHex
  );
});
