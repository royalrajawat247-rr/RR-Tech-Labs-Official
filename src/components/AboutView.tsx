import { useMemo } from 'react';
import { Mail, MapPin, ShieldCheck, UserCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import { buildAboutArticleSchema } from '../utils/schemaOrg';
import { AboutCorporateShowcase } from './AboutCorporateShowcase';

interface AboutViewProps {
  lang: LanguageCode;
  copy: SiteDictionary;
}

export function AboutView({ lang, copy }: AboutViewProps) {
  const articleSchemaJson = useMemo(() => {
    const originUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://rrtechlabs.web.app/';
    return JSON.stringify(
      buildAboutArticleSchema({
        originUrl,
        headline: copy.about.heading,
        description: `${COMPANY_INFO.brand} — ${copy.about.p2}`,
        authorName: COMPANY_INFO.founder,
        publisherName: COMPANY_INFO.brand,
        location: COMPANY_INFO.address,
      })
    );
  }, [copy.about.heading, copy.about.p2]);

  return (
    <section
      aria-labelledby="about-company-heading"
      className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8"
    >
      <script
        type="application/ld+json"
        data-schema="about-article"
        dangerouslySetInnerHTML={{ __html: articleSchemaJson }}
      />

      {/* Corporate Profile Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl sm:rounded-2xl border p-3.5 sm:p-6 theme-surface">
          <div>
            <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
              {copy.about.eyebrow}
            </p>
            <h1
              id="about-company-heading"
              className="mt-1.5 font-display text-[22px] sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)] text-balance"
            >
              {copy.about.heading}
            </h1>
            <p className="mt-2.5 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.about.p1Prefix}{' '}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {COMPANY_INFO.founder}
              </strong>
              , {COMPANY_INFO.brand} {copy.about.p1Suffix}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.about.p2}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-2.5">
              <UserCheck
                className="w-4 h-4 text-[var(--accent-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-[11px] text-[var(--ink-muted)]">
                  {copy.about.leadershipLabel}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                  {COMPANY_INFO.founder}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)]">
                  {copy.about.founderRole}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck
                className="w-4 h-4 text-[var(--accent-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-[11px] text-[var(--ink-muted)]">
                  {copy.about.complianceLabel}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                  {copy.about.complianceValue}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)]">
                  {copy.about.complianceSub}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 12-Slide Branded RR Tech Labs Corporate Architectural Gallery */}
        <div className="lg:col-span-6">
          <AboutCorporateShowcase lang={lang} />
        </div>
      </div>

      {/* Technology Stack Grid */}
      <div className="mt-7 sm:mt-10">
        <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink-primary)]">
          {copy.about.stackHeading}
        </h2>
        <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {copy.about.pillars.map((item) => (
            <div key={item.title} className="rounded-xl border p-3.5 sm:p-5 theme-surface">
              <div className="text-[11px] font-semibold text-[var(--accent-ink)] tabular-nums">
                {item.tag}
              </div>
              <h3 className="mt-1 font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Registered Headquarters Details */}
      <div className="mt-7 sm:mt-10 rounded-xl sm:rounded-2xl border p-3.5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 theme-surface">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-[var(--accent-ink)]" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
              {copy.about.hqHeading}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-muted)]">
              {COMPANY_INFO.address}
            </p>
          </div>
        </div>

        <a
          href={`mailto:${COMPANY_INFO.email}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
        >
          <Mail className="w-4 h-4 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>{COMPANY_INFO.email}</span>
        </a>
      </div>
    </section>
  );
}
