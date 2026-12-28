import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { LanguageCode } from '../../data/i18n';
import type { ServicePackageItem } from '../../utils/servicePackages';
import {
  getLocalizedSlideCaption,
  getLocalizedSlideTitle,
  PACKAGE_SLIDES,
} from '../../utils/servicePackageDemos';
import { PackageStudioScene } from './PackageStudioScene';
import { StudioKeyLightCanvas } from './StudioKeyLightCanvas';

interface PackageStudioShowcaseProps {
  packageId: ServicePackageItem['id'];
  lang: LanguageCode;
  slideIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenModal?: () => void;
  expanded?: boolean;
}

/**
 * Pure AMOLED (#000000) 16:9 Dark-Studio Showcase Frame with directional key light,
 * obsidian floor reflection, soft contact shadow, touch swipe, `<` / `>` buttons,
 * and `1/5` to `5/5` counter. Zero cluttered floating background text.
 */
export function PackageStudioShowcase({
  packageId,
  lang,
  slideIndex,
  onPrev,
  onNext,
  onOpenModal,
  expanded = false,
}: PackageStudioShowcaseProps) {
  const isHindi = lang === 'hi';
  const slides = PACKAGE_SLIDES[packageId];
  const current = slides[slideIndex % slides.length];
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 36) {
      if (delta < 0) onNext();
      else onPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    if ((e.target as HTMLElement).closest('button')) return;
    touchStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || touchStartX.current === null) return;
    const delta = e.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) onNext();
      else onPrev();
    }
  };

  return (
    <div
      data-testid={expanded ? `modal-stage-${packageId}` : `package-stage-${packageId}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={(e) => {
        e.stopPropagation();
        if (!expanded && onOpenModal) onOpenModal();
      }}
      className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-[#000000] border border-white/18 select-none shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_34px_-14px_rgba(0,0,0,0.98)] ${
        expanded ? '' : 'cursor-pointer'
      }`}
    >
      {/* Pure AMOLED Canvas Studio Key-Light & Obsidian Floor Reflection */}
      <StudioKeyLightCanvas packageId={packageId} slideIndex={slideIndex} />

      {/* Top Row: Slide Counter (1/5 - 5/5) + Expand Hint */}
      <div className="absolute top-2.5 inset-x-2.5 z-20 flex items-center justify-between pointer-events-none">
        <span
          data-testid={expanded ? `modal-slide-counter-${packageId}` : `pkg-slide-counter-${packageId}`}
          className="px-2 py-0.5 rounded-full border border-white/20 bg-black/80 backdrop-blur-md text-[10px] font-mono font-bold text-sky-200 tabular-nums"
        >
          {slideIndex + 1}/{slides.length}
        </span>

        {!expanded && onOpenModal && (
          <button
            type="button"
            data-testid={`pkg-open-modal-${packageId}`}
            aria-label={isHindi ? 'फुल प्रीव्यू खोलें' : 'Open full preview'}
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal();
            }}
            className="pointer-events-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/20 bg-black/80 hover:border-sky-400/60 text-[9.5px] font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            <Maximize2 className="w-2.5 h-2.5 text-sky-300" aria-hidden="true" />
            <span>{isHindi ? 'ज़ूम' : 'Zoom'}</span>
          </button>
        )}
      </div>

      {/* Main 3D Product Scene */}
      <div className="relative z-10 w-full h-full pb-6 pt-5 px-7">
        <PackageStudioScene packageId={packageId} slideIndex={slideIndex} expanded={expanded} />
      </div>

      {/* Left < Arrow Button */}
      <button
        type="button"
        data-testid={expanded ? `modal-prev-${packageId}` : `pkg-prev-${packageId}`}
        aria-label={isHindi ? 'पिछली स्लाइड' : 'Previous slide'}
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-black/78 hover:bg-black/95 hover:border-sky-400/65 text-slate-100 flex items-center justify-center transition-all cursor-pointer shadow-md"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Right > Arrow Button */}
      <button
        type="button"
        data-testid={expanded ? `modal-next-${packageId}` : `pkg-next-${packageId}`}
        aria-label={isHindi ? 'अगली स्लाइड' : 'Next slide'}
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-black/78 hover:bg-black/95 hover:border-sky-400/65 text-slate-100 flex items-center justify-center transition-all cursor-pointer shadow-md"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Clean Bottom Caption Bar */}
      <div className="absolute bottom-0 inset-x-0 z-20 px-3 py-1.5 bg-gradient-to-t from-black via-black/85 to-transparent flex items-center justify-between gap-2 pointer-events-none">
        <span className="text-[10px] sm:text-[11px] font-semibold rr-gradient-text-soft truncate">
          {getLocalizedSlideTitle(current, lang)}
        </span>
        <span className="text-[9px] sm:text-[10px] text-slate-300/85 truncate hidden sm:inline">
          {getLocalizedSlideCaption(current, lang)}
        </span>
      </div>
    </div>
  );
}
