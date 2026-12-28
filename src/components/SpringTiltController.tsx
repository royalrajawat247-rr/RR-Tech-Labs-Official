import { useEffect } from 'react';
import {
  computeSpecularMetrics,
  computeTiltTarget,
  createTiltSpringState,
  DEFAULT_TILT_CONFIG,
  REST_TILT_VECTOR,
  stepSpringTilt,
  type TiltSpringState,
} from '../utils/springTilt';

const TILT_SELECTOR = '.smoked-card-hover';

/**
 * Global GPU-light spring-based 3D tilt controller for all smoked-glass cards.
 * Uses a single shared rAF loop that sleeps completely when idle, hidden, or
 * under `prefers-reduced-motion: reduce`.
 */
export function SpringTiltController() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia?.('(hover: none) and (pointer: coarse)');
    if (motionQuery?.matches || coarseQuery?.matches) return;

    const activeCards = new Map<HTMLElement, TiltSpringState>();
    let rafId: number | null = null;
    let lastTime = 0;

    const applyTransform = (el: HTMLElement, state: TiltSpringState) => {
      const { rx, ry, tz, gx, gy } = state.current;
      const spec = computeSpecularMetrics(state.current, DEFAULT_TILT_CONFIG.maxRotateDeg);
      el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--tilt-tz', `${tz.toFixed(2)}px`);
      el.style.setProperty('--tilt-gx', `${gx.toFixed(1)}%`);
      el.style.setProperty('--tilt-gy', `${gy.toFixed(1)}%`);
      el.style.setProperty('--tilt-sheen-angle', `${spec.sheenAngleDeg}deg`);
      el.style.setProperty('--tilt-sheen-x', `${spec.sheenX}%`);
      el.style.setProperty('--tilt-sheen-y', `${spec.sheenY}%`);
      el.style.setProperty('--tilt-intensity', spec.intensity.toFixed(3));
      el.style.setProperty('--tilt-shx', `${spec.shadowX}px`);
      el.style.setProperty('--tilt-shy', `${spec.shadowY}px`);
    };

    const clearTransform = (el: HTMLElement) => {
      el.style.removeProperty('--tilt-rx');
      el.style.removeProperty('--tilt-ry');
      el.style.removeProperty('--tilt-tz');
      el.style.removeProperty('--tilt-gx');
      el.style.removeProperty('--tilt-gy');
      el.style.removeProperty('--tilt-sheen-angle');
      el.style.removeProperty('--tilt-sheen-x');
      el.style.removeProperty('--tilt-sheen-y');
      el.style.removeProperty('--tilt-intensity');
      el.style.removeProperty('--tilt-shx');
      el.style.removeProperty('--tilt-shy');
      el.removeAttribute('data-tilting');
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    };

    const tick = (now: number) => {
      if (document.hidden || motionQuery?.matches) {
        for (const el of activeCards.keys()) clearTransform(el);
        activeCards.clear();
        stopLoop();
        return;
      }

      const dt = lastTime === 0 ? 1 / 60 : Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      for (const [el, state] of activeCards) {
        if (!el.isConnected) {
          activeCards.delete(el);
          continue;
        }
        const settled = stepSpringTilt(state, dt, DEFAULT_TILT_CONFIG);
        applyTransform(el, state);

        const isAtRest =
          settled &&
          state.target.rx === 0 &&
          state.target.ry === 0 &&
          state.target.tz === 0;

        if (isAtRest) {
          clearTransform(el);
          activeCards.delete(el);
        }
      }

      if (activeCards.size > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    };

    const ensureLoop = () => {
      if (rafId === null && !document.hidden && !motionQuery?.matches) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const getCard = (target: EventTarget | null): HTMLElement | null => {
      if (!(target instanceof Element)) return null;
      const el = target.closest(TILT_SELECTOR);
      return el instanceof HTMLElement ? el : null;
    };

    let currentHovered: HTMLElement | null = null;

    const releaseCard = (el: HTMLElement | null) => {
      if (!el) return;
      const state = activeCards.get(el);
      if (state) {
        state.target = { ...REST_TILT_VECTOR };
        el.removeAttribute('data-tilting');
        ensureLoop();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || document.hidden || motionQuery?.matches) return;
      const card = getCard(e.target);

      if (card !== currentHovered) {
        releaseCard(currentHovered);
        currentHovered = card;
      }

      if (!card) return;

      let state = activeCards.get(card);
      if (!state) {
        state = createTiltSpringState();
        activeCards.set(card, state);
      }

      card.setAttribute('data-tilting', 'true');
      state.target = computeTiltTarget(
        e.clientX,
        e.clientY,
        card.getBoundingClientRect(),
        DEFAULT_TILT_CONFIG
      );
      ensureLoop();
    };

    const onPointerLeaveWindow = () => {
      releaseCard(currentHovered);
      currentHovered = null;
    };

    const onVisibilityChange = () => {
      document.documentElement.classList.toggle('slides-paused', document.hidden);
      if (document.hidden) {
        for (const el of activeCards.keys()) clearTransform(el);
        activeCards.clear();
        currentHovered = null;
        stopLoop();
      }
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeaveWindow);
    window.addEventListener('blur', onPointerLeaveWindow);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeaveWindow);
      window.removeEventListener('blur', onPointerLeaveWindow);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      for (const el of activeCards.keys()) clearTransform(el);
      activeCards.clear();
      stopLoop();
    };
  }, []);

  return null;
}
