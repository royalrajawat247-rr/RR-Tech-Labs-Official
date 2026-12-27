import { Check, Info, Mail, MessageCircle, Sparkles } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import {
  buildPackageMailto,
  buildPackageWhatsAppUrl,
  SERVICE_PACKAGES,
  type ServicePackageItem,
} from '../utils/servicePackages';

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

  const labels = {
    eyebrow: isHindi ? 'सीधी शुरुआत • पारदर्शी कीमत' : 'Transparent Pricing • Fast Delivery',
    heading: isHindi ? 'हमारे सर्विस पैकेज' : 'Service Packages',
    subtitle: isHindi
      ? 'किसी भी पैकेज कार्ड पर टैप करके ऊपर के डायरेक्ट इन्क्वायरी फॉर्म में ऑटो-फ़िल करें, या नीचे से सीधे ईमेल / WhatsApp करें।'
      : 'Tap any package card to auto-fill the Direct Project Inquiry box above, or reach out instantly via Email or WhatsApp.',
    emailBtn: isHindi ? 'डायरेक्ट ईमेल भेजें' : 'Send Direct Email',
    whatsappBtn: isHindi ? 'WhatsApp पर चैट करें' : 'Chat on WhatsApp',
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
          className="mt-0.5 font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink-primary)]"
        >
          {labels.heading}
        </h2>
        <p className="mt-1 text-xs text-[var(--ink-muted)] max-w-2xl leading-relaxed">
          {labels.subtitle}
        </p>
      </div>

      {/* 3 Responsive Neon Purple Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {SERVICE_PACKAGES.map((pkg, idx) => {
          const localized = pkg[lang];
          const isSelected = selectedPackageId === pkg.id;
          const isFeatured = idx === 1;
          const mailtoUrl = buildPackageMailto(pkg, lang);
          const whatsappUrl = buildPackageWhatsAppUrl(pkg, lang);

          return (
            <article
              key={pkg.id}
              data-testid={`service-package-card-${pkg.id}`}
              onClick={() => onSelectPackage(pkg)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPackage(pkg);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              className={`group relative rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-all cursor-pointer theme-surface ${
                isSelected
                  ? 'ring-2 ring-[var(--accent)] border-[var(--accent)] shadow-[0_0_24px_rgba(157,78,221,0.28)]'
                  : isFeatured
                  ? 'border-[var(--accent)]/60 shadow-[0_0_18px_rgba(157,78,221,0.16)] hover:border-[var(--accent)]'
                  : 'hover:border-[var(--accent)]/70 hover:shadow-[0_0_18px_rgba(157,78,221,0.14)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-ink)] border border-[var(--accent)]/30">
                    {isFeatured && <Sparkles className="w-3 h-3" aria-hidden="true" />}
                    <span>{localized.shortBadge}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[var(--ink-muted)] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold text-[var(--ink-primary)] leading-snug group-hover:text-[var(--accent-ink)] transition-colors">
                  {localized.name}
                </h3>

                <div className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--accent-ink)] tabular-nums">
                  {pkg.priceRange}
                </div>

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

              {/* Direct Contact Actions */}
              <div
                className="mt-4 pt-3.5 border-t border-[var(--border-hairline)] flex flex-col gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href={mailtoUrl}
                  data-testid={`package-email-${pkg.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{labels.emailBtn}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`package-whatsapp-${pkg.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-emerald-500/45 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{labels.whatsappBtn}</span>
                </a>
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
    </section>
  );
}
