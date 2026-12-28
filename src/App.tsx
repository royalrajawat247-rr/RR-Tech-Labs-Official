import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AboutView } from './components/AboutView';
import { AppsStoreView } from './components/AppsStoreView';
import { BottomDock } from './components/BottomDock';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { LegalSupportView } from './components/LegalSupportView';
import { LiveThemeBackdrop } from './components/LiveThemeBackdrop';
import { ModelStudioView } from './components/ModelStudioView';
import { Navbar } from './components/Navbar';
import { SecretHologramModal } from './components/SecretHologramModal';
import { ShareModal } from './components/ShareModal';
import { AIChatAssistantWidget } from './components/AIChatAssistantWidget';
import { NotFoundView } from './components/NotFoundView';
import { SpringTiltController } from './components/SpringTiltController';
import { GooeySvgFilterDefs } from './components/GooeyLiquidButton';
import { DICTIONARY, type LanguageCode } from './data/i18n';
import { applySeoMetadata } from './utils/seo';
import type { StudioProjectTransfer } from './utils/studioFeatures';
import {
  extractAppAnchor,
  formatRouteHash,
  parseHashRoute,
  type AppAnchorId,
  type PageRoute,
} from './utils/router';
import {
  getNextVisualTheme,
  parseVisualTheme,
  VISUAL_THEMES,
  type VisualThemeId,
} from './utils/theme';

export default function App() {
  const [targetRoute, setTargetRoute] = useState<PageRoute>(() => {
    if (typeof window === 'undefined') return 'home';
    return parseHashRoute(window.location.hash);
  });

  const [displayedRoute, setDisplayedRoute] = useState<PageRoute>(targetRoute);

  const [appAnchor, setAppAnchor] = useState<AppAnchorId | null>(() => {
    if (typeof window === 'undefined') return null;
    return extractAppAnchor(window.location.hash);
  });

  const [lang, setLang] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      return localStorage.getItem('rr-lang') === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [visualTheme, setVisualTheme] = useState<VisualThemeId>(() => {
    if (typeof document === 'undefined') return 'amoled';
    return parseVisualTheme(
      document.documentElement.getAttribute('data-visual-theme')
    );
  });

  const [isSecretModalOpen, setIsSecretModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [studioTransfer, setStudioTransfer] = useState<StudioProjectTransfer | null>(null);

  const pageContainerRef = useRef<HTMLDivElement>(null);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const nextRoute = parseHashRoute(hash);
      setTargetRoute(nextRoute);
      setAppAnchor(extractAppAnchor(hash));
    };

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Apply 3-state visual theme onto <html> cleanly
  useEffect(() => {
    const meta = VISUAL_THEMES[visualTheme];
    document.documentElement.setAttribute('data-visual-theme', visualTheme);
    document.documentElement.classList.toggle('dark', meta.isDark);
    try {
      localStorage.setItem('rr-visual-theme', visualTheme);
    } catch {
      // Ignore storage restrictions
    }
  }, [visualTheme]);

  // Apply language attribute cleanly
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('rr-lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  // GSAP Outgoing fade-out -> Route swap
  useEffect(() => {
    if (targetRoute === displayedRoute) return;
    const container = pageContainerRef.current;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!container || reducedMotion) {
      setDisplayedRoute(targetRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    gsap.killTweensOf(container);
    const tween = gsap.to(container, {
      opacity: 0,
      y: -12,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        setDisplayedRoute(targetRoute);
        window.scrollTo({ top: 0, behavior: 'auto' });
      },
    });

    return () => {
      tween.kill();
    };
  }, [targetRoute, displayedRoute]);

  // GSAP Incoming fade-in after displayedRoute mounts
  useLayoutEffect(() => {
    const container = pageContainerRef.current;
    if (!container) return;

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      gsap.set(container, { opacity: 1, y: 0 });
      return;
    }

    gsap.killTweensOf(container);
    const tween = gsap.fromTo(
      container,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );

    return () => {
      tween.kill();
    };
  }, [displayedRoute]);

  const navigate = (nextRoute: PageRoute) => {
    const targetHash = formatRouteHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setTargetRoute(nextRoute);
      setAppAnchor(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleUseStudioLook = (transfer: StudioProjectTransfer) => {
    setStudioTransfer(transfer);
    navigate('home');
  };

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  const cycleTheme = () => setVisualTheme((prev) => getNextVisualTheme(prev));

  const copy = DICTIONARY[lang];

  return (
    <div
      data-route={displayedRoute}
      data-target-route={targetRoute}
      data-theme={visualTheme}
      data-lang={lang}
      className="relative min-h-screen flex flex-col pb-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200 overflow-x-clip"
    >
      <LiveThemeBackdrop visualTheme={visualTheme} />

      <CustomCursor />

      <SpringTiltController />

      <GooeySvgFilterDefs />

      <Navbar
        onNavigate={navigate}
        lang={lang}
        onToggleLang={toggleLang}
        visualTheme={visualTheme}
        onCycleTheme={cycleTheme}
        copy={copy}
        onOpenSecretModal={() => setIsSecretModalOpen(true)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
      />

      <main className="relative z-10 flex-1">
        <div
          ref={pageContainerRef}
          data-testid="page-transition-stage"
          className="will-change-[opacity,transform]"
        >
          {displayedRoute === 'home' && (
            <HomeView
              visualTheme={visualTheme}
              lang={lang}
              onNavigate={navigate}
              copy={copy}
              studioTransfer={studioTransfer}
              onClearStudioTransfer={() => setStudioTransfer(null)}
            />
          )}
          {displayedRoute === 'apps' && (
            <AppsStoreView initialAnchor={appAnchor} lang={lang} copy={copy} />
          )}
          {displayedRoute === '3d-lab' && (
            <ModelStudioView
              visualTheme={visualTheme}
              lang={lang}
              copy={copy}
              onUseStudioLook={handleUseStudioLook}
            />
          )}
          {displayedRoute === 'about' && <AboutView lang={lang} copy={copy} onNavigate={navigate} />}
          {displayedRoute === 'legal' && <LegalSupportView copy={copy} />}
          {displayedRoute === 'not-found' && <NotFoundView lang={lang} onNavigate={navigate} />}
        </div>
      </main>

      <Footer copy={copy} onOpenShareModal={() => setIsShareModalOpen(true)} />

      <BottomDock activeRoute={targetRoute} onNavigate={navigate} copy={copy} />

      <SecretHologramModal
        isOpen={isSecretModalOpen}
        onClose={() => setIsSecretModalOpen(false)}
        onNavigate={navigate}
        onCycleTheme={cycleTheme}
        visualTheme={visualTheme}
      />

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        lang={lang}
      />

      <AIChatAssistantWidget />
    </div>
  );
}
