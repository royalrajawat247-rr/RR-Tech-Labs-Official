import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  ExternalLink,
  FileText,
  Headphones,
  Lock,
  ScanLine,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import type { AppAnchorId } from '../utils/router';
import {
  STORE_TOUR_STEPS,
  TOUR_STORAGE_KEY,
  clampTourStep,
  getNextTourStep,
  getPrevTourStep,
  type StoreTourStep,
} from '../utils/storeTour';

interface AppStoreTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectApp?: (appId: AppAnchorId) => void;
  lang: LanguageCode;
}

const STEP_ICONS: Record<string, typeof ShieldCheck> = {
  'welcome-offline': ShieldCheck,
  'tour-cv': FileText,
  'tour-pdf': ScanLine,
  'tour-vault': Lock,
  'tour-launch': Headphones,
};

export function AppStoreTourModal({
  isOpen,
  onClose,
  onSelectApp,
  lang,
}: AppStoreTourModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = STORE_TOUR_STEPS.length;
  const isHindi = lang === 'hi';

  const safeStep = clampTourStep(currentStep, totalSteps);
  const stepData: StoreTourStep = STORE_TOUR_STEPS[safeStep - 1];
  const IconComponent = STEP_ICONS[stepData.id] || Compass;

  const handleFinish = () => {
    try {
      localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    } catch {
      // safe fallback if storage is restricted
    }
    onClose();
  };

  const handleNext = () => {
    if (safeStep >= totalSteps) {
      handleFinish();
    } else {
      setCurrentStep(getNextTourStep(safeStep, totalSteps));
    }
  };

  const handlePrev = () => {
    setCurrentStep(getPrevTourStep(safeStep));
  };

  const handleDirectJump = (appAnchor?: AppAnchorId) => {
    handleFinish();
    if (appAnchor && onSelectApp) {
      onSelectApp(appAnchor);
    }
  };

  // Keyboard navigation: ArrowRight / ArrowLeft / Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleFinish();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, safeStep]);

  if (!isOpen) return null;

  const t = {
    modalTitle: isHindi ? 'ऑफलाइन ऐप स्टोर गाइडेड टूर' : 'Offline App Store Guided Tour',
    stepLabel: isHindi
      ? `चरण ${safeStep} / ${totalSteps}`
      : `Step ${safeStep} of ${totalSteps}`,
    skip: isHindi ? 'टूर छोड़ें' : 'Skip Tour',
    prev: isHindi ? 'पिछला' : 'Previous',
    next: isHindi ? 'अगला कदम' : 'Next Step',
    finish: isHindi ? 'स्टोर एक्सप्लोर करें' : 'Start Exploring Apps',
    previewApp: isHindi ? 'ऐप विवरण देखें' : 'View App Details',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-tour-title"
      data-testid="store-tour-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-purple-500/35 bg-slate-950 text-slate-100 shadow-[0_0_40px_rgba(168,85,247,0.22)] overflow-hidden flex flex-col">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-purple-300 font-mono">
              {t.stepLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-testid="store-tour-skip-btn"
              onClick={handleFinish}
              className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {t.skip}
            </button>
            <button
              type="button"
              data-testid="store-tour-close-btn"
              onClick={handleFinish}
              aria-label={t.skip}
              className="w-7 h-7 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {/* Tag & App Icon Lockup */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-amber-500/20 border border-purple-400/35 flex items-center justify-center text-amber-300 shrink-0">
              <IconComponent className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-purple-300 uppercase tracking-wider">
                {isHindi ? stepData.tagHi : stepData.tagEn}
              </span>
              <h2
                id="store-tour-title"
                className="font-display text-base sm:text-lg font-bold text-white leading-snug"
              >
                {isHindi ? stepData.titleHi : stepData.titleEn}
              </h2>
            </div>
          </div>

          {/* Subtitle Prose */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isHindi ? stepData.subtitleHi : stepData.subtitleEn}
          </p>

          {/* Feature Bullet List */}
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-3.5 space-y-2">
            {(isHindi ? stepData.bulletsHi : stepData.bulletsEn).map((bullet) => (
              <div key={bullet} className="flex items-start gap-2 text-xs text-slate-200">
                <span className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5" aria-hidden="true" />
                </span>
                <span className="leading-snug">{bullet}</span>
              </div>
            ))}
          </div>

          {/* Highlight Strip */}
          <div className="px-3 py-2 rounded-lg border border-amber-400/25 bg-amber-500/10 flex items-center justify-between gap-2 text-[11px] font-medium text-amber-200 font-mono">
            <div className="flex items-center gap-1.5 truncate">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="truncate">{isHindi ? stepData.highlightHi : stepData.highlightEn}</span>
            </div>
            {stepData.appAnchor && (
              <button
                type="button"
                onClick={() => handleDirectJump(stepData.appAnchor)}
                className="underline hover:text-white shrink-0 cursor-pointer flex items-center gap-1 text-[10.5px]"
              >
                <span>{t.previewApp}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between gap-3">
          {/* Step Dots Navigation */}
          <div
            role="tablist"
            aria-label="Tour step indicators"
            className="flex items-center gap-1.5"
          >
            {STORE_TOUR_STEPS.map((step) => {
              const active = step.stepNumber === safeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${t.stepLabel}: ${step.titleEn}`}
                  onClick={() => setCurrentStep(step.stepNumber)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-5 bg-purple-400' : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          {/* Back & Next Navigation Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="store-tour-prev-btn"
              disabled={safeStep === 1}
              onClick={handlePrev}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/15 transition-colors ${
                safeStep === 1
                  ? 'text-slate-600 bg-white/5 cursor-not-allowed border-white/5'
                  : 'text-slate-200 bg-white/5 hover:bg-white/10 hover:text-white cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.prev}</span>
            </button>

            <button
              type="button"
              data-testid="store-tour-next-btn"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-purple-500 to-amber-500 hover:from-purple-400 hover:to-amber-400 text-slate-950 transition-all shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>{safeStep === totalSteps ? t.finish : t.next}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
