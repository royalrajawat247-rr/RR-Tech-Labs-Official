import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import type { AppFeatureSlide } from '../data/appFeatureSlides';
import { AppSlideLiveScreen } from './AppSlideLiveScreen';

interface AppFeatureCarouselProps {
  appName: string;
  slides: readonly AppFeatureSlide[];
  slideImages?: readonly (string | undefined)[];
  lang: LanguageCode;
  externalZoomOpen?: boolean;
  onExternalZoomClose?: () => void;
}

/**
 * Smooth touch-swipeable horizontal 5-slide carousel (`scroll-snap-type: x mandatory`)
 * displaying realistic live animated mini app-UI screens with `1/5`–`5/5` counter badge,
 * dot indicators, and a full-size Zoom modal rendering the exact same live screen.
 */
export function AppFeatureCarousel({
  appName,
  slides,
  slideImages,
  lang,
  externalZoomOpen = false,
  onExternalZoomClose,
}: AppFeatureCarouselProps) {
  const isHi = lang === 'hi';
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const isModalOpen = zoomOpen || externalZoomOpen;
  const closeZoom = () => {
    setZoomOpen(false);
    onExternalZoomClose?.();
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeZoom();
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % slides.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen, slides.length]);

  const scrollToSlide = (idx: number) => {
    const safe = Math.max(0, Math.min(slides.length - 1, idx));
    setActiveIndex(safe);
    const el = scrollRef.current;
    if (el) {
      el.scrollTo({ left: el.clientWidth * safe, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < slides.length) {
      setActiveIndex(nextIdx);
    }
  };

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <>
      <div className="relative mb-3 rounded-xl overflow-hidden border border-white/10 bg-black/80">
        {/* Counter Badge (1/5 .. 5/5) + Zoom Button */}
        <div className="absolute top-2 inset-x-2 z-10 flex items-center justify-between pointer-events-none">
          <span
            data-testid="slide-counter-badge"
            className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tabular-nums bg-black/85 border border-white/20 text-amber-200 backdrop-blur-md"
          >
            {activeIndex + 1}/{slides.length}
          </span>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={isHi ? `${appName} प्रीव्यू बड़ा करें` : `Zoom ${appName} feature preview`}
            className="pointer-events-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/85 border border-white/20 text-sky-200 hover:border-purple-400 cursor-pointer"
          >
            <Maximize2 className="w-2.5 h-2.5" aria-hidden="true" />
            <span>{isHi ? 'ज़ूम' : 'Zoom'}</span>
          </button>
        </div>

        {/* Touch-swipeable scroll-snap horizontal carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setZoomOpen(true);
              }}
              className="w-full shrink-0 snap-center p-2.5 pt-8 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-400"
            >
              <div className="w-full h-[220px] relative overflow-hidden">
                <AppSlideLiveScreen
                  slide={slide}
                  lang={lang}
                  imageOverride={slideImages?.[idx]}
                />
              </div>
              <div className="mt-2 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="text-[11.5px] font-bold rr-gradient-text-soft leading-tight">
                    {isHi ? slide.titleHi : slide.titleEn}
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-gray-300 leading-snug line-clamp-2 whitespace-normal break-words">
                    {isHi ? slide.captionHi : slide.captionEn}
                  </div>
                </div>
                <span className="mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-white/[0.06] border border-white/15 text-sky-200 shrink-0 whitespace-nowrap">
                  {isHi ? slide.chipHi : slide.chipEn}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Dot Indicators + Desktop Micro-Arrows */}
        <div className="flex items-center justify-between px-2.5 pb-2">
          <button
            type="button"
            onClick={() => scrollToSlide((activeIndex - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-gray-300 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label={`${appName} slides`}>
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Slide ${idx + 1} of ${slides.length}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'w-5 bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#34D399]'
                    : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide((activeIndex + 1) % slides.length)}
            aria-label="Next slide"
            className="w-6 h-6 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-gray-300 hover:text-white cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Fullscreen Tap-to-Zoom Lightbox Modal portaled to document.body so 3D card transforms never trap it */}
      {isModalOpen &&
        currentSlide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${appName} feature showcase`}
            onClick={closeZoom}
            className="fixed inset-0 z-[90] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-purple-400/45 bg-[#07070d] p-4 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-amber-300">
                    {activeIndex + 1}/{slides.length} • {isHi ? currentSlide.chipHi : currentSlide.chipEn}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold rr-gradient-text truncate">
                    {appName} — {isHi ? currentSlide.titleHi : currentSlide.titleEn}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeZoom}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center text-gray-200 hover:text-white cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 w-full h-[260px] relative overflow-hidden">
                <AppSlideLiveScreen
                  slide={currentSlide}
                  lang={lang}
                  zoomed
                  imageOverride={slideImages?.[activeIndex]}
                />
              </div>

              <p className="mt-3 text-xs sm:text-sm text-gray-200 leading-relaxed text-center">
                {isHi ? currentSlide.captionHi : currentSlide.captionEn}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/15 bg-white/[0.05] text-gray-200 hover:border-purple-400 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{isHi ? 'पिछला' : 'Prev'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeIndex === idx
                          ? 'w-6 bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#34D399]'
                          : 'w-2 bg-white/25'
                      }`}
                      aria-label={`View slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-white/15 bg-white/[0.05] text-gray-200 hover:border-purple-400 cursor-pointer"
                >
                  <span>{isHi ? 'अगला' : 'Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
