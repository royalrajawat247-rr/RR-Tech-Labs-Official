import { useEffect, useRef, useState, useMemo } from 'react';
import { Sparkles, Send, ShieldCheck, Mail, MapPin, UserCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';
import { buildAboutArticleSchema } from '../utils/schemaOrg';
import { AboutCorporateShowcase } from './AboutCorporateShowcase';
import { trackGAEvent } from '../utils/analytics';

interface AboutViewProps {
  lang: LanguageCode;
  copy: SiteDictionary;
  onNavigate: (route: PageRoute) => void;
}

const PERMANENT_FOUNDER_PHOTO = '/assets/aistudio/FB_IMG_1789783610437_207f744d.jpg';

export function AboutView({ lang, copy, onNavigate }: AboutViewProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // 3D Lanyard physics ref with smoother spring damping & touch-tilt feedback
  const cardContainerRef = useRef<HTMLDivElement>(null);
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

  // Calm Rain + Distant Soft Lightning Canvas Ref behind Hanging ID Card (z-index: 0)
  const calmCanvasRef = useRef<HTMLCanvasElement>(null);
  const lightningActiveRef = useRef(false);
  const lightningAlphaRef = useRef(0);
  const lightningSegmentsRef = useRef<Array<{ x1: number; y1: number; x2: number; y2: number }>>([]);

  const triggerCalmLightning = () => {
    if (lightningActiveRef.current) return;
    lightningActiveRef.current = true;
    lightningAlphaRef.current = 1.0;

    const w = 320;
    const h = 420;
    const startX = w * (0.3 + Math.random() * 0.4);
    const startY = 10;
    const segments: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

    let currX = startX;
    let currY = startY;
    const steps = 5 + Math.floor(Math.random() * 3);

    for (let i = 0; i < steps; i++) {
      const nextX = currX + (Math.random() - 0.5) * 50;
      const nextY = currY + (h / steps) * (0.8 + Math.random() * 0.4);
      segments.push({ x1: currX, y1: currY, x2: nextX, y2: nextY });
      currX = nextX;
      currY = nextY;
    }

    lightningSegmentsRef.current = segments;

    setTimeout(() => {
      lightningActiveRef.current = false;
    }, 450);
  };

  // Calm Rain & Soft Lightning render loop behind ID card
  useEffect(() => {
    const canvas = calmCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let lastLightning = Date.now();
    const lightningInterval = 4500;

    const drops = Array.from({ length: 32 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 12 + Math.random() * 18,
      speed: 2.2 + Math.random() * 2.5,
    }));

    const render = () => {
      if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animId = requestAnimationFrame(render);
        return;
      }

      const now = Date.now();
      if (now - lastLightning > lightningInterval) {
        triggerCalmLightning();
        lastLightning = now;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const d of drops) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 3, d.y + d.len);
        d.y += d.speed;
        d.x -= 0.6;
        if (d.y > canvas.height) {
          d.y = -20;
          d.x = Math.random() * canvas.width;
        }
      }
      ctx.stroke();

      if (lightningAlphaRef.current > 0) {
        ctx.save();
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#38BDF8';
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 * lightningAlphaRef.current})`;

        for (const seg of lightningSegmentsRef.current) {
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }
        ctx.restore();

        lightningAlphaRef.current -= 0.05;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Smoother spring damping animation loop for 3D Lanyard ID Card (stiffness: 140, damping: 18)
  useEffect(() => {
    let animId: number;
    const stiffness = 140;
    const damping = 18;

    const updatePhysics = () => {
      const p = physicsRef.current;
      if (!p.isDragging) {
        const ax = -stiffness * p.rx - damping * p.vx;
        const ay = -stiffness * p.ry - damping * p.vy;
        const az = -stiffness * p.rz - damping * p.vz;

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
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-snug text-balance"
            >
              <span className="bg-gradient-to-r from-white via-purple-200 to-amber-200 bg-clip-text text-transparent">
                Welcome to RR Tech Labs
              </span>
            </h1>

            <div className="mt-1 text-xs font-semibold text-purple-400">
              Founder • RR Tech Labs
            </div>

            <p className="mt-3 text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
              Digital-first software studio building lightweight mobile utilities, offline-first PWAs, and interactive 3D WebGL websites. Engineered for absolute data privacy and lightning-fast local execution.
            </p>

            {/* Action Buttons + Multi-Color Follow & Join Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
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

              <button
                type="button"
                onClick={() => {
                  trackGAEvent('contact_click', { source: 'about_section1' });
                  window.location.href = `mailto:${COMPANY_INFO.email}`;
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-white backdrop-blur-md transition-all cursor-pointer active:scale-95"
              >
                <span>Contact</span>
                <Mail className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2 ml-2">
                <a
                  href="https://instagram.com/rrtechlabs_official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-transform active:scale-95 shadow-sm"
                  style={{
                    background: 'rgba(244, 114, 182, 0.1)',
                    border: '1.5px solid transparent',
                    borderImage: 'linear-gradient(135deg, #F472B6, #FB923C, #A855F7) 1',
                  }}
                  title="Instagram @rrtechlabs_official"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="url(#ig-grad)" strokeWidth="2.2"><defs><linearGradient id="ig-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F472B6"/><stop offset="50%" stopColor="#FB923C"/><stop offset="100%" stopColor="#A855F7"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  <span className="bg-gradient-to-r from-[#F472B6] via-[#FB923C] to-[#A855F7] bg-clip-text text-transparent">Follow</span>
                </a>

                <a
                  href="https://t.me/rrtechlabs_official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-transform active:scale-95 shadow-sm"
                  style={{
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1.5px solid transparent',
                    borderImage: 'linear-gradient(135deg, #38BDF8, #6366F1, #22D3EE) 1',
                  }}
                  title="Telegram Channel"
                >
                  <Send className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <span className="bg-gradient-to-r from-[#38BDF8] via-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">Join</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hanging 3D Lanyard ID Card with calm rain + soft lightning strictly behind at z-index: 0 */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4">
            <div className="w-[28px] h-[54px] bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 border-x border-white/20 shadow-md relative z-20 flex items-center justify-center overflow-hidden">
              <span className="text-[7px] font-bold text-gray-400 tracking-tighter [writing-mode:vertical-rl] rotate-180 select-none">
                RR TECH LABS
              </span>
            </div>

            <div className="w-10 h-5 bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 rounded-sm border border-black/40 shadow-md relative z-20 -mt-1 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-900 border border-gray-400" />
            </div>

            <canvas
              ref={calmCanvasRef}
              width={320}
              height={420}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-85"
            />

            <div
              ref={cardContainerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onClick={() => {
                setIsFlipped((v) => !v);
                triggerCalmLightning();
              }}
              className="cursor-pointer active:cursor-grabbing relative z-20 touch-none select-none transition-shadow hover:shadow-[0_0_45px_rgba(168,85,247,0.5)] rounded-2xl"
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
                  className="absolute inset-0 rounded-2xl p-4 text-white overflow-hidden shadow-2xl border border-white/15 flex flex-col justify-between"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    background: 'rgba(10, 10, 15, 0.78)',
                    backdropFilter: 'blur(14px)',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-amber-400/10 pointer-events-none" />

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

                  <div className="relative w-full flex-1 my-3 rounded-xl overflow-hidden border border-white/20 bg-black/70 shadow-inner group">
                    <img
                      src={PERMANENT_FOUNDER_PHOTO}
                      alt="Royal Rajawat - Founder • RR Tech Labs"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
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
                      <Mail className="w-3.5 h-3.5 text-purple-400 shrink-0" />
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
          <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-4">
            {copy.about.stackHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {copy.about.pillars.map((item) => (
              <div key={item.title} className="smoked-card-hover rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5">
                <div className="text-[11px] font-semibold text-purple-400 tabular-nums">
                  {item.tag}
                </div>
                <h4 className="mt-1 font-display text-sm sm:text-base font-bold text-white">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 05. On-Device Privacy Shield (Immediately after 04. Global App Ecosystem, before Global Studio Identity) */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              05. On-Device Privacy Shield
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            All resumes, scanned PDFs, GST ledgers, and vault files process strictly inside device storage with zero account login or background upload.
          </p>
        </div>

        {/* Registered Headquarters / Global Studio Identity */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-amber-400" aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-display text-sm sm:text-base font-bold text-white">
                {copy.about.hqHeading}
              </h4>
              <p className="mt-0.5 text-xs sm:text-sm text-gray-400">
                {COMPANY_INFO.address}
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-2.5 sm:px-3 py-2 flex items-center justify-between gap-2 flex-nowrap">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-[12.5px] whitespace-nowrap text-gray-200 hover:text-white transition-colors min-w-0"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{COMPANY_INFO.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-[#FCA5A5] bg-[rgba(239,68,68,0.16)] border border-[rgba(239,68,68,0.55)] shrink-0 whitespace-nowrap">
              <span className="relative flex h-[6px] w-[6px] shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4444] opacity-75" />
                <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-[#EF4444]" />
              </span>
              <span>Active</span>
            </span>
          </div>
        </div>

        {/* Studio Capabilities (Immediately after Global Studio Identity, before Footer) */}
        <div className="smoked-card-hover rounded-2xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" aria-hidden="true" />
            <h4 className="font-display text-sm font-bold text-white tracking-wide">
              Studio Capabilities
            </h4>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">1. Unlimited Local Runs</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">2. Zero Login Required</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">3. 1-Tap JSON Backup</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 sm:p-3 flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] sm:text-xs font-semibold text-gray-200 leading-tight">4. Offline PWA Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
