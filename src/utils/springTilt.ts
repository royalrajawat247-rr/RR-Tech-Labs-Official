export interface TiltVector {
  rx: number;
  ry: number;
  tz: number;
  gx: number;
  gy: number;
}

export interface TiltSpringState {
  current: TiltVector;
  velocity: TiltVector;
  target: TiltVector;
}

export interface TiltSpringConfig {
  stiffness: number;
  damping: number;
  maxRotateDeg: number;
  hoverLiftPx: number;
  settleEpsilon: number;
}

export const DEFAULT_TILT_CONFIG: TiltSpringConfig = {
  stiffness: 185,
  damping: 20,
  maxRotateDeg: 8.5,
  hoverLiftPx: 8,
  settleEpsilon: 0.008,
};

export interface SpecularMetrics {
  sheenAngleDeg: number;
  sheenX: number;
  sheenY: number;
  intensity: number;
  shadowX: number;
  shadowY: number;
}

/**
 * Computes dynamic specular reflection highlight angle, refracted counter-glare origin,
 * and subtle depth shadow offset from the current spring tilt state.
 */
export function computeSpecularMetrics(
  current: TiltVector,
  maxRotateDeg: number = DEFAULT_TILT_CONFIG.maxRotateDeg
): SpecularMetrics {
  const safeMax = Math.max(1, maxRotateDeg);
  const nx = clamp(current.ry / safeMax, -1, 1);
  const ny = clamp(-current.rx / safeMax, -1, 1);
  const intensity = clamp(Math.hypot(nx, ny), 0, 1);
  const sheenAngleDeg = Number((118 + nx * 38 - ny * 22).toFixed(1));
  const sheenX = Number(clamp(100 - current.gx, 0, 100).toFixed(1));
  const sheenY = Number(clamp(100 - current.gy, 0, 100).toFixed(1));
  const shadowX = Number((-nx * 14).toFixed(1));
  const shadowY = Number((-ny * 10 + 18).toFixed(1));
  return { sheenAngleDeg, sheenX, sheenY, intensity, shadowX, shadowY };
}

export const REST_TILT_VECTOR: TiltVector = {
  rx: 0,
  ry: 0,
  tz: 0,
  gx: 50,
  gy: 50,
};

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function createTiltSpringState(): TiltSpringState {
  return {
    current: { ...REST_TILT_VECTOR },
    velocity: { rx: 0, ry: 0, tz: 0, gx: 0, gy: 0 },
    target: { ...REST_TILT_VECTOR },
  };
}

/**
 * Computes damped 3D rotation targets & specular glare origin from pointer coordinates
 * normalized to the card's bounding box.
 */
export function computeTiltTarget(
  pointerX: number,
  pointerY: number,
  rect: { left: number; top: number; width: number; height: number },
  config: TiltSpringConfig = DEFAULT_TILT_CONFIG
): TiltVector {
  const safeW = Math.max(1, rect.width);
  const safeH = Math.max(1, rect.height);
  const nx = clamp((pointerX - rect.left) / safeW, 0, 1);
  const ny = clamp((pointerY - rect.top) / safeH, 0, 1);

  const dx = (nx - 0.5) * 2;
  const dy = (ny - 0.5) * 2;

  return {
    rx: Number((-dy * config.maxRotateDeg).toFixed(3)),
    ry: Number((dx * config.maxRotateDeg).toFixed(3)),
    tz: config.hoverLiftPx,
    gx: Number((nx * 100).toFixed(2)),
    gy: Number((ny * 100).toFixed(2)),
  };
}

function stepScalar(
  current: number,
  velocity: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number
): [number, number] {
  const force = -stiffness * (current - target);
  const damper = -damping * velocity;
  const nextVel = velocity + (force + damper) * dt;
  const nextPos = current + nextVel * dt;
  return [nextPos, nextVel];
}

/**
 * Advances a spring-damper 3D tilt state by `dtSeconds` (clamped for stability).
 * Returns `true` when the state has settled at its target.
 */
export function stepSpringTilt(
  state: TiltSpringState,
  dtSeconds: number,
  config: TiltSpringConfig = DEFAULT_TILT_CONFIG
): boolean {
  const dt = clamp(dtSeconds, 0.001, 0.04);
  const { stiffness, damping, settleEpsilon } = config;

  const keys: (keyof TiltVector)[] = ['rx', 'ry', 'tz', 'gx', 'gy'];
  let settled = true;

  for (const key of keys) {
    const [nextPos, nextVel] = stepScalar(
      state.current[key],
      state.velocity[key],
      state.target[key],
      stiffness,
      damping,
      dt
    );
    const eps = key === 'gx' || key === 'gy' ? 0.12 : settleEpsilon;
    if (Math.abs(nextPos - state.target[key]) < eps && Math.abs(nextVel) < eps * 2) {
      state.current[key] = state.target[key];
      state.velocity[key] = 0;
    } else {
      state.current[key] = nextPos;
      state.velocity[key] = nextVel;
      settled = false;
    }
  }

  return settled;
}
