import { Box, Building2, Home, Layers, ShieldCheck } from 'lucide-react';
import type { SiteDictionary } from '../data/i18n';
import type { PageRoute } from '../utils/router';

interface BottomDockProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  copy: SiteDictionary;
}

const DOCK_ITEMS: { route: PageRoute; Icon: typeof Home }[] = [
  { route: 'home', Icon: Home },
  { route: 'apps', Icon: Layers },
  { route: '3d-lab', Icon: Box },
  { route: 'about', Icon: Building2 },
  { route: 'legal', Icon: ShieldCheck },
];

export function BottomDock({ activeRoute, onNavigate, copy }: BottomDockProps) {
  return (
    <nav
      aria-label="App Dock Navigation"
      data-testid="fixed-bottom-dock"
      className="fixed bottom-0 inset-x-0 z-40 border-t glass-nav"
      style={{ boxShadow: '0 -12px 32px -12px rgba(0,0,0,0.22)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-85"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, var(--glass-edge-accent) 30%, var(--glass-edge) 50%, var(--glass-edge-accent) 70%, transparent 96%)',
        }}
      />
      <div className="mx-auto max-w-3xl px-1.5 sm:px-4 h-[52px] flex items-center justify-around sm:grid sm:grid-cols-5 gap-0.5 sm:gap-1.5">
        {DOCK_ITEMS.map(({ route, Icon }) => {
          const isActive = activeRoute === route;
          const label = copy.nav[route];
          return (
            <a
              key={route}
              href={`#${route}`}
              data-testid={`dock-link-${route}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(route);
              }}
              className={`relative h-10 min-w-0 flex-auto sm:flex-initial rounded-lg flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-1 sm:px-2.5 text-[10px] sm:text-xs font-semibold leading-none tracking-normal transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isActive
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)] border border-[var(--accent)]/40'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface-muted)] border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
