import { useRef, useState } from 'react';
import { Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { getLocalizedCorporateSlides } from '../data/corporateSlides';
import type { LanguageCode } from '../data/i18n';
import {
  clampSlideIndex,
  formatSlideCounter,
  nextSlideIndex,
  prevSlideIndex,
  resolveSwipeDirection,
} from '../utils/carousel';
import {
  computeTiltParallax,
  REST_TILT_PARALLAX,
  type TiltParallaxState,
} from '../utils/tiltParallax';

interface AboutCorporateShowcaseProps {
  lang: LanguageCode;
}

export function RRCrownEmblem({
  size = 28,
  glowTone = 'gold',
}: {
  size?: number;
  glowTone?: 'gold' | 'violet' | 'cyan';
}) {
  const strokeColor =
    glowTone === 'violet' ? '#d8b4fe' : glowTone === 'cyan' ? '#67e8f9' : '#fcd34d';
  const fillGlow =
    glowTone === 'violet'
      ? 'drop-shadow(0 0 8px rgba(168,85,247,0.85))'
      : glowTone === 'cyan'
      ? 'drop-shadow(0 0 8px rgba(34,211,238,0.8))'
      : 'drop-shadow(0 0 8px rgba(245,158,11,0.85))';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ filter: fillGlow }}
      className="shrink-0"
    >
      {/* Royal Crown Geometry above Interlocking RR Shield */}
      <path
        d="M7 10L11.5 4.5L18 9L24.5 4.5L29 10H7Z"
        fill={strokeColor}
        fillOpacity="0.28"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect
        x="4"
        y="12.5"
        width="28"
        height="20"
        rx="5"
        fill="rgba(8,10,18,0.82)"
        stroke={strokeColor}
        strokeWidth="1.6"
      />
      {/* Left R */}
      <path
        d="M8.5 28V16.8H13.6C15.3 16.8 16.4 17.9 16.4 19.6C16.4 20.9 15.6 22 14.3 22.35L16.9 28H14.4L12.1 22.75H10.7V28H8.5ZM10.7 21H13.2C13.95 21 14.4 20.45 14.4 19.7C14.4 18.95 13.95 18.4 13.2 18.4H10.7V21Z"
        fill="#ffffff"
      />
      {/* Right R */}
      <path
        d="M19.2 28V16.8H24.3C26 16.8 27.1 17.9 27.1 19.6C27.1 20.9 26.3 22 25 22.35L27.6 28H25.1L22.8 22.75H21.4V28H19.2ZM21.4 21H23.9C24.65 21 25.1 20.45 25.1 19.7C25.1 18.95 24.65 18.4 23.9 18.4H21.4V21Z"
        fill={strokeColor}
      />
    </svg>
  );
}

const GLOW_RING_MAP: Record<'gold' | 'violet' | 'cyan', string> = {
  gold: 'border-amber-300/45 shadow-[0_0_24px_rgba(245,158,11,0.38)]',
  violet: 'border-purple-300/45 shadow-[0_0_24px_rgba(168,85,247,0.42)]',
  cyan: 'border-cyan-300/45 shadow-[0_0_24px_rgba(34,211,238,0.38)]',
};

export function AboutCorporateShowcase({ lang }: AboutCorporateShowcaseProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [motionState, setMotionState] = useState<TiltParallaxState>(REST_TILT_PARALLAX);
  const swipeStartX = useRef<number | null>(null);

  const slides = getLocalizedCorporateSlides(lang);
  const total = slides.length;
  const safeIdx = clampSlideIndex(slideIdx, total);
  const active = slides[safeIdx];

  const goPrev = () => setSlideIdx((c) => prevSlideIndex(c, total));
  const goNext = () => setSlideIdx((c) => nextSlideIndex(c, total));

  const updateTilt = (clientX: number, clientY: number, el: HTMLElement) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setMotionState(computeTiltParallax(clientX, clientY, el.getBoundingClientRect()));
  };

  const resetTilt = () => setMotionState(REST_TILT_PARALLAX);

  return (
    <div
      data-testid="about-corporate-carousel"
      data-slide-index={safeIdx}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (!t) return;
        swipeStartX.current = t.clientX;
        updateTilt(t.clientX, t.clientY, e.currentTarget);
      }}
      onTouchMove={(e) => {
        const t = e.touches[0];
        if (!t) return;
        updateTilt(t.clientX, t.clientY, e.currentTarget);
      }}
      onTouchEnd={(e) => {
        if (swipeStartX.current !== null) {
          const endX = e.changedTouches[0]?.clientX ?? swipeStartX.current;
          const dir = resolveSwipeDirection(endX - swipeStartX.current);
          if (dir === 'next') goNext();
          if (dir === 'prev') goPrev();
          swipeStartX.current = null;
        }
        resetTilt();
      }}
      onPointerDown={(e) => {
        if (e.pointerType === 'touch') return;
        swipeStartX.current = e.clientX;
        updateTilt(e.clientX, e.clientY, e.currentTarget);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        updateTilt(e.clientX, e.clientY, e.currentTarget);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch' || swipeStartX.current === null) return;
        const dir = resolveSwipeDirection(e.clientX - swipeStartX.current);
        swipeStartX.current = null;
        if (dir === 'next') goNext();
        if (dir === 'prev') goPrev();
      }}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(1200px) rotateX(${motionState.rx * 0.6}deg) rotateY(${motionState.ry * 0.6}deg)`,
        transition: motionState.active
          ? 'transform 95ms ease-out'
          : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="relative h-full min-h-[340px] sm:min-h-[390px] rounded-2xl border overflow-hidden select-none touch-pan-y will-change-transform theme-surface bg-slate-950"
    >
      {/* Dynamic Glass Edge Highlight Tracking Pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-2xl transition-opacity duration-200"
        style={{
          opacity: motionState.active ? 1 : 0.6,
          padding: '1px',
          background: motionState.active
            ? `radial-gradient(300px circle at ${motionState.glareX}% ${motionState.glareY}%, var(--glass-edge), var(--glass-edge-accent) 44%, transparent 74%)`
            : 'linear-gradient(180deg, var(--glass-edge), transparent 40%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Horizontal 15-Slide Track */}
      <div
        className="flex h-full transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: `${total * 100}%`,
          transform: `translate3d(-${(safeIdx * 100) / total}%, 0, 0)`,
        }}
      >
        {slides.map((slide) => {
          const isFallback = failedSlides[slide.id] === true;
          return (
            <div
              key={slide.id}
              style={{ width: `${100 / total}%` }}
              className="relative h-full shrink-0 overflow-hidden bg-slate-950"
            >
              {!isFallback ? (
                <img
                  src={slide.image}
                  alt={`${slide.title} — ${slide.subtitle}`}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  onError={() =>
                    setFailedSlides((prev) =>
                      prev[slide.id] ? prev : { ...prev, [slide.id]: true }
                    )
                  }
                  style={{
                    transform: `translate3d(${motionState.bgX}px, ${motionState.bgY}px, 0) scale(${
                      motionState.active ? 1.055 : 1.025
                    })`,
                    transition: motionState.active
                      ? 'transform 110ms ease-out'
                      : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-950">
                  <Building2 className="w-10 h-10 text-amber-300 mb-3" aria-hidden="true" />
                  <div className="font-display text-lg font-bold text-white">
                    {COMPANY_INFO.brand}
                  </div>
                </div>
              )}

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-slate-950/45"
              />

              {/* Integrated Architectural Signage Lockup with Glowing RR Crown Emblem & RR Tech Labs */}
              <div
                data-testid={`corp-brand-signage-${slide.id}`}
                className={`pointer-events-none absolute z-10 inline-flex items-center gap-2.5 px-3 py-2 rounded-xl backdrop-blur-md bg-slate-950/70 border ${
                  GLOW_RING_MAP[slide.glowTone]
                } ${
                  slide.signagePosition === 'hologram'
                    ? 'top-14 left-1/2 -translate-x-1/2'
                    : slide.signagePosition === 'facade'
                    ? 'top-14 left-4'
                    : slide.signagePosition === 'nameplate'
                    ? 'top-14 right-4'
                    : 'top-14 left-4'
                }`}
              >
                <RRCrownEmblem size={28} glowTone={slide.glowTone} />
                <div className="leading-tight">
                  <div className="text-[11px] font-display font-extrabold tracking-wide text-white whitespace-nowrap">
                    RR Tech Labs
                  </div>
                  <div className="text-[9.5px] font-mono text-amber-200/95 whitespace-nowrap">
                    {slide.signageTag}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Overlay: 1 / 12 Counter + Landmark Floor Label */}
      <div className="pointer-events-none absolute top-3 inset-x-3.5 z-20 flex items-center justify-between gap-2">
        <span
          data-testid="about-carousel-counter"
          className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tabular-nums backdrop-blur-md bg-slate-950/75 text-white border border-white/20 shadow-xs"
        >
          {formatSlideCounter(safeIdx, total)}
        </span>
        <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold backdrop-blur-md bg-slate-950/75 text-amber-200 border border-amber-300/30 shadow-xs">
          {active.floorLabel}
        </span>
      </div>

      {/* Left / Right Circular Glass Arrows */}
      <button
        type="button"
        data-testid="about-carousel-prev"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        aria-label={lang === 'hi' ? 'पिछली कॉर्पोरेट स्लाइड' : 'Previous corporate slide'}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full backdrop-blur-md bg-slate-950/75 border border-white/25 text-white flex items-center justify-center shadow-lg hover:bg-slate-900 hover:border-white/60 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        data-testid="about-carousel-next"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label={lang === 'hi' ? 'अगली कॉर्पोरेट स्लाइड' : 'Next corporate slide'}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full backdrop-blur-md bg-slate-950/75 border border-white/25 text-white flex items-center justify-center shadow-lg hover:bg-slate-900 hover:border-white/60 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Bottom Frosted Glass Plaque + 12 Dot Indicators */}
      <div className="absolute inset-x-3 bottom-3 z-20 flex flex-col gap-2 pointer-events-none">
        <div
          style={{
            transform: `translate3d(${motionState.fgX * 0.7}px, ${motionState.fgY * 0.7}px, 0)`,
            transition: motionState.active
              ? 'transform 110ms ease-out'
              : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="rounded-xl backdrop-blur-xl bg-slate-950/75 border border-white/20 px-3.5 py-2.5 shadow-xl"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="font-display text-sm font-bold text-white leading-tight truncate">
              {active.title}
            </div>
            <span className="text-[10px] font-semibold text-amber-300 whitespace-nowrap shrink-0">
              RR Tech Labs
            </span>
          </div>
          <p className="text-[11px] text-slate-200/90 mt-0.5 line-clamp-2 leading-snug">
            {active.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'hi' ? 'कॉर्पोरेट स्लाइड्स' : 'Corporate showcase slides'}
          className="pointer-events-auto self-center flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-md bg-slate-950/75 border border-white/20 shadow-md"
        >
          {slides.map((slide, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${idx + 1} / ${total}: ${slide.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isSelected ? 'w-4 bg-amber-300' : 'w-1.5 bg-white/40 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
