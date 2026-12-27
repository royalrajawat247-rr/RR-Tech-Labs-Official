import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUS_BERTHS,
  BUS_DIMENSIONS,
  CAR_CAMERA_PRESETS,
  CAR_LIGHT_WELL_MODES,
  CAR_PAINTS,
  CAR_SPECS,
  formatBusFare,
  getBerthById,
  getBusCameraForView,
  getCarCameraPreset,
  resolveLightWellHex,
} from './studioDemos';

test('car showroom exposes 5 clearcoat paints, 3 DRL modes, 6 camera presets, and 4 specs', () => {
  assert.deepEqual(
    CAR_PAINTS.map((p) => p.labelEn),
    ['Neon Purple', 'Pearl White', 'Racing Yellow', 'Crimson Red', 'Stealth Black']
  );
  for (const p of CAR_PAINTS) {
    assert.equal(p.clearcoat, 1.0);
    assert.equal(p.clearcoatRoughness, 0.08);
    assert.equal(p.metalness, 0.55);
  }

  assert.deepEqual(
    CAR_LIGHT_WELL_MODES.map((m) => m.id),
    ['match-paint', 'pure-white', 'racing-stripes']
  );
  assert.equal(resolveLightWellHex('racing-yellow', 'racing-stripes').showStripes, true);
  assert.equal(resolveLightWellHex('racing-yellow', 'pure-white').archHex, '#F8FAFC');

  assert.deepEqual(
    CAR_CAMERA_PRESETS.map((c) => c.id),
    ['three-quarter', 'front', 'side', 'rear', 'top', 'walk-around']
  );
  assert.equal(getCarCameraPreset('walk-around').autoOrbit, true);
  assert.equal(getCarCameraPreset('top').position[1] > getCarCameraPreset('side').position[1], true);
  assert.equal(CAR_SPECS.length, 4);
});

test('sleeper bus berth layout is unique, symmetric, and leaves clear aisle width', () => {
  assert.equal(BUS_BERTHS.length, 12);
  const ids = new Set(BUS_BERTHS.map((b) => b.id));
  assert.equal(ids.size, 12);

  for (const berth of BUS_BERTHS) {
    assert.ok(Math.abs(berth.position[0]) > BUS_DIMENSIONS.aisleWidth / 2);
    assert.ok(berth.fareInr > 0);
  }
  assert.equal(getBerthById('L1')?.deck, 'lower');
  assert.equal(getBerthById('U6')?.deck, 'upper');
  assert.equal(formatBusFare(1299), '₹1,299');
});

test('sleeper bus interior camera stays centered inside aisle clearance', () => {
  const ext = getBusCameraForView('exterior');
  const inside = getBusCameraForView('interior', 'L3');
  assert.ok(Math.abs(ext.position[0]) > BUS_DIMENSIONS.width);
  assert.equal(inside.position[0], 0);
  assert.ok(inside.position[1] > BUS_DIMENSIONS.floorY);
  assert.ok(inside.position[2] < BUS_DIMENSIONS.length / 2);
});
