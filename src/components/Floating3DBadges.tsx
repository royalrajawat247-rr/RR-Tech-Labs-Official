import { useEffect, useState } from 'react';
import offlineCorePng from '../assets/icons/offline-core.png';
import zeroCloudPng from '../assets/icons/zero-cloud.png';
import webglEnginePng from '../assets/icons/webgl-engine.png';
import storePolicyPng from '../assets/icons/store-policy.png';
import navAppsPng from '../assets/icons/nav-apps.png';
import navSettingsPng from '../assets/icons/nav-settings.png';
import nav3dPng from '../assets/icons/nav-3d.png';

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

const BADGE_PNG_MAP: Record<FloatingBadgeId, string> = {
  offline: offlineCorePng,
  'zero-cloud': zeroCloudPng,
  'webgl-3d': webglEnginePng,
  'service-3d-web': nav3dPng,
  'service-apps': navAppsPng,
  'service-ai-ui': webglEnginePng,
  'speed-launch': navSettingsPng,
  'ram-footprint': offlineCorePng,
  'zero-latency': storePolicyPng,
};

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
 * Photorealistic 1024×1024 studio macro PNG badge with rounded frame and subtle floating motion.
 * Zero inline SVG, zero flat vector outlines.
 */
export function Floating3DBadge({ id, delaySec = 0, size = 46 }: Floating3DBadgeProps) {
  const paused = useVisibilityPaused();
  const src = BADGE_PNG_MAP[id] ?? offlineCorePng;

  return (
    <div
      className={`float-3d-badge shrink-0 overflow-hidden rounded-xl border border-white/20 bg-[#0A0B0F] shadow-[0_6px_14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.2)] ${
        paused ? 'badge-paused' : ''
      }`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delaySec}s`,
      }}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        decoding="async"
        className="w-full h-full object-cover rounded-xl block"
        style={{ imageRendering: 'auto' }}
      />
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
