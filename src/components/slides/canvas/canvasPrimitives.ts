export interface SceneCtx {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number;
  isHi: boolean;
  zoomed: boolean;
}

export const MULTI_STOPS = ['#38BDF8', '#C084FC', '#FB923C', '#34D399'] as const;

let cachedGrainCanvas: HTMLCanvasElement | null = null;

function getGrainPattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (typeof document === 'undefined') return null;
  if (!cachedGrainCanvas) {
    cachedGrainCanvas = document.createElement('canvas');
    cachedGrainCanvas.width = 96;
    cachedGrainCanvas.height = 96;
    const g = cachedGrainCanvas.getContext('2d');
    if (g) {
      const img = g.createImageData(96, 96);
      let seed = 1337;
      for (let i = 0; i < img.data.length; i += 4) {
        seed = (seed * 16807) % 2147483647;
        const v = (seed & 255);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 12;
      }
      g.putImageData(img, 0, 0);
    }
  }
  return ctx.createPattern(cachedGrainCanvas, 'repeat');
}

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function fillRound(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRound(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  stroke: string | CanvasGradient,
  lw = 1,
) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

export function gradMulti(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): CanvasGradient {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#38BDF8');
  g.addColorStop(0.35, '#C084FC');
  g.addColorStop(0.7, '#FB923C');
  g.addColorStop(1, '#34D399');
  return g;
}

export function hexAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Pure AMOLED dark-studio backdrop with ambient lights, subtle desk depth, and surface grain. */
export function drawStudioBackdrop(
  s: SceneCtx,
  accentA: string,
  accentB: string,
  opts?: { woodDesk?: boolean; grid?: boolean; topBarTitle?: string; topBarBadge?: string; badgeColor?: string },
) {
  const { ctx, w, h, t } = s;

  // Base Pure AMOLED Black
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient studio spotlights
  const driftX = Math.sin(t * 0.6) * 14;
  const g1 = ctx.createRadialGradient(w * 0.22 + driftX, h * 0.16, 4, w * 0.22 + driftX, h * 0.16, w * 0.65);
  g1.addColorStop(0, hexAlpha(accentA, 0.24));
  g1.addColorStop(0.55, hexAlpha(accentA, 0.06));
  g1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const g2 = ctx.createRadialGradient(w * 0.82 - driftX, h * 0.86, 4, w * 0.82 - driftX, h * 0.86, w * 0.6);
  g2.addColorStop(0, hexAlpha(accentB, 0.22));
  g2.addColorStop(0.55, hexAlpha(accentB, 0.05));
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  // Optional dark studio walnut desk texture
  if (opts?.woodDesk) {
    const deskGrad = ctx.createLinearGradient(0, 0, w, h);
    deskGrad.addColorStop(0, 'rgba(32, 22, 16, 0.92)');
    deskGrad.addColorStop(0.5, 'rgba(20, 14, 10, 0.95)');
    deskGrad.addColorStop(1, 'rgba(10, 7, 5, 0.98)');
    ctx.fillStyle = deskGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle organic wood grain streaks
    ctx.save();
    for (let y = 0; y < h; y += 7) {
      const wave = Math.sin(y * 0.12) * 0.03;
      ctx.strokeStyle = y % 14 === 0
        ? `rgba(120, 82, 52, ${0.14 + wave})`
        : 'rgba(0, 0, 0, 0.28)';
      ctx.lineWidth = y % 21 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.35, y + Math.sin(y * 0.2) * 5, w * 0.65, y - Math.cos(y * 0.17) * 4, w, y + 2);
      ctx.stroke();
    }
    // Overhead soft keylight on desk
    const key = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.45, w * 0.6);
    key.addColorStop(0, 'rgba(255, 232, 200, 0.09)');
    key.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
    ctx.fillStyle = key;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  } else {
    // Desk horizon band for studio depth
    const horizon = ctx.createLinearGradient(0, h * 0.68, 0, h);
    horizon.addColorStop(0, 'rgba(255,255,255,0)');
    horizon.addColorStop(0.5, 'rgba(255,255,255,0.035)');
    horizon.addColorStop(1, 'rgba(12,12,20,0.85)');
    ctx.fillStyle = horizon;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.78);
    ctx.lineTo(w, h * 0.78);
    ctx.stroke();
  }

  // Optional subtle architectural studio grid
  if (opts?.grid !== false && !opts?.woodDesk) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    const step = 28;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Subtle surface grain
  const grain = getGrainPattern(ctx);
  if (grain) {
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, w, h);
  }

  // Optional studio mini-header strip
  if (opts?.topBarTitle) {
    const barH = 26;
    ctx.fillStyle = 'rgba(8, 10, 18, 0.84)';
    ctx.fillRect(0, 0, w, barH);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, barH + 0.5);
    ctx.lineTo(w, barH + 0.5);
    ctx.stroke();

    // Traffic indicator dots + title
    const dotColors = ['#F43F5E', '#FBBF24', '#34D399'];
    dotColors.forEach((c, i) => {
      ctx.fillStyle = hexAlpha(c, 0.78);
      ctx.beginPath();
      ctx.arc(12 + i * 9, barH / 2, 2.3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
    ctx.font = `600 10.5px ui-sans-serif, system-ui, -apple-system, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(opts.topBarTitle, 42, barH / 2 + 0.5);

    if (opts.topBarBadge) {
      const bc = opts.badgeColor ?? accentA;
      drawPill(ctx, w - 10, barH / 2, opts.topBarBadge, bc, 'right', 9);
    }
  }
}

export function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  cy: number,
  label: string,
  color: string,
  align: 'left' | 'right' | 'center' = 'left',
  fontSize = 9,
  solid = false,
) {
  ctx.save();
  ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  const tw = ctx.measureText(label).width;
  const pw = tw + 12;
  const ph = fontSize + 7;
  const px = align === 'right' ? x - pw : align === 'center' ? x - pw / 2 : x;
  const py = cy - ph / 2;

  fillRound(ctx, px, py, pw, ph, ph / 2, solid ? color : hexAlpha(color, 0.18));
  strokeRound(ctx, px, py, pw, ph, ph / 2, hexAlpha(color, solid ? 0.95 : 0.65), 1);

  ctx.fillStyle = solid ? '#04060c' : color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, px + pw / 2, cy + 0.5);
  ctx.restore();
}

export function drawGlassCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 10,
  borderColor = 'rgba(255,255,255,0.16)',
  t = 0,
  glare = true,
) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 8;
  fillRound(ctx, x, y, w, h, r, 'rgba(12, 14, 24, 0.84)');
  ctx.restore();

  // Top specular rim
  strokeRound(ctx, x, y, w, h, r, borderColor, 1);
  ctx.save();
  roundRectPath(ctx, x, y, w, h, r);
  ctx.clip();
  const topRim = ctx.createLinearGradient(x, y, x, y + 18);
  topRim.addColorStop(0, 'rgba(255,255,255,0.12)');
  topRim.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = topRim;
  ctx.fillRect(x, y, w, 18);

  if (glare) {
    const gx = x + ((Math.sin(t * 0.55) * 0.5 + 0.5) * (w + 90)) - 45;
    const sweep = ctx.createLinearGradient(gx - 24, y, gx + 24, y + h);
    sweep.addColorStop(0, 'rgba(255,255,255,0)');
    sweep.addColorStop(0.5, 'rgba(255,255,255,0.06)');
    sweep.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sweep;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

export function drawPaperCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 6,
  tint = '#F8FAFC',
) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.72)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 9;
  fillRound(ctx, x, y, w, h, r, tint);
  ctx.restore();

  // Subtle paper crease sheen
  const pg = ctx.createLinearGradient(x, y, x + w, y + h);
  pg.addColorStop(0, 'rgba(255,255,255,0.45)');
  pg.addColorStop(0.5, 'rgba(148,163,184,0.06)');
  pg.addColorStop(1, 'rgba(15,23,42,0.08)');
  fillRound(ctx, x, y, w, h, r, pg);
  strokeRound(ctx, x, y, w, h, r, 'rgba(148,163,184,0.45)', 0.9);
}

export function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  len: number,
  color: string,
  lw = 2.6,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;

  // Top-left
  ctx.beginPath();
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  // Top-right
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  // Bottom-right
  ctx.moveTo(x + w, y + h - len);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w - len, y + h);
  // Bottom-left
  ctx.moveTo(x + len, y + h);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + h - len);
  ctx.stroke();
  ctx.restore();
}

export function drawRadialRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  pct: number,
  trackColor = 'rgba(255,255,255,0.12)',
  lw = 8,
) {
  ctx.save();
  ctx.lineWidth = lw;
  ctx.strokeStyle = trackColor;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * Math.max(0, Math.min(1, pct));
  ctx.strokeStyle = gradMulti(ctx, cx - r, cy - r, cx + r, cy + r);
  ctx.lineCap = 'round';
  ctx.shadowColor = '#34D399';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, start, end);
  ctx.stroke();
  ctx.restore();
}

export function drawComingSoonBadge(s: SceneCtx) {
  const { ctx, w, h } = s;
  drawPill(ctx, w - 10, h - 14, s.isHi ? 'जल्द आ रहा है' : 'COMING SOON', '#FBBF24', 'right', 8.5, false);
}

/** Crisp studio border frame around every scene so nothing ever looks flat or empty. */
export function drawStudioFrameRim(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();
  const rim = ctx.createLinearGradient(0, 0, w, h);
  rim.addColorStop(0, 'rgba(56, 189, 248, 0.32)');
  rim.addColorStop(0.5, 'rgba(192, 132, 252, 0.2)');
  rim.addColorStop(1, 'rgba(52, 211, 153, 0.28)');
  strokeRound(ctx, 0.5, 0.5, w - 1, h - 1, 10, rim, 1);
  ctx.restore();
}
