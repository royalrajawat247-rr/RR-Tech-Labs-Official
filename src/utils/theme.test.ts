import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextVisualTheme, parseVisualTheme, VISUAL_THEMES } from './theme';

test('getNextVisualTheme cycles between amoled and royal-gold', () => {
  assert.equal(getNextVisualTheme('amoled'), 'royal-gold');
  assert.equal(getNextVisualTheme('royal-gold'), 'amoled');
});

test('parseVisualTheme resolves canonical and alias values with amoled fallback', () => {
  assert.equal(parseVisualTheme('amoled'), 'amoled');
  assert.equal(parseVisualTheme('royal-gold'), 'royal-gold');
  assert.equal(parseVisualTheme('leaves'), 'royal-gold');
  assert.equal(parseVisualTheme('invalid'), 'amoled');
  assert.equal(parseVisualTheme(null), 'amoled');
});

test('VISUAL_THEMES defines accurate backdrop modes, dark flags, and distinct accents', () => {
  assert.equal(VISUAL_THEMES.amoled.backdropMode, 'cosmic');
  assert.equal(VISUAL_THEMES.amoled.isDark, true);

  assert.equal(VISUAL_THEMES['royal-gold'].backdropMode, 'leaves');
  assert.equal(VISUAL_THEMES['royal-gold'].isDark, true);
  assert.equal(VISUAL_THEMES['royal-gold'].stageBgHex, '#02120c');

  assert.notEqual(
    VISUAL_THEMES.amoled.accentHex,
    VISUAL_THEMES['royal-gold'].accentHex
  );
});
