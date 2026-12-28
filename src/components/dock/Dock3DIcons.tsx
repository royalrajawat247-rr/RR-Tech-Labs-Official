import React from 'react';

interface DockIconProps {
  active?: boolean;
}

/**
 * Calm, refined moonlight-slate (inactive) & muted cyan-violet (active)
 * icon suite matching the sleek curved smoked-glass bottom navigation dock.
 */
export function Home3DIcon({ active }: DockIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-calm-home" x1="4" y1="5" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#7DD3FC' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#A78BFA' : '#64748B'} />
        </linearGradient>
      </defs>
      <path
        d="M5.5 13L14 5.5L22.5 13V21.5C22.5 22.3 21.8 23 21 23H7C6.2 23 5.5 22.3 5.5 21.5V13Z"
        fill={active ? 'rgba(56,189,248,0.14)' : 'rgba(148,163,184,0.06)'}
        stroke="url(#dock-calm-home)"
        strokeWidth={active ? '1.75' : '1.45'}
        strokeLinejoin="round"
      />
      <path
        d="M11.5 23V16.2C11.5 15.5 12.1 15 12.8 15H15.2C15.9 15 16.5 15.5 16.5 16.2V23"
        stroke={active ? '#C4B5FD' : '#64748B'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Apps3DIcon({ active }: DockIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-calm-apps" x1="5" y1="5" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#7DD3FC' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#A78BFA' : '#64748B'} />
        </linearGradient>
      </defs>
      <rect
        x="5"
        y="5"
        width="7.5"
        height="7.5"
        rx="2.2"
        fill={active ? 'rgba(56,189,248,0.18)' : 'rgba(148,163,184,0.06)'}
        stroke="url(#dock-calm-apps)"
        strokeWidth={active ? '1.7' : '1.4'}
      />
      <rect
        x="15.5"
        y="5"
        width="7.5"
        height="7.5"
        rx="2.2"
        fill={active ? 'rgba(167,139,250,0.16)' : 'rgba(148,163,184,0.05)'}
        stroke="url(#dock-calm-apps)"
        strokeWidth={active ? '1.7' : '1.4'}
      />
      <rect
        x="5"
        y="15.5"
        width="7.5"
        height="7.5"
        rx="2.2"
        fill={active ? 'rgba(167,139,250,0.16)' : 'rgba(148,163,184,0.05)'}
        stroke="url(#dock-calm-apps)"
        strokeWidth={active ? '1.7' : '1.4'}
      />
      <rect
        x="15.5"
        y="15.5"
        width="7.5"
        height="7.5"
        rx="2.2"
        fill={active ? 'rgba(56,189,248,0.18)' : 'rgba(148,163,184,0.06)'}
        stroke="url(#dock-calm-apps)"
        strokeWidth={active ? '1.7' : '1.4'}
      />
    </svg>
  );
}

export function Studio3DIcon({ active }: DockIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-calm-cube" x1="5" y1="4" x2="23" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#7DD3FC' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#A78BFA' : '#64748B'} />
        </linearGradient>
      </defs>
      <path
        d="M14 4.5L22.5 9.3V18.7L14 23.5L5.5 18.7V9.3L14 4.5Z"
        fill={active ? 'rgba(56,189,248,0.13)' : 'rgba(148,163,184,0.05)'}
        stroke="url(#dock-calm-cube)"
        strokeWidth={active ? '1.7' : '1.4'}
        strokeLinejoin="round"
      />
      <path
        d="M5.5 9.3L14 14.1L22.5 9.3M14 14.1V23.5"
        stroke={active ? '#C4B5FD' : '#64748B'}
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function About3DIcon({ active }: DockIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-calm-about" x1="5" y1="5" x2="23" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#7DD3FC' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#A78BFA' : '#64748B'} />
        </linearGradient>
      </defs>
      <rect
        x="6.5"
        y="5"
        width="15"
        height="18"
        rx="3"
        fill={active ? 'rgba(56,189,248,0.13)' : 'rgba(148,163,184,0.05)'}
        stroke="url(#dock-calm-about)"
        strokeWidth={active ? '1.7' : '1.4'}
      />
      <circle cx="14" cy="11.2" r="2.6" stroke={active ? '#BAE6FD' : '#94A3B8'} strokeWidth="1.45" />
      <path
        d="M9.6 18.6C10.5 16.7 12.1 15.8 14 15.8C15.9 15.8 17.5 16.7 18.4 18.6"
        stroke={active ? '#C4B5FD' : '#64748B'}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Settings3DIcon({ active }: DockIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-calm-settings" x1="5" y1="5" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={active ? '#7DD3FC' : '#94A3B8'} />
          <stop offset="100%" stopColor={active ? '#A78BFA' : '#64748B'} />
        </linearGradient>
      </defs>
      <path
        d="M14 4.8L16.2 6.2L18.8 5.9L20.1 8.2L22.6 9.1L22.5 11.7L24 14L22.5 16.3L22.6 18.9L20.1 19.8L18.8 22.1L16.2 21.8L14 23.2L11.8 21.8L9.2 22.1L7.9 19.8L5.4 18.9L5.5 16.3L4 14L5.5 11.7L5.4 9.1L7.9 8.2L9.2 5.9L11.8 6.2L14 4.8Z"
        fill={active ? 'rgba(56,189,248,0.13)' : 'rgba(148,163,184,0.05)'}
        stroke="url(#dock-calm-settings)"
        strokeWidth={active ? '1.6' : '1.35'}
        strokeLinejoin="round"
      />
      <circle
        cx="14"
        cy="14"
        r="3.2"
        stroke={active ? '#BAE6FD' : '#94A3B8'}
        strokeWidth="1.5"
      />
    </svg>
  );
}
