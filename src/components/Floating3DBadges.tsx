import { useEffect, useState, type ReactNode } from 'react';

export type FloatingBadgeId =
  | 'offline'
  | 'zero-cloud'
  | 'webgl-3d'
  | 'service-3d-web'
  | 'service-apps'
  | 'service-ai-ui'
  | 'speed-launch'
  | 'ram-footprint'
  | 'zero-latency';

export type PackageEmblemId = 'pkg-digital-card' | 'pkg-catalog' | 'pkg-browser';

function useVisibilityPaused(): boolean {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(document.hidden || Boolean(mq?.matches));
    sync();
    document.addEventListener('visibilitychange', sync);
    mq?.addEventListener?.('change', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      mq?.removeEventListener?.('change', sync);
    };
  }, []);

  return paused;
}

interface Floating3DBadgeProps {
  id: FloatingBadgeId;
  delaySec?: number;
  size?: number;
}

/**
 * Crisp 46x46px multi-color beveled 3D glossy visual badge with realistic lighting,
 * glass specular highlights, and GPU-light mid-air floating motion.
 */
export function Floating3DBadge({ id, delaySec = 0, size = 46 }: Floating3DBadgeProps) {
  const paused = useVisibilityPaused();
  const uid = `f3d-${id}`;

  const renderGlyph = (): ReactNode => {
    switch (id) {
      case 'offline':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
              <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.72)" />
                <stop offset="55%" stopColor="rgba(56,189,248,0.2)" />
                <stop offset="100%" stopColor="rgba(52,211,153,0.45)" />
              </linearGradient>
              <linearGradient id={`${uid}-drv`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            {/* 3D Solid Drive / Offline Storage Cube */}
            <rect x="11" y="18" width="24" height="14" rx="4" fill="#0f172a" opacity="0.45" transform="translate(0, 2.5)" />
            <rect x="11" y="16" width="24" height="15" rx="4" fill={`url(#${uid}-drv)`} />
            <path d="M11 23h24" stroke="#64748b" strokeWidth="1.4" />
            <circle cx="17" cy="27" r="2.1" fill="#10b981" />
            <rect x="22" y="26" width="9" height="2" rx="1" fill="#334155" />
            <path d="M16 16l3.5-5h7L30 16" fill="#38bdf8" opacity="0.9" />
            <path d="M23 11.5v7m0 0-2.6-2.5m2.6 2.5 2.6-2.5" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'zero-cloud':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="52%" stopColor="#0f766e" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
              <linearGradient id={`${uid}-sh`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(167,243,208,0.68)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.2)" />
            {/* 3D Beveled Privacy Shield */}
            <path d="M23 10.5l11 4v8.8c0 6.8-4.7 12.1-11 14.2-6.3-2.1-11-7.4-11-14.2v-8.8l11-4z" fill="#020617" opacity="0.38" transform="translate(0, 2)" />
            <path d="M23 9l11 4v8.8c0 6.8-4.7 12.1-11 14.2-6.3-2.1-11-7.4-11-14.2V13l11-4z" fill={`url(#${uid}-sh)`} stroke="#ffffff" strokeWidth="1.2" />
            <path d="M23 9v27c6.3-2.1 11-7.4 11-14.2V13l-11-4z" fill="rgba(0,0,0,0.14)" />
            <rect x="18.5" y="21" width="9" height="7" rx="2" fill="#0f172a" />
            <path d="M20.2 21v-2.2a2.8 2.8 0 0 1 5.6 0V21" fill="none" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="23" cy="24.5" r="1.3" fill="#34d399" />
          </>
        );

      case 'webgl-3d':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c084fc" />
                <stop offset="52%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(233,213,255,0.72)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            {/* Isometric 3D Glossy Cube */}
            <polygon points="23,11 35,17.5 23,24 11,17.5" fill="#fde047" />
            <polygon points="11,17.5 23,24 23,36 11,29.5" fill="#38bdf8" />
            <polygon points="35,17.5 23,24 23,36 35,29.5" fill="#f97316" />
            <polygon points="23,11 35,17.5 23,24 11,17.5" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
            <path d="M23 24v12" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
            <circle cx="23" cy="17.5" r="2.2" fill="#ffffff" opacity="0.85" />
          </>
        );

      case 'service-3d-web':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(186,230,253,0.72)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            <ellipse cx="23" cy="23" rx="13.5" ry="6.5" fill="none" stroke="#fde047" strokeWidth="1.6" transform="rotate(-24 23 23)" />
            <circle cx="23" cy="23" r="8.5" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.4" />
            <path d="M17.5 20.5h11M16.5 25.5h13" stroke="#38bdf8" strokeWidth="1.3" opacity="0.7" />
            <polygon points="23,16 28,19.5 28,25.5 23,29 18,25.5 18,19.5" fill="#c084fc" opacity="0.88" />
            <circle cx="34" cy="15.5" r="2.5" fill="#34d399" stroke="#ffffff" strokeWidth="0.9" />
          </>
        );

      case 'service-apps':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#4c1d95" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(254,215,170,0.72)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            {/* 3D Layered App Phone + Floating Blocks */}
            <rect x="14" y="10" width="18" height="26" rx="4" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.3" />
            <rect x="16.5" y="13.5" width="6" height="6" rx="1.6" fill="#38bdf8" />
            <rect x="23.8" y="13.5" width="5.8" height="6" rx="1.6" fill="#34d399" />
            <rect x="16.5" y="21" width="6" height="6" rx="1.6" fill="#fbbf24" />
            <rect x="23.8" y="21" width="5.8" height="6" rx="1.6" fill="#c084fc" />
            <rect x="18" y="30" width="10" height="2" rx="1" fill="#94a3b8" />
          </>
        );

      case 'service-ai-ui':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(224,242,254,0.75)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.24)" />
            {/* 3D AI Sparkle Star Core */}
            <path d="M23 9.5l3.2 9.3 9.3 3.2-9.3 3.2-3.2 9.3-3.2-9.3-9.3-3.2 9.3-3.2 3.2-9.3z" fill="#0f172a" opacity="0.28" transform="translate(0, 2)" />
            <path d="M23 9l3.2 9.3 9.3 3.2-9.3 3.2-3.2 9.3-3.2-9.3-9.3-3.2 9.3-3.2L23 9z" fill="#fef08a" stroke="#ffffff" strokeWidth="1.1" />
            <circle cx="33.5" cy="12.5" r="2.6" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
            <circle cx="13" cy="31.5" r="2" fill="#f472b6" />
          </>
        );

      case 'speed-launch':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(254,240,138,0.75)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            {/* 3D Thunderbolt Bolt */}
            <path d="M25.5 9L13.5 25h9l-2 12 12-16h-9l2-12z" fill="#0f172a" opacity="0.3" transform="translate(0, 2)" />
            <path d="M25.5 8.5L13.5 24.5h9l-2 12 12-16h-9l2-12z" fill="#fef08a" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />
          </>
        );

      case 'ram-footprint':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(186,230,253,0.75)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            {/* 3D Silicon Chip */}
            <rect x="14" y="14" width="18" height="18" rx="3.5" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.5" />
            <rect x="18" y="18" width="10" height="10" rx="2" fill="#34d399" />
            <path d="M18 10v4M23 10v4M28 10v4M18 32v4M23 32v4M28 32v4M10 18h4M10 23h4M10 28h4M32 18h4M32 23h4M32 28h4" stroke="#fde047" strokeWidth="1.7" strokeLinecap="round" />
          </>
        );

      case 'zero-latency':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="55%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="42" height="42" rx="13" fill={`url(#${uid}-bg)`} stroke="rgba(245,208,254,0.72)" strokeWidth="1.5" />
            <path d="M8 7.5C15 3.5 31 3.5 38 7.5L36 14C29 11 17 11 10 14Z" fill="rgba(255,255,255,0.22)" />
            {/* 3D Pulse Ring + Instant Signal Core */}
            <circle cx="23" cy="23" r="11.5" fill="none" stroke="rgba(56,189,248,0.55)" strokeWidth="2" strokeDasharray="4 2.5" />
            <circle cx="23" cy="23" r="7.5" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
            <path d="M18 23h3l1.6-3.8 2.4 7.6 1.5-3.8H28" fill="none" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
    }
  };

  return (
    <div
      className={`float-3d-badge shrink-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.75)] ${
        paused ? 'badge-paused' : ''
      }`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delaySec}s`,
      }}
      aria-hidden="true"
    >
      <svg width={size} height={size} viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
        {renderGlyph()}
      </svg>
    </div>
  );
}

interface PackageShowcaseEmblemProps {
  id: PackageEmblemId;
  delaySec?: number;
}

/**
 * Floating multi-color 3D miniature showcase emblem for the top-right corner of
 * Service Package Cards 01, 02, and 03.
 */
export function PackageShowcaseEmblem({ id, delaySec = 0 }: PackageShowcaseEmblemProps) {
  const paused = useVisibilityPaused();
  const uid = `pkg-emblem-${id}`;

  return (
    <div
      className={`float-3d-emblem shrink-0 drop-shadow-[0_12px_20px_rgba(0,0,0,0.82)] ${
        paused ? 'badge-paused' : ''
      }`}
      style={{ animationDelay: `${delaySec}s` }}
      aria-hidden="true"
    >
      {id === 'pkg-digital-card' && (
        <svg width="56" height="44" viewBox="0 0 56 44" fill="none">
          <defs>
            <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <rect x="4" y="8" width="44" height="28" rx="6" fill="#0f172a" opacity="0.55" transform="rotate(-6 26 22)" />
          <rect x="5" y="7" width="44" height="28" rx="6" fill={`url(#${uid}-card)`} stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
          <circle cx="15" cy="18" r="5" fill="#fef08a" />
          <rect x="23" y="14" width="18" height="2.8" rx="1.4" fill="#ffffff" />
          <rect x="23" y="19.5" width="12" height="2.2" rx="1.1" fill="rgba(255,255,255,0.72)" />
          <rect x="11" y="26.5" width="22" height="4" rx="2" fill="rgba(15,23,42,0.55)" />
          {/* Floating WhatsApp action bubble */}
          <circle cx="44" cy="30" r="8" fill="#10b981" stroke="#ffffff" strokeWidth="1.3" />
          <path d="M41.2 29.8c0.3 1.8 1.8 3.2 3.6 3.5l1.2-1.1c0.3-0.3 0.7-0.2 0.9 0.1l0.6 1c0.2 0.3 0.1 0.8-0.2 1-1.3 0.9-3.6 0.5-5.6-1.5s-2.4-4.3-1.5-5.6c0.2-0.3 0.7-0.4 1-0.2l1 0.6c0.3 0.2 0.4 0.6 0.1 0.9l-1.1 1.3z" fill="#ffffff" transform="scale(0.82) translate(9,6)" />
        </svg>
      )}

      {id === 'pkg-catalog' && (
        <svg width="56" height="44" viewBox="0 0 56 44" fill="none">
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="7" y="5" width="40" height="34" rx="6" fill={`url(#${uid}-bg)`} stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
          <rect x="12" y="10" width="13" height="10" rx="2.5" fill="#fb923c" />
          <rect x="28" y="10" width="14" height="10" rx="2.5" fill="#38bdf8" />
          <rect x="12" y="23" width="13" height="10" rx="2.5" fill="#34d399" />
          <rect x="28" y="23" width="14" height="10" rx="2.5" fill="#fde047" />
          <rect x="14" y="17" width="8" height="1.6" rx="0.8" fill="#ffffff" />
          <rect x="30" y="17" width="8" height="1.6" rx="0.8" fill="#ffffff" />
          <circle cx="46" cy="11" r="6" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.2" />
          <text x="46" y="13.8" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">₹</text>
        </svg>
      )}

      {id === 'pkg-browser' && (
        <svg width="56" height="44" viewBox="0 0 56 44" fill="none">
          <defs>
            <linearGradient id={`${uid}-win`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <rect x="4" y="6" width="48" height="32" rx="6" fill={`url(#${uid}-win)`} stroke="rgba(192,132,252,0.75)" strokeWidth="1.3" />
          <rect x="4" y="6" width="48" height="8" rx="6" fill="rgba(255,255,255,0.12)" />
          <circle cx="11" cy="10" r="1.6" fill="#f87171" />
          <circle cx="16" cy="10" r="1.6" fill="#fbbf24" />
          <circle cx="21" cy="10" r="1.6" fill="#34d399" />
          <rect x="10" y="18" width="16" height="14" rx="3" fill="#38bdf8" opacity="0.82" />
          <rect x="29" y="18" width="17" height="4" rx="2" fill="#c084fc" />
          <rect x="29" y="24" width="12" height="3" rx="1.5" fill="#fb923c" />
          <rect x="29" y="29" width="15" height="3" rx="1.5" fill="#34d399" />
          <circle cx="18" cy="25" r="3.5" fill="#fef08a" />
        </svg>
      )}
    </div>
  );
}
