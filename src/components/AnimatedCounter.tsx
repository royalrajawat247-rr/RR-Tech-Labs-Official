import { useEffect, useRef, useState } from 'react';
import { formatMetricCount, sanitizeMetricCount } from '../utils/appAnalytics';

interface AnimatedCounterProps {
  /** Target numeric metric value */
  value: number;
  /** Transition duration in milliseconds (default 600ms) */
  durationMs?: number;
  /** Optional custom formatter (defaults to formatMetricCount) */
  formatter?: (val: number) => string;
  /** Optional CSS className */
  className?: string;
}

/**
 * Smooth counting number transition component for analytics telemetry updates.
 * Uses requestAnimationFrame with cubic ease-out, standard Arabic numerals (`tabular-nums`),
 * and snaps immediately when `document.hidden` is true or `prefers-reduced-motion: reduce`.
 */
export function AnimatedCounter({
  value,
  durationMs = 600,
  formatter = formatMetricCount,
  className = '',
}: AnimatedCounterProps) {
  const safeTarget = sanitizeMetricCount(value);
  const [displayValue, setDisplayValue] = useState<number>(safeTarget);
  const [isPulsing, setIsPulsing] = useState(false);

  const prevValueRef = useRef<number>(safeTarget);
  const rafRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const startVal = prevValueRef.current;
    if (startVal === safeTarget) return;

    prevValueRef.current = safeTarget;

    const reducedMotion =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    if (reducedMotion || (typeof document !== 'undefined' && document.hidden)) {
      setDisplayValue(safeTarget);
      return;
    }

    setIsPulsing(true);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setIsPulsing(false);
    }, durationMs);

    const startTime = performance.now();
    const delta = safeTarget - startVal;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = t >= 1 ? safeTarget : Math.round(startVal + delta * eased);

      setDisplayValue(nextVal);

      if (t < 1 && !document.hidden) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayValue(safeTarget);
        rafRef.current = null;
      }
    };

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [safeTarget, durationMs]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  return (
    <span
      className={`tabular-nums inline-block transition-transform duration-300 ${
        isPulsing ? 'scale-[1.06] text-amber-200' : 'scale-100'
      } ${className}`}
    >
      {formatter(displayValue)}
    </span>
  );
}
