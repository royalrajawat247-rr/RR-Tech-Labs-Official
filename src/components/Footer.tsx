import type { SiteDictionary } from '../data/i18n';
import { COMPANY_INFO } from '../data/catalog';

interface FooterProps {
  copy: SiteDictionary;
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer
      data-testid="site-footer"
      className="relative z-10 border-t border-white/10 glass-nav bg-black/95"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="shrink-0">
          <div className="font-display text-sm font-bold rr-gradient-text">
            {COMPANY_INFO.brand}
          </div>
          <p className="mt-0.5 text-xs text-gray-400">
            {copy.footer.foundedBy}
          </p>
        </div>

        <p className="text-[11px] text-gray-400 shrink-0">{copy.footer.rights}</p>
      </div>
    </footer>
  );
}
