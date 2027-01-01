import { useEffect, useRef, useState, useMemo } from 'react';
import { Sparkles, ShieldCheck, MapPin, ArrowRight, Upload, Copy, Check, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';
import { buildAboutArticleSchema } from '../utils/schemaOrg';
import { AboutCorporateShowcase } from './AboutCorporateShowcase';
import { trackGAEvent } from '../utils/analytics';
import {
  GmailBrandIcon,
  InstagramBrandIcon,
  TelegramBrandIcon,
  WhatsAppBrandIcon,
} from './SocialBrandIcons';
import { CopyInstagramButton } from './CopyInstagramButton';
import { AboutLanyardStage } from './AboutLanyardStage';
import { PhotoThumbIcon, type PhotoThumbKey } from './PhotoThumbIcon';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  TELEGRAM_URL,
  WHATSAPP_CHANNEL_URL,
} from '../data/verifiedApps';

interface AboutViewProps {
  lang: LanguageCode;
  copy: SiteDictionary;
  onNavigate: (route: PageRoute) => void;
}

const PERMANENT_FOUNDER_PHOTO = '/assets/aistudio/FB_IMG_1789783610437_207f744d.jpg';
const STORAGE_KEY_FOUNDER_PHOTO = 'rr_tech_founder_photo_custom';

const LANYARD_STIFFNESS = 275;
const LANYARD_DAMPING = 23;

export function AboutView({ lang, copy, onNavigate }: AboutViewProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [founderPhotoSrc, setFounderPhotoSrc] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY_FOUNDER_PHOTO);
        if (saved && saved.trim().length > 0) return saved;
      } catch {
        // ignore storage errors
      }
    }
    return PERMANENT_FOUNDER_PHOTO;
  });
  const [photoBroken, setPhotoBroken] = useState(false);

  const handleCopySupportEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handleFallbackPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setFounderPhotoSrc(result);
      setPhotoBroken(false);
      try {
        window.localStorage.setItem(STORAGE_KEY_FOUNDER_PHOTO, result);
      } catch {
        // ignore quota errors
      }
    };
    reader.readAsDataURL(file);
  };

  // Natural spring-damped 3D lanyard physics hardcoded internally (stiffness: 275, damping: 23)
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const flashPulseRef = useRef(0);
  const physicsRef = useRef({
    rx: 0,
    ry: 0,
    rz: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  });

  // Spring-damped animation loop (auto-pauses on document.hidden / prefers-reduced-motion)
  useEffect(() => {
    let animId = 0;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const updatePhysics = () => {
      if (document.hidden || mq?.matches) {
        animId = requestAnimationFrame(updatePhysics);
        return;
      }

      const p = physicsRef.current;
      if (!p.isDragging) {
        const ax = -LANYARD_STIFFNESS * p.rx - LANYARD_DAMPING * p.vx;
        const ay = -LANYARD_STIFFNESS * p.ry - LANYARD_DAMPING * p.vy;
        const az = -LANYARD_STIFFNESS * p.rz - LANYARD_DAMPING * p.vz;

        p.vx += ax * 0.016;
        p.vy += ay * 0.016;
        p.vz += az * 0.016;

        p.rx += p.vx * 0.016;
        p.ry += p.vy * 0.016;
        p.rz += p.vz * 0.016;
      }

      p.rx = Math.max(-35, Math.min(35, p.rx));
      p.ry = Math.max(-35, Math.min(35, p.ry));
      p.rz = Math.max(-35, Math.min(35, p.rz));

      if (cardContainerRef.current) {
        cardContainerRef.current.style.transform = `perspective(950px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg)`;
      }

      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    if (!p.isDragging) return;
    const dx = e.clientX - p.lastX;
    const dy = e.clientY - p.lastY;
    p.lastX = e.clientX;
    p.lastY = e.clientY;

    p.ry += dx * 0.75;
    p.rx -= dy * 0.75;
    p.rz = dx * 0.18;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    p.isDragging = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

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
      className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-3"
    >
      <script
        type="application/ld+json"
        data-schema="about-article"
        dangerouslySetInnerHTML={{ __html: articleSchemaJson }}
      />

      {/* ================= SECTION 1: Top Split Hero (Left Copy + Right Hanging 3D Lanyard ID Card) ================= */}
      <div className="rounded-3xl border border-white/10 bg-black p-4 sm:p-7 relative overflow-hidden shadow-2xl mb-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-black to-black pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/40 text-purple-300 text-xs font-semibold mb-3 tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" aria-hidden="true" />
              <span>RR TECH LABS • FOUNDER STUDIO</span>
            </div>

            <h1
              id="about-company-heading"
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug text-balance rr-gradient-text"
            >
              Welcome to RR Tech Labs
            </h1>

            <div className="mt-1 text-xs font-semibold text-purple-400">
              Founder • RR Tech Labs
            </div>

            <p className="mt-3 text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
              Digital-first software studio building lightweight mobile utilities, offline-first PWAs, and interactive 3D WebGL websites. Engineered for absolute data privacy and lightning-fast local execution.
            </p>

            {/* Action Button + Single Official Brand Social & Support Stack (below Explore Apps -> above ID Card) */}
            <div className="mt-5 flex flex-col items-start gap-3 w-full max-w-full">
              <button
                type="button"
                onClick={() => {
                  trackGAEvent('explore_apps_click', { source: 'about_section1' });
                  onNavigate('apps');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/30 transition-all cursor-pointer active:scale-95"
              >
                <span>Explore Apps</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <nav
                aria-label="Official contact and social links"
                data-testid="about-hero-social-links"
                className="flex flex-wrap items-center gap-2 max-w-full"
              >
                <span className="inline-flex items-center gap-1 max-w-full">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 max-w-full pl-3 pr-1.5 py-1.5 rounded-full text-xs font-semibold border border-pink-400/40 bg-[rgba(10,10,15,0.78)] hover:bg-pink-500/15 hover:border-pink-400 text-pink-100 backdrop-blur-md transition-all active:scale-95 [overflow-wrap:anywhere]"
                    title={`Instagram — @${INSTAGRAM_HANDLE}`}
                  >
                    <InstagramBrandIcon size={18} />
                    <span className="bg-gradient-to-r from-[#F472B6] via-[#FB923C] to-[#A855F7] bg-clip-text text-transparent">
                      Follow • @{INSTAGRAM_HANDLE}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-400/40 text-[10px] font-bold text-pink-200 shrink-0">
                      Follow
                    </span>
                  </a>
                  <CopyInstagramButton compact />
                </span>

                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 max-w-full pl-3 pr-1.5 py-1.5 rounded-full text-xs font-semibold border border-sky-400/40 bg-[rgba(10,10,15,0.78)] hover:bg-sky-500/15 hover:border-sky-400 text-sky-100 backdrop-blur-md transition-all active:scale-95 [overflow-wrap:anywhere]"
                  title="Telegram Channel: RR Free Tech & AI Tools"
                >
                  <TelegramBrandIcon size={18} />
                  <span className="bg-gradient-to-r from-[#38BDF8] via-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">
                    Join • RR Free Tech &amp; AI Tools
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-[10px] font-bold text-sky-200 shrink-0">
                    Join
                  </span>
                </a>

                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 max-w-full pl-3 pr-1.5 py-1.5 rounded-full text-xs font-semibold border border-emerald-400/45 bg-[rgba(10,10,15,0.78)] hover:bg-emerald-500/15 hover:border-emerald-300 text-emerald-200 backdrop-blur-md transition-all active:scale-95 [overflow-wrap:anywhere]"
                  title="WhatsApp Channel"
                >
                  <WhatsAppBrandIcon size={18} />
                  <span>Join • WhatsApp Channel</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-[10px] font-bold text-emerald-200 shrink-0">
                    Join
                  </span>
                </a>

                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  onClick={() => trackGAEvent('contact_click', { source: 'about_section1' })}
                  className="inline-flex items-center gap-2 max-w-full px-3.5 py-2 rounded-full text-xs font-semibold border border-amber-400/40 bg-[rgba(10,10,15,0.78)] hover:bg-amber-500/15 hover:border-amber-300 text-amber-100 backdrop-blur-md transition-all cursor-pointer active:scale-95 [overflow-wrap:anywhere]"
                  title={SUPPORT_EMAIL}
                >
                  <GmailBrandIcon size={18} />
                  <span>Direct Support: {SUPPORT_EMAIL}</span>
                </a>
              </nav>
            </div>
          </div>

          {/* Right Column: Hanging 3D Lanyard ID Card inside Volumetric 3D Studio Stage (z-0) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-6 sm:py-8">
            <AboutLanyardStage tiltRef={physicsRef} flashPulseRef={flashPulseRef} />

            {/* Woven Lanyard Strap */}
            <div className="w-[30px] h-[56px] bg-gradient-to-b from-[#0b0e14] via-[#1c2230] to-[#0b0e14] border-x border-white/25 shadow-[0_6px_14px_rgba(0,0,0,0.85)] relative z-20 flex items-center justify-center overflow-hidden">
              <span className="text-[6.5px] font-bold tracking-widest rr-gradient-text-soft [writing-mode:vertical-rl] rotate-180 select-none">
                RR TECH LABS
              </span>
            </div>

            {/* Brushed Titanium Metallic Lanyard Clip */}
            <div className="w-11 h-5 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-700 rounded-sm border border-white/40 shadow-[0_6px_16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.75)] relative z-20 -mt-1 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-slate-900 to-black border border-slate-300/70 shadow-inner" />
            </div>

            <div
              ref={cardContainerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onClick={() => {
                setIsFlipped((v) => !v);
                flashPulseRef.current = 1.0;
              }}
              className="cursor-pointer active:cursor-grabbing relative z-20 touch-none select-none transition-shadow duration-300 hover:shadow-[0_0_52px_rgba(192,132,252,0.48),0_0_24px_rgba(56,189,248,0.3)] rounded-2xl shadow-[0_24px_50px_-14px_rgba(0,0,0,0.95)]"
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
                className="relative w-64 sm:w-72 h-80 sm:h-84"
              >
                {/* FRONT FACE */}
                <div
                  className="absolute inset-0 rounded-2xl p-4 text-white overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.28)] border border-white/20 flex flex-col justify-between"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    background: 'rgba(10, 10, 15, 0.8)',
                    backdropFilter: 'blur(14px)',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#38BDF8]/10 via-transparent to-[#FB923C]/10 pointer-events-none" />
                  <div className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none" />

                  <div className="flex items-center justify-between pb-3 border-b border-white/10 relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center font-display font-bold text-xs shadow-md">
                        RR
                      </div>
                      <div>
                        <div className="font-display font-bold text-xs tracking-wider text-white">
                          RR TECH LABS
                        </div>
                        <div className="text-[10px] text-amber-300 font-mono">
                          FOUNDER • RR TECH LABS
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      ID: RR-01
                    </span>
                  </div>

                  <div className="relative w-full flex-1 min-h-[172px] my-3 rounded-xl overflow-hidden border border-white/20 bg-gradient-to-b from-slate-950 via-[#080910] to-black shadow-inner group">
                    {!photoBroken ? (
                      <img
                        src={founderPhotoSrc}
                        alt="Royal Rajawat - Founder • RR Tech Labs"
                        onError={() => setPhotoBroken(true)}
                        onLoad={() => setPhotoBroken(false)}
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                        className="w-full h-full block transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        data-testid="founder-photo-fallback"
                        className="w-full h-full flex flex-col items-center justify-center gap-2 p-3 pb-11 bg-[radial-gradient(circle_at_50%_30%,rgba(56,189,248,0.16),rgba(10,10,18,0.96)_72%)]"
                      >
                        <div className="w-12 h-12 rounded-full border border-sky-400/40 bg-black/80 flex items-center justify-center font-display font-bold text-base rr-gradient-text shadow-[0_0_20px_rgba(56,189,248,0.22)]">
                          RR
                        </div>
                        <button
                          type="button"
                          data-testid="founder-upload-photo-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            photoInputRef.current?.click();
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-sky-400/45 bg-black/80 hover:bg-sky-500/20 text-[10.5px] font-semibold text-sky-200 transition-colors cursor-pointer"
                        >
                          <Upload className="w-3 h-3" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'फ़ोटो अपलोड करें' : 'Upload Photo'}</span>
                        </button>
                      </div>
                    )}
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFallbackPhotoUpload}
                      onClick={(e) => e.stopPropagation()}
                      className="hidden"
                      aria-label="Upload Founder Portrait Photo"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent pointer-events-none" />
                    
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                      <div>
                        <div className="font-display font-bold text-sm text-white drop-shadow">
                          Royal Rajawat
                        </div>
                        <div className="text-[11px] text-gray-300">
                          Founder • RR Tech Labs
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-amber-300 font-mono">
                        India
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 text-center text-[10px] text-amber-400 font-mono">
                    Tap card to 3D Flip Back ↻
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className="absolute inset-0 rounded-2xl p-5 text-white overflow-hidden shadow-2xl border border-white/15 flex flex-col justify-between"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    background: 'rgba(10, 10, 15, 0.88)',
                    backdropFilter: 'blur(14px)',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-bl from-indigo-500/10 via-transparent to-purple-500/10 pointer-events-none" />

                  <div className="flex items-center justify-between pb-3 border-b border-white/10 relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center font-display font-bold text-xs">
                        RR
                      </div>
                      <span className="font-display font-bold text-xs tracking-wider text-white">
                        RR Tech Labs
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      6 / 6 Live Apps
                    </span>
                  </div>

                  <div className="my-auto space-y-3 relative z-10">
                    <h3 className="font-display text-sm font-bold text-amber-300">
                      RR Tech Labs
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Offline-first mobile web apps and 3D utilities stored directly on the user's device.
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                      <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="text-gray-200 truncate">India</span>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="text-gray-200 whitespace-nowrap">100% Offline</span>
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 flex items-center gap-2 text-xs">
                      <GmailBrandIcon size={16} />
                      <span className="font-mono text-gray-200 text-[11px] truncate">royalrajawat247@gmail.com</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 text-center text-[10px] text-amber-400 font-mono">
                    Tap to Flip Front ↺
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ================= SECTION 2: Centered Section Divider ================= */}
      <div className="my-10 text-center">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
          About Me
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
          Building local-first, zero-cloud utility applications and 3D WebGL experiences with absolute data privacy.
        </p>
        <div className="mt-2 w-12 h-1 bg-gradient-to-r from-purple-500 to-amber-400 mx-auto rounded-full" />
      </div>

      {/* ================= SECTION 3: Original Company Profile Sections (01-04) with exact layout fills (gap: 12px) ================= */}
      <div className="mt-8 flex flex-col gap-[12px]">
        {/* 01. Leadership & Architecture */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-5">
          <div className="text-xs font-mono text-purple-400 font-bold mb-1">01 • LEADERSHIP & ARCHITECTURE</div>
          <h3 className="font-display text-base font-bold text-white">Royal Rajawat</h3>
          <p className="mt-1 text-xs text-gray-300 leading-relaxed">
            Founder • RR Tech Labs driving the product roadmap, offline database encryption models, and Three.js 3D WebGL pipelines.
          </p>
        </div>

        {/* Full 15-Photo Company Branding Architectural Gallery */}
        <div className="mt-4">
          <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-4">
            Studio Architectural & Branding Gallery (15 Flagship Slides)
          </h3>
          <AboutCorporateShowcase lang={lang} />
        </div>

        {/* Technology Stack & Pillars */}
        <div className="mt-4">
          <div className="flex items-center gap-2.5 mb-4">
            <PhotoThumbIcon icon="webgl" size={28} rounded="lg" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              {copy.about.stackHeading}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {copy.about.pillars.map((item, idx) => {
              const pillarThumb: PhotoThumbKey = (['webgl', 'privacy', 'vision', 'ecosystem'] as const)[idx % 4];
              return (
                <div key={item.title} className="smoked-card-hover rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <PhotoThumbIcon icon={pillarThumb} size={22} rounded="md" />
                    <div className="text-[11px] font-semibold text-purple-400 tabular-nums">
                      {item.tag}
                    </div>
                  </div>
                  <h4 className="mt-2 font-display text-sm sm:text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 05. On-Device Privacy Shield */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5">
          <div className="flex items-center gap-2.5 mb-1.5">
            <PhotoThumbIcon icon="shield" size={26} rounded="lg" active ringColor="#34D399" />
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              05. On-Device Privacy Shield
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            All resumes, scanned PDFs, GST ledgers, and vault files process strictly inside device storage with zero account login or background upload.
          </p>
        </div>

        {/* Registered Headquarters / Global Studio Identity + 24/7 Support Strip */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <PhotoThumbIcon icon="location" size={38} rounded="xl" active ringColor="#F59E0B" />
            <div>
              <h4 className="font-display text-sm sm:text-base font-bold text-white">
                {copy.about.hqHeading}
              </h4>
              <p className="mt-0.5 text-xs sm:text-sm text-gray-400">
                {COMPANY_INFO.address}
              </p>
            </div>
          </div>

          <div
            data-testid="about-support-email-card"
            className="rounded-xl border border-emerald-400/30 bg-white/[0.03] px-3 py-2.5 flex flex-col gap-2.5"
          >
            <div className="flex items-center justify-between gap-2 flex-nowrap">
              <div className="flex items-center gap-2 min-w-0">
                <PhotoThumbIcon icon="brand" size={22} rounded="md" />
                <span className="text-xs font-bold text-white truncate">
                  RR Tech Labs • 24/7 Support
                </span>
              </div>
              <span
                data-testid="support-active-pill"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/50 shrink-0 whitespace-nowrap"
              >
                <span className="h-[6px] w-[6px] rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                <span>Active</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-mono text-gray-100 hover:text-sky-200 transition-colors whitespace-nowrap shrink-0"
              >
                <GmailBrandIcon size={16} />
                <span className="whitespace-nowrap">{COMPANY_INFO.email}</span>
              </a>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  data-testid="about-copy-email-btn"
                  onClick={() => void handleCopySupportEmail()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-white/15 bg-black/70 hover:border-sky-400/60 text-gray-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-300 shrink-0" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'कॉपी हो गया' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-sky-300 shrink-0" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'ईमेल कॉपी करें' : 'Copy Email'}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  data-testid="about-send-email-btn"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'ईमेल भेजें' : 'Send Email'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Capabilities */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5">
          <div className="flex items-center gap-2.5 mb-3">
            <PhotoThumbIcon icon="sparkles" size={24} rounded="md" />
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Studio Capabilities
            </h4>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <PhotoThumbIcon icon="offline" size={20} rounded="md" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">1. Unlimited Local Runs</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <PhotoThumbIcon icon="privacy" size={20} rounded="md" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">2. Zero Login Required</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <PhotoThumbIcon icon="backup" size={20} rounded="md" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">3. 1-Tap JSON Backup</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <PhotoThumbIcon icon="mobile" size={20} rounded="md" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">4. Offline PWA Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
