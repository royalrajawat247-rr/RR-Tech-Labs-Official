import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampLightingIntensity,
  formatLightingMultiplier,
  getStudioEnvPreset,
  LIGHTING_INTENSITY_DEFAULT,
  LIGHTING_INTENSITY_MAX,
  LIGHTING_INTENSITY_MIN,
  STUDIO_ENV_PRESETS,
} from './studioLighting';

test('STUDIO_ENV_PRESETS defines 4 distinct real-time lighting environments', () => {
  assert.equal(STUDIO_ENV_PRESETS.length, 4);
  assert.deepEqual(
    STUDIO_ENV_PRESETS.map((p) => p.id),
    ['studio-daylight', 'obsidian-rim', 'warm-atelier', 'cobalt-lab']
  );
  assert.ok(STUDIO_ENV_PRESETS.every((p) => p.exposure > 0.5 && p.exposure < 1.5));
  assert.ok(STUDIO_ENV_PRESETS.every((p) => p.keyIntensity > 0 && p.rimIntensity > 0));
  assert.equal(getStudioEnvPreset('warm-atelier').labelEn, 'Warm Atelier');
});

test('clampLightingIntensity enforces bounds and handles invalid input', () => {
  assert.equal(clampLightingIntensity(0.1), LIGHTING_INTENSITY_MIN);
  assert.equal(clampLightingIntensity(5.0), LIGHTING_INTENSITY_MAX);
  assert.equal(clampLightingIntensity(Number.NaN), LIGHTING_INTENSITY_DEFAULT);
  assert.equal(clampLightingIntensity(1.23), 1.25);
  assert.equal(formatLightingMultiplier(1.0), '1x');
  assert.equal(formatLightingMultiplier(1.5), '1.5x');
  assert.equal(formatLightingMultiplier(0.75), '0.75x');
});
