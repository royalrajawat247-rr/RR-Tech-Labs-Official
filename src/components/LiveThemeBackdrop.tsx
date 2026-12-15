import { useEffect, useRef } from 'react';
import { VISUAL_THEMES, type BackdropMode, type VisualThemeId } from '../utils/theme';

interface LiveThemeBackdropProps {
  visualTheme: VisualThemeId;
}

interface StarParticle {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  gold: boolean;
}

interface GalaxyPoint {
  arm: number;
  dist: number;
  angleOffset: number;
  size: number;
  gold: boolean;
  alpha: number;
}

interface LeafParticle {
  x: number;
  y: number;
  size: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  tumblePhase: number;
  tumbleSpeed: number;
  variant: 'gold' | 'emerald';
  alpha: number;
}

interface DaylightMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
}

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function LiveThemeBackdrop({ visualTheme }: LiveThemeBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<BackdropMode>(VISUAL_THEMES[visualTheme].backdropMode);
  modeRef.current = VISUAL_THEMES[visualTheme].backdropMode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rand = createSeededRandom(20261214);

    // Pre-generate deterministic particle pools (zero per-frame allocations)
    const stars: StarParticle[] = Array.from({ length: 185 }, () => ({
      x: rand(),
      y: rand(),
      r: 0.6 + rand() * 1.9,
      phase: rand() * Math.PI * 2,
      speed: 0.8 + rand() * 2.2,
      gold: rand() > 0.72,
    }));

    const galaxyPoints: GalaxyPoint[] = Array.from({ length: 160 }, (_, idx) => {
      const arm = idx % 3;
      const dist = Math.pow(rand(), 0.75);
      return {
        arm,
        dist,
        angleOffset: (rand() - 0.5) * 0.65 + dist * 3.1,
        size: 0.9 + rand() * 2.4,
        gold: rand() > 0.58,
        alpha: 0.35 + (1 - dist * 0.55) * 0.55,
      };
    });

    const leaves: LeafParticle[] = Array.from({ length: 48 }, () => ({
      x: rand(),
      y: rand(),
      size: 9 + rand() * 13,
      vy: 0.045 + rand() * 0.065,
      swayAmp: 0.015 + rand() * 0.025,
      swayFreq: 0.7 + rand() * 1.1,
      phase: rand() * Math.PI * 2,
      rot: rand() * Math.PI * 2,
      rotSpeed: (rand() - 0.5) * 1.1,
      tumblePhase: rand() * Math.PI * 2,
      tumbleSpeed: 1.2 + rand() * 1.8,
      variant: rand() > 0.44 ? 'gold' : 'emerald',
      alpha: 0.62 + rand() * 0.34,
    }));

    const motes: DaylightMote[] = Array.from({ length: 58 }, () => ({
      x: rand(),
      y: rand(),
      r: 2.2 + rand() * 6.5,
      vy: 0.014 + rand() * 0.026,
      vx: (rand() - 0.5) * 0.008,
      phase: rand() * Math.PI * 2,
      alpha: 0.16 + rand() * 0.32,
    }));

    let width = window.innerWidth || 1280;
    let height = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth || 1280;
      height = window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const drawCosmic = (t: number) => {
      const bg = ctx.createRadialGradient(
        width * 0.52,
        height * 0.4,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      bg.addColorStop(0, '#140933');
      bg.addColorStop(0.45, '#080418');
      bg.addColorStop(1, '#020108');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Slow-rotating 3D purple & gold nebula galaxy
      const gx = width * 0.56;
      const gy = height * 0.44;
      const maxRadius = Math.min(width, height) * 0.44;
      const rot = t * 0.085;

      // Ambient purple & gold galactic nebula clouds
      const coreGlow = ctx.createRadialGradient(gx, gy, 0, gx, gy, maxRadius * 0.95);
      coreGlow.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
      coreGlow.addColorStop(0.24, 'rgba(168, 85, 247, 0.28)');
      coreGlow.addColorStop(0.58, 'rgba(91, 33, 182, 0.14)');
      coreGlow.addColorStop(1, 'rgba(3, 1, 10, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.ellipse(gx, gy, maxRadius * 1.15, maxRadius * 0.62, -0.26, 0, Math.PI * 2);
      ctx.fill();

      // Perspective-tilted spiral galaxy stars
      const stride = width < 640 ? 2 : 1;
      for (let i = 0; i < galaxyPoints.length; i += stride) {
        const gp = galaxyPoints[i];
        const baseAngle = (gp.arm / 3) * Math.PI * 2 + gp.angleOffset + rot;
        const r = gp.dist * maxRadius;
        const lx = Math.cos(baseAngle) * r;
        const ly = Math.sin(baseAngle) * r * 0.46; // 3D inclination tilt
        const cosTilt = Math.cos(-0.26);
        const sinTilt = Math.sin(-0.26);
        const px = gx + lx * cosTilt - ly * sinTilt;
        const py = gy + lx * sinTilt + ly * cosTilt;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.8 + i);
        ctx.fillStyle = gp.gold
          ? `rgba(253, 224, 71, ${gp.alpha * twinkle})`
          : `rgba(216, 180, 254, ${gp.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(px, py, gp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Deep-space twinkling stars & drifting stardust
      for (let i = 0; i < stars.length; i += stride) {
        const s = stars[i];
        const sx = ((s.x + t * 0.004 * (s.gold ? 1.4 : 0.8)) % 1) * width;
        const sy = ((s.y + Math.sin(t * 0.2 + s.phase) * 0.008 + 1) % 1) * height;
        const alpha = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = s.gold
          ? `rgba(251, 191, 36, ${alpha})`
          : `rgba(241, 245, 249, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawLeaves = (t: number, dt: number) => {
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        0,
        width * 0.5,
        height * 0.55,
        Math.max(width, height) * 0.85
      );
      bg.addColorStop(0, '#072a1d');
      bg.addColorStop(0.5, '#03170f');
      bg.addColorStop(1, '#010a06');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle forest canopy aura
      const aura = ctx.createRadialGradient(
        width * 0.75,
        height * 0.2,
        0,
        width * 0.75,
        height * 0.2,
        Math.max(width, height) * 0.5
      );
      aura.addColorStop(0, 'rgba(251, 191, 36, 0.12)');
      aura.addColorStop(0.5, 'rgba(16, 185, 129, 0.08)');
      aura.addColorStop(1, 'rgba(1, 10, 6, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Subtle glowing firefly motes
      for (let i = 0; i < 28; i++) {
        const s = stars[i];
        const fx = ((s.x + Math.sin(t * 0.4 + s.phase) * 0.03 + 1) % 1) * width;
        const fy = ((s.y - t * 0.015 + 10) % 1) * height;
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + s.phase));
        ctx.fillStyle = i % 2 === 0 ? `rgba(251, 191, 36, ${a})` : `rgba(52, 211, 153, ${a})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Continuous falling & drifting glowing golden & emerald leaves (zero shadowBlur stall)
      const leafStride = width < 640 ? 2 : 1;
      for (let i = 0; i < leaves.length; i += leafStride) {
        const leaf = leaves[i];
        if (!reducedMotion) {
          leaf.y += leaf.vy * dt;
          if (leaf.y > 1.08) {
            leaf.y = -0.08;
          }
          leaf.rot += leaf.rotSpeed * dt;
          leaf.tumblePhase += leaf.tumbleSpeed * dt;
        }
        const px =
          ((leaf.x + Math.sin(t * leaf.swayFreq + leaf.phase) * leaf.swayAmp + 1) % 1) * width;
        const py = leaf.y * height;
        const flipScale = 0.42 + 0.58 * Math.abs(Math.cos(leaf.tumblePhase));

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(leaf.rot);
        ctx.scale(1, flipScale);

        const s = leaf.size;
        const isGold = leaf.variant === 'gold';

        // Fast soft outer glow rim without GPU/CPU shadowBlur overhead
        ctx.globalAlpha = leaf.alpha * 0.22;
        ctx.fillStyle = isGold ? '#fbbf24' : '#10b981';
        ctx.beginPath();
        ctx.moveTo(-s * 1.22, 0);
        ctx.quadraticCurveTo(-s * 0.15, -s * 0.78, s * 1.22, 0);
        ctx.quadraticCurveTo(-s * 0.15, s * 0.78, -s * 1.22, 0);
        ctx.closePath();
        ctx.fill();

        ctx.globalAlpha = leaf.alpha;
        const leafGrad = ctx.createLinearGradient(-s, -s * 0.4, s, s * 0.4);
        if (isGold) {
          leafGrad.addColorStop(0, '#fef08a');
          leafGrad.addColorStop(0.55, '#fbbf24');
          leafGrad.addColorStop(1, '#d97706');
        } else {
          leafGrad.addColorStop(0, '#a7f3d0');
          leafGrad.addColorStop(0.55, '#10b981');
          leafGrad.addColorStop(1, '#047857');
        }
        ctx.fillStyle = leafGrad;

        // Sculpted leaf silhouette
        ctx.beginPath();
        ctx.moveTo(-s, 0);
        ctx.quadraticCurveTo(-s * 0.15, -s * 0.62, s, 0);
        ctx.quadraticCurveTo(-s * 0.15, s * 0.62, -s, 0);
        ctx.closePath();
        ctx.fill();

        // Crisp center vein
        ctx.strokeStyle = isGold ? 'rgba(255, 251, 235, 0.55)' : 'rgba(236, 253, 245, 0.5)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-s * 0.85, 0);
        ctx.lineTo(s * 0.82, 0);
        ctx.stroke();

        ctx.restore();
      }
    };

    const drawDaylight = (t: number, dt: number) => {
      const bg = ctx.createRadialGradient(
        width * 0.25,
        height * 0.18,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.9
      );
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.52, '#faf6ee');
      bg.addColorStop(1, '#eef2fb');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Warm golden pearl radial wash
      const wash = ctx.createRadialGradient(
        width * 0.82,
        height * 0.24,
        0,
        width * 0.82,
        height * 0.24,
        Math.max(width, height) * 0.55
      );
      wash.addColorStop(0, 'rgba(251, 191, 36, 0.16)');
      wash.addColorStop(0.55, 'rgba(99, 102, 241, 0.06)');
      wash.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      // Subtle floating golden light particles
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reducedMotion) {
          m.y -= m.vy * dt;
          m.x += m.vx * dt;
          if (m.y < -0.05) m.y = 1.05;
          if (m.x < -0.05) m.x = 1.05;
          if (m.x > 1.05) m.x = -0.05;
        }
        const px = m.x * width;
        const py = m.y * height;
        const shimmer = 0.65 + 0.35 * Math.sin(t * 1.9 + m.phase);
        const rad = ctx.createRadialGradient(px, py, 0, px, py, m.r * 2.2);
        rad.addColorStop(0, `rgba(245, 158, 11, ${m.alpha * shimmer})`);
        rad.addColorStop(0.5, `rgba(251, 191, 36, ${m.alpha * 0.45 * shimmer})`);
        rad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();
    const startTime = lastTime;

    const renderFrame = () => {
      if (disposed || document.hidden) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const t = (now - startTime) / 1000;
      lastTime = now;

      const mode = modeRef.current;
      if (mode === 'cosmic') {
        drawCosmic(t);
      } else if (mode === 'leaves') {
        drawLeaves(t, dt);
      } else {
        drawDaylight(t, dt);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!disposed) {
        lastTime = performance.now();
        renderFrame();
      }
    };

    renderFrame();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [visualTheme]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="live-theme-backdrop"
      data-backdrop-mode={VISUAL_THEMES[visualTheme].backdropMode}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      className="fixed inset-0 z-0 w-screen h-screen pointer-events-none"
    />
  );
}
