import type { SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';
import {
  About3DIcon,
  Apps3DIcon,
  Home3DIcon,
  Settings3DIcon,
  Studio3DIcon,
} from './dock/Dock3DIcons';

interface BottomDockProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  copy: SiteDictionary;
}

const DOCK_ITEMS: {
  route: PageRoute;
  renderIcon: (active: boolean) => React.ReactNode;
  settingsLabel?: boolean;
}[] = [
  { route: 'home', renderIcon: (a) => <Home3DIcon active={a} /> },
  { route: 'apps', renderIcon: (a) => <Apps3DIcon active={a} /> },
  { route: '3d-lab', renderIcon: (a) => <Studio3DIcon active={a} /> },
  { route: 'about', renderIcon: (a) => <About3DIcon active={a} /> },
  { route: 'legal', renderIcon: (a) => <Settings3DIcon active={a} />, settingsLabel: true },
];

/**
 * Floating glossy curved smoked-glass bottom dock:
 * `border-radius: 26px 26px 18px 18px; backdrop-filter: blur(18px); border-top: 1px solid rgba(255,255,255,0.18)`
 * with a subtle top specular sheen and a soft curved halo beneath the active tab.
 */
export function BottomDock({ activeRoute, onNavigate, copy }: BottomDockProps) {
  const activeIdx = Math.max(
    0,
    DOCK_ITEMS.findIndex((item) => item.route === activeRoute)
  );
  const isHi = /[\u0900-\u097F]/.test(copy.nav.home);

  return (
    <div className="fixed bottom-2 sm:bottom-3 inset-x-0 z-40 pointer-events-none flex justify-center px-2 sm:px-4">
      <nav
        aria-label="App Dock Navigation"
        data-testid="fixed-bottom-dock"
        className="pointer-events-auto relative w-full max-w-2xl h-[64px] pb-[env(safe-area-inset-bottom)] select-none overflow-hidden"
        style={{
          borderRadius: '26px 26px 18px 18px',
          backgroundColor: 'rgba(10, 12, 18, 0.86)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.18)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow:
            '0 14px 36px -8px rgba(0, 0, 0, 0.96), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
        }}
      >
        {/* Subtle glossy top specular sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.03) 45%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* Sliding soft curved halo beneath the active tab */}
        <div
          aria-hidden="true"
          data-testid="dock-active-notch"
          className="pointer-events-none absolute inset-y-0 left-0 w-[20%] flex flex-col items-center justify-end rr-dock-slider"
          style={{ transform: `translate3d(${activeIdx * 100}%, 0, 0)` }}
        >
          {/* Soft upward ambient cyan-violet glow under the active tab */}
          <div
            className="w-[82%] flex-1"
            style={{
              background:
                'radial-gradient(68% 80% at 50% 78%, rgba(56, 189, 248, 0.20) 0%, rgba(192, 132, 252, 0.13) 46%, transparent 82%)',
            }}
          />

          {/* Soft curved bottom halo arc beneath active tab */}
          <svg
            viewBox="0 0 100 12"
            preserveAspectRatio="none"
            className="w-[74px] h-[9px] block mb-[2px]"
            fill="none"
          >
            <path
              d="M8 10 C28 3, 72 3, 92 10"
              stroke="url(#dock-active-arc-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="dock-active-arc-grad" x1="8" y1="10" x2="92" y2="10" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.15)" />
                <stop offset="50%" stopColor="rgba(125, 211, 252, 0.95)" />
                <stop offset="100%" stopColor="rgba(192, 132, 252, 0.15)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 5 Sharp Aligned Dock Tabs */}
        <div className="relative z-10 grid grid-cols-5 h-full items-stretch px-1.5">
          {DOCK_ITEMS.map(({ route, renderIcon, settingsLabel }) => {
            const isActive = activeRoute === route;
            const label = settingsLabel
              ? isHi
                ? 'सेटिंग्स'
                : 'Settings'
              : copy.nav[route];

            return (
              <a
                key={route}
                href={`#${route}`}
                data-testid={`dock-link-${route}`}
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(route);
                }}
                className="group relative flex flex-col items-center justify-center gap-0.5 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-300/70 rounded-2xl"
              >
                <span
                  className={`flex items-center justify-center transition-transform duration-300 ease-out ${
                    isActive
                      ? '-translate-y-[1px] scale-[1.07] drop-shadow-[0_0_8px_rgba(56,189,248,0.45)]'
                      : 'translate-y-0 opacity-78 group-hover:opacity-100 group-hover:-translate-y-[1px]'
                  }`}
                >
                  {renderIcon(isActive)}
                </span>

                <span
                  className={`text-[10px] sm:text-[10.5px] leading-none tracking-tight whitespace-nowrap max-w-full truncate px-0.5 transition-colors ${
                    isActive
                      ? 'font-semibold text-sky-200 drop-shadow-[0_0_8px_rgba(56,189,248,0.45)]'
                      : 'font-medium text-slate-400/90 group-hover:text-slate-200'
                  }`}
                >
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
