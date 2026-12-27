import { useEffect, useRef, useState } from 'react';
import { Check, Share2, Sparkles } from 'lucide-react';
import {
  buildVerifiedAppUrl,
  UPCOMING_APPS,
  VERIFIED_LIVE_APPS,
  type VerifiedAppCategory,
} from '../data/verifiedApps';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { AppAnchorId } from '../utils/router';
import { shareContent } from '../utils/share';
import { trackGAEvent } from '../utils/analytics';
import { AppIcon3D } from './AppIcons';
import { LiquidWaveButton, type LiquidWaveState } from './LiquidWaveButton';

interface AppsStoreViewProps {
  initialAnchor: AppAnchorId | null;
  lang: LanguageCode;
  copy: SiteDictionary;
}

const FILTER_OPTIONS: { id: VerifiedAppCategory; labelEn: string; labelHi: string }[] = [
  { id: 'all', labelEn: 'All', labelHi: 'सभी' },
  { id: 'office', labelEn: 'Office & Career', labelHi: 'ऑफिस और करियर' },
  { id: 'security', labelEn: 'Security & Power', labelHi: 'सुरक्षा और पावर' },
  { id: 'finance', labelEn: 'Finance & Billing', labelHi: 'फाइनेंस और बिलिंग' },
  { id: 'creative', labelEn: 'Creative & Tools', labelHi: 'क्रिएटिव और टूल्स' },
  { id: 'games', labelEn: 'Mystic & Games', labelHi: 'मिस्टिक और गेम्स' },
];

export function AppsStoreView({ lang }: AppsStoreViewProps) {
  const [filter, setFilter] = useState<VerifiedAppCategory>('all');
  const [exportState, setExportState] = useState<LiquidWaveState>('idle');
  const [exportProgress, setExportProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const isHi = lang === 'hi';

  const visibleLiveApps =
    filter === 'all'
      ? VERIFIED_LIVE_APPS
      : VERIFIED_LIVE_APPS.filter((app) => app.category === filter);

  const visibleUpcomingApps =
    filter === 'all'
      ? UPCOMING_APPS
      : UPCOMING_APPS.filter((app) => app.category === filter);

  const handleExportCatalog = () => {
    if (exportState !== 'idle') return;
    trackGAEvent('catalog_export_start', { app_count: VERIFIED_LIVE_APPS.length });
    setExportState('active');
    setExportProgress(12);

    const payload = JSON.stringify(
      {
        publisher: 'RR Tech Labs',
        exportedAt: new Date().toISOString(),
        liveApps: VERIFIED_LIVE_APPS.map((app) => ({
          name: app.name,
          subtitle: app.subtitle,
          url: buildVerifiedAppUrl(app.host),
          category: app.categoryLabel,
          status: 'Live',
        })),
        comingSoon: UPCOMING_APPS.map((app) => ({
          name: app.name,
          subtitle: app.subtitle,
          category: app.categoryLabel,
          status: 'Coming Soon',
        })),
      },
      null,
      2
    );

    const blob = new Blob([payload], { type: 'application/json' });
    let current = 12;

    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      current = Math.min(100, current + (current < 65 ? 18 : 11));
      setExportProgress(current);

      if (current >= 100) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }

        // Trigger real local JSON download
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'rr-tech-labs-apps.json';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        window.setTimeout(() => URL.revokeObjectURL(url), 1200);

        setExportState('done');
        resetTimerRef.current = window.setTimeout(() => {
          setExportState('idle');
          setExportProgress(0);
        }, 1600);
      }
    }, 110);
  };

  return (
    <section
      aria-labelledby="apps-store-heading"
      className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8"
    >
      {/* Header Row with SEO-first title + "by RR Tech Labs" subtitle + Liquid Wave Download Button */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1
            id="apps-store-heading"
            className="font-display text-[22px] sm:text-3xl font-bold tracking-tight text-white"
          >
            <span className="bg-gradient-to-r from-white via-purple-200 to-amber-200 bg-clip-text text-transparent">
              {isHi ? 'हमारे ऐप्स और स्टोर' : 'Our Apps & Store'}
            </span>
          </h1>
          <p className="text-[11px] font-medium text-purple-400 mt-0.5">
            by RR Tech Labs
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-400 max-w-2xl leading-relaxed">
            {isHi
              ? 'केवल सत्यापित लाइव ऑफ़लाइन वेब ऐप्स और आगामी प्रोजेक्ट्स।'
              : 'Verified live local-first web apps and upcoming RR Tech Labs releases.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0">
          <LiquidWaveButton
            idleLabel="Download App List"
            idleLabelHi="ऐप सूची डाउनलोड"
            state={exportState}
            progress={exportProgress}
            lang={lang}
            onClick={handleExportCatalog}
            testId="apps-export-wave-btn"
            className="min-w-[196px]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label={isHi ? 'श्रेणी के अनुसार फ़िल्टर करें' : 'Filter applications by category'}
        className="mt-5 flex flex-wrap items-center gap-2"
      >
        {FILTER_OPTIONS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={active}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-purple-600/80 to-indigo-600/80 text-white border-purple-400/70 shadow-[0_0_16px_-4px_rgba(168,85,247,0.6)]'
                  : 'bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] text-gray-300 border-white/10 hover:border-purple-400/45 hover:text-white'
              }`}
            >
              {isHi ? tab.labelHi : tab.labelEn}
            </button>
          );
        })}
      </div>

      {/* Verified Live Apps Section Header ("6 / 6 Live" right badge) */}
      <div className="mt-6 flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
        <h2 className="font-display text-base sm:text-lg font-bold text-white tracking-tight">
          {isHi ? 'सत्यापित लाइव ऐप्स' : 'Verified Live Apps'}
        </h2>
        <span
          data-testid="live-apps-badge"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold font-mono tabular-nums bg-emerald-500/15 text-emerald-300 border border-emerald-400/45 shrink-0 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          6 / 6 Live
        </span>
      </div>

      {/* 6 Verified Live App Cards (Pure AMOLED Smoked Glass + 48x48 3D SVG Icon + Single Clean <a>) */}
      {visibleLiveApps.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {visibleLiveApps.map((app) => {
            const href = buildVerifiedAppUrl(app.host);
            const appName = isHi ? app.nameHi : app.name;
            const appSubtitle = isHi ? app.subtitleHi : app.subtitle;
            const appDesc = isHi ? app.descriptionHi : app.description;
            const features = isHi ? app.featuresHi : app.features;

            return (
              <article
                key={app.id}
                data-testid={`live-app-card-${app.id}`}
                className="smoked-card-hover flex flex-col rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
              >
                <div className="flex items-start gap-3">
                  <AppIcon3D id={app.iconId} size={48} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-mono text-gray-400 tabular-nums">
                        {app.indexLabel}. {isHi ? app.categoryLabelHi : app.categoryLabel}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 tabular-nums shrink-0">
                        {app.sizeNote}
                      </span>
                    </div>
                    <h3 className="mt-0.5 font-display text-sm sm:text-base font-bold text-white leading-snug">
                      {appName}
                    </h3>
                    <p className="text-[11.5px] font-medium text-purple-300 truncate">
                      {appSubtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-300 leading-relaxed flex-1">
                  {appDesc}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-1.5 text-[11.5px] text-gray-200"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  {/* Single clean <a> with theme-synced "Live ↗" pill (arrow inside pill, zero duplicate window.open) */}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`live-app-link-${app.id}`}
                    onClick={() => {
                      trackGAEvent('app_store_launch', { app_id: app.id, app_name: app.name });
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 rounded-full text-xs font-bold text-white bg-gradient-to-r from-purple-600/85 via-indigo-600/85 to-amber-500/75 hover:from-purple-500 hover:to-amber-400 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all whitespace-nowrap"
                  >
                    <span>Live ↗</span>
                  </a>

                  <button
                    type="button"
                    data-testid={`share-app-${app.id}`}
                    onClick={async () => {
                      await shareContent({
                        title: `${appName} — RR Tech Labs`,
                        text: appSubtitle,
                        url: href,
                      });
                    }}
                    aria-label={`Share ${appName}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:border-purple-400/60 text-gray-200 transition-colors cursor-pointer shrink-0"
                  >
                    <Share2 className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-5 text-center text-xs text-gray-400">
          {isHi ? 'इस श्रेणी में कोई लाइव ऐप नहीं मिला।' : 'No live apps in this category yet.'}
        </div>
      )}

      {/* Coming Soon Section */}
      {visibleUpcomingApps.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <h2 className="font-display text-base sm:text-lg font-bold text-white tracking-tight">
              {isHi ? 'जल्द आ रहे प्रोजेक्ट्स' : 'Upcoming Releases'}
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/40 shrink-0 whitespace-nowrap">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              {visibleUpcomingApps.length} {isHi ? 'आगामी' : 'Coming Soon'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleUpcomingApps.map((app) => (
              <article
                key={app.id}
                data-testid={`upcoming-app-card-${app.id}`}
                className="smoked-card-hover flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <AppIcon3D id={app.iconId} size={48} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-white leading-snug">
                        {isHi ? app.nameHi : app.name}
                      </h3>
                      <p className="text-[11px] text-purple-300 mt-0.5">
                        {isHi ? app.subtitleHi : app.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-purple-500/15 text-purple-200 border border-purple-400/45 shrink-0 whitespace-nowrap">
                      Coming Soon
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                    {isHi ? app.descriptionHi : app.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Blank Centered 300x250 Sandboxed srcDoc iframe (zero fake promo text, zero buttons, zero popups) */}
      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col items-center">
        <iframe
          title="Sponsored"
          sandbox=""
          srcDoc="<!DOCTYPE html><html><head><meta charset='utf-8'><style>html,body{margin:0;padding:0;background:transparent;width:100%;height:100%;overflow:hidden;}</style></head><body></body></html>"
          className="w-[300px] h-[250px] rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px]"
        />
        <p className="mt-2.5 text-[11px] font-medium text-gray-400">
          Sponsored • RR Tech Labs
        </p>
      </div>
    </section>
  );
}
