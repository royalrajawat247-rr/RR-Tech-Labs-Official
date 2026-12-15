import test from 'node:test';
import assert from 'node:assert/strict';
import { STUDIO_MODELS, buildStudioModel, type StudioModelId } from '../three/models';
import { STUDIO_HOLOGRAM_RENDERS } from '../data/hologramRenders';
import { DICTIONARY } from '../data/i18n';

test('STUDIO_MODELS contains exactly 10 distinct, non-empty gyroscope hologram models', () => {
  assert.equal(STUDIO_MODELS.length, 10);

  const expectedIds: StudioModelId[] = [
    'rr-crown',
    'quantum-dna',
    'celestial-astrolabe',
    'holo-earth',
    'neural-lotus',
    'wormhole-vortex',
    'fusion-reactor',
    'sri-yantra',
    'spiral-nebula',
    'diamond-prism',
  ];

  const actualIds = STUDIO_MODELS.map((m) => m.id);
  assert.deepEqual(actualIds, expectedIds);

  for (const model of STUDIO_MODELS) {
    assert.ok(model.name.trim().length > 0, `Model ${model.id} should have a non-empty name`);
    assert.ok(model.subtitle.trim().length > 0, `Model ${model.id} should have a non-empty subtitle`);
    assert.ok(model.indexLabel.trim().length > 0, `Model ${model.id} should have an index label`);

    // Verify hologram renders exist
    assert.ok(STUDIO_HOLOGRAM_RENDERS[model.id], `Model ${model.id} must have a hologram render spec`);
    assert.ok(STUDIO_HOLOGRAM_RENDERS[model.id].image.length > 0);
    assert.ok(STUDIO_HOLOGRAM_RENDERS[model.id].accentHex.startsWith('#'));

    // Verify i18n strings in en and hi
    assert.ok(DICTIONARY.en.studio.models[model.id], `Model ${model.id} must exist in EN i18n`);
    assert.ok(DICTIONARY.hi.studio.models[model.id], `Model ${model.id} must exist in HI i18n`);
  }
});

test('buildStudioModel instantiates valid Three.js groups with animate callbacks', () => {
  for (const model of STUDIO_MODELS) {
    const group = buildStudioModel(model.id, true);
    assert.ok(group, `buildStudioModel for ${model.id} must return a group`);
    assert.ok(group.children.length > 0, `Group for ${model.id} should have children`);
    assert.equal(typeof group.userData.animate, 'function', `Group for ${model.id} must have an animate hook`);

    // Invoke animate hook safely
    assert.doesNotThrow(() => {
      group.userData.animate(1.0, 0.016, 1.0);
    }, `animate function for ${model.id} should execute cleanly`);
  }
});
