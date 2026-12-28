import { useEffect, useRef } from 'react';
import type { ServicePackageItem } from '../../utils/servicePackages';

interface StudioKeyLightCanvasProps {
  packageId: ServicePackageItem['id'];
  slideIndex: number;
}

const ACCENTS: Record<ServicePackageItem['id'], [string, string]> = {
  'digital-card': ['56, 189, 248', '251, 191, 36'],
  'catalog-webapp': ['52, 211, 153', '192, 132, 252'],
  'custom-portfolio': ['192, 132, 252', '56, 189, 248'],
};

/**
 * Pure AMOLED dark-studio directional key-light & obsidian floor reflection canvas.
 * Capped at `devicePixelRatio <= 1.5`, auto-pauses on `document.hidden` and
 * `prefers-reduced-motion`.
 */
export function StudioKeyLightCanvas({ packageId, slideIndex }: StudioKeyLightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let disposed = false;
    let w = 320;
    let h = 180;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const [rgbA, rgbB] = ACCENTS[packageId];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const start = performance.now();

    const draw = (now: number, staticFrame: boolean) => {
      const t = staticFrame ? 0.5 : (now - start) * 0.00075;
      const drift = Math.sin(t + slideIndex * 1.1) * 0.09;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      // Directional studio key light from upper-left/right alternating cleanly per slide
      const keyX = w * ((slideIndex % 2 === 0 ? 0.28 : 0.72) + drift * 0.45);
      const keyY = h * 0.14;
      const keyGrad = ctx.createRadialGradient(keyX, keyY, 4, keyX, keyY, w * 0.72);
      keyGrad.addColorStop(0, `rgba(${rgbA}, 0.24)`);
      keyGrad.addColorStop(0.45, `rgba(${rgbB}, 0.11)`);
      keyGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = keyGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft rim counter-light
      const rimX = w * (slideIndex % 2 === 0 ? 0.8 : 0.2);
      const rimY = h * 0.42;
      const rimGrad = ctx.createRadialGradient(rimX, rimY, 2, rimX, rimY, w * 0.48);
      rimGrad.addColorStop(0, `rgba(${rgbB}, 0.16)`);
      rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rimGrad;
      ctx.fillRect(0, 0, w, h);

      // Dark obsidian studio floor horizon + reflection sheen
      const floorY = h * 0.74;
      const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
      floorGrad.addColorStop(0, 'rgba(18, 22, 34, 0.42)');
      floorGrad.addColorStop(0.35, 'rgba(6, 8, 14, 0.86)');
      floorGrad.addColorStop(1, '#000000');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, floorY, w, h - floorY);

      // Crisp horizon hairline catch-light
      const lineGrad = ctx.createLinearGradient(w * 0.1, floorY, w * 0.9, floorY);
      lineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      lineGrad.addColorStop(0.5, `rgba(${rgbA}, 0.28)`);
      lineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, floorY);
      ctx.lineTo(w * 0.92, floorY);
      ctx.stroke();

      // Soft studio contact shadow ellipse centered on the obsidian surface
      const shadowGrad = ctx.createRadialGradient(w * 0.5, h * 0.82, 2, w * 0.5, h * 0.82, w * 0.34);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
      shadowGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.45)');
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.82, w * 0.34, h * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = (now: number) => {
      if (disposed) return;
      if (document.hidden || mq?.matches) {
        draw(now, true);
        return;
      }
      draw(now, false);
      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (disposed) return;
      if (!document.hidden && !mq?.matches) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      } else {
        draw(performance.now(), true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    mq?.addEventListener?.('change', handleVisibility);

    if (mq?.matches) {
      draw(performance.now(), true);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      mq?.removeEventListener?.('change', handleVisibility);
    };
  }, [packageId, slideIndex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
