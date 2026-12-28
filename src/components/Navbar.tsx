import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Globe, Zap, X, ExternalLink, ShieldCheck, Share2, Sparkles, Box, ArrowRight } from 'lucide-react';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';
import { VISUAL_THEMES, type VisualThemeId } from '../utils/theme';
import { COMPANY_INFO } from '../data/catalog';
import {
  buildVerifiedAppUrl,
  OFFICIAL_SOCIAL_LINKS,
  VERIFIED_LIVE_APPS,
} from '../data/verifiedApps';
import { AppIcon3D } from './AppIcons';
import { InstagramBrandIcon, TelegramBrandIcon, WhatsAppBrandIcon } from './SocialBrandIcons';
import { CopyInstagramButton } from './CopyInstagramButton';

interface NavbarProps {
  onNavigate: (route: PageRoute) => void;
  lang: LanguageCode;
  onToggleLang: () => void;
  visualTheme: VisualThemeId;
  onCycleTheme: () => void;
  copy: SiteDictionary;
  onOpenSecretModal?: () => void;
  onOpenShareModal?: () => void;
}

export function RRLogoMarkWithPulse() {
  return (
    <div className="relative shrink-0 flex items-center justify-center">
      <svg
        width="30"
        height="30"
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
      {/* Permanently pulsing 8px orange dot #FF6B00 */}
      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FF6B00] animate-ping" />
      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FF6B00]" />
    </div>
  );
}

export function GlossySphericalOrb({ visualTheme }: { visualTheme: VisualThemeId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(28 * dpr);
    canvas.height = Math.round(28 * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let animId: number;
    let angle = 0;

    const render = () => {
      if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, 28, 28);
      angle += 0.03;

      // Draw multi-color glossy spherical orb (28px x 28px, zero numbers inside)
      const grad = ctx.createRadialGradient(10, 10, 2, 14, 14, 14);
      grad.addColorStop(0, '#fef08a');
      grad.addColorStop(0.4, '#a855f7');
      grad.addColorStop(1, '#3b82f6');

      ctx.beginPath();
      ctx.arc(14, 14, 12, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Rotating shine ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(14, 14, 11 + Math.sin(angle) * 1.5, 4, angle, 0, Math.PI * 2);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [visualTheme]);

  return (
    <div className="w-[28px] h-[28px] rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
      <canvas ref={canvasRef} width={28} height={28} className="w-full h-full block" />
    </div>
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
  onOpenShareModal,
}: NavbarProps) {
  const themeMeta = VISUAL_THEMES[visualTheme];
  const themeLabel = lang === 'hi' ? themeMeta.labelHi : themeMeta.labelEn;

  const [isQuickHubOpen, setIsQuickHubOpen] = useState(false);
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
          { opacity: 0, scale: 0.82, y: -10, transformOrigin: 'top left' },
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

  return (
    <header className="sticky top-0 z-40 w-full border-b glass-nav bg-black/90 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-75"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, var(--glass-edge-accent) 35%, var(--glass-edge) 50%, var(--glass-edge-accent) 65%, transparent 95%)',
        }}
      />
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3 relative">
        {/* Top-Left: Merged 3D Rounded-Square "RR" Badge + SEO Title + Small Subtitle as ONE Clickable Button opening "RR Tech Labs Hub" */}
        <div className="relative" ref={hubRef}>
          <button
            type="button"
            data-testid="rr-tech-labs-hub-trigger"
            onClick={() => {
              if (isQuickHubOpen) {
                closeQuickHub();
              } else {
                openQuickHub();
                onOpenSecretModal?.();
              }
            }}
            aria-label="Open RR Tech Labs Hub"
            aria-expanded={isQuickHubOpen}
            className="inline-flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-lg cursor-pointer group"
          >
            <RRLogoMarkWithPulse />
            <div className="flex flex-col min-w-0">
              <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-white group-hover:text-[var(--accent)] transition-colors truncate">
                RR Tech Labs
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-purple-400">
                by RR Tech Labs
              </span>
            </div>
          </button>

          {/* RR Tech Labs Hub Sheet (Exact Order: 1) What's New -> 2) Official Social Channels -> 3) RR Tech Labs App Suite) */}
          {isQuickHubOpen && (
            <div
              ref={cardRef}
              data-testid="rr-quick-hub-card"
              className="absolute left-0 top-12 w-80 sm:w-96 rounded-2xl border border-white/15 bg-black/95 p-4 shadow-2xl z-50 origin-top-left will-change-[transform,opacity] text-white backdrop-blur-xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-purple-900/60 border border-purple-500/30 flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-bold text-white">
                      RR Tech Labs Hub
                    </h3>
                    <p className="text-[10px] text-gray-400">Precision Ecosystem & Studio</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => closeQuickHub()}
                  aria-label="Close"
                  className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3.5 flex flex-col gap-3 max-h-[70vh] overflow-y-auto pr-1">
                {/* 1) What's New */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>1) What's New • v4.2 Live Release</span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    Upgraded with 60fps Liquid Wave progress controls, interactive 3D lanyard portrait, and 6 verified live offline web apps.
                  </p>
                </div>

                {/* 2) Official Social Channels */}
                <div>
                  <div className="text-[11px] font-bold text-purple-300 mb-1.5 uppercase tracking-wider">
                    2) Official Social Channels
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="flex items-center gap-1.5">
                      <a
                        href={OFFICIAL_SOCIAL_LINKS.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Instagram — @rrtechlabs_official"
                        className="flex-1 flex items-center justify-between gap-2 p-2 pl-2.5 pr-2 rounded-full border border-pink-400/35 bg-white/[0.03] hover:border-pink-400 transition-colors text-xs font-medium text-pink-100 max-w-full [overflow-wrap:anywhere]"
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <InstagramBrandIcon size={18} />
                          <span>Follow • @rrtechlabs_official</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-400/40 text-[10px] font-bold text-pink-200 shrink-0">
                          Follow
                        </span>
                      </a>
                      <CopyInstagramButton compact />
                    </div>
                    <a
                      href={OFFICIAL_SOCIAL_LINKS.telegram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="RR Free Tech & AI Tools — Telegram"
                      className="flex items-center justify-between gap-2 p-2 pl-2.5 pr-2 rounded-full border border-sky-400/35 bg-white/[0.03] hover:border-sky-400 transition-colors text-xs font-medium text-sky-100 max-w-full [overflow-wrap:anywhere]"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <TelegramBrandIcon size={18} />
                        <span>Join • RR Free Tech &amp; AI Tools</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-[10px] font-bold text-sky-200 shrink-0">
                        Join
                      </span>
                    </a>
                    <a
                      href={OFFICIAL_SOCIAL_LINKS.whatsappChannel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp Channel"
                      className="flex items-center justify-between gap-2 p-2 pl-2.5 pr-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 hover:border-emerald-400 transition-colors text-xs font-semibold text-emerald-100 max-w-full [overflow-wrap:anywhere]"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <WhatsAppBrandIcon size={18} />
                        <span>Join • WhatsApp Channel</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-[10px] font-bold text-emerald-200 shrink-0">
                        Join
                      </span>
                    </a>
                  </div>
                </div>

                {/* 3) RR Tech Labs App Suite */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                      3) RR Tech Labs App Suite
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-emerald-300">
                      6 / 6 Live
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {VERIFIED_LIVE_APPS.map((app) => (
                      <a
                        key={app.id}
                        href={buildVerifiedAppUrl(app.host)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => closeQuickHub()}
                        className="w-full flex items-center justify-between p-2 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-colors text-left"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <AppIcon3D id={app.iconId} size={28} className="rounded-lg" />
                          <span className="text-xs font-medium text-white truncate">
                            {app.name}
                          </span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-600/30 text-purple-200 border border-purple-400/30 font-semibold shrink-0 whitespace-nowrap">
                          Live ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-white/10 text-[10px] text-center text-gray-400">
                {COMPANY_INFO.email}
              </div>
            </div>
          )}
        </div>

        {/* Top-Right: Share QR + Synced "EN / हिंदी" Pill + Compact Glossy Spherical 3D Orb (28px x 28px) */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenShareModal && (
            <button
              type="button"
              data-testid="open-share-modal-btn"
              onClick={onOpenShareModal}
              aria-label="Share RR Tech Labs"
              title="Share & QR Code"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/20 bg-white/5 text-sky-300 hover:border-purple-400 hover:text-white transition-colors shrink-0 cursor-pointer active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            data-testid="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label={copy.langAriaLabel}
            aria-pressed={lang === 'hi'}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border border-white/20 bg-white/5 text-white hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>{copy.langButtonLabel}</span>
          </button>

          <button
            type="button"
            data-testid="theme-switcher-btn"
            onClick={onCycleTheme}
            aria-label={`${copy.themeAriaPrefix} ${themeLabel}`}
            className="cursor-pointer active:scale-95 transition-transform"
          >
            <GlossySphericalOrb visualTheme={visualTheme} />
          </button>
        </div>
      </div>
    </header>
  );
}
