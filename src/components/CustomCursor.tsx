import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'interactive' | 'drag';

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, summary, [role="tab"], [role="button"], [data-cursor="interactive"]';
const DRAG_SELECTOR =
  '[data-testid="hero-3d-canvas"], [data-testid="studio-3d-canvas"]';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      setVisible(true);
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);

      const target = e.target as Element | null;
      if (target?.closest(INTERACTIVE_SELECTOR)) {
        setMode((prev) => (prev === 'interactive' ? prev : 'interactive'));
      } else if (target?.closest(DRAG_SELECTOR)) {
        setMode((prev) => (prev === 'drag' ? prev : 'drag'));
      } else {
        setMode((prev) => (prev === 'default' ? prev : 'default'));
      }
    };

    const handlePointerDown = () => setPressed(true);
    const handlePointerUp = () => setPressed(false);
    const handleMouseLeave = () => setVisible(false);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf([dot, ring]);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const ringScale = pressed
      ? 0.85
      : mode === 'interactive'
      ? 1.65
      : mode === 'drag'
      ? 1.85
      : 1;

    const dotScale = pressed ? 0.7 : mode === 'interactive' ? 0.45 : 1;

    gsap.to(ring, {
      scale: ringScale,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    gsap.to(dot, {
      scale: dotScale,
      duration: 0.16,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, [enabled, mode, pressed]);

  if (!enabled) return null;

  return (
    <div
      data-testid="custom-cursor"
      data-cursor-mode={mode}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        style={
          mode === 'interactive'
            ? {
                borderColor: 'var(--accent)',
                backgroundColor: 'var(--accent-soft)',
              }
            : undefined
        }
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border transition-colors duration-200 flex items-center justify-center ${
          mode === 'interactive'
            ? ''
            : mode === 'drag'
            ? 'border-slate-900/70 bg-slate-900/5 dark:border-white/80 dark:bg-white/10'
            : 'border-slate-900/35 dark:border-white/40'
        }`}
      >
        {mode === 'drag' && (
          <span className="text-[7px] font-mono font-semibold tracking-wider text-slate-900 dark:text-white uppercase">
            3D
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        style={mode === 'interactive' ? { backgroundColor: 'var(--accent)' } : undefined}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full transition-colors duration-150 ${
          mode === 'interactive' ? '' : 'bg-slate-900 dark:bg-white'
        }`}
      />
    </div>
  );
}
