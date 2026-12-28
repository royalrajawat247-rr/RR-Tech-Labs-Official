import React, { useState } from 'react';

export type VerifiedAppIconId =
  | 'jobready-cv'
  | 'purepdf-scanner'
  | 'royal-vault'
  | 'rr-digital-seva'
  | 'stylish-fonts'
  | 'billbook-gst'
  | 'royal-ludo'
  | 'astro-vani'
  | 'rr-quicktools';

interface AppIconProps {
  id: VerifiedAppIconId;
  size?: number;
  className?: string;
}

const APP_EMBLEM_IMAGES: Record<VerifiedAppIconId, string> = {
  'jobready-cv': '/src/assets/images/icon_jobready_cv_1798449570349.jpg',
  'purepdf-scanner': '/src/assets/images/icon_purepdf_scanner_1798449573010.jpg',
  'royal-vault': '/src/assets/images/icon_royal_vault_1798449570587.jpg',
  'rr-digital-seva': '/src/assets/images/icon_rr_seva_v2_1798449597673.jpg',
  'stylish-fonts': '/src/assets/images/icon_stylish_fonts_1798449570238.jpg',
  'billbook-gst': '/src/assets/images/icon_billbook_gst_1798449574131.jpg',
  'royal-ludo': '/src/assets/images/icon_royal_ludo_1798449573162.jpg',
  'astro-vani': '/src/assets/images/icon_astro_vani_1798449574892.jpg',
  'rr-quicktools': '/src/assets/images/icon_rr_quicktools_1798449573986.jpg',
};

const APP_EMBLEM_RIM: Record<VerifiedAppIconId, string> = {
  'jobready-cv': 'border-sky-300/35 shadow-[0_8px_18px_-6px_rgba(56,189,248,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'purepdf-scanner': 'border-cyan-300/35 shadow-[0_8px_18px_-6px_rgba(244,63,94,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'royal-vault': 'border-amber-300/40 shadow-[0_8px_18px_-6px_rgba(245,158,11,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'rr-digital-seva': 'border-emerald-300/40 shadow-[0_8px_18px_-6px_rgba(52,211,153,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'stylish-fonts': 'border-purple-300/40 shadow-[0_8px_18px_-6px_rgba(192,132,252,0.48),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'billbook-gst': 'border-emerald-300/40 shadow-[0_8px_18px_-6px_rgba(16,185,129,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'royal-ludo': 'border-amber-300/45 shadow-[0_8px_18px_-6px_rgba(251,191,36,0.48),inset_0_1px_0_rgba(255,255,255,0.24)]',
  'astro-vani': 'border-amber-300/45 shadow-[0_8px_18px_-6px_rgba(253,224,71,0.42),inset_0_1px_0_rgba(255,255,255,0.24)]',
  'rr-quicktools': 'border-sky-300/35 shadow-[0_8px_18px_-6px_rgba(56,189,248,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]',
};

/**
 * Sculpted dark-studio 3D product emblem badges for all 9 RR Tech Labs apps
 * (Pure AMOLED #000000 background, beveled obsidian & brushed-metal finish).
 */
export function AppIcon3D({ id, size = 48, className = '' }: AppIconProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = APP_EMBLEM_IMAGES[id];

  if (src && !imgFailed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`relative rounded-xl shrink-0 overflow-hidden bg-black border ${APP_EMBLEM_RIM[id]} ${className}`}
        aria-hidden="true"
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]"
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-xl shrink-0 bg-gradient-to-br from-slate-800 via-black to-slate-950 border border-white/15 flex items-center justify-center text-[10px] font-bold text-sky-300 ${className}`}
      aria-hidden="true"
    >
      RR
    </div>
  );
}

/** Glossy 44x44 inline SVG icon for Instagram */
export function InstagramGlossyIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true" className="rounded-xl shrink-0 shadow-md">
      <defs>
        <radialGradient id="rr-ig-grad" cx="25%" cy="100%" r="120%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="70%" stopColor="#d6249f" />
          <stop offset="100%" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect width="44" height="44" rx="11" fill="url(#rr-ig-grad)" />
      <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="10.25" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
      <rect x="11" y="11" width="22" height="22" rx="6.5" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="22" cy="22" r="5.3" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="28.6" cy="15.4" r="1.5" fill="#ffffff" />
    </svg>
  );
}
