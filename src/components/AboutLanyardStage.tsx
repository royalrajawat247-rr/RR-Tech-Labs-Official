import { useEffect, useRef, type MutableRefObject } from 'react';

export interface LanyardTiltState {
  rx: number;
  ry: number;
  rz: number;
}

interface AboutLanyardStageProps {
  tiltRef: MutableRefObject<LanyardTiltState>;
  flashPulseRef: MutableRefObject<number>;
}

interface BokehParticle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  depth: number;
  color: string;
  alpha: number;
  phase: number;
}

const STUDIO_COLORS = ['#38BDF8', '#C084FC', '#FB923C', '#34D399'];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Scroll-stopping atmospheric 3D studio stage rendered strictly behind the hanging
 * RR Tech Labs Founder ID Card (`z-0`). Features:
 * - Soft volumetric 4-color studio rim spotlights (#38BDF8, #C084FC, #FB923C, #34D399)
 * - Deep perspective glass light-ribs converging toward a horizon plane
 * - Slow-drifting fine bokeh dust particles shifting with card tilt parallax
 * Capped at `devicePixelRatio <= 1.5`, auto-pauses when `document.hidden` or `prefers-reduced-motion`.
 */
export function AboutLanyardStage({ tiltRef, flashPulseRef }: AboutLanyardStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let disposed = false;
    let width = 380;
    let height = 470;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Seed slow-drifting fine bokeh dust particles at varied parallax depths
    const particles: BokehParticle[] = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: i % 5 === 0 ? 4.2 + Math.random() * 4.2 : 1.3 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00024,
      vy: -0.00018 - Math.random() * 0.00038,
      depth: 0.35 + (i % 4) * 0.3,
      color: STUDIO_COLORS[i % STUDIO_COLORS.length],
      alpha: i % 5 === 0 ? 0.18 + Math.random() * 0.16 : 0.32 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
    }));

    const startTime = performance.now();

    const drawFrame = (now: number, staticOnly = false) => {
      const t = (now - startTime) * 0.001;
      const rx = tiltRef.current.rx;
      const ry = tiltRef.current.ry;
      const px = -ry * 1.15;
      const py = rx * 0.85;
      const flash = flashPulseRef.current;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + px * 0.4;
      const cy = height * 0.48 + py * 0.35;

      // 1) Volumetric 4-color studio rim spotlights behind the lanyard card
      const spots = [
        { x: cx - width * 0.24, y: cy - height * 0.18, r: width * 0.46, c: '#38BDF8', a: 0.22 },
        { x: cx + width * 0.24, y: cy - height * 0.14, r: width * 0.48, c: '#C084FC', a: 0.24 },
        { x: cx + width * 0.22, y: cy + height * 0.22, r: width * 0.42, c: '#FB923C', a: 0.16 },
        { x: cx - width * 0.22, y: cy + height * 0.2, r: width * 0.42, c: '#34D399', a: 0.17 },
      ];

      for (const s of spots) {
        const pulse = staticOnly ? 1 : 0.92 + Math.sin(t * 0.9 + s.x * 0.01) * 0.08;
        const grad = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.r);
        grad.addColorStop(0, hexToRgba(s.c, (s.a + flash * 0.14) * pulse));
        grad.addColorStop(0.55, hexToRgba(s.c, s.a * 0.32 * pulse));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2) Deep perspective glass light-ribs (converging arch + floor grid)
      const horizonY = height * 0.72 + py * 0.28;
      const vpX = width * 0.5 + px * 0.55;

      // Glowing elliptical architectural rib arches framing the badge
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const rxArch = width * (0.31 + i * 0.12);
        const ryArch = height * (0.36 + i * 0.085);
        const archGrad = ctx.createLinearGradient(
          cx - rxArch,
          cy - ryArch,
          cx + rxArch,
          cy + ryArch
        );
        archGrad.addColorStop(0, hexToRgba('#38BDF8', 0.28 - i * 0.07));
        archGrad.addColorStop(0.38, hexToRgba('#C084FC', 0.26 - i * 0.06));
        archGrad.addColorStop(0.7, hexToRgba('#FB923C', 0.18 - i * 0.05));
        archGrad.addColorStop(1, hexToRgba('#34D399', 0.2 - i * 0.05));

        ctx.strokeStyle = archGrad;
        ctx.lineWidth = i === 0 ? 1.5 : 1;
        ctx.beginPath();
        ctx.ellipse(
          cx + px * (0.28 + i * 0.18),
          cy + py * (0.22 + i * 0.14),
          rxArch,
          ryArch,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      // Converging perspective floor light-ribs
      const ribCount = 7;
      for (let i = -Math.floor(ribCount / 2); i <= Math.floor(ribCount / 2); i++) {
        const norm = i / Math.floor(ribCount / 2);
        const bottomX = vpX + norm * width * 0.62;
        const ribGrad = ctx.createLinearGradient(vpX, horizonY, bottomX, height);
        ribGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        ribGrad.addColorStop(0.4, hexToRgba(i % 2 === 0 ? '#38BDF8' : '#C084FC', 0.24));
        ribGrad.addColorStop(1, hexToRgba(i < 0 ? '#34D399' : '#FB923C', 0.06));
        ctx.strokeStyle = ribGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(vpX + norm * width * 0.08, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Horizontal floor depth glass strips
      for (let r = 1; r <= 4; r++) {
        const frac = Math.pow(r / 4, 1.65);
        const ly = horizonY + (height - horizonY) * frac;
        ctx.strokeStyle = hexToRgba('#C084FC', 0.16 * (1 - r * 0.16));
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(width * 0.06, ly);
        ctx.lineTo(width * 0.94, ly);
        ctx.stroke();
      }

      // Soft studio center stage rim glow directly behind ID card
      const haloGrad = ctx.createRadialGradient(cx, cy - 8, 12, cx, cy, width * 0.34);
      haloGrad.addColorStop(0, hexToRgba('#C084FC', 0.2 + flash * 0.18));
      haloGrad.addColorStop(0.5, hexToRgba('#38BDF8', 0.11 + flash * 0.1));
      haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, width * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3) Slow-drifting fine bokeh dust particles reacting gently to card tilt parallax
      for (const p of particles) {
        if (!staticOnly) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.04) {
            p.y = 1.04;
            p.x = Math.random();
          }
          if (p.x < -0.04) p.x = 1.04;
          if (p.x > 1.04) p.x = -0.04;
        }
        const twinkle = staticOnly ? 0.9 : 0.72 + Math.sin(t * 1.45 + p.phase) * 0.28;
        const bx = p.x * width + px * p.depth * 1.3;
        const by = p.y * height + py * p.depth * 1.1;

        const g = ctx.createRadialGradient(bx, by, 0, bx, by, p.r * 2.1);
        g.addColorStop(0, hexToRgba(p.color, p.alpha * twinkle));
        g.addColorStop(0.45, hexToRgba(p.color, p.alpha * 0.42 * twinkle));
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, p.r * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      if (flashPulseRef.current > 0.005) {
        flashPulseRef.current *= 0.92;
      } else {
        flashPulseRef.current = 0;
      }
    };

    const tick = (now: number) => {
      if (disposed) return;
      if (document.hidden || mq?.matches) {
        drawFrame(now, true);
        return;
      }
      drawFrame(now, false);
      animId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (disposed) return;
      if (!document.hidden && !mq?.matches) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    mq?.addEventListener?.('change', onVisibility);

    if (mq?.matches) {
      drawFrame(performance.now(), true);
    } else {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      mq?.removeEventListener?.('change', onVisibility);
    };
  }, [tiltRef, flashPulseRef]);

  return (
    <div
      data-testid="about-lanyard-stage"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 -inset-y-3 sm:-inset-x-6 sm:-inset-y-4 z-0 rounded-3xl overflow-hidden"
    >
      {/* Pure AMOLED vignette base anchoring the stage into #000000 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06)_0%,rgba(0,0,0,0.92)_68%,#000000_100%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Soft top/bottom edge melt so the stage blends seamlessly into the hero card */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,#000000_98%)]" />
    </div>
  );
}
