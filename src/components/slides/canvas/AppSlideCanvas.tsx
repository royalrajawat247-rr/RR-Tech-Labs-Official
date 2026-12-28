import { useEffect, useRef } from 'react';
import type { LanguageCode } from '../../../data/i18n';
import type { AppFeatureSlide } from '../../../data/appFeatureSlides';
import {
  drawStudioBackdrop,
  drawStudioFrameRim,
  type SceneCtx,
} from './canvasPrimitives';
import { drawSceneLivePartA } from './scenesLivePartA';
import { drawSceneLivePartB } from './scenesLivePartB';
import { drawSceneUpcoming } from './scenesUpcoming';

interface AppSlideCanvasProps {
  slide: AppFeatureSlide;
  lang: LanguageCode;
  zoomed?: boolean;
}

function drawSlideScene(slide: AppFeatureSlide, s: SceneCtx) {
  const handled =
    drawSceneLivePartA(slide.id, s) ||
    drawSceneLivePartB(slide.id, s) ||
    drawSceneUpcoming(slide.id, s);

  if (!handled) {
    // Rich dark-studio fallback — never blank or tiny white icon box
    drawStudioBackdrop(s, slide.accentA, slide.accentB, {
      topBarTitle: s.isHi ? slide.titleHi : slide.titleEn,
      topBarBadge: s.isHi ? slide.chipHi : slide.chipEn,
      badgeColor: slide.accentA,
    });
  }
  drawStudioFrameRim(s.ctx, s.w, s.h);
}

/**
 * Photorealistic dark-studio HTML5 <canvas> slide renderer with:
 * - explicit container dimensions (width: 100%; height: 220px inline / 260px+ zoomed)
 * - devicePixelRatio capped at 1.5
 * - auto-pause when offscreen, document.hidden, or prefers-reduced-motion: reduce
 */
export function AppSlideCanvas({ slide, lang, zoomed = false }: AppSlideCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isHi = lang === 'hi';

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let visible = true;
    const startTime = performance.now();
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 320;
    let height = zoomed ? 260 : 220;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width || 320));
      height = Math.max(220, Math.round(rect.height || (zoomed ? 260 : 220)));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now: number) => {
      const elapsed = reducedMotion ? 1.2 : (now - startTime) * 0.001;
      drawSlideScene(slide, { ctx, w: width, h: height, t: elapsed, isHi, zoomed });
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      render(now);
      if (visible && !document.hidden && !reducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || !visible || document.hidden || reducedMotion) return;
      rafId = requestAnimationFrame(tick);
    };

    resize();
    render(performance.now());

    const ro = new ResizeObserver(() => {
      resize();
      render(performance.now());
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          render(performance.now());
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (visible) {
        render(performance.now());
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [slide, isHi, zoomed]);

  return (
    <div
      ref={hostRef}
      data-testid={`live-slide-canvas-${slide.id}`}
      style={{
        width: '100%',
        height: zoomed ? '260px' : '220px',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="rounded-xl bg-black border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-label={isHi ? slide.titleHi : slide.titleEn}
      />
    </div>
  );
}
