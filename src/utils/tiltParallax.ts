export interface TiltParallaxState {
  rx: number;
  ry: number;
  bgX: number;
  bgY: number;
  bgScale: number;
  fgX: number;
  fgY: number;
  glareX: number;
  glareY: number;
  active: boolean;
}

export const REST_TILT_PARALLAX: TiltParallaxState = {
  rx: 0,
  ry: 0,
  bgX: 0,
  bgY: 0,
  bgScale: 1,
  fgX: 0,
  fgY: 0,
  glareX: 50,
  glareY: 50,
  active: false,
};

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-0.5, Math.min(0.5, value));
}

export function computeTiltParallax(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): TiltParallaxState {
  if (rect.width <= 0 || rect.height <= 0) {
    return REST_TILT_PARALLAX;
  }

  const px = clampUnit((clientX - rect.left) / rect.width - 0.5);
  const py = clampUnit((clientY - rect.top) / rect.height - 0.5);

  return {
    rx: Number((-py * 8).toFixed(2)),
    ry: Number((px * 8).toFixed(2)),
    bgX: Number((-px * 16).toFixed(2)),
    bgY: Number((-py * 16).toFixed(2)),
    bgScale: 1.06,
    fgX: Number((px * 7).toFixed(2)),
    fgY: Number((py * 7).toFixed(2)),
    glareX: Number(((px + 0.5) * 100).toFixed(1)),
    glareY: Number(((py + 0.5) * 100).toFixed(1)),
    active: true,
  };
}
