import { useEffect, useState } from 'react';
import { Check, Compass, ExternalLink, Share2, Sparkles, X } from 'lucide-react';
import { OFFICIAL_APPS, type AppCategory, type ProductApp } from '../data/catalog';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import {
  trackAppMetric,
  trackSessionAppViews,
} from '../services/appAnalyticsService';
import type { AppAnchorId } from '../utils/router';
import { shareContent } from '../utils/share';
import {
  TOUR_STORAGE_KEY,
  shouldAutoShowTour,
} from '../utils/storeTour';
import {
  computeTiltParallax,
  REST_TILT_PARALLAX,
  type TiltParallaxState,
} from '../utils/tiltParallax';
import { AppSlideShowcase } from './AppSlideShowcase';
import { AppStoreTourModal } from './AppStoreTourModal';

interface AppsStoreViewProps {
  initialAnchor: AppAnchorId | null;
  lang: LanguageCode;
  copy: SiteDictionary;
}

function TiltProductCard({
  app,
  isHighlighted,
  onLaunch,
  lang,
  copy,
}: {
  app: ProductApp;
  isHighlighted: boolean;
  onLaunch: (app: ProductApp) => void;
  lang: LanguageCode;
  copy: SiteDictionary;
}) {
  const [motionState, setMotionState] = useState<TiltParallaxState>(REST_TILT_PARALLAX);

  const localized = copy.apps.items[app.id];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setMotionState(computeTiltParallax(e.clientX, e.clientY, rect));
  };

  const resetTilt = () => setMotionState(REST_TILT_PARALLAX);

  return (
    <article
      id={app.id}
      data-testid={`tilt-card-${app.id}`}
      data-parallax-active={motionState.active ? 'true' : 'false'}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${motionState.rx}deg) rotateY(${motionState.ry}deg)`,
        transition: motionState.active
          ? 'transform 90ms ease-out'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative flex flex-col rounded-2xl border overflow-hidden will-change-transform theme-surface ${
        isHighlighted ? 'ring-2 ring-[var(--accent)] border-[var(--accent)]' : ''
      }`}
    >
      {/* Dynamic Glass Edge Highlight Tracking Pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-2xl transition-opacity duration-200"
        style={{
          opacity: motionState.active ? 1 : 0.45,
          padding: '1px',
          background: motionState.active
            ? `radial-gradient(280px circle at ${motionState.glareX}% ${motionState.glareY}%, var(--glass-edge), var(--glass-edge-accent) 42%, transparent 72%)`
            : 'linear-gradient(180deg, var(--glass-edge), transparent 36%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Subtle Specular Glare Tracking Pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
        style={{
          opacity: motionState.active ? 1 : 0,
          background: `radial-gradient(circle at ${motionState.glareX}% ${motionState.glareY}%, rgba(255,255,255,0.16), transparent 58%)`,
        }}
      />

      {/* Interactive 10-Slide Swipeable Feature Showcase Carousel */}
      <AppSlideShowcase
        app={app}
        lang={lang}
        motionState={motionState}
        onSlideInteract={() => void trackAppMetric(app.id, 'slideInteractions')}
      />

      {/* Card Body with Forward Parallax Depth Layer */}
      <div
        style={{
          transform: `translate3d(${motionState.fgX}px, ${motionState.fgY}px, 0)`,
          transition: motionState.active
            ? 'transform 110ms ease-out'
            : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative z-10 flex-1 p-3.5 sm:p-5 flex flex-col will-change-transform"
      >
        <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
          <span className="truncate">
            {localized.indexLabel}. {localized.categoryLabel}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-md font-semibold text-[10.5px] bg-[var(--accent-soft)] text-[var(--accent-ink)] shrink-0">
            {localized.authenticBadge}
          </span>
        </div>

        <h2 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
          {localized.name}
        </h2>
        <p className="mt-0.5 text-xs font-medium text-[var(--accent-ink)]">
          {localized.tagline}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
          <span>{localized.platformNote}</span>
          <span aria-hidden="true">·</span>
          <span>{localized.sizeNote}</span>
        </div>

        <ul className="mt-3.5 space-y-1.5 flex-1">
          {localized.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-primary)] leading-snug"
            >
              <Check
                className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center gap-2">
          {app.comingSoon ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              data-testid={`coming-soon-app-${app.id}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-purple-400/60 bg-gradient-to-r from-purple-600/20 via-fuchsia-500/15 to-amber-500/20 text-[var(--ink-primary)] shadow-[0_0_18px_rgba(168,85,247,0.28)] cursor-not-allowed whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" aria-hidden="true" />
              <span className="truncate">{copy.apps.comingSoonBtn}</span>
            </button>
          ) : (
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`launch-app-${app.id}`}
              onClick={() => {
                void trackAppMetric(app.id, 'downloads');
                onLaunch(app);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors whitespace-nowrap"
            >
              <span>{copy.apps.launchBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            data-testid={`share-app-${app.id}`}
            onClick={async () => {
              void trackAppMetric(app.id, 'shares');
              await shareContent({
                title: `${localized.name} — RR Tech Labs`,
                text: localized.tagline,
                url: app.liveUrl || window.location.href,
              });
            }}
            aria-label={`Share ${localized.name}`}
            className="inline-flex items-center justify-center p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] hover:border-[var(--accent)] text-[var(--ink-primary)] transition-colors cursor-pointer shrink-0"
            title="Share App"
          >
            <Share2 className="w-4 h-4 text-[var(--accent-ink)]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function AppsStoreView({ initialAnchor, lang, copy }: AppsStoreViewProps) {
  const [filter, setFilter] = useState<AppCategory>('all');
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<ProductApp | null>(() => {
    if (!initialAnchor) return null;
    return OFFICIAL_APPS.find((a) => a.id === initialAnchor) ?? null;
  });

  useEffect(() => {
    trackSessionAppViews();
    try {
      const completed = localStorage.getItem(TOUR_STORAGE_KEY) === 'true';
      if (shouldAutoShowTour(completed)) {
        setIsTourOpen(true);
      }
    } catch {
      // safe fallback if storage is restricted
    }
  }, []);

  useEffect(() => {
    if (initialAnchor) {
      const found = OFFICIAL_APPS.find((a) => a.id === initialAnchor);
      if (found) setSelectedApp(found);
    }
  }, [initialAnchor]);

  const visibleApps =
    filter === 'all'
      ? OFFICIAL_APPS
      : OFFICIAL_APPS.filter((app) => app.category === filter);

  const selectedLocalized = selectedApp ? copy.apps.items[selectedApp.id] : null;

  return (
    <section
      aria-labelledby="apps-store-heading"
      className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-5 sm:py-8"
    >
      {/* Page Header, Guided Tour Trigger & Category Filter */}
      <div className="flex flex-col gap-3.5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
            {copy.apps.eyebrow}
          </p>
          <h1
            id="apps-store-heading"
            className="mt-0.5 font-display text-[22px] sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]"
          >
            {copy.apps.heading}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl">
            {copy.apps.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          {/* Guided Tour Launcher Button */}
          <button
            type="button"
            data-testid="start-apps-tour-btn"
            onClick={() => setIsTourOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-purple-500/35 bg-purple-500/15 hover:bg-purple-500/25 text-purple-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Compass className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
            <span>{lang === 'hi' ? 'ऐप स्टोर टूर' : 'Take Guided Tour'}</span>
          </button>

          {/* Interactive Category Tabs */}
          <div
            role="group"
            aria-label="Filter applications by category"
            className="inline-flex flex-wrap items-center p-1 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)]"
          >
            {(
              [
                { id: 'all', label: copy.apps.filters.all },
                { id: 'productivity', label: copy.apps.filters.productivity },
                { id: 'privacy', label: copy.apps.filters.privacy },
                { id: 'audio', label: copy.apps.filters.audio },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={filter === tab.id}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Launch Sheet when #app1 / #app2 / #app3 / #app4 is activated */}
      {selectedApp && selectedLocalized && (
        <div
          role="region"
          aria-label={`${selectedLocalized.name} launch details`}
          className="mt-6 rounded-xl border border-[var(--accent)]/50 bg-[var(--accent-soft)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <div className="text-xs font-semibold text-[var(--accent-ink)]">
              {copy.apps.releasePrefix} · {selectedApp.launchHash}
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
              {selectedLocalized.name} — {selectedLocalized.tagline}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-primary)]">
              {selectedLocalized.releaseSummary}
            </p>
            <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
              {copy.apps.targetsPrefix} {selectedApp.storeTargets}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
            {selectedApp.comingSoon ? (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full border border-purple-400/60 bg-gradient-to-r from-purple-600/20 via-fuchsia-500/15 to-amber-500/20 text-[var(--ink-primary)] shadow-[0_0_16px_rgba(168,85,247,0.28)] cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" aria-hidden="true" />
                <span>{copy.apps.comingSoonBtn}</span>
              </button>
            ) : (
              <a
                href={selectedApp.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void trackAppMetric(selectedApp.id, 'downloads')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white whitespace-nowrap shrink-0"
              >
                <span>{copy.apps.launchBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setSelectedApp(null);
                window.history.replaceState(null, '', '#apps');
              }}
              aria-label={copy.apps.dismissBtn}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              {copy.apps.dismissBtn}
            </button>
          </div>
        </div>
      )}

      {/* 3-Column Store Product Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleApps.map((app) => (
          <TiltProductCard
            key={app.id}
            app={app}
            isHighlighted={selectedApp?.id === app.id}
            onLaunch={(chosen) => setSelectedApp(chosen)}
            lang={lang}
            copy={copy}
          />
        ))}
      </div>

      {/* Clean Centered 300x250 Adsterra Partner Banner Container */}
      <div className="mt-12 pt-8 border-t border-[var(--border-hairline)] flex flex-col items-center">
        <p className="text-xs font-medium text-[var(--ink-muted)] mb-3">
          {copy.apps.sponsoredLabel}
        </p>
        <aside
          id="adsterra-banner-300x250"
          aria-label="Sponsored Partner Advertisement 300 by 250"
          className="w-[300px] h-[250px] rounded-xl border flex flex-col items-center justify-center p-6 text-center theme-surface"
        >
          <div className="font-display text-sm font-semibold text-[var(--ink-primary)]">
            {copy.apps.sponsoredTitle}
          </div>
          <p className="mt-1.5 text-xs text-[var(--ink-muted)] leading-relaxed">
            {copy.apps.sponsoredDesc}
          </p>
          <p className="mt-3 text-[11px] font-mono text-[var(--ink-muted)] tabular-nums">
            300px × 250px · Non-Intrusive
          </p>
        </aside>
      </div>

      {/* Interactive Guided Product Tour Modal */}
      <AppStoreTourModal
        isOpen={isTourOpen}
        onClose={() => setIsTourOpen(false)}
        onSelectApp={(appId) => {
          const found = OFFICIAL_APPS.find((a) => a.id === appId);
          if (found) setSelectedApp(found);
        }}
        lang={lang}
      />
    </section>
  );
}
