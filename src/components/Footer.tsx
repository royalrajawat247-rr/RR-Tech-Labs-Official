import type { SiteDictionary } from '../data/i18n';
import { COMPANY_INFO } from '../data/catalog';

interface FooterProps {
  copy: SiteDictionary;
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer className="relative z-10 border-t glass-nav">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="font-display text-sm font-bold text-[var(--ink-primary)]">
            {COMPANY_INFO.brand}
          </div>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            {copy.footer.foundedBy}
          </p>
        </div>

        <p className="text-xs text-[var(--ink-muted)]">{copy.footer.rights}</p>
      </div>
    </footer>
  );
}
