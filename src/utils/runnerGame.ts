export type LaneIndex = -1 | 0 | 1;
export type RunnerAction = 'run' | 'jump' | 'slide';
export type RunnerGesture = 'left' | 'right' | 'up' | 'down' | 'tap';
export type TrackEntityType = 'low-laser' | 'high-gate' | 'tall-barrier' | 'coin';

export interface TrackEntity {
  id: number;
  lane: LaneIndex;
  z: number; // 0 = horizon, 1 = camera foreground
  type: TrackEntityType;
  collected?: boolean;
}

export interface RunnerState {
  targetLane: LaneIndex;
  laneX: number; // smooth interpolated [-1..1]
  action: RunnerAction;
  jumpHeight: number; // pixels above track [0..~68]
  jumpVel: number;
  slideTimer: number;
  stridePhase: number;
  speed: number; // z units per second
  distanceScore: number;
  bonusScore: number;
  coins: number;
  combo: number;
  comboTimer: number;
  spawnCooldown: number;
  nextEntityId: number;
}

export const PLAYER_Z = 0.87;
export const JUMP_CLEAR_HEIGHT = 18;

export const INITIAL_RUNNER_SPEED = 0.23;
export const MAX_RUNNER_SPEED = 0.62;

export function createInitialRunnerState(): RunnerState {
  return {
    targetLane: 0,
    laneX: 0,
    action: 'run',
    jumpHeight: 0,
    jumpVel: 0,
    slideTimer: 0,
    stridePhase: 0,
    speed: INITIAL_RUNNER_SPEED,
    distanceScore: 0,
    bonusScore: 0,
    coins: 0,
    combo: 1,
    comboTimer: 0,
    spawnCooldown: 1.35,
    nextEntityId: 1,
  };
}

export function clampLane(lane: number): LaneIndex {
  if (lane <= -0.5) return -1;
  if (lane >= 0.5) return 1;
  return 0;
}

export function moveLane(current: LaneIndex, dir: 'left' | 'right'): LaneIndex {
  if (dir === 'left') return clampLane(current - 1);
  return clampLane(current + 1);
}

export function resolveRunnerSwipe(
  dx: number,
  dy: number,
  threshold = 24
): RunnerGesture {
  if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) {
    return 'tap';
  }
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx < 0 ? 'left' : 'right';
  }
  return dy < 0 ? 'up' : 'down';
}

export function triggerRunnerJump(state: RunnerState): boolean {
  if (state.jumpHeight <= 1) {
    state.action = 'jump';
    state.jumpVel = 365;
    state.slideTimer = 0;
    return true;
  }
  return false;
}

export function triggerRunnerSlide(state: RunnerState): boolean {
  state.action = 'slide';
  state.slideTimer = 0.78;
  if (state.jumpHeight > 0) {
    // Fast-drop slam like Temple Run / Subway Surfers
    state.jumpVel = Math.min(state.jumpVel, -420);
  }
  return true;
}

export function applyRunnerGesture(
  state: RunnerState,
  gesture: RunnerGesture
): 'lane' | 'jump' | 'slide' | 'none' {
  if (gesture === 'left' || gesture === 'right') {
    const nextLane = moveLane(state.targetLane, gesture);
    if (nextLane !== state.targetLane) {
      state.targetLane = nextLane;
      return 'lane';
    }
    return 'none';
  }
  if (gesture === 'up' || gesture === 'tap') {
    return triggerRunnerJump(state) ? 'jump' : 'none';
  }
  return triggerRunnerSlide(state) ? 'slide' : 'none';
}

export function doesObstacleHitRunner(
  entity: Pick<TrackEntity, 'lane' | 'z' | 'type'>,
  runner: Pick<RunnerState, 'laneX' | 'action' | 'jumpHeight'>
): boolean {
  if (entity.type === 'coin') return false;
  if (Math.abs(entity.z - PLAYER_Z) > 0.044) return false;
  if (Math.abs(entity.lane - runner.laneX) > 0.39) return false;

  if (entity.type === 'low-laser') {
    return runner.jumpHeight < JUMP_CLEAR_HEIGHT;
  }
  if (entity.type === 'high-gate') {
    return runner.action !== 'slide';
  }
  // tall-barrier fills the whole vertical lane
  return true;
}

export function doesCoinCollect(
  entity: Pick<TrackEntity, 'lane' | 'z' | 'type' | 'collected'>,
  runner: Pick<RunnerState, 'laneX'>
): boolean {
  if (entity.type !== 'coin' || entity.collected) return false;
  return (
    Math.abs(entity.z - PLAYER_Z) <= 0.065 &&
    Math.abs(entity.lane - runner.laneX) <= 0.48
  );
}

export function getRunnerTotalScore(state: Pick<RunnerState, 'distanceScore' | 'bonusScore'>): number {
  return Math.floor(state.distanceScore) + state.bonusScore;
}

export function getComboMultiplier(combo: number): number {
  return Math.min(5, Math.max(1, Math.floor(combo)));
}

export interface PerspectiveProjection {
  x: number;
  y: number;
  scale: number;
  laneHalfWidth: number;
}

export function projectTrackPoint(
  lanePos: number,
  z: number,
  width: number,
  height: number,
  horizonY = 30
): PerspectiveProjection {
  const clampedZ = Math.max(0, Math.min(1.15, z));
  const persp = Math.pow(clampedZ, 1.75);
  const y = horizonY + (height - horizonY) * persp;
  const centerX = width * 0.5;
  const roadHalfWidth = 18 + (width * 0.43 - 18) * persp;
  const laneSpacing = roadHalfWidth * 0.64;
  return {
    x: centerX + lanePos * laneSpacing,
    y,
    scale: 0.14 + 0.96 * persp,
    laneHalfWidth: laneSpacing * 0.46,
  };
}

export function computeNextSpawnCooldown(speed: number): number {
  return Math.max(0.88, 1.62 - speed * 0.85);
}

export function stepRunnerPhysics(state: RunnerState, dt: number): { landed: boolean; steppedFoot: boolean } {
  const safeDt = Math.min(Math.max(dt, 0), 0.05);
  let landed = false;
  let steppedFoot = false;

  // Smooth lateral dash interpolation
  const lerpAlpha = 1 - Math.exp(-18 * safeDt);
  state.laneX += (state.targetLane - state.laneX) * lerpAlpha;
  if (Math.abs(state.targetLane - state.laneX) < 0.005) {
    state.laneX = state.targetLane;
  }

  // Vertical jump physics
  if (state.jumpHeight > 0 || state.jumpVel > 0) {
    state.jumpHeight += state.jumpVel * safeDt;
    state.jumpVel -= 1080 * safeDt;
    if (state.jumpHeight <= 0) {
      state.jumpHeight = 0;
      state.jumpVel = 0;
      landed = true;
      if (state.slideTimer > 0) {
        state.action = 'slide';
      } else {
        state.action = 'run';
      }
    }
  }

  // Slide timer countdown
  if (state.slideTimer > 0) {
    state.slideTimer -= safeDt;
    if (state.slideTimer <= 0) {
      state.slideTimer = 0;
      if (state.jumpHeight <= 0) {
        state.action = 'run';
      }
    }
  }

  // Stride cycle & footstep dust triggers
  const prevSin = Math.sin(state.stridePhase);
  state.stridePhase += safeDt * (10.5 + state.speed * 10);
  const nextSin = Math.sin(state.stridePhase);
  if (state.action === 'run' && state.jumpHeight <= 0 && ((prevSin < 0 && nextSin >= 0) || (prevSin > 0 && nextSin <= 0))) {
    steppedFoot = true;
  }

  // Gentle difficulty ramp starting 50% slower (0.23 -> max 0.62 z/sec)
  const totalScore = getRunnerTotalScore(state);
  state.speed = Math.min(MAX_RUNNER_SPEED, INITIAL_RUNNER_SPEED + totalScore * 0.000018);
  state.distanceScore += safeDt * 75 * (0.9 + state.speed);

  // Combo decay
  if (state.combo > 1) {
    state.comboTimer -= safeDt;
    if (state.comboTimer <= 0) {
      state.combo = 1;
      state.comboTimer = 0;
    }
  }

  return { landed, steppedFoot };
}
