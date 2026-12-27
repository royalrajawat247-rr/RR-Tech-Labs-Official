import { useEffect, useState } from 'react';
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

/**
 * Pure CSS + Inline SVG 60fps Liquid Wave Progress Button.
 * - Idle: smoked dark pill (`min-height: 44px; border-radius: 999px`) with top specular glass rim.
 * - Active: dual-layer translucent wave crest using `translate3d` + vertical fill 0%–100%.
 * - Done: crisp checkmark flash before resetting.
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

  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const isActive = state === 'active';
  const isDone = state === 'done';
  const displayIdle = lang === 'hi' && idleLabelHi ? idleLabelHi : idleLabel;
  const displayActive = lang === 'hi' ? activeLabelHi : activeLabelEn;
  const displayDone = lang === 'hi' ? doneLabelHi : doneLabelEn;

  // Vertical fill offset: 100% progress fills entire pill smoothly
  const fillHeightPct = isDone ? 100 : isActive ? clamped : 0;

  return (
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
      className={`liquid-wave-btn relative inline-flex items-center justify-center min-h-[44px] rounded-full px-5 overflow-hidden select-none text-xs sm:text-sm font-semibold text-white cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 active:scale-[0.985] ${
        isDone ? 'border-emerald-400/70' : isActive ? 'border-purple-400/65' : 'border-white/15 hover:border-purple-400/50'
      } ${className}`}
      style={{
        borderWidth: '1px',
        borderStyle: 'solid',
        backgroundColor: 'rgba(10, 10, 15, 0.78)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        boxShadow: isDone
          ? 'inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 0 24px -4px rgba(16, 185, 129, 0.55), 0 10px 24px -10px rgba(0, 0, 0, 0.88)'
          : isActive
            ? 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 0 24px -4px rgba(168, 85, 247, 0.52), 0 10px 24px -10px rgba(0, 0, 0, 0.88)'
            : 'inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 10px 24px -10px rgba(0, 0, 0, 0.85)',
      }}
    >
      {/* Rising Liquid Fill Container (Pure CSS + Inline SVG Dual-Layer Wave Mask) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-[height] duration-150 ease-out"
        style={{
          height: `${fillHeightPct}%`,
        }}
      >
        {/* Solid translucent gradient liquid body */}
        <div
          className="absolute inset-0"
          style={{
            background: isDone
              ? 'linear-gradient(180deg, rgba(16, 185, 129, 0.55) 0%, rgba(5, 150, 105, 0.82) 100%)'
              : 'linear-gradient(180deg, rgba(168, 85, 247, 0.42) 0%, rgba(99, 102, 241, 0.62) 55%, rgba(56, 189, 248, 0.72) 100%)',
          }}
        />

        {/* Dual-layer translucent SVG wave crests riding above fill height */}
        {(isActive || isDone) && (
          <div
            className={`absolute left-0 right-0 -top-[14px] h-[16px] overflow-hidden ${
              isPaused ? 'liquid-wave-paused' : ''
            }`}
          >
            {/* Back wave crest */}
            <svg
              className="liquid-wave-layer-b absolute bottom-0 left-0 h-[16px] w-[200%]"
              viewBox="0 0 288 16"
              preserveAspectRatio="none"
            >
              <path
                d="M0,8 C24,14 48,2 72,8 C96,14 120,2 144,8 C168,14 192,2 216,8 C240,14 264,2 288,8 L288,16 L0,16 Z"
                fill={isDone ? 'rgba(52, 211, 153, 0.35)' : 'rgba(56, 189, 248, 0.42)'}
              />
            </svg>
            {/* Front wave crest */}
            <svg
              className="liquid-wave-layer-a absolute bottom-0 left-0 h-[16px] w-[200%]"
              viewBox="0 0 288 16"
              preserveAspectRatio="none"
            >
              <path
                d="M0,9 C24,3 48,15 72,9 C96,3 120,15 144,9 C168,3 192,15 216,9 C240,3 264,15 288,9 L288,16 L0,16 Z"
                fill={isDone ? 'rgba(16, 185, 129, 0.62)' : 'rgba(168, 85, 247, 0.56)'}
              />
            </svg>
          </div>
        )}
      </div>

      {/* Subtle top specular glass rim highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent z-10"
      />

      {/* Foreground Label + Arabic Numerals Progress */}
      <span className="relative z-20 flex items-center justify-between w-full gap-3">
        {isActive ? (
          <>
            <span className="inline-flex items-center gap-2 truncate">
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
            <span className="font-mono text-xs tabular-nums text-emerald-200/90 ml-1">100%</span>
          </span>
        ) : (
          <span className="inline-flex items-center justify-center gap-2 w-full">
            <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="bg-gradient-to-r from-white via-purple-200 to-amber-200 bg-clip-text text-transparent whitespace-nowrap">
              {displayIdle}
            </span>
          </span>
        )}
      </span>
    </button>
  );
}
