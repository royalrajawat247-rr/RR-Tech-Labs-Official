import { useEffect, useRef, useState } from 'react';
import { Sparkles, Upload, Zap, ShieldCheck, Globe, Layers, Settings2 } from 'lucide-react';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import { GmailBrandIcon } from './SocialBrandIcons';

interface HeroPortraitCardProps {
  lang: LanguageCode;
  copy: SiteDictionary;
}

const DEFAULT_FOUNDER_PHOTO = '/assets/aistudio/FB_IMG_1789783610437_207f744d.jpg';
const STORAGE_KEY_PHOTO = 'rr_tech_founder_photo_custom';

export function HeroPortraitCard({ lang, copy }: HeroPortraitCardProps) {
  const [photoUrl, setPhotoUrl] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY_PHOTO);
      if (saved) return saved;
    }
    return DEFAULT_FOUNDER_PHOTO;
  });

  const [isFlipped, setIsFlipped] = useState(false);

  // Physics Tweakable Controls State
  const [stiffnessVal, setStiffnessVal] = useState(140);
  const [dampingVal, setDampingVal] = useState(18);
  const [maxTiltVal, setMaxTiltVal] = useState(35);
  const [showControls, setShowControls] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = reader.result as string;
      if (res) {
        setPhotoUrl(res);
        try {
          localStorage.setItem(STORAGE_KEY_PHOTO, res);
        } catch {
          // ignore quota
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // 3D Lanyard & Card physics with mutable ref (zero React useState per frame)
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const rotatorRef = useRef<HTMLDivElement>(null);
  const physicsRef = useRef({
    rx: 0,
    ry: 0,
    rz: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
  });

  // Lightning Canvas Ref
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightningActiveRef = useRef(false);
  const lightningAlphaRef = useRef(0);
  const lightningSegmentsRef = useRef<Array<{ x1: number; y1: number; x2: number; y2: number }>>([]);

  const triggerLightning = () => {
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
    const steps = 6 + Math.floor(Math.random() * 4);

    for (let i = 0; i < steps; i++) {
      const nextX = currX + (Math.random() - 0.5) * 60;
      const nextY = currY + (h / steps) * (0.8 + Math.random() * 0.4);
      segments.push({ x1: currX, y1: currY, x2: nextX, y2: nextY });

      if (Math.random() > 0.45 && i < steps - 2) {
        let branchX = nextX;
        let branchY = nextY;
        for (let b = 0; b < 3; b++) {
          const bx = branchX + (Math.random() - 0.5) * 50;
          const by = branchY + (Math.random() * 40);
          segments.push({ x1: branchX, y1: branchY, x2: bx, y2: by });
          branchX = bx;
          branchY = by;
        }
      }
      currX = nextX;
      currY = nextY;
    }

    lightningSegmentsRef.current = segments;

    setTimeout(() => {
      lightningActiveRef.current = false;
    }, 380);
  };

  // Periodic lightning loop & render (every 3s)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let lastLightningTime = Date.now();
    const nextInterval = 3000;

    const render = () => {
      if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animId = requestAnimationFrame(render);
        return;
      }

      const now = Date.now();
      if (now - lastLightningTime > nextInterval) {
        triggerLightning();
        lastLightningTime = now;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (lightningAlphaRef.current > 0) {
        const grad = ctx.createRadialGradient(
          canvas.width / 2,
          canvas.height / 2,
          10,
          canvas.width / 2,
          canvas.height / 2,
          190
        );
        grad.addColorStop(0, `rgba(254, 240, 138, ${0.52 * lightningAlphaRef.current})`);
        grad.addColorStop(0.5, `rgba(245, 158, 11, ${0.24 * lightningAlphaRef.current})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.shadowBlur = 22;
        ctx.shadowColor = '#FEF08A';
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = '#FFFFFF';

        for (const seg of lightningSegmentsRef.current) {
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }
        ctx.restore();

        lightningAlphaRef.current -= 0.07;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Spring physics animation loop using tweakable stiffnessVal & dampingVal
  useEffect(() => {
    let animId: number;

    const updatePhysics = () => {
      const p = physicsRef.current;
      if (!p.isDragging) {
        const ax = -stiffnessVal * p.rx - dampingVal * p.vx;
        const ay = -stiffnessVal * p.ry - dampingVal * p.vy;
        const az = -stiffnessVal * p.rz - dampingVal * p.vz;

        p.vx += ax * 0.016;
        p.vy += ay * 0.016;
        p.vz += az * 0.016;

        p.rx += p.vx * 0.016;
        p.ry += p.vy * 0.016;
        p.rz += p.vz * 0.016;
      }

      // Clamp tilt angles to maxTiltVal
      p.rx = Math.max(-maxTiltVal, Math.min(maxTiltVal, p.rx));
      p.ry = Math.max(-maxTiltVal, Math.min(maxTiltVal, p.ry));
      p.rz = Math.max(-maxTiltVal, Math.min(maxTiltVal, p.rz));

      if (cardContainerRef.current) {
        cardContainerRef.current.style.transform = `perspective(950px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg)`;
      }

      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animId);
  }, [stiffnessVal, dampingVal, maxTiltVal]);

  const handlePointerDown = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.startX = e.clientX;
    p.startY = e.clientY;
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

  const handleCardClick = () => {
    // Toggle 3D flip on tap
    setIsFlipped((prev) => !prev);
    triggerLightning();
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-black p-4 sm:p-7 relative overflow-hidden shadow-2xl mb-6">
      {/* Ambient background glow & grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-black to-black pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Corporate Profile Info & Physics Tweak Controls */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/40 text-purple-300 text-xs font-semibold mb-3 tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" aria-hidden="true" />
            <span>{copy.about.eyebrow}</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug text-balance">
            <span className="bg-gradient-to-r from-white via-purple-200 to-amber-200 bg-clip-text text-transparent">
              {copy.about.heading}
            </span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
            {copy.about.p1Prefix}{' '}
            <strong className="font-semibold text-white">Royal Rajawat</strong>, Founder & Principal Architect, engineers high-performance offline-first web and mobile software with zero cloud telemetry.
          </p>

          <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed max-w-2xl">
            {copy.about.p2}
          </p>

          {/* Interactive Physics Tweak Controls Bar */}
          <div className="mt-4 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <button
                type="button"
                onClick={() => setShowControls((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5 text-amber-400" />
                <span>{showControls ? 'Hide 3D Physics Sliders' : 'Customize 3D Physics & Tilt'}</span>
              </button>
              <span className="text-[10px] text-gray-400 font-mono">Tap ID card to 3D Flip</span>
            </div>

            {showControls && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10 text-xs">
                <div>
                  <div className="flex justify-between text-gray-300 mb-1">
                    <span>Spring Stiffness</span>
                    <span className="font-mono text-amber-400">{stiffnessVal}</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="300"
                    step="10"
                    value={stiffnessVal}
                    onChange={(e) => setStiffnessVal(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-gray-300 mb-1">
                    <span>Damping</span>
                    <span className="font-mono text-amber-400">{dampingVal}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    step="1"
                    value={dampingVal}
                    onChange={(e) => setDampingVal(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-gray-300 mb-1">
                    <span>Max Tilt Angle</span>
                    <span className="font-mono text-amber-400">{maxTiltVal}°</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="65"
                    step="5"
                    value={maxTiltVal}
                    onChange={(e) => setMaxTiltVal(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Continuous Top Lanyard Strap + Metal Clasp + Lightning Canvas + True 3D Flip Card */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4">
          {/* Continuous Top Lanyard Strap (28px wide, 54px high) with vertical lettering */}
          <div className="w-[28px] h-[54px] bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 border-x border-white/20 shadow-md relative z-20 flex items-center justify-center overflow-hidden">
            <span className="text-[7px] font-bold text-gray-400 tracking-tighter [writing-mode:vertical-rl] rotate-180 select-none">
              RR TECH LABS
            </span>
          </div>

          {/* Brushed Metallic Swivel Clip */}
          <div className="w-10 h-5 bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 rounded-sm border border-black/40 shadow-md relative z-20 -mt-1 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-900 border border-gray-400" />
          </div>

          {/* Live Branching Lightning Canvas Background (Strictly behind portrait z-index: 0) */}
          <canvas
            ref={canvasRef}
            width={300}
            height={400}
            className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-90"
          />

          {/* Hanging 3D Lanyard ID Card Container with Spring Physics */}
          <div
            ref={cardContainerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onClick={handleCardClick}
            className="cursor-pointer active:cursor-grabbing relative z-10 touch-none select-none transition-shadow hover:shadow-[0_0_45px_rgba(168,85,247,0.5)] rounded-2xl"
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Inner Rotator for True 2-Sided 3D Flip */}
            <div
              ref={rotatorRef}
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
                        FOUNDER & PRINCIPAL
                      </div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    ID: RR-01
                  </span>
                </div>

                {/* Framed Founder Portrait Slot */}
                <div className="relative w-full flex-1 my-3 rounded-xl overflow-hidden border border-white/20 bg-black/70 shadow-inner group">
                  <img
                    src={photoUrl}
                    alt="Royal Rajawat - Founder & Principal Architect at RR Tech Labs"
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

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 hover:bg-purple-600 text-white border border-white/20 transition-colors shadow-md cursor-pointer"
                    title="Change Founder Portrait"
                  >
                    <Upload className="w-3.5 h-3.5" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-400 font-mono relative z-10">
                  <span>Tap card to 3D Flip Back ↻</span>
                  <span className="text-amber-400 tracking-widest font-bold">|||| | |||| ||</span>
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
                    Precision Studio Ecosystem
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Offline-first mobile web apps and 3D utilities stored directly on the user's device.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="text-gray-200 truncate">India • Global</span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="text-gray-200 truncate">100% Offline</span>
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

          <div className="mt-2.5 text-[11px] text-gray-400 text-center animate-pulse">
            ⚡ Tap card to flip • Drag for 3D spring tilt
          </div>
        </div>
      </div>
    </div>
  );
}
