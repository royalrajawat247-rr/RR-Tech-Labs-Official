import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Globe, Zap, X, Send, ExternalLink, Copy, Check, ShieldCheck, Share2 } from 'lucide-react';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';
import { VISUAL_THEMES, type VisualThemeId } from '../utils/theme';
import { COMPANY_INFO } from '../data/catalog';

interface NavbarProps {
  onNavigate: (route: PageRoute) => void;
  lang: LanguageCode;
  onToggleLang: () => void;
  visualTheme: VisualThemeId;
  onCycleTheme: () => void;
  copy: SiteDictionary;
  onOpenSecretModal?: () => void;
}

export function RRLogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="7"
        stroke="var(--ink-primary)"
        strokeWidth="2"
      />
      <path
        d="M5.5 22V10H11.2C13.1 10 14.5 11.35 14.5 13.3C14.5 14.85 13.5 16.05 12 16.45L15 22H12.2L9.55 16.85H8V22H5.5Z"
        fill="var(--ink-primary)"
      />
      <path
        d="M8 14.8H10.8C11.6 14.8 12.15 14.2 12.15 13.4C12.15 12.6 11.6 12 10.8 12H8V14.8Z"
        fill="var(--bg-surface)"
      />
      <path
        d="M17.2 22V10H22.9C24.8 10 26.2 11.35 26.2 13.3C26.2 14.85 25.2 16.05 23.7 16.45L26.7 22H23.9L21.25 16.85H19.7V22H17.2Z"
        fill="var(--accent)"
      />
      <path
        d="M19.7 14.8H22.5C23.3 14.8 23.85 14.2 23.85 13.4C23.85 12.6 23.3 12 22.5 12H19.7V14.8Z"
        fill="var(--bg-surface)"
      />
    </svg>
  );
}

export function CosmicOrbIcon({ visualTheme }: { visualTheme: VisualThemeId }) {
  const palette =
    visualTheme === 'amoled'
      ? { coreA: '#f5d0fe', coreB: '#a855f7', coreC: '#fbbf24', ringA: '#c084fc', ringB: '#fbbf24' }
      : visualTheme === 'royal-gold'
        ? { coreA: '#fef08a', coreB: '#10b981', coreC: '#047857', ringA: '#fbbf24', ringB: '#34d399' }
        : { coreA: '#ffffff', coreB: '#6366f1', coreC: '#f59e0b', ringA: '#6366f1', ringB: '#f59e0b' };

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      <defs>
        <radialGradient id={`orb-core-${visualTheme}`} cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor={palette.coreA} />
          <stop offset="55%" stopColor={palette.coreB} />
          <stop offset="100%" stopColor={palette.coreC} />
        </radialGradient>
        <radialGradient id={`orb-aura-${visualTheme}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.ringA} stopOpacity="0.52" />
          <stop offset="100%" stopColor={palette.ringA} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient cosmic halo */}
      <circle cx="18" cy="18" r="16" fill={`url(#orb-aura-${visualTheme})`} />

      {/* Lotus-Atom 3D orbital rings */}
      <g className="orb-orbit-cw">
        <ellipse
          cx="18"
          cy="18"
          rx="14.5"
          ry="5.6"
          transform="rotate(-28 18 18)"
          stroke={palette.ringA}
          strokeWidth="1.4"
          strokeOpacity="0.9"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="14.5"
          ry="5.6"
          transform="rotate(32 18 18)"
          stroke={palette.ringB}
          strokeWidth="1.3"
          strokeOpacity="0.88"
        />
      </g>

      <g className="orb-orbit-ccw">
        <ellipse
          cx="18"
          cy="18"
          rx="5.6"
          ry="14.5"
          stroke={palette.coreA}
          strokeWidth="1.15"
          strokeOpacity="0.72"
        />
        <circle cx="18" cy="3.6" r="1.7" fill={palette.ringB} />
        <circle cx="31.2" cy="21" r="1.4" fill={palette.ringA} />
      </g>

      {/* Glowing 3D Sphere Core + Lotus Center Star */}
      <g className="orb-core-pulse">
        <circle cx="18" cy="18" r="6.6" fill={`url(#orb-core-${visualTheme})`} />
        <path
          d="M18 12.6L19.4 16.6L23.4 18L19.4 19.4L18 23.4L16.6 19.4L12.6 18L16.6 16.6L18 12.6Z"
          fill="#ffffff"
          fillOpacity="0.82"
        />
      </g>
    </svg>
  );
}

export function Navbar({
  onNavigate,
  lang,
  onToggleLang,
  visualTheme,
  onCycleTheme,
  copy,
  onOpenSecretModal,
}: NavbarProps) {
  const themeMeta = VISUAL_THEMES[visualTheme];
  const themeLabel = lang === 'hi' ? themeMeta.labelHi : themeMeta.labelEn;

  const [isQuickHubOpen, setIsQuickHubOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const hubRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  const closeQuickHub = (immediate = false) => {
    if (isClosingRef.current) return;
    const card = cardRef.current;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!card || immediate || reducedMotion) {
      setIsQuickHubOpen(false);
      return;
    }

    isClosingRef.current = true;
    gsap.killTweensOf(card);
    gsap.to(card, {
      opacity: 0,
      scale: 0.88,
      y: -8,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        isClosingRef.current = false;
        setIsQuickHubOpen(false);
      },
    });
  };

  const openQuickHub = () => {
    if (isClosingRef.current) return;
    setIsQuickHubOpen(true);
  };

  useEffect(() => {
    if (isQuickHubOpen && cardRef.current) {
      const card = cardRef.current;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (!reducedMotion) {
        gsap.killTweensOf(card);
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.82, y: -10, transformOrigin: 'top right' },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.38,
            ease: 'back.out(1.8)',
          }
        );
      }
    }
  }, [isQuickHubOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (hubRef.current && !hubRef.current.contains(e.target as Node)) {
        closeQuickHub();
      }
    };
    if (isQuickHubOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isQuickHubOpen]);

  const handleCopyLink = () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://rrtechlabs.web.app';
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b glass-nav">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-75"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, var(--glass-edge-accent) 35%, var(--glass-edge) 50%, var(--glass-edge-accent) 65%, transparent 95%)',
        }}
      />
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-3 relative">
        {/* Left: Brand Wordmark + Custom SVG Mark + Bilingual & Silent 3D Cosmic Orb Theme Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onOpenSecretModal?.();
              onNavigate('home');
            }}
            aria-label="Open RR Holographic Command Vault"
            className="inline-flex items-center gap-2 font-display text-[15px] sm:text-base font-bold tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-sm cursor-pointer"
          >
            <RRLogoMark />
            <span>RR Tech Labs</span>
          </a>

          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-4 w-px bg-[var(--border-hairline)]"
          />

          {/* EN / हिंदी Language Toggle Button */}
          <button
            type="button"
            data-testid="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label={copy.langAriaLabel}
            aria-pressed={lang === 'hi'}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3 h-3 text-[var(--accent-ink)]" aria-hidden="true" />
            <span>{copy.langButtonLabel}</span>
          </button>

          {/* Silent Single-Icon 3D Cosmic Galaxy / Lotus-Atom Orb Theme Cycler */}
          <button
            type="button"
            data-testid="theme-switcher-btn"
            onClick={onCycleTheme}
            aria-label={`${copy.themeAriaPrefix} ${themeLabel}`}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] hover:border-[var(--accent)] transition-transform active:scale-95 shrink-0 cursor-pointer"
          >
            <CosmicOrbIcon visualTheme={visualTheme} />
          </button>
        </div>

        {/* Right: RR Quick Hub Button & Floating Mini Popup Card */}
        <div className="relative" ref={hubRef}>
          <button
            type="button"
            data-testid="rr-quick-hub-btn"
            onClick={() => {
              if (isQuickHubOpen) {
                closeQuickHub();
              } else {
                openQuickHub();
              }
            }}
            aria-label="RR Quick Hub"
            aria-expanded={isQuickHubOpen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:shadow-md transition-all cursor-pointer active:scale-95"
          >
            <Zap className="w-3.5 h-3.5 text-[var(--accent-ink)] animate-pulse" aria-hidden="true" />
            <span className="hidden sm:inline">RR Quick Hub</span>
          </button>

          {isQuickHubOpen && (
            <div
              ref={cardRef}
              data-testid="rr-quick-hub-card"
              className="absolute right-0 top-11 w-72 sm:w-80 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-2xl z-50 origin-top-right will-change-[transform,opacity]"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[var(--accent-surface)] border border-[var(--border-hairline)] flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-bold text-[var(--ink-primary)]">
                      {COMPANY_INFO.brand}
                    </h3>
                    <p className="text-[10px] text-[var(--ink-muted)]">Verified Digital Studio • Global</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => closeQuickHub()}
                  aria-label="Close"
                  className="w-6 h-6 rounded-md hover:bg-[var(--bg-surface-muted)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Actions List */}
              <div className="mt-3.5 flex flex-col gap-2">
                <a
                  href="https://t.me/rrtechlabs_official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Send className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
                    <span>Join Telegram Community</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    closeQuickHub();
                    onNavigate('home');
                    setTimeout(() => {
                      const el = document.getElementById('project-inquiry-card');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }, 120);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer text-left"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    <span>Order Custom App / Web</span>
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-surface)] text-[var(--accent-ink)] font-semibold">1-Tap</span>
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent('Check out RR Tech Labs — Precision Software & 3D WebGL Studio: https://ais-pre-dbg56yg2wf2jcqo7crpy4h-609636405513.asia-northeast1.run.app')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => closeQuickHub()}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Share2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Share on WhatsApp</span>
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200 font-semibold">1-Tap</span>
                </a>
              </div>

              {/* Footer Note */}
              <div className="mt-3 pt-2 border-t border-[var(--border-hairline)] text-[10px] text-center text-[var(--ink-muted)]">
                {COMPANY_INFO.email}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
