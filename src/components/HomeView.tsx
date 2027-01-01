import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Box,
  Check,
  Send,
} from 'lucide-react';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import { SUPPORT_EMAIL } from '../data/verifiedApps';
import type { PageRoute } from '../utils/router';
import { Floating3DBadge, type FloatingBadgeId } from './Floating3DBadges';
import type { ServicePackageItem } from '../utils/servicePackages';
import {
  buildStudioInquiryTransferDraft,
  type StudioProjectTransfer,
} from '../utils/studioFeatures';
import {
  buildProjectOrderMailto,
  buildProjectOrderWhatsAppUrl,
  INQUIRY_CAPABILITIES,
  type InquiryCapabilityId,
  type ProjectOrderType,
} from '../utils/supportForm';
import type { VisualThemeId } from '../utils/theme';
import { ClientTestLab } from './ClientTestLab';
import { HeroHologramShowcase } from './HeroHologramShowcase';
import { ServicePackagesSection } from './ServicePackagesSection';
import { BusinessLiveDemoSection } from './BusinessLiveDemoSection';
import { TestimonialsSlider } from './TestimonialsSlider';
import { GooeyLiquidButton } from './GooeyLiquidButton';
import { LiquidBubbleButton } from './LiquidBubbleButton';
import { PhotoThumbIcon, type PhotoThumbKey } from './PhotoThumbIcon';

interface HomeViewProps {
  visualTheme: VisualThemeId;
  lang: LanguageCode;
  onNavigate: (route: PageRoute) => void;
  copy: SiteDictionary;
  studioTransfer?: StudioProjectTransfer | null;
  onClearStudioTransfer?: () => void;
}

const PILLAR_BADGES: Record<string, FloatingBadgeId> = {
  offline: 'offline',
  privacy: 'zero-cloud',
  webgl: 'webgl-3d',
};

const PACKAGE_CAPABILITY_MAP: Record<ServicePackageItem['id'], InquiryCapabilityId[]> = {
  'digital-card': ['business-portal'],
  'catalog-webapp': ['business-portal', 'billing-khata'],
  'custom-portfolio': ['showcase-3d', 'booking-lead'],
};

export function HomeView({
  visualTheme,
  lang,
  onNavigate,
  copy,
  studioTransfer,
  onClearStudioTransfer,
}: HomeViewProps) {
  const isHi = lang === 'hi';
  const [orderType, setOrderType] = useState<ProjectOrderType>('3D Website');
  const [selectedCapabilities, setSelectedCapabilities] = useState<InquiryCapabilityId[]>([
    'business-portal',
  ]);
  const [requirement, setRequirement] = useState('');
  const [inquiryDispatched, setInquiryDispatched] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

  useEffect(() => {
    if (!studioTransfer) return;
    const draft = buildStudioInquiryTransferDraft(studioTransfer, lang);
    setOrderType('3D Website');
    setSelectedCapabilities(['showcase-3d', 'business-portal']);
    setRequirement(draft.requirementText);
    setInquiryDispatched(false);

    const timer = window.setTimeout(() => {
      const el = document.getElementById('project-inquiry-card');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      onClearStudioTransfer?.();
    }, 380);

    return () => window.clearTimeout(timer);
  }, [studioTransfer, lang, onClearStudioTransfer]);

  const toggleCapability = (capId: InquiryCapabilityId) => {
    setSelectedCapabilities((prev) =>
      prev.includes(capId) ? prev.filter((item) => item !== capId) : [...prev, capId]
    );
    if (inquiryDispatched) setInquiryDispatched(false);
  };

  const scrollToInquiry = (presetType?: ProjectOrderType) => {
    if (presetType) {
      setOrderType(presetType);
      setInquiryDispatched(false);
    }
    const el = document.getElementById('project-inquiry-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSelectPackage = (pkg: ServicePackageItem) => {
    setSelectedPackageId(pkg.id);
    setOrderType(pkg.orderType);
    setSelectedCapabilities(PACKAGE_CAPABILITY_MAP[pkg.id] ?? ['custom-idea']);
    setInquiryDispatched(false);
    const el = document.getElementById('project-inquiry-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handlePrefillFromDemo = (draftText: string) => {
    setOrderType('Mobile App');
    setSelectedCapabilities(['business-portal', 'billing-khata']);
    setRequirement(draftText);
    setInquiryDispatched(false);
    const el = document.getElementById('project-inquiry-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const mailtoHref = buildProjectOrderMailto(
    orderType,
    requirement,
    SUPPORT_EMAIL,
    selectedCapabilities,
    lang
  );
  const whatsappHref = buildProjectOrderWhatsAppUrl(
    orderType,
    requirement,
    selectedCapabilities,
    lang
  );

  const provenItems: {
    id: string;
    thumb: PhotoThumbKey;
    title: string;
    desc: string;
  }[] = [
    {
      id: 'live-apps',
      thumb: 'apps',
      title: isHi ? '6 लाइव ऑफ़लाइन ऐप्स' : '6 Live Offline Apps',
      desc: isHi
        ? 'असली फोन पर पहले से चालू (बिना लॉगिन, बिना वॉटरमार्क)।'
        : 'already running on real phones (zero login, zero watermark).',
    },
    {
      id: 'custom-quote',
      thumb: 'sparkles',
      title: isHi ? 'आइडिया जांच के बाद कस्टम कोट' : 'Custom Quote After Idea Check',
      desc: isHi
        ? 'WhatsApp या ईमेल पर कोई भी कॉन्सेप्ट साझा करें और सही प्लान पाएं।'
        : 'share any concept on WhatsApp or Email and get a tailored scope.',
    },
    {
      id: 'phone-preview',
      thumb: 'mobile',
      title: isHi ? 'पहले अपने फोन पर लाइव प्रीव्यू' : 'Live Phone Preview First',
      desc: isHi
        ? 'फाइनल हैंडओवर से पहले सीधे अपने ही फोन पर वर्किंग बिल्ड जांचें।'
        : 'test the working build directly on your own phone before final handover.',
    },
  ];

  return (
    <section aria-labelledby="hero-brand-heading" className="w-full">
      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-3.5 sm:pt-6 pb-6">
        {/* 5-Slide Swipeable 3D Hologram Showcase */}
        <HeroHologramShowcase
          visualTheme={visualTheme}
          lang={lang}
          dragCue={copy.home.dragCue}
        />

        {/* Compact Proposition + Direct Project Order Action Bar */}
        <div className="smoked-card-hover mt-4 sm:mt-6 rounded-2xl border p-3.5 sm:p-5 theme-surface grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
              <PhotoThumbIcon icon="brand" size={18} rounded="md" />
              <span>{copy.home.eyebrow}</span>
            </p>
            <h2 className="mt-1 font-display text-[22px] sm:text-3xl font-bold leading-snug tracking-tight rr-gradient-text text-balance">
              {copy.home.headline}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl leading-relaxed">
              {copy.home.subheadline}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-2.5">
            <GooeyLiquidButton
              testId="home-explore-apps-cta"
              variant="primary"
              onClick={() => onNavigate('apps')}
              className="px-4 min-h-[40px] text-xs sm:text-sm shrink-0"
            >
              <span className="rr-gradient-text-soft">{copy.home.exploreAppsCta}</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            </GooeyLiquidButton>
            <GooeyLiquidButton
              testId="home-order-project-cta"
              variant="install"
              onClick={() => scrollToInquiry()}
              className="px-4 min-h-[40px] text-xs sm:text-sm shrink-0"
            >
              <span className="rr-gradient-text-soft">{copy.home.orderProjectCta}</span>
              <ArrowDown className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
            </GooeyLiquidButton>
            <GooeyLiquidButton
              variant="ghost"
              onClick={() => onNavigate('3d-lab')}
              className="px-3.5 min-h-[40px] text-xs shrink-0"
            >
              <Box className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
              <span className="rr-gradient-text-soft">{copy.home.studioCta}</span>
            </GooeyLiquidButton>
          </div>
        </div>

        {/* 1. Compact Horizontal 3-Column Mini Pill Bar */}
        <div
          data-testid="home-engineering-pillars"
          style={{ gap: '8px' }}
          className="mt-3.5 grid grid-cols-3"
        >
          {copy.home.pillars.map((pillar, idx) => {
            const badgeId = PILLAR_BADGES[pillar.id] ?? 'offline';
            return (
              <div
                key={pillar.id}
                style={{ padding: '10px 8px', gap: '8px' }}
                className="smoked-card-hover rounded-xl border theme-surface flex items-center min-w-0"
              >
                <Floating3DBadge id={badgeId} delaySec={idx * 0.45} size={28} />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-[11px] sm:text-xs font-bold tracking-tight rr-gradient-text-soft leading-tight truncate">
                    {pillar.value}
                  </div>
                  <div className="mt-0.5 text-[9.5px] sm:text-[11px] text-gray-300 leading-tight line-clamp-1">
                    {pillar.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. Compact Trust-Building "Built & Proven — Custom Anything" Strip */}
        <div
          data-testid="built-and-proven-strip"
          className="smoked-card-hover mt-5 rounded-2xl border p-3.5 sm:p-4 theme-surface"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5">
              <PhotoThumbIcon icon="check" size={30} rounded="lg" />
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
                  {isHi ? 'सिद्ध क्षमता • हर कस्टम प्रोजेक्ट' : 'Verified Track Record • Flexible Scope'}
                </p>
                <h2 className="font-display text-base sm:text-lg font-bold tracking-tight rr-gradient-text-soft">
                  {isHi ? 'सिद्ध और तैयार — हर तरह का कस्टम प्रोजेक्ट' : 'Built & Proven — Custom Anything'}
                </h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {provenItems.map((item) => (
              <div
                key={item.id}
                data-testid={`proven-item-${item.id}`}
                className="rounded-xl border border-white/10 bg-black/70 px-3 py-2.5 flex items-start gap-2.5"
              >
                <PhotoThumbIcon icon={item.thumb} size={28} rounded="lg" className="mt-0.5" />
                <div className="min-w-0">
                  <div className="font-display text-xs sm:text-[13px] font-bold rr-gradient-text-soft leading-snug">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[11px] text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Client Trust & Interactive Test Lab + Quick FAQ */}
        <ClientTestLab lang={lang} />

        {/* 4. Direct Project Inquiry Card (Zero Fixed Price Pills, Full Capability Selector) */}
        <div
          id="project-inquiry-card"
          data-testid="direct-project-inquiry"
          className="smoked-card-hover mt-5 rounded-2xl border p-3.5 sm:p-5 theme-surface"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="lg:max-w-xs shrink-0">
              <div className="flex items-center gap-2.5">
                <PhotoThumbIcon icon="quote" size={30} rounded="lg" />
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
                    {copy.home.inquiry.eyebrow}
                  </p>
                  <h2 className="mt-0.5 font-display text-lg sm:text-xl font-bold tracking-tight rr-gradient-text">
                    {copy.home.inquiry.heading}
                  </h2>
                </div>
              </div>
              <p className="mt-1.5 text-xs text-[var(--ink-muted)] leading-relaxed">
                {isHi
                  ? 'प्रोजेक्ट प्रकार और मॉड्यूल चुनें — आपके आइडिया के हिसाब से 1 टैप में कस्टम कोट पाएं।'
                  : 'Pick your build category & capabilities below to request a custom quote in 1 tap.'}
              </p>
            </div>

            <div className="flex-1 space-y-3 min-w-0">
              {/* Project Type Selector Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-[var(--ink-muted)] mr-1">
                  {copy.home.inquiry.typeLabel}:
                </span>
                {copy.home.inquiry.types.map((typeOption) => {
                  const active = orderType === typeOption;
                  return (
                    <button
                      key={typeOption}
                      type="button"
                      data-testid={`inquiry-type-${typeOption.toLowerCase().replace(/\s+/g, '-')}`}
                      aria-pressed={active}
                      onClick={() => {
                        setOrderType(typeOption);
                        setInquiryDispatched(false);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-gradient-to-r from-[#38BDF8]/25 to-[#C084FC]/30 text-white border-purple-400/80 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                          : 'bg-black/70 text-[var(--ink-primary)] border-white/15 hover:border-purple-400/60'
                      }`}
                    >
                      {typeOption}
                    </button>
                  );
                })}
              </div>

              {/* Clean Wrapping "What You Can Build With Me" Capability Chip Selector (Zero Fixed Prices) */}
              <div data-testid="capability-chip-selector" className="space-y-1.5">
                <div className="text-[11px] font-semibold text-sky-200">
                  {isHi ? 'आप मेरे साथ क्या बनवा सकते हैं:' : 'What You Can Build With Me:'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_CAPABILITIES.map((cap) => {
                    const selected = selectedCapabilities.includes(cap.id);
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        data-testid={`capability-chip-${cap.id}`}
                        aria-pressed={selected}
                        onClick={() => toggleCapability(cap.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          selected
                            ? 'border-emerald-400/75 bg-emerald-500/15 text-emerald-100 shadow-[0_0_10px_rgba(52,211,153,0.2)]'
                            : 'border-white/15 bg-black/65 text-gray-300 hover:border-sky-400/60 hover:text-white'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3 text-emerald-300 shrink-0" aria-hidden="true" />}
                        <span>{isHi ? cap.labelHi : cap.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Requirement Input */}
              <input
                type="text"
                data-testid="inquiry-requirement-input"
                aria-label={copy.home.inquiry.requirementLabel}
                value={requirement}
                onChange={(e) => {
                  setRequirement(e.target.value);
                  if (inquiryDispatched) setInquiryDispatched(false);
                }}
                placeholder={copy.home.inquiry.requirementPlaceholder}
                className="w-full min-w-0 px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/80 text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />

              {/* 1-Tap Custom Quote Actions: Email + WhatsApp */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <GooeyLiquidButton
                  href={mailtoHref}
                  testId="send-project-order-btn"
                  variant="primary"
                  onClick={() => setInquiryDispatched(true)}
                  className="px-4 min-h-[42px] text-xs shrink-0"
                >
                  <Send className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <span className="rr-gradient-text-soft">{copy.home.inquiry.sendBtn}</span>
                </GooeyLiquidButton>

                <LiquidBubbleButton
                  variant="whatsapp"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  testId="inquiry-whatsapp-quote-btn"
                  onClick={() => setInquiryDispatched(true)}
                >
                  {isHi ? 'WhatsApp पर कस्टम कोट पाएं' : 'Request Custom Quote on WhatsApp'}
                </LiquidBubbleButton>
              </div>

              {inquiryDispatched && (
                <p
                  role="status"
                  data-testid="inquiry-status-msg"
                  className="text-[11px] font-medium text-[var(--accent-ink)]"
                >
                  {copy.home.inquiry.sentStatus} {orderType} → {SUPPORT_EMAIL}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 5. Service Packages Section */}
        <ServicePackagesSection
          lang={lang}
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />

        {/* 5.5 Live Business App Previewer & Conversion Tools */}
        <BusinessLiveDemoSection onPrefillInquiry={handlePrefillFromDemo} />

        {/* 6. Client Testimonials Horizontal Slider */}
        <TestimonialsSlider lang={lang} />
      </div>
    </section>
  );
}
