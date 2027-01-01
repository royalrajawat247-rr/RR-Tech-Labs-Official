import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Download,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, OFFICIAL_APPS } from '../data/catalog';
import type { SiteDictionary } from '../data/i18n';
import { toggleFaqIndex } from '../utils/faqAccordion';
import { buildLegalFaqSchema } from '../utils/schemaOrg';
import {
  buildSupportMailto,
  validateSupportForm,
  type SupportFormErrors,
  type SupportFormInput,
} from '../utils/supportForm';
import { GmailBrandIcon } from './SocialBrandIcons';
import { PhotoThumbIcon, type PhotoThumbKey } from './PhotoThumbIcon';

type LegalTab = 'privacy' | 'disclaimer' | 'refund' | 'terms' | 'faq' | 'support';

interface LegalSupportViewProps {
  copy: SiteDictionary;
}

interface SubmittedTicket {
  id: string;
  input: SupportFormInput;
  mailtoHref: string;
}

export function LegalSupportView({ copy }: LegalSupportViewProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>('privacy');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [formState, setFormState] = useState<SupportFormInput>({
    name: '',
    email: '',
    topic: OFFICIAL_APPS[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<SupportFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedTicket | null>(null);
  const [installPrompt, setInstallPrompt] = useState<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  } | null>(null);
  const [installToast, setInstallToast] = useState<string | null>(null);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(
        e as unknown as {
          prompt: () => Promise<void>;
          userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
        }
      );
    };
    const onInstalled = () => {
      setInstallPrompt(null);
      setInstallToast('RR Tech Labs installed on your device!');
      window.setTimeout(() => setInstallToast(null), 3200);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (installPrompt) {
      try {
        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setInstallPrompt(null);
          setInstallToast('Installing RR Tech Labs...');
        } else {
          setInstallToast('Installation cancelled — you can install anytime here.');
        }
      } catch {
        setInstallToast('Open browser menu (⋮ / Share) → "Add to Home Screen" or "Install App".');
      }
    } else {
      setInstallToast('Tip: Open your browser menu (⋮ / Share) and tap "Install App" or "Add to Home Screen".');
    }
    window.setTimeout(() => setInstallToast(null), 4200);
  };

  const faqSchemaJson = useMemo(
    () => JSON.stringify(buildLegalFaqSchema(copy.legal.faqs)),
    [copy.legal.faqs]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSupportForm(formState);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    const ticketId = `RR-${Date.now().toString().slice(-6)}`;
    const mailtoHref = buildSupportMailto(formState, COMPANY_INFO.email);
    setSubmitted({
      id: ticketId,
      input: { ...formState },
      mailtoHref,
    });
    setFormState({
      name: '',
      email: '',
      topic: OFFICIAL_APPS[0].name,
      message: '',
    });
  };

  return (
    <section
      aria-labelledby="legal-support-heading"
      className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-5 sm:py-8 break-words"
    >
      <script
        type="application/ld+json"
        data-schema="legal-faq"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
      />

      <div className="break-words">
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[var(--accent-ink)] break-words">
          <PhotoThumbIcon icon="settings" size={18} rounded="md" />
          <span>{copy.legal.eyebrow}</span>
        </p>
        <h1
          id="legal-support-heading"
          className="mt-1 font-display text-[22px] sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)] break-words"
        >
          {copy.legal.heading}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] break-words">
          {copy.legal.subtitle}
        </p>
      </div>

      {/* JobReady-Style VIP Corporate Feature Box */}
      <div
        data-testid="vip-corporate-card"
        className="smoked-card-hover mt-5 relative rounded-2xl border border-purple-500/40 bg-gradient-to-br from-[#1e1338] via-[#160d2b] to-[#241026] text-white p-4 sm:p-6 shadow-[0_12px_40px_rgba(147,51,234,0.18)] overflow-hidden break-words"
      >
        {/* Specular Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-purple-600/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-amber-500/20 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-4">
          {/* Top Row: Photorealistic RR Emblem + Publisher Title + Verified Badge + Subtitle */}
          <div className="flex items-start gap-3.5">
            <PhotoThumbIcon
              icon="brand"
              size={48}
              rounded="xl"
              active
              ringColor="#F59E0B"
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-sm sm:text-base font-bold text-white tracking-wide truncate">
                  RR Tech Labs • Official Publisher
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-[0_0_12px_rgba(16,185,129,0.25)] shrink-0">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  Verified Studio
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-purple-200/90 leading-relaxed break-words">
                Local-first offline apps &amp; 3D spatial software engineered for zero data leakage.
              </p>
            </div>
          </div>

          {/* 2x2 Feature Badge Grid with photorealistic mini photo-icons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.06] border border-purple-400/20 backdrop-blur-sm shadow-xs min-w-0">
              <PhotoThumbIcon icon="offline" size={24} rounded="xl" />
              <span className="text-[11px] sm:text-xs font-semibold text-purple-100 truncate">100% Offline Core</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.06] border border-purple-400/20 backdrop-blur-sm shadow-xs min-w-0">
              <PhotoThumbIcon icon="zero-cloud" size={24} rounded="xl" />
              <span className="text-[11px] sm:text-xs font-semibold text-purple-100 truncate">Zero-Cloud Privacy</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.06] border border-purple-400/20 backdrop-blur-sm shadow-xs min-w-0">
              <PhotoThumbIcon icon="webgl" size={24} rounded="xl" />
              <span className="text-[11px] sm:text-xs font-semibold text-purple-100 truncate">WebGL 3D Engine</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.06] border border-purple-400/20 backdrop-blur-sm shadow-xs min-w-0">
              <PhotoThumbIcon icon="store-policy" size={24} rounded="xl" />
              <span className="text-[11px] sm:text-xs font-semibold text-purple-100 truncate">Store Policy Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Tab Switcher (6 tabs including Privacy Policy, Disclaimer, Refund Policy) */}
      <div
        role="tablist"
        aria-label="Legal and Support Sections"
        className="mt-6 flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)] max-w-full"
      >
        {(
          [
            { id: 'privacy', label: copy.legal.tabs.privacy, thumb: 'privacy' },
            { id: 'disclaimer', label: copy.legal.tabs.disclaimer, thumb: 'disclaimer' },
            { id: 'refund', label: copy.legal.tabs.refund, thumb: 'refund' },
            { id: 'terms', label: copy.legal.tabs.terms, thumb: 'terms' },
            { id: 'faq', label: copy.legal.tabs.faq, thumb: 'faq' },
            { id: 'support', label: copy.legal.tabs.support, thumb: 'support' },
          ] as { id: LegalTab; label: string; thumb: PhotoThumbKey }[]
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-testid={`legal-tab-${tab.id}`}
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isActive
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--accent)]/55 shadow-xs'
                  : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <PhotoThumbIcon icon={tab.thumb} size={16} rounded="sm" active={isActive} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panels */}
      <div className="smoked-card-hover mt-4 rounded-xl sm:rounded-2xl border p-4 sm:p-6 theme-surface break-words">
        {activeTab === 'privacy' && (
          <article role="tabpanel" data-testid="legal-panel-privacy" aria-label={copy.legal.tabs.privacy} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3 flex items-start gap-3">
              <PhotoThumbIcon icon="privacy" size={34} rounded="lg" active ringColor="#34D399" />
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {copy.legal.privacyTitle}
                </h2>
                <p className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {copy.legal.privacyEffective}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.legal.privacySections.map((sec) => (
                <div key={sec.title} className="rounded-xl border border-white/10 bg-black/50 p-3 sm:p-3.5">
                  <h3 className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    <PhotoThumbIcon icon="shield" size={18} rounded="sm" />
                    <span>{sec.title}</span>
                  </h3>
                  <p className="mt-1.5">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        )}

        {activeTab === 'disclaimer' && (
          <article role="tabpanel" data-testid="legal-panel-disclaimer" aria-label={copy.legal.tabs.disclaimer} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3 flex items-start gap-3">
              <PhotoThumbIcon icon="disclaimer" size={34} rounded="lg" active ringColor="#38BDF8" />
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {copy.legal.disclaimerTitle}
                </h2>
                <p className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {copy.legal.disclaimerUpdated}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.legal.disclaimerSections.map((sec) => (
                <div key={sec.title} className="rounded-xl border border-white/10 bg-black/50 p-3 sm:p-3.5">
                  <h3 className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    <PhotoThumbIcon icon="disclaimer" size={18} rounded="sm" />
                    <span>{sec.title}</span>
                  </h3>
                  <p className="mt-1.5">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        )}

        {activeTab === 'refund' && (
          <article role="tabpanel" data-testid="legal-panel-refund" aria-label={copy.legal.tabs.refund} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3 flex items-start gap-3">
              <PhotoThumbIcon icon="refund" size={34} rounded="lg" active ringColor="#F59E0B" />
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {copy.legal.refundTitle}
                </h2>
                <p className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {copy.legal.refundUpdated}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.legal.refundSections.map((sec) => (
                <div key={sec.title} className="rounded-xl border border-white/10 bg-black/50 p-3 sm:p-3.5">
                  <h3 className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    <PhotoThumbIcon icon="invoice" size={18} rounded="sm" />
                    <span>{sec.title}</span>
                  </h3>
                  <p className="mt-1.5">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        )}

        {activeTab === 'terms' && (
          <article role="tabpanel" data-testid="legal-panel-terms" aria-label={copy.legal.tabs.terms} className="space-y-4">
            <div className="border-b border-[var(--border-hairline)] pb-3 flex items-start gap-3">
              <PhotoThumbIcon icon="terms" size={34} rounded="lg" active ringColor="#C084FC" />
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {copy.legal.termsTitle}
                </h2>
                <p className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                  {copy.legal.termsUpdated}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.legal.termsSections.map((sec) => (
                <div key={sec.title} className="rounded-xl border border-white/10 bg-black/50 p-3 sm:p-3.5">
                  <h3 className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                    <PhotoThumbIcon icon="check" size={18} rounded="sm" />
                    <span>{sec.title}</span>
                  </h3>
                  <p className="mt-1.5">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        )}

        {activeTab === 'faq' && (
          <div role="tabpanel" aria-label={copy.legal.tabs.faq} className="space-y-4">
            {/* Full-width smoked-glass 1-tap Install App button directly above FAQ heading */}
            <div className="space-y-2">
              <button
                type="button"
                data-testid="install-app-btn"
                onClick={handleInstallClick}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-sky-400/40 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] text-sm font-semibold text-white hover:border-sky-300/75 hover:bg-sky-500/15 shadow-[0_6px_22px_-8px_rgba(56,189,248,0.45)] transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>Install App</span>
              </button>
              {installToast && (
                <div
                  role="status"
                  data-testid="install-app-toast"
                  className="rounded-lg border border-sky-400/35 bg-[rgba(10,10,15,0.88)] px-3 py-2 text-xs text-sky-100 text-center"
                >
                  {installToast}
                </div>
              )}
            </div>

            <div className="border-b border-[var(--border-hairline)] pb-3">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                {copy.legal.faqTitle}
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                {copy.legal.faqSubtitle}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {copy.legal.faqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const triggerId = `faq-trigger-${idx}`;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={item.question} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex((prev) => toggleFaqIndex(prev, idx))}
                      className="w-full flex items-center justify-between gap-3 py-1.5 text-left font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--accent-ink)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!isOpen}
                      className="pb-2 pt-1 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'support' && (
          <div role="tabpanel" aria-label={copy.legal.tabs.support}>
            <div className="border-b border-[var(--border-hairline)] pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  {copy.legal.supportTitle}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-muted)] break-words">
                  {copy.legal.supportDirect}{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[var(--accent-ink)] underline underline-offset-2 break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent)] whitespace-nowrap shrink-0 self-start"
              >
                <GmailBrandIcon size={16} />
                {copy.legal.openMailClient}
              </a>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-4 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 break-words"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white break-words">
                      {copy.legal.ticketPrepared} {submitted.id}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300 break-all">
                      {submitted.input.topic} · {submitted.input.email}
                    </p>
                  </div>
                </div>
                <a
                  href={submitted.mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.legal.sendViaEmail}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                  >
                    {copy.legal.nameLabel}
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder={copy.legal.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                  >
                    {copy.legal.emailLabel}
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder={copy.legal.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-topic"
                  className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                >
                  {copy.legal.topicLabel}
                </label>
                <select
                  id="support-topic"
                  value={formState.topic}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, topic: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  {OFFICIAL_APPS.map((app) => (
                    <option key={app.id} value={app.name}>
                      {app.name}
                    </option>
                  ))}
                  <option value="Udyam / Appstore Compliance">
                    Udyam / Appstore Compliance
                  </option>
                  <option value="3D Model Studio Feedback">
                    3D Model Studio Feedback
                  </option>
                  <option value="General Corporate Inquiry">
                    General Corporate Inquiry
                  </option>
                </select>
                {errors.topic && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-semibold text-[var(--ink-primary)] mb-1.5"
                >
                  {copy.legal.messageLabel}
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder={copy.legal.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{copy.legal.submitBtn}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
