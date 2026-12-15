import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getLocalizedSlides } from '../data/appSlides';
import type { ProductApp } from '../data/catalog';
import type { LanguageCode } from '../data/i18n';
import {
  clampSlideIndex,
  formatSlideCounter,
  nextSlideIndex,
  prevSlideIndex,
  resolveSwipeDirection,
} from '../utils/carousel';
import type { TiltParallaxState } from '../utils/tiltParallax';
import { AppPhoneFrame } from './AppPhoneScreens';

interface AppSlideShowcaseProps {
  app: ProductApp;
  lang: LanguageCode;
  motionState: TiltParallaxState;
}

const TONE_BADGE_CLASSES: Record<
  'indigo' | 'emerald' | 'amber' | 'violet' | 'sky' | 'rose',
  string
> = {
  indigo: 'bg-indigo-500/25 text-indigo-100 border-indigo-300/35',
  emerald: 'bg-emerald-500/25 text-emerald-100 border-emerald-300/35',
  amber: 'bg-amber-500/25 text-amber-100 border-amber-300/35',
  violet: 'bg-purple-500/25 text-purple-100 border-purple-300/35',
  sky: 'bg-sky-500/25 text-sky-100 border-sky-300/35',
  rose: 'bg-rose-500/25 text-rose-100 border-rose-300/35',
};

export function AppSlideShowcase({ app, lang, motionState }: AppSlideShowcaseProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const swipeStartX = useRef<number | null>(null);

  const slides = getLocalizedSlides(app.id, lang);
  const total = slides.length;
  const safeIdx = clampSlideIndex(slideIdx, total);
  const current = slides[safeIdx];
  const statBadgeClass = TONE_BADGE_CLASSES[current.accentTone];

  const goPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideIdx((curr) => prevSlideIndex(curr, total));
  };

  const goNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideIdx((curr) => nextSlideIndex(curr, total));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? swipeStartX.current;
    const action = resolveSwipeDirection(endX - swipeStartX.current);
    swipeStartX.current = null;
    if (action === 'next') goNext();
    if (action === 'prev') goPrev();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || swipeStartX.current === null) return;
    const action = resolveSwipeDirection(e.clientX - swipeStartX.current);
    swipeStartX.current = null;
    if (action === 'next') goNext();
    if (action === 'prev') goPrev();
  };

  return (
    <div
      data-testid={`carousel-${app.id}`}
      data-slide-index={safeIdx}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative w-full bg-[#06080f] overflow-hidden border-b border-[var(--border-hairline)] select-none touch-pan-y flex flex-col"
    >
      {/* Interactive Smartphone Studio Stage */}
      <div className="relative h-[248px] sm:h-[264px] w-full overflow-hidden">
        {/* Subtle Architectural Grid Mesh Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Top Bar Overlay: Screen Index Counter & Feature Stat */}
        <div className="absolute top-2.5 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <span
            data-testid={`carousel-counter-${app.id}`}
            className="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold tabular-nums backdrop-blur-md bg-slate-950/75 text-white border border-white/20 shadow-xs"
          >
            {formatSlideCounter(safeIdx, total)}
          </span>
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border backdrop-blur-md shadow-xs ${statBadgeClass}`}
          >
            {current.stat}
          </span>
        </div>

        {/* Horizontal 10-Slide Smartphone UI Track */}
        <div
          className="flex h-full pt-4 transition-transform duration-300 ease-out"
          style={{
            width: `${total * 100}%`,
            transform: `translate3d(-${(safeIdx * 100) / total}%, 0, 0)`,
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              style={{
                width: `${100 / total}%`,
                transform: `translate3d(${motionState.bgX * 0.4}px, ${motionState.bgY * 0.4}px, 0)`,
                transition: motionState.active
                  ? 'transform 110ms ease-out'
                  : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative h-full shrink-0 overflow-hidden will-change-transform"
            >
              <AppPhoneFrame screenId={slide.id} lang={lang} />
            </div>
          ))}
        </div>

        {/* Left / Right Arrow Navigation Buttons (Margin Positioned — Never Cover Phone Screen) */}
        <button
          type="button"
          data-testid={`carousel-prev-${app.id}`}
          onClick={goPrev}
          aria-label={lang === 'hi' ? 'पिछली स्लाइड' : 'Previous feature slide'}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full backdrop-blur-md bg-slate-950/75 border border-white/25 text-white flex items-center justify-center shadow-sm hover:bg-slate-900 hover:border-white/55 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          data-testid={`carousel-next-${app.id}`}
          onClick={goNext}
          aria-label={lang === 'hi' ? 'अगली स्लाइड' : 'Next feature slide'}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full backdrop-blur-md bg-slate-950/75 border border-white/25 text-white flex items-center justify-center shadow-sm hover:bg-slate-900 hover:border-white/55 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Frosted Glass Caption & 10-Dot Stepper Bar */}
      <div className="relative border-t border-white/15 backdrop-blur-xl bg-slate-950/85 px-3.5 py-2 flex flex-col gap-1.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px opacity-80"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
          }}
        />
        <div>
          <div className="text-xs font-bold text-white leading-tight truncate">
            {current.title}
          </div>
          <div className="text-[11px] text-slate-300/90 truncate mt-0.5">
            {current.subtitle}
          </div>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'hi' ? 'फीचर स्लाइड्स' : 'Feature slides'}
          className="flex items-center justify-center gap-1"
        >
          {slides.map((slide, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${idx + 1} / ${total}: ${slide.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'w-4 bg-white'
                    : 'w-1.5 bg-white/35 hover:bg-white/70'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
