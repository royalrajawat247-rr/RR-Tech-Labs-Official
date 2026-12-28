import { useState } from 'react';
import { Check, Info, Sparkles } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import {
  buildPackageMailto,
  buildPackageWhatsAppUrl,
  SERVICE_PACKAGES,
  type ServicePackageItem,
} from '../utils/servicePackages';
import { cycleSlideIndex } from '../utils/servicePackageDemos';
import { LiquidBubbleButton } from './LiquidBubbleButton';
import { PackageLiveDemoModal } from './packages/PackageLiveDemoModal';
import { PackageStudioShowcase } from './packages/PackageStudioShowcase';

interface ServicePackagesSectionProps {
  lang: LanguageCode;
  selectedPackageId: string | null;
  onSelectPackage: (pkg: ServicePackageItem) => void;
}

export function ServicePackagesSection({
  lang,
  selectedPackageId,
  onSelectPackage,
}: ServicePackagesSectionProps) {
  const isHindi = lang === 'hi';
  const [slideIndices, setSlideIndices] = useState<Record<string, number>>({
    'digital-card': 0,
    'catalog-webapp': 0,
    'custom-portfolio': 0,
  });
  const [modalPkg, setModalPkg] = useState<ServicePackageItem | null>(null);

  const stepSlide = (pkgId: ServicePackageItem['id'], delta: 1 | -1) => {
    setSlideIndices((prev) => ({
      ...prev,
      [pkgId]: cycleSlideIndex(prev[pkgId] ?? 0, delta, 5),
    }));
  };

  const labels = {
    eyebrow: isHindi ? 'सीधी शुरुआत • पारदर्शी कीमत' : 'Transparent Pricing • Fast Delivery',
    heading: isHindi ? 'हमारे सर्विस पैकेज' : 'Service Packages',
    subtitle: isHindi
      ? 'हर पैकेज के 5 स्टूडियो प्रीव्यू (< / >) स्वाइप या ब्राउज़ करें, और नीचे के लिक्विड-बबल बटन से सीधे ईमेल या WhatsApp करें।'
      : 'Swipe or cycle 5 dark-studio product scenes (< / >) inside each package, or tap any stage to expand. Book directly via Email or WhatsApp below.',
    emailBtn: isHindi ? 'डायरेक्ट ईमेल भेजें' : 'Send Direct Email',
    whatsappBtn: isHindi ? 'WhatsApp पर चैट करें' : 'Chat on WhatsApp',
    selectHint: isHindi ? 'चुनने के लिए टैप' : 'Select for Inquiry',
    selectedLabel: isHindi ? 'चुना गया' : 'Selected',
    note: isHindi
      ? 'काम शुरू करने के लिए 50% एडवांस, बाकी 50% लाइव प्रीव्यू के बाद। कस्टम .in / .com डोमेन का खर्च अलग से होगा।'
      : '50% advance to start work, remaining 50% after live preview. Custom .in / .com domain cost is separate.',
  };

  return (
    <section
      id="service-packages-section"
      data-testid="service-packages-section"
      aria-labelledby="service-packages-heading"
      className="mt-6"
    >
      {/* Header */}
      <div className="mb-3.5">
        <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
          {labels.eyebrow}
        </p>
        <h2
          id="service-packages-heading"
          className="mt-0.5 font-display text-lg sm:text-xl font-bold tracking-tight rr-gradient-text"
        >
          {labels.heading}
        </h2>
        <p className="mt-1 text-xs text-[var(--ink-muted)] max-w-2xl leading-relaxed">
          {labels.subtitle}
        </p>
      </div>

      {/* 3 Full-Width Smoked-Glass Cards with Clean 16:9 Dark-Studio Carousels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SERVICE_PACKAGES.map((pkg, idx) => {
          const localized = pkg[lang];
          const isSelected = selectedPackageId === pkg.id;
          const isFeatured = idx === 1;
          const mailtoUrl = buildPackageMailto(pkg, lang);
          const whatsappUrl = buildPackageWhatsAppUrl(pkg, lang);
          const currentSlide = slideIndices[pkg.id] ?? 0;

          return (
            <article
              key={pkg.id}
              data-testid={`service-package-card-${pkg.id}`}
              onClick={() => onSelectPackage(pkg)}
              className={`smoked-card-hover group relative rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-all cursor-pointer theme-surface ${
                isSelected
                  ? 'ring-2 ring-[var(--accent)] border-[var(--accent)] shadow-[0_0_24px_rgba(157,78,221,0.28)]'
                  : isFeatured
                  ? 'border-[var(--accent)]/60 shadow-[0_0_18px_rgba(157,78,221,0.16)] hover:border-[var(--accent)]'
                  : 'hover:border-[var(--accent)]/70 hover:shadow-[0_0_18px_rgba(157,78,221,0.14)]'
              }`}
            >
              <div>
                {/* Clean Top Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold bg-[var(--accent-soft)] text-sky-200 border border-purple-400/40 whitespace-nowrap">
                      {isFeatured && <Sparkles className="w-3 h-3 text-amber-300" aria-hidden="true" />}
                      <span>{localized.shortBadge}</span>
                    </span>
                    <span className="text-[11px] font-mono text-gray-400 tabular-nums whitespace-nowrap">
                      Package 0{idx + 1}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPackage(pkg);
                    }}
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-colors cursor-pointer shrink-0 ${
                      isSelected
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-purple-400/60 hover:text-white'
                    }`}
                  >
                    {isSelected ? labels.selectedLabel : labels.selectHint}
                  </button>
                </div>

                {/* Unobstructed Full-Width Title & Price */}
                <h3 className="mt-2.5 font-display text-base font-bold rr-gradient-text-soft leading-snug">
                  {localized.name}
                </h3>

                <div className="mt-1.5 mb-3 font-display text-xl sm:text-2xl font-bold tracking-tight rr-gradient-text tabular-nums">
                  {pkg.priceRange}
                </div>

                {/* Crisp 16:9 Dark-Studio 5-Slide Showcase */}
                <PackageStudioShowcase
                  packageId={pkg.id}
                  lang={lang}
                  slideIndex={currentSlide}
                  onPrev={() => stepSlide(pkg.id, -1)}
                  onNext={() => stepSlide(pkg.id, 1)}
                  onOpenModal={() => setModalPkg(pkg)}
                />

                {/* Feature Checklist */}
                <ul className="mt-3.5 space-y-2">
                  {localized.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-[var(--ink-primary)] leading-snug"
                    >
                      <Check
                        className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Liquid-Bubble Action Buttons with Hugged Running Edge Lightning */}
              <div
                className="mt-4 pt-3.5 border-t border-[var(--border-hairline)] flex flex-col gap-2.5"
                onClick={(e) => e.stopPropagation()}
              >
                <LiquidBubbleButton
                  variant="email"
                  href={mailtoUrl}
                  testId={`package-email-${pkg.id}`}
                >
                  {labels.emailBtn}
                </LiquidBubbleButton>

                <LiquidBubbleButton
                  variant="whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  testId={`package-whatsapp-${pkg.id}`}
                >
                  {labels.whatsappBtn}
                </LiquidBubbleButton>
              </div>
            </article>
          );
        })}
      </div>

      {/* Clear Pricing & Terms Note */}
      <div
        data-testid="service-packages-note"
        className="mt-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 flex items-start sm:items-center gap-2 text-xs text-[var(--ink-muted)]"
      >
        <Info className="w-4 h-4 text-[var(--accent-ink)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="leading-relaxed">{labels.note}</p>
      </div>

      {/* Fullscreen Live Studio Carousel Modal */}
      <PackageLiveDemoModal
        pkg={modalPkg}
        slideIndex={modalPkg ? (slideIndices[modalPkg.id] ?? 0) : 0}
        lang={lang}
        onChangeSlide={(nextIdx) => {
          if (!modalPkg) return;
          setSlideIndices((prev) => ({ ...prev, [modalPkg.id]: nextIdx }));
        }}
        onPrevSlide={() => modalPkg && stepSlide(modalPkg.id, -1)}
        onNextSlide={() => modalPkg && stepSlide(modalPkg.id, 1)}
        onClose={() => setModalPkg(null)}
        onBookPrefill={onSelectPackage}
      />
    </section>
  );
}
