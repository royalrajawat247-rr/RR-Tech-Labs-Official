import React from 'react';

export type VerifiedAppIconId =
  | 'jobready-cv'
  | 'purepdf-scanner'
  | 'royal-vault'
  | 'rr-digital-seva'
  | 'stylish-fonts'
  | 'billbook-gst'
  | 'royal-ludo'
  | 'astro-vani'
  | 'rr-quicktools'
  | 'royal-guard';

interface AppIconProps {
  id: VerifiedAppIconId;
  size?: number;
  className?: string;
}

/**
 * Crisp 48x48 rounded-xl photorealistic 3D-shaded inline SVG icons
 * for RR Tech Labs verified live apps and upcoming projects.
 */
export function AppIcon3D({ id, size = 48, className = '' }: AppIconProps) {
  const uid = `rr-ico-${id}`;

  const renderArtwork = (): React.ReactNode => {
    switch (id) {
      case 'jobready-cv':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="55%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id={`${uid}-doc`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            {/* Shadowed Document */}
            <rect x="13" y="10" width="24" height="30" rx="4" fill="rgba(0,0,0,0.35)" />
            <rect x="12" y="8.5" width="24" height="30" rx="4" fill={`url(#${uid}-doc)`} />
            {/* Accent Header Bar */}
            <rect x="15.5" y="12.5" width="9" height="9" rx="2" fill="#4f46e5" />
            <circle cx="20" cy="15.8" r="1.8" fill="#fef08a" />
            <path d="M17.2 20c0.5-1.5 1.4-2.1 2.8-2.1s2.3 0.6 2.8 2.1" fill="#e0e7ff" />
            <rect x="26.5" y="13.5" width="6.5" height="2" rx="1" fill="#334155" />
            <rect x="26.5" y="17.2" width="5" height="1.5" rx="0.75" fill="#64748b" />
            <rect x="15.5" y="24.5" width="17" height="2" rx="1" fill="#94a3b8" />
            <rect x="15.5" y="28.5" width="14" height="2" rx="1" fill="#94a3b8" />
            <rect x="15.5" y="32.5" width="11" height="2" rx="1" fill="#a855f7" />
            {/* Check Badge */}
            <circle cx="34.5" cy="34.5" r="6" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M31.8 34.5l1.9 1.9 3.6-3.8" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'purepdf-scanner':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#450a0a" />
                <stop offset="55%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#18181b" />
              </linearGradient>
              <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(56,189,248,0)" />
                <stop offset="50%" stopColor="rgba(125,211,252,0.95)" />
                <stop offset="100%" stopColor="rgba(56,189,248,0)" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            {/* Scanner corners */}
            <path d="M10 17V12a2 2 0 0 1 2-2h5M31 10h5a2 2 0 0 1 2 2v5M38 31v5a2 2 0 0 1-2 2h-5M17 38h-5a2 2 0 0 1-2-2v-5" fill="none" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
            {/* Inner Page */}
            <rect x="14" y="12.5" width="20" height="23" rx="3" fill="#ffffff" />
            <path d="M27 12.5l7 7h-5a2 2 0 0 1-2-2v-5z" fill="#e2e8f0" />
            <rect x="17" y="19" width="11" height="2" rx="1" fill="#dc2626" />
            <rect x="17" y="23" width="14" height="1.8" rx="0.9" fill="#94a3b8" />
            <rect x="17" y="27" width="12" height="1.8" rx="0.9" fill="#94a3b8" />
            <text x="24" y="33.5" textAnchor="middle" fill="#b91c1c" fontSize="6.5" fontWeight="800" fontFamily="system-ui">PDF</text>
            {/* Laser Scan Beam */}
            <rect x="10" y="23.5" width="28" height="2.4" rx="1.2" fill={`url(#${uid}-beam)`} />
          </>
        );

      case 'royal-vault':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#334155" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(251,191,36,0.38)" strokeWidth="1.5" />
            {/* Vault Door */}
            <rect x="9" y="9" width="30" height="30" rx="6" fill="#090d16" stroke={`url(#${uid}-gold)`} strokeWidth="2.2" />
            <circle cx="24" cy="24" r="9.5" fill="#1e293b" stroke={`url(#${uid}-gold)`} strokeWidth="2" />
            {/* Spokes */}
            <path d="M24 14.5v19M14.5 24h19M17.3 17.3l13.4 13.4M30.7 17.3L17.3 30.7" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="24" cy="24" r="4.2" fill={`url(#${uid}-gold)`} />
            <circle cx="24" cy="24" r="1.8" fill="#0f172a" />
            {/* Lock hinge */}
            <rect x="6.5" y="15" width="3.5" height="5" rx="1.2" fill="#f59e0b" />
            <rect x="6.5" y="28" width="3.5" height="5" rx="1.2" fill="#f59e0b" />
          </>
        );

      case 'rr-digital-seva':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#082f49" />
                <stop offset="50%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            {/* Tricolor subtle top ribbon */}
            <rect x="11" y="9" width="26" height="3" rx="1.5" fill="#fb923c" />
            <rect x="11" y="12.5" width="26" height="2" rx="1" fill="#ffffff" />
            <rect x="11" y="15" width="26" height="3" rx="1.5" fill="#22c55e" />
            {/* Civic Shield / Building */}
            <path d="M24 19l12 6H12l12-6z" fill="#fef08a" />
            <rect x="14" y="26" width="3.2" height="9" rx="0.8" fill="#e0f2fe" />
            <rect x="20.4" y="26" width="3.2" height="9" rx="0.8" fill="#e0f2fe" />
            <rect x="24.4" y="26" width="3.2" height="9" rx="0.8" fill="#e0f2fe" />
            <rect x="30.8" y="26" width="3.2" height="9" rx="0.8" fill="#e0f2fe" />
            <rect x="11.5" y="35.5" width="25" height="3" rx="1.5" fill="#fbbf24" />
          </>
        );

      case 'stylish-fonts':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b0764" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
            {/* Stylized Aa Glyph */}
            <text x="23" y="32" textAnchor="middle" fill="rgba(0,0,0,0.32)" fontSize="22" fontWeight="900" fontFamily="Georgia, serif">Aa</text>
            <text x="22" y="31" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="Georgia, serif">Aa</text>
            {/* Sparkles */}
            <path d="M36 9l1.2 3.2L40.4 13.4l-3.2 1.2L36 17.8l-1.2-3.2L31.6 13.4l3.2-1.2L36 9z" fill="#fef08a" />
            <path d="M12 11l0.8 2.2L15 14l-2.2 0.8L12 17l-0.8-2.2L9 14l2.2-0.8L12 11z" fill="#e0f2fe" />
          </>
        );

      case 'billbook-gst':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="55%" stopColor="#059669" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(167,243,208,0.32)" strokeWidth="1.5" />
            {/* Receipt Book */}
            <rect x="11" y="9" width="26" height="30" rx="4" fill="#f8fafc" />
            <rect x="11" y="9" width="6" height="30" rx="2" fill="#047857" />
            {/* Rupee Emblem */}
            <circle cx="27" cy="19" r="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.3" />
            <text x="27" y="22.2" textAnchor="middle" fill="#b45309" fontSize="9.5" fontWeight="800" fontFamily="system-ui">₹</text>
            {/* Ledger Rows */}
            <rect x="20" y="28" width="13.5" height="2" rx="1" fill="#10b981" />
            <rect x="20" y="32" width="10" height="2" rx="1" fill="#94a3b8" />
          </>
        );

      case 'royal-ludo':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="100%" stopColor="#4c1d95" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            {/* 4 Colored Ludo Quadrants */}
            <rect x="10" y="10" width="13" height="13" rx="3" fill="#ef4444" />
            <rect x="25" y="10" width="13" height="13" rx="3" fill="#22c55e" />
            <rect x="10" y="25" width="13" height="13" rx="3" fill="#3b82f6" />
            <rect x="25" y="25" width="13" height="13" rx="3" fill="#eab308" />
            {/* Center Crown Dice */}
            <rect x="18" y="18" width="12" height="12" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="21.5" cy="21.5" r="1.2" fill="#0f172a" />
            <circle cx="26.5" cy="21.5" r="1.2" fill="#0f172a" />
            <circle cx="24" cy="24" r="1.2" fill="#dc2626" />
            <circle cx="21.5" cy="26.5" r="1.2" fill="#0f172a" />
            <circle cx="26.5" cy="26.5" r="1.2" fill="#0f172a" />
          </>
        );

      case 'astro-vani':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="50%" stopColor="#581c87" />
                <stop offset="100%" stopColor="#09090b" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(251,191,36,0.34)" strokeWidth="1.5" />
            {/* Celestial Ring */}
            <circle cx="24" cy="24" r="13.5" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M27.5 14a10.5 10.5 0 1 0 6.5 16.5A8.5 8.5 0 1 1 27.5 14z" fill="#fef08a" />
            <path d="M31.5 14.5l0.9 2.4 2.4 0.9-2.4 0.9-0.9 2.4-0.9-2.4-2.4-0.9 2.4-0.9 0.9-2.4z" fill="#38bdf8" />
          </>
        );

      case 'rr-quicktools':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="55%" stopColor="#0891b2" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(103,232,249,0.32)" strokeWidth="1.5" />
            {/* 2x2 Utility Tiles */}
            <rect x="11" y="11" width="11.5" height="11.5" rx="3" fill="#38bdf8" />
            <rect x="25.5" y="11" width="11.5" height="11.5" rx="3" fill="#a855f7" />
            <rect x="11" y="25.5" width="11.5" height="11.5" rx="3" fill="#fbbf24" />
            <rect x="25.5" y="25.5" width="11.5" height="11.5" rx="3" fill="#34d399" />
            <path d="M16.8 13.8v5.8M13.9 16.7h5.8" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="31.2" cy="16.7" r="2.8" fill="none" stroke="#ffffff" strokeWidth="1.8" />
            <path d="M14.2 31.2h5.2" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M28.6 31.2l1.9 1.9 3.6-3.7" fill="none" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'royal-guard':
        return (
          <>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#09090b" />
                <stop offset="55%" stopColor="#312e81" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id={`${uid}-shield`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill={`url(#${uid}-bg)`} />
            <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="11.25" fill="none" stroke="rgba(129,140,248,0.36)" strokeWidth="1.5" />
            {/* 3D Shield */}
            <path d="M24 9l12 4.5v9.8c0 7.6-5.1 13.7-12 16-6.9-2.3-12-8.4-12-16v-9.8L24 9z" fill={`url(#${uid}-shield)`} stroke="#e0e7ff" strokeWidth="1.5" />
            {/* Keyhole Lock */}
            <rect x="19" y="21.5" width="10" height="8" rx="2" fill="#0f172a" />
            <path d="M21 21.5v-2.2a3 3 0 0 1 6 0v2.2" fill="none" stroke="#fef08a" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="24" cy="25.5" r="1.4" fill="#fef08a" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`rounded-xl shrink-0 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.8)] ${className}`}
    >
      {renderArtwork()}
    </svg>
  );
}

/** Glossy 44x44 inline SVG icon for Instagram */
export function InstagramGlossyIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true" className="rounded-xl shrink-0 shadow-md">
      <defs>
        <linearGradient id="rr-ig-glossy" x1="0" y1="44" x2="44" y2="0">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="45%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="11" fill="url(#rr-ig-glossy)" />
      <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="10.25" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
      <rect x="11" y="11" width="22" height="22" rx="6" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="22" cy="22" r="5" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="28.3" cy="15.7" r="1.5" fill="#ffffff" />
    </svg>
  );
}

/** Glossy 44x44 inline SVG icon for Telegram */
export function TelegramGlossyIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true" className="rounded-xl shrink-0 shadow-md">
      <defs>
        <linearGradient id="rr-tg-glossy" x1="0" y1="0" x2="44" y2="44">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="11" fill="url(#rr-tg-glossy)" />
      <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="10.25" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
      <path d="M32.5 12.5L9.8 21.3c-1.5 0.6-1.5 1.4-0.3 1.8l5.8 1.8 13.4-8.4c0.6-0.4 1.2-0.2 0.7 0.2L18.6 26.5l-0.4 6c0.6 0 0.9-0.3 1.2-0.6l2.9-2.8 6 4.4c1.1 0.6 1.9 0.3 2.2-1l3.9-18.3c0.4-1.6-0.6-2.3-1.9-1.7z" fill="#ffffff" />
    </svg>
  );
}
