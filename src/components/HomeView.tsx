import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Box,
  Cpu,
  HardDrive,
  Layers,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';
import {
  buildPackageInquiryPrefill,
  type ServicePackageItem,
} from '../utils/servicePackages';
import {
  buildProjectOrderMailto,
  type ProjectOrderType,
} from '../utils/supportForm';
import type { VisualThemeId } from '../utils/theme';
import { AppBenchmarkTable } from './AppBenchmarkTable';
import { HeroPortraitCard } from './HeroPortraitCard';
import { HeroHologramShowcase } from './HeroHologramShowcase';
import { ServicePackagesSection } from './ServicePackagesSection';

interface HomeViewProps {
  visualTheme: VisualThemeId;
  lang: LanguageCode;
  onNavigate: (route: PageRoute) => void;
  copy: SiteDictionary;
}

const PILLAR_ICONS = {
  offline: HardDrive,
  privacy: ShieldCheck,
  webgl: Cpu,
} as const;

const SERVICE_ICONS = [Box, Layers, Sparkles] as const;

export function HomeView({ visualTheme, lang, onNavigate, copy }: HomeViewProps) {
  const [orderType, setOrderType] = useState<ProjectOrderType>('3D Website');
  const [requirement, setRequirement] = useState('');
  const [inquiryDispatched, setInquiryDispatched] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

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
    setRequirement(buildPackageInquiryPrefill(pkg, lang));
    setInquiryDispatched(false);
    const el = document.getElementById('project-inquiry-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const mailtoHref = buildProjectOrderMailto(orderType, requirement, COMPANY_INFO.email);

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
            <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
              {copy.home.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-[22px] sm:text-3xl font-bold leading-snug tracking-tight text-[var(--ink-primary)] text-balance">
              {copy.home.headline}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl leading-relaxed">
              {copy.home.subheadline}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-2">
            <button
              type="button"
              data-testid="home-explore-apps-cta"
              onClick={() => onNavigate('apps')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.home.exploreAppsCta}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-testid="home-order-project-cta"
              onClick={() => scrollToInquiry()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-[var(--accent)]/45 bg-[var(--accent-soft)] text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.home.orderProjectCta}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('3d-lab')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Box className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
              <span>{copy.home.studioCta}</span>
            </button>
          </div>
        </div>

        {/* 1. Real Engineering Pillars (3 Compact Frosted Glass Cards) */}
        <div
          data-testid="home-engineering-pillars"
          className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {copy.home.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <div
                key={pillar.id}
                className="smoked-card-hover rounded-xl border p-3.5 theme-surface flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[var(--accent-ink)]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-bold tracking-tight text-[var(--ink-primary)] leading-tight">
                    {pillar.value}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--ink-muted)] truncate">
                    {pillar.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. "What We Build" Custom Development Services Grid */}
        <div data-testid="home-services-section" className="mt-6">
          <div className="flex items-end justify-between gap-2 mb-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
                {copy.home.servicesEyebrow}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                {copy.home.servicesHeading}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {copy.home.services.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={service.id}
                  className="smoked-card-hover rounded-xl border p-3.5 theme-surface flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-md bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-snug">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToInquiry(service.orderType)}
                    className="self-start inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Offline Performance Benchmarking Comparison Table */}
        <AppBenchmarkTable lang={lang} />

        {/* 4. Direct Project Inquiry Card (1-Tap Mailto Dispatch) */}
        <div
          id="project-inquiry-card"
          data-testid="direct-project-inquiry"
          className="smoked-card-hover mt-5 rounded-2xl border p-3.5 sm:p-5 theme-surface"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="lg:max-w-sm">
              <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
                {copy.home.inquiry.eyebrow}
              </p>
              <h2 className="mt-0.5 font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                {copy.home.inquiry.heading}
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                {copy.home.inquiry.subtitle}
              </p>
            </div>

            <div className="flex-1 space-y-2.5">
              {/* Project Type Selector Pills */}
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
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                          : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {typeOption}
                    </button>
                  );
                })}
              </div>

              {/* Requirement Input + 1-Tap Send Button */}
              <div className="flex flex-col sm:flex-row gap-2">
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
                  className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <a
                  href={mailtoHref}
                  data-testid="send-project-order-btn"
                  onClick={() => setInquiryDispatched(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.home.inquiry.sendBtn}</span>
                </a>
              </div>

              {inquiryDispatched && (
                <p
                  role="status"
                  data-testid="inquiry-status-msg"
                  className="text-[11px] font-medium text-[var(--accent-ink)]"
                >
                  {copy.home.inquiry.sentStatus} {orderType} → {COMPANY_INFO.email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 5. Service Packages Section immediately below Direct Project Inquiry */}
        <ServicePackagesSection
          lang={lang}
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
      </div>
    </section>
  );
}
