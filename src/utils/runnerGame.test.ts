import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyRunnerGesture,
  computeNextSpawnCooldown,
  createInitialRunnerState,
  doesCoinCollect,
  doesObstacleHitRunner,
  INITIAL_RUNNER_SPEED,
  MAX_RUNNER_SPEED,
  moveLane,
  PLAYER_Z,
  projectTrackPoint,
  resolveRunnerSwipe,
  stepRunnerPhysics,
} from './runnerGame';

test('clamps lane switches across left, center, and right lanes', () => {
  assert.equal(moveLane(0, 'left'), -1);
  assert.equal(moveLane(-1, 'left'), -1);
  assert.equal(moveLane(-1, 'right'), 0);
  assert.equal(moveLane(0, 'right'), 1);
  assert.equal(moveLane(1, 'right'), 1);
});

test('resolves 4-way Temple Run swipe gestures and tap-to-jump', () => {
  assert.equal(resolveRunnerSwipe(-48, 8), 'left');
  assert.equal(resolveRunnerSwipe(55, -12), 'right');
  assert.equal(resolveRunnerSwipe(5, -42), 'up');
  assert.equal(resolveRunnerSwipe(-6, 52), 'down');
  assert.equal(resolveRunnerSwipe(4, -5), 'tap');
});

test('starts at 50% slower speed (0.23 z/s) and ramps very gradually with score', () => {
  const runner = createInitialRunnerState();
  assert.equal(runner.speed, INITIAL_RUNNER_SPEED);
  assert.equal(runner.speed, 0.23);
  assert.ok(computeNextSpawnCooldown(runner.speed) >= 1.3);

  runner.bonusScore = 1000;
  stepRunnerPhysics(runner, 0.05);
  assert.ok(runner.speed > 0.23 && runner.speed < 0.26);

  runner.bonusScore = 50000;
  stepRunnerPhysics(runner, 0.05);
  assert.equal(runner.speed, MAX_RUNNER_SPEED);
});

test('handles lane dash, jump clearance over low hurdles, and slide clearance under high gates', () => {
  const runner = createInitialRunnerState();

  // Swipe left shifts target lane to -1
  assert.equal(applyRunnerGesture(runner, 'left'), 'lane');
  assert.equal(runner.targetLane, -1);

  // Low laser in left lane hits while running on ground
  runner.laneX = -1;
  assert.equal(
    doesObstacleHitRunner({ lane: -1, z: PLAYER_Z, type: 'low-laser' }, runner),
    true
  );

  // Jumping clears low laser once jumpHeight >= 18
  assert.equal(applyRunnerGesture(runner, 'up'), 'jump');
  stepRunnerPhysics(runner, 0.05);
  stepRunnerPhysics(runner, 0.05);
  assert.ok(runner.jumpHeight >= 18);
  assert.equal(
    doesObstacleHitRunner({ lane: -1, z: PLAYER_Z, type: 'low-laser' }, runner),
    false
  );

  // Sliding clears overhead high-gate
  assert.equal(applyRunnerGesture(runner, 'down'), 'slide');
  assert.equal(runner.action, 'slide');
  assert.equal(
    doesObstacleHitRunner({ lane: -1, z: PLAYER_Z, type: 'high-gate' }, runner),
    false
  );

  // Tall barrier always hits if in the same lane, regardless of jump or slide
  assert.equal(
    doesObstacleHitRunner({ lane: -1, z: PLAYER_Z, type: 'tall-barrier' }, runner),
    true
  );
  // Safe when in another lane
  assert.equal(
    doesObstacleHitRunner({ lane: 0, z: PLAYER_Z, type: 'tall-barrier' }, runner),
    false
  );
});

test('collects golden RR coins only inside player lane and depth window', () => {
  const runner = createInitialRunnerState();
  runner.laneX = 1;

  assert.equal(
    doesCoinCollect({ lane: 1, z: PLAYER_Z, type: 'coin' }, runner),
    true
  );
  assert.equal(
    doesCoinCollect({ lane: 0, z: PLAYER_Z, type: 'coin' }, runner),
    false
  );
  assert.equal(
    doesCoinCollect({ lane: 1, z: 0.25, type: 'coin' }, runner),
    false
  );
});

test('perspective track projection spreads lanes cleanly from horizon to foreground', () => {
  const horizon = projectTrackPoint(1, 0.05, 420, 210);
  const foregroundLeft = projectTrackPoint(-1, PLAYER_Z, 420, 210);
  const foregroundRight = projectTrackPoint(1, PLAYER_Z, 420, 210);

  assert.ok(horizon.y < foregroundLeft.y);
  assert.ok(foregroundLeft.x < 210);
  assert.ok(foregroundRight.x > 210);
  assert.ok(foregroundRight.x - foregroundLeft.x > 160);
});
