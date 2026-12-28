import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, Download } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';

export type LiquidWaveState = 'idle' | 'active' | 'done';

export interface LiquidWaveButtonProps {
  /** Idle label displayed when not downloading/exporting */
  idleLabel: string;
  /** Optional Hindi idle label */
  idleLabelHi?: string;
  /** Current state of the download/export operation */
  state: LiquidWaveState;
  /** Real progress percentage from 0 to 100 */
  progress: number;
  /** Language code for EN / हिंदी sync */
  lang: LanguageCode;
  /** Click handler to trigger export/download */
  onClick: () => void;
  /** Optional disabled flag */
  disabled?: boolean;
  /** Optional custom active label override */
  activeLabelEn?: string;
  activeLabelHi?: string;
  /** Optional done label override */
  doneLabelEn?: string;
  doneLabelHi?: string;
  /** Optional test ID */
  testId?: string;
  /** Optional extra className */
  className?: string;
}

interface BurstParticle {
  id: number;
  tx: string;
  ty: string;
  size: number;
  color: string;
  shape: 'circle' | 'spark' | 'diamond';
  rot: string;
  delay: string;
  dur: string;
  scale: number;
}

const BURST_COLORS = ['#FFFFFF', '#38BDF8', '#C084FC', '#FB923C', '#34D399', '#FDE047', '#F472B6'];

function buildBurstParticles(seed: number): BurstParticle[] {
  const count = 28;
  return Array.from({ length: count }, (_, i) => {
    const angle = ((Math.PI * 2) / count) * i + ((seed * 19 + i * 11) % 10 - 5) * 0.035;
    const isOuter = i % 3 === 0;
    const dist = (isOuter ? 62 : 40) + ((i * 29 + seed * 13) % 34);
    const tx = `${Math.round(Math.cos(angle) * dist * 1.48)}px`;
    const ty = `${Math.round(Math.sin(angle) * dist - 6)}px`;
    const shapes: Array<'circle' | 'spark' | 'diamond'> = ['spark', 'circle', 'spark', 'diamond'];
    const shape = shapes[(i + seed) % shapes.length];
    return {
      id: seed * 100 + i,
      tx,
      ty,
      size: shape === 'spark' ? (isOuter ? 11 : 8) : 4 + (i % 3),
      color: BURST_COLORS[(i + seed) % BURST_COLORS.length],
      shape,
      rot: `${(i % 2 === 0 ? 1 : -1) * (150 + ((i * 41) % 210))}deg`,
      delay: `${(i % 5) * 26}ms`,
      dur: `${580 + (i % 5) * 70}ms`,
      scale: shape === 'circle' ? 0.5 : 1,
    };
  });
}

/**
 * Pure CSS + Inline SVG 60fps Liquid Wave Progress Button with 100% Particle Burst.
 * - Idle: smoked dark pill (`min-height: 44px; border-radius: 999px`) with top specular glass rim.
 * - Active: dual-layer translucent wave crest using `translate3d` + vertical fill 0%–100%.
 * - Done (100%): radial multi-color particle burst + shock ring + checkmark flash before reset.
 * - Auto-pauses animation when `document.hidden` is true or `prefers-reduced-motion: reduce`.
 */
export function LiquidWaveButton({
  idleLabel,
  idleLabelHi,
  state,
  progress,
  lang,
  onClick,
  disabled = false,
  activeLabelEn = 'Downloading',
  activeLabelHi = 'डाउनलोड हो रहा है',
  doneLabelEn = 'Completed',
  doneLabelHi = 'पूर्ण हुआ',
  testId = 'liquid-wave-btn',
  className = '',
}: LiquidWaveButtonProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const prevStateRef = useRef<LiquidWaveState>(state);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const syncPause = () => {
      setIsPaused(document.hidden || Boolean(mq?.matches));
    };

    syncPause();
    document.addEventListener('visibilitychange', syncPause);
    mq?.addEventListener?.('change', syncPause);

    return () => {
      document.removeEventListener('visibilitychange', syncPause);
      mq?.removeEventListener?.('change', syncPause);
    };
  }, []);

  // Trigger particle burst once upon transitioning to 'done' (100% completion)
  useEffect(() => {
    if (prevStateRef.current !== 'done' && state === 'done') {
      if (!isPaused) {
        setBurstKey((prev) => {
          const next = prev + 1;
          setParticles(buildBurstParticles(next));
          return next;
        });
      }
    } else if (state === 'idle' && particles.length > 0) {
      setParticles([]);
    }
    prevStateRef.current = state;
  }, [state, isPaused, particles.length]);

  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const isActive = state === 'active';
  const isDone = state === 'done';
  const displayIdle = lang === 'hi' && idleLabelHi ? idleLabelHi : idleLabel;
  const displayActive = lang === 'hi' ? activeLabelHi : activeLabelEn;
  const displayDone = lang === 'hi' ? doneLabelHi : doneLabelEn;

  const fillHeightPct = isDone ? 100 : isActive ? clamped : 0;

  return (
    <div className="relative inline-flex items-center justify-center overflow-visible">
      {/* 100% Completion Shock Ring & Multi-Color Particle Burst */}
      {isDone && !isPaused && particles.length > 0 && (
        <div
          key={burstKey}
          aria-hidden="true"
          data-testid={`${testId}-burst`}
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-visible"
        >
          <span
            className="liquid-flash-glow absolute inset-0 rounded-full"
          />
          <span
            className="liquid-burst-ring absolute inset-0 rounded-full border-2 border-emerald-200/90 shadow-[0_0_28px_rgba(52,211,153,0.85),inset_0_0_18px_rgba(56,189,248,0.55)]"
          />
          <span
            className="liquid-burst-ring-outer absolute inset-0 rounded-full border border-sky-300/75 shadow-[0_0_32px_rgba(192,132,252,0.55)]"
          />
          {particles.map((p) => {
            const style = {
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': p.rot,
              '--delay': p.delay,
              '--dur': p.dur,
              '--sc': p.scale,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.shape === 'spark' ? 'transparent' : p.color,
              boxShadow: p.shape === 'spark' ? 'none' : `0 0 12px ${p.color}`,
              filter: p.shape === 'spark' ? `drop-shadow(0 0 6px ${p.color})` : undefined,
            } as CSSProperties;

            if (p.shape === 'spark') {
              return (
                <svg
                  key={p.id}
                  style={style}
                  viewBox="0 0 12 12"
                  className="liquid-sparkle absolute"
                >
                  <path
                    d="M6 0L7.35 4.65L12 6L7.35 7.35L6 12L4.65 7.35L0 6L4.65 4.65Z"
                    fill={p.color}
                  />
                </svg>
              );
            }

            return (
              <span
                key={p.id}
                style={style}
                className={`liquid-particle absolute ${
                  p.shape === 'diamond' ? 'rounded-[2px]' : 'rounded-full'
                }`}
              />
            );
          })}
        </div>
      )}

      <button
        type="button"
        data-testid={testId}
        data-state={state}
        data-progress={clamped}
        disabled={disabled || isActive}
        aria-busy={isActive}
        aria-live="polite"
        onClick={() => {
          if (!disabled && !isActive && !isDone) {
            onClick();
          }
        }}
        className={`liquid-wave-btn relative inline-flex items-center justify-center min-h-[44px] rounded-full px-5 overflow-hidden select-none text-xs sm:text-sm font-semibold cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 active:scale-[0.985] ${
          isDone
            ? 'border-emerald-400/80'
            : isActive
              ? 'border-purple-400/70'
              : 'border-white/15 hover:border-purple-400/55'
        } ${className}`}
        style={{
          borderWidth: '1px',
          borderStyle: 'solid',
          backgroundColor: 'rgba(10, 10, 15, 0.78)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: isDone
            ? 'inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 0 28px -2px rgba(52, 211, 153, 0.65), 0 10px 24px -10px rgba(0, 0, 0, 0.88)'
            : isActive
              ? 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 0 24px -4px rgba(168, 85, 247, 0.56), 0 10px 24px -10px rgba(0, 0, 0, 0.88)'
              : 'inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 10px 24px -10px rgba(0, 0, 0, 0.85)',
        }}
      >
        {/* Rising Liquid Fill Container (Pure CSS + Inline SVG Dual-Layer Wave Mask) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-[height] duration-150 ease-out"
          style={{ height: `${fillHeightPct}%` }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: isDone
                ? 'linear-gradient(180deg, rgba(52, 211, 153, 0.58) 0%, rgba(16, 185, 129, 0.82) 100%)'
                : 'linear-gradient(180deg, rgba(192, 132, 252, 0.45) 0%, rgba(56, 189, 248, 0.62) 55%, rgba(52, 211, 153, 0.72) 100%)',
            }}
          />

          {(isActive || isDone) && (
            <div
              className={`absolute left-0 right-0 -top-[14px] h-[16px] overflow-hidden ${
                isPaused ? 'liquid-wave-paused' : ''
              }`}
            >
              <svg
                className="liquid-wave-layer-b absolute bottom-0 left-0 h-[16px] w-[200%]"
                viewBox="0 0 288 16"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,8 C24,14 48,2 72,8 C96,14 120,2 144,8 C168,14 192,2 216,8 C240,14 264,2 288,8 L288,16 L0,16 Z"
                  fill={isDone ? 'rgba(52, 211, 153, 0.35)' : 'rgba(56, 189, 248, 0.48)'}
                />
              </svg>
              <svg
                className="liquid-wave-layer-a absolute bottom-0 left-0 h-[16px] w-[200%]"
                viewBox="0 0 288 16"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,9 C24,3 48,15 72,9 C96,3 120,15 144,9 C168,3 192,15 216,9 C240,3 264,15 288,9 L288,16 L0,16 Z"
                  fill={isDone ? 'rgba(16, 185, 129, 0.66)' : 'rgba(192, 132, 252, 0.58)'}
                />
              </svg>
            </div>
          )}
        </div>

        {/* Top specular glass rim highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent z-10"
        />

        {/* Foreground Label + Arabic Numerals Progress */}
        <span className="relative z-20 flex items-center justify-between w-full gap-3">
          {isActive ? (
            <>
              <span className="inline-flex items-center gap-2 truncate text-sky-100">
                <Download className="w-3.5 h-3.5 text-sky-200 shrink-0 animate-pulse" aria-hidden="true" />
                <span className="truncate">{displayActive}</span>
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-amber-200 shrink-0">
                {clamped}%
              </span>
            </>
          ) : isDone ? (
            <span className="liquid-done-pop inline-flex items-center justify-center gap-1.5 w-full text-emerald-100">
              <Check className="w-4 h-4 text-emerald-200 shrink-0" aria-hidden="true" />
              <span>{displayDone}</span>
              <span className="font-mono text-xs tabular-nums text-amber-200 ml-1">100%</span>
            </span>
          ) : (
            <span className="inline-flex items-center justify-center gap-2 w-full">
              <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="rr-gradient-text font-bold whitespace-nowrap">
                {displayIdle}
              </span>
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
