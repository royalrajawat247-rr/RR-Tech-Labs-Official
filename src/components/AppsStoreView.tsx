import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  ExternalLink,
  Eye,
  Share2,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildVerifiedAppUrl,
  UPCOMING_APPS,
  VERIFIED_LIVE_APPS,
  type VerifiedAppCategory,
  type VerifiedLiveApp,
} from '../data/verifiedApps';
import { APP_FEATURE_SLIDES } from '../data/appFeatureSlides';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { AppAnchorId } from '../utils/router';
import { shareContent } from '../utils/share';
import { trackGAEvent } from '../utils/analytics';
import { AppDirectoryModal } from './AppDirectoryModal';
import { AppIcon3D } from './AppIcons';
import { PhotoThumbIcon } from './PhotoThumbIcon';
import { AppFeatureCarousel } from './AppFeatureCarousel';
import { LiquidWaveButton, type LiquidWaveState } from './LiquidWaveButton';
import { GooeyLiquidButton } from './GooeyLiquidButton';
import { ClientAnalyticsDashboard } from './ClientAnalyticsDashboard';
import { trackOfflineDownload } from '../services/appAnalyticsService';

interface AppsStoreViewProps {
  initialAnchor: AppAnchorId | null;
  lang: LanguageCode;
  copy: SiteDictionary;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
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
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installApp, setInstallApp] = useState<VerifiedLiveApp | null>(null);
  const [installWaveState, setInstallWaveState] = useState<LiquidWaveState>('idle');
  const [installWaveProgress, setInstallWaveProgress] = useState(0);
  const [zoomUpcomingId, setZoomUpcomingId] = useState<string | null>(null);

  const installTimerRef = useRef<number | null>(null);
  const installResetRef = useRef<number | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      if (installTimerRef.current !== null) window.clearInterval(installTimerRef.current);
      if (installResetRef.current !== null) window.clearTimeout(installResetRef.current);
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

  const handleInstallClick = async (app: VerifiedLiveApp) => {
    trackGAEvent('app_install_click', { app_id: app.id, app_name: app.name });
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        setDeferredPrompt(null);
        return;
      } catch {
        // Fallback to clean per-app modal
      }
    }
    setInstallWaveState('idle');
    setInstallWaveProgress(0);
    setInstallApp(app);
  };

  const handleModalShortcutSave = () => {
    if (!installApp || installWaveState !== 'idle') return;
    setInstallWaveState('active');
    setInstallWaveProgress(16);

    const url = buildVerifiedAppUrl(installApp.host);
    const shortcutHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${url}"><title>${installApp.name} — RR Tech Labs</title></head><body style="background:#000;color:#fff;font-family:system-ui;display:grid;place-items:center;height:100vh;margin:0"><a href="${url}" style="color:#38bdf8;font-size:18px">Open ${installApp.name}</a></body></html>`;
    const blob = new Blob([shortcutHtml], { type: 'text/html' });

    let pct = 16;
    if (installTimerRef.current !== null) window.clearInterval(installTimerRef.current);
    installTimerRef.current = window.setInterval(() => {
      pct = Math.min(100, pct + 21);
      setInstallWaveProgress(pct);
      if (pct >= 100) {
        if (installTimerRef.current !== null) {
          window.clearInterval(installTimerRef.current);
          installTimerRef.current = null;
        }
        const dlUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = `${installApp.id}-rr-tech-labs.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(() => URL.revokeObjectURL(dlUrl), 1200);

        trackOfflineDownload(installApp.id);
        setInstallWaveState('done');
        installResetRef.current = window.setTimeout(() => {
          setInstallWaveState('idle');
          setInstallWaveProgress(0);
        }, 1800);
      }
    }, 95);
  };

  const handleOpenDirectory = () => {
    trackGAEvent('catalog_export_start', { app_count: VERIFIED_LIVE_APPS.length });
    setDirectoryOpen(true);
  };

  return (
    <section
      aria-labelledby="apps-store-heading"
      className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8"
    >
      {/* Header Row with SEO-first title + "by RR Tech Labs" subtitle + Liquid Wave Download Button */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <PhotoThumbIcon icon="apps" size={34} rounded="xl" active ringColor="#C084FC" />
            <div>
              <h1
                id="apps-store-heading"
                className="font-display text-[22px] sm:text-3xl font-bold tracking-tight rr-gradient-text leading-tight"
              >
                {isHi ? 'हमारे ऐप्स और स्टोर' : 'Our Apps & Store'}
              </h1>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-purple-400 mt-0.5">
                <PhotoThumbIcon icon="brand" size={14} rounded="sm" />
                <span>by RR Tech Labs</span>
              </p>
            </div>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
            {isHi
              ? 'हर ऐप में 5 स्वाइप करने योग्य प्रीव्यू स्लाइड्स, तुरंत ओपन और ऑफ़लाइन इंस्टॉल सपोर्ट।'
              : 'Swipe through 5 realistic feature slides per app with instant Open App & Install App actions.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto shrink-0">
          <LiquidWaveButton
            idleLabel="Download App List"
            idleLabelHi="ऐप सूची डाउनलोड"
            state="idle"
            progress={0}
            lang={lang}
            onClick={handleOpenDirectory}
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
                  ? 'bg-gradient-to-r from-[#38BDF8]/80 via-[#A855F7]/85 to-[#34D399]/80 text-white border-purple-300/70 shadow-[0_0_16px_-4px_rgba(168,85,247,0.6)]'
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
        <div className="flex items-center gap-2">
          <PhotoThumbIcon icon="live" size={24} rounded="md" ringColor="#34D399" active />
          <h2 className="font-display text-base sm:text-lg font-bold rr-gradient-text-soft tracking-tight">
            {isHi ? 'सत्यापित लाइव ऐप्स' : 'Verified Live Apps'}
          </h2>
        </div>
        <span
          data-testid="live-apps-badge"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold font-mono tabular-nums bg-emerald-500/15 text-emerald-300 border border-emerald-400/45 shrink-0 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          6 / 6 Live
        </span>
      </div>

      {/* 6 Verified Live App Cards */}
      {visibleLiveApps.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleLiveApps.map((app) => {
            const href = buildVerifiedAppUrl(app.host);
            const appName = isHi ? app.nameHi : app.name;
            const appSubtitle = isHi ? app.subtitleHi : app.subtitle;
            const appDesc = isHi ? app.descriptionHi : app.description;
            const features = isHi ? app.featuresHi : app.features;
            const slides = APP_FEATURE_SLIDES[app.id] ?? [];

            return (
              <article
                key={app.id}
                data-testid={`live-app-card-${app.id}`}
                className="smoked-card-hover flex flex-col rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-3.5 sm:p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
              >
                {/* 5 Swipeable Realistic Feature Showcase Slides */}
                {slides.length > 0 && (
                  <AppFeatureCarousel
                    appName={appName}
                    slides={slides}
                    slideImages={app.slideImages}
                    lang={lang}
                  />
                )}

                {/* App Header with 48x48 3D SVG Icon */}
                <div className="flex items-start gap-3">
                  <AppIcon3D id={app.iconId} size={48} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-mono text-gray-400 tabular-nums truncate">
                        {app.indexLabel}. {isHi ? app.categoryLabelHi : app.categoryLabel}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`live-pill-${app.id}`}
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--accent-soft)] text-[var(--accent-ink)] border border-[var(--accent)]/50 hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                        >
                          Live ↗
                        </a>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-sky-500/15 text-sky-200 border border-sky-400/30 tabular-nums shrink-0">
                          {app.sizeNote}
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-0.5 font-display text-sm sm:text-base font-bold rr-gradient-text-soft leading-snug">
                      {appName}
                    </h3>
                    <p className="text-[11.5px] font-medium text-purple-300 truncate">
                      {appSubtitle}
                    </p>
                  </div>
                </div>

                {/* Full Description & Photorealistic Thumbnail Feature Bullets */}
                <p className="mt-3 text-xs text-gray-300 leading-relaxed flex-1">
                  {appDesc}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {features.map((feat, fIdx) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-[11.5px] text-gray-200"
                    >
                      <PhotoThumbIcon
                        icon={(['check', 'offline', 'shield', 'sparkles'] as const)[fIdx % 4]}
                        size={16}
                        rounded="sm"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Side-by-Side Sticky Gooey "Open App" & "Install App" + Share Button */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                  <GooeyLiquidButton
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    testId={`live-app-link-${app.id}`}
                    variant="primary"
                    onClick={() => {
                      trackGAEvent('app_store_launch', { app_id: app.id, app_name: app.name });
                    }}
                    className="flex-1 min-h-[40px] px-3 text-xs"
                  >
                    <span className="rr-gradient-text-soft">{isHi ? 'ओपन ऐप' : 'Open App'}</span>
                    <ExternalLink className="w-3 h-3 shrink-0 text-sky-300" aria-hidden="true" />
                  </GooeyLiquidButton>

                  <GooeyLiquidButton
                    testId={`install-app-btn-${app.id}`}
                    variant="install"
                    onClick={() => void handleInstallClick(app)}
                    className="flex-1 min-h-[40px] px-3 text-xs"
                  >
                    <Download className="w-3 h-3 shrink-0 text-emerald-300" aria-hidden="true" />
                    <span className="rr-gradient-text-soft">{isHi ? 'इंस्टॉल ऐप' : 'Install App'}</span>
                  </GooeyLiquidButton>

                  <GooeyLiquidButton
                    testId={`share-app-${app.id}`}
                    variant="icon"
                    ariaLabel={`Share ${appName}`}
                    onClick={async () => {
                      await shareContent({
                        title: `${appName} — RR Tech Labs`,
                        text: appSubtitle,
                        url: href,
                      });
                    }}
                    className="w-10 h-10 shrink-0"
                  >
                    <Share2 className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  </GooeyLiquidButton>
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

      {/* Coming Soon Section with 5-slide teaser carousel + teaser preview trigger */}
      {visibleUpcomingApps.length > 0 && (
        <div className="mt-9">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <PhotoThumbIcon icon="sparkles" size={24} rounded="md" ringColor="#F59E0B" />
              <h2 className="font-display text-base sm:text-lg font-bold rr-gradient-text-soft tracking-tight">
                {isHi ? 'जल्द आ रहे प्रोजेक्ट्स' : 'Upcoming Releases'}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/40 shrink-0 whitespace-nowrap">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              {visibleUpcomingApps.length} {isHi ? 'आगामी' : 'Coming Soon'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleUpcomingApps.map((app) => {
              const slides = APP_FEATURE_SLIDES[app.id] ?? [];
              const appName = isHi ? app.nameHi : app.name;
              return (
                <article
                  key={app.id}
                  data-testid={`upcoming-app-card-${app.id}`}
                  className="smoked-card-hover flex flex-col rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-3.5 sm:p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  {slides.length > 0 && (
                    <AppFeatureCarousel
                      appName={appName}
                      slides={slides}
                      slideImages={app.slideImages}
                      lang={lang}
                      externalZoomOpen={zoomUpcomingId === app.id}
                      onExternalZoomClose={() => setZoomUpcomingId(null)}
                    />
                  )}

                  <div className="flex items-start gap-3.5">
                    <AppIcon3D id={app.iconId} size={48} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft leading-snug">
                            {appName}
                          </h3>
                          <p className="text-[11px] text-purple-300 mt-0.5">
                            {isHi ? app.subtitleHi : app.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-amber-500/15 text-amber-200 border border-amber-400/45 shrink-0 whitespace-nowrap">
                          Coming Soon
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                        {isHi ? app.descriptionHi : app.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-end">
                    <GooeyLiquidButton
                      variant="primary"
                      onClick={() => setZoomUpcomingId(app.id)}
                      className="px-4 min-h-[36px] text-xs"
                    >
                      <Eye className="w-3.5 h-3.5 text-purple-300" aria-hidden="true" />
                      <span className="rr-gradient-text-soft">{isHi ? 'टीज़र प्रीव्यू देखें' : 'Preview Teaser'}</span>
                    </GooeyLiquidButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Blank Centered 300x250 Sandboxed srcDoc iframe */}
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

      {/* Per-App 1-Tap Add to Home Screen / Offline Install Modal */}
      {installApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Install ${installApp.name}`}
          onClick={() => setInstallApp(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-purple-400/45 bg-[#07070d] p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <AppIcon3D id={installApp.iconId} size={46} />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold rr-gradient-text truncate">
                    {isHi ? installApp.nameHi : installApp.name}
                  </h3>
                  <p className="text-[11px] text-emerald-300 font-medium">
                    {isHi ? 'ऑफ़लाइन / होम स्क्रीन इंस्टॉल' : 'Add to Home Screen / Offline Install'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInstallApp(null)}
                aria-label="Close install dialog"
                className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] flex items-center justify-center text-gray-300 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs text-gray-200 leading-relaxed">
              <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <Smartphone className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-bold text-amber-200">
                    {isHi ? '1. ऐप खोलें और मेनू पर टैप करें' : '1. Open app & tap browser menu'}
                  </div>
                  <p className="text-gray-300 mt-0.5">
                    {isHi
                      ? 'Chrome में ⋮ या Safari में Share आइकन चुनें और "Add to Home Screen" पर टैप करें।'
                      : 'Tap ⋮ in Chrome or Share in Safari, then choose "Add to Home Screen" or "Install app".'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-bold text-emerald-200">
                    {isHi ? '2. 100% लोकल व सुरक्षित' : '2. Offline-Ready Launcher'}
                  </div>
                  <p className="text-gray-300 mt-0.5">
                    {isHi
                      ? 'आइकन सीधे आपकी होम स्क्रीन पर जुड़ जाता है — शून्य वॉटरमार्क, शून्य लॉगिन।'
                      : 'Runs like a native lightweight app right from your home screen with zero login.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <LiquidWaveButton
                idleLabel="Save Offline Launcher"
                idleLabelHi="ऑफ़लाइन लॉन्चर सेव करें"
                state={installWaveState}
                progress={installWaveProgress}
                lang={lang}
                onClick={handleModalShortcutSave}
                testId="install-modal-wave-btn"
                className="w-full"
              />

              <GooeyLiquidButton
                href={buildVerifiedAppUrl(installApp.host)}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                onClick={() => setInstallApp(null)}
                className="w-full min-h-[42px] text-xs"
              >
                <span className="rr-gradient-text-soft">{isHi ? 'ऐप अभी खोलें' : 'Open App Now'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              </GooeyLiquidButton>
            </div>
          </div>
        </div>
      )}

      {/* Readable App Directory Sheet Modal */}
      <AppDirectoryModal
        isOpen={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        lang={lang}
      />

      <ClientAnalyticsDashboard lang={lang} />
    </section>
  );
}
