import { useState } from 'react';
import type { LanguageCode } from '../data/i18n';
import type { AppFeatureSlide } from '../data/appFeatureSlides';
import { AppSlideCanvas } from './slides/canvas/AppSlideCanvas';
import {
  REAL_HARDWARE_SLIDE_IDS,
  RealHardwareSlideStage,
} from './slides/RealHardwareSlideStage';
import { StudioSlidePlates } from './slides/StudioSlidePlates';

interface AppSlideLiveScreenProps {
  slide: AppFeatureSlide;
  lang: LanguageCode;
  zoomed?: boolean;
  imageOverride?: string;
}

/**
 * Unified slide renderer used identically in both the inline 5-slide carousel (220px)
 * and the fullscreen Zoom modal (260px). Uses straight-aligned RealHardwareSlideStage
 * for physical hardware & paper copy slides so zero text ever drifts or clips.
 */
export function AppSlideLiveScreen({
  slide,
  lang,
  zoomed = false,
  imageOverride,
}: AppSlideLiveScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = !imgFailed ? (imageOverride || slide.imageUrl) : undefined;
  const isHi = lang === 'hi';
  const isComingSoon =
    slide.chipEn.toUpperCase() === 'COMING SOON' || slide.chipHi.includes('जल्द');

  if (REAL_HARDWARE_SLIDE_IDS.has(slide.id)) {
    return (
      <div
        data-testid={`studio-slide-hardware-${slide.id}`}
        style={{
          width: '100%',
          height: zoomed ? '260px' : '220px',
          borderRadius: '14px',
          overflow: 'hidden',
          position: 'relative',
        }}
        className="bg-black"
      >
        <RealHardwareSlideStage slideId={slide.id} lang={lang} zoomed={zoomed} />
      </div>
    );
  }

  if (src) {
    return (
      <div
        data-testid={`studio-slide-image-${slide.id}`}
        style={{
          width: '100%',
          height: zoomed ? '260px' : '220px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="group rounded-xl bg-black border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] flex items-center justify-center"
      >
        {/* Shared 16:9 stage ensures inside-plate text stays locked pixel-for-pixel in both inline & Zoom views */}
        <div className="relative h-full w-auto max-w-full aspect-[16/9] shrink-0">
          <img
            src={src}
            alt={isHi ? slide.titleHi : slide.titleEn}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain block"
          />
          {/* Crisp perspective-aligned bilingual text inside every 3D glass plate */}
          <StudioSlidePlates slideId={slide.id} lang={lang} />
        </div>

        {/* Subtle specular glass rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
        />

        {zoomed && isComingSoon && (
          <span className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/82 border border-amber-400/55 text-[8.5px] font-mono font-bold tracking-wider text-amber-200 backdrop-blur-sm">
            {isHi ? 'जल्द आ रहा है' : 'COMING SOON'}
          </span>
        )}
      </div>
    );
  }

  return <AppSlideCanvas slide={slide} lang={lang} zoomed={zoomed} />;
}
