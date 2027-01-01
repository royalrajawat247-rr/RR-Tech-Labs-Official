import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, X } from 'lucide-react';
import type { LanguageCode } from '../../data/i18n';
import {
  buildPackageMailto,
  buildPackageWhatsAppUrl,
  type ServicePackageItem,
} from '../../utils/servicePackages';
import {
  getLocalizedSlideCaption,
  getLocalizedSlideTitle,
  getPackageShortId,
  PACKAGE_SLIDES,
} from '../../utils/servicePackageDemos';
import { LiquidBubbleButton } from '../LiquidBubbleButton';
import { PackageStudioShowcase } from './PackageStudioShowcase';

interface PackageLiveDemoModalProps {
  pkg: ServicePackageItem | null;
  slideIndex: number;
  lang: LanguageCode;
  onChangeSlide: (nextIndex: number) => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onClose: () => void;
  onBookPrefill: (pkg: ServicePackageItem) => void;
}

export function PackageLiveDemoModal({
  pkg,
  slideIndex,
  lang,
  onChangeSlide,
  onPrevSlide,
  onNextSlide,
  onClose,
  onBookPrefill,
}: PackageLiveDemoModalProps) {
  const isHindi = lang === 'hi';

  useEffect(() => {
    if (!pkg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNextSlide();
      if (e.key === 'ArrowLeft') onPrevSlide();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [pkg, onClose, onNextSlide, onPrevSlide]);

  if (!pkg) return null;

  const localized = pkg[lang];
  const shortId = getPackageShortId(pkg);
  const slides = PACKAGE_SLIDES[pkg.id];
  const activeSlide = slides[slideIndex % slides.length];
  const mailtoUrl = buildPackageMailto(pkg, lang);
  const whatsappUrl = buildPackageWhatsAppUrl(pkg, lang);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-demo-modal-title"
      data-testid="package-live-demo-modal"
      className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[96vw] xl:max-w-[1440px] max-h-[95vh] rounded-3xl border border-purple-400/40 bg-[#050509] shadow-[0_28px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(168,85,247,0.22)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/12 bg-black/80 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-mono text-sky-300">
              <span>Package {shortId}</span>
              <span className="text-slate-600">•</span>
              <span className="rr-gradient-text-soft font-bold">{pkg.priceRange}</span>
            </div>
            <h2
              id="pkg-demo-modal-title"
              className="font-display text-sm sm:text-lg font-bold rr-gradient-text truncate"
            >
              {localized.name}
            </h2>
          </div>

          <button
            type="button"
            data-testid="package-modal-close-btn"
            onClick={onClose}
            aria-label={isHindi ? 'प्रीव्यू बंद करें' : 'Close live preview'}
            className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.14] text-slate-100 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Fullscreen 16:9 Studio Carousel Stage */}
        <div className="p-3 sm:p-5 bg-black space-y-2.5 overflow-y-auto">
          <div className="w-full mx-auto" style={{ maxWidth: 'min(100%, calc((92vh - 250px) * 1.7778))' }}>
            <PackageStudioShowcase
              packageId={pkg.id}
              lang={lang}
              slideIndex={slideIndex}
              onPrev={onPrevSlide}
              onNext={onNextSlide}
              expanded
            />
          </div>

          {/* Slide Dots + Active Scene Description */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold rr-gradient-text-soft truncate">
                {getLocalizedSlideTitle(activeSlide, lang)}
              </div>
              <p className="text-[11px] text-slate-300/90 truncate">
                {getLocalizedSlideCaption(activeSlide, lang)}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Slide selector">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`Slide ${idx + 1} of ${slides.length}`}
                  onClick={() => onChangeSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? 'w-6 bg-gradient-to-r from-sky-400 to-purple-400'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Direct Booking Carryover Footer */}
        <div className="px-4 sm:px-6 py-4 border-t border-white/12 bg-black/92 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold rr-gradient-text-soft">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>
                {isHindi
                  ? `यह पैकेज बुक करें: ${localized.name} (${pkg.priceRange})`
                  : `Book This Package: ${localized.name} (${pkg.priceRange})`}
              </span>
            </div>
            <button
              type="button"
              data-testid="modal-book-prefill-btn"
              onClick={() => {
                onBookPrefill(pkg);
                onClose();
              }}
              className="text-[11px] font-semibold text-sky-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer"
            >
              {isHindi ? 'इन्क्वायरी फॉर्म में ऑटो-फ़िल करें' : 'Auto-fill Inquiry Form'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <LiquidBubbleButton
              variant="email"
              href={mailtoUrl}
              testId="modal-book-email-btn"
            >
              {isHindi ? 'बुक करें — डायरेक्ट ईमेल' : 'Book via Direct Email'}
            </LiquidBubbleButton>
            <LiquidBubbleButton
              variant="whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              testId="modal-book-whatsapp-btn"
            >
              {isHindi ? 'बुक करें — WhatsApp चैट' : 'Book via WhatsApp'}
            </LiquidBubbleButton>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
