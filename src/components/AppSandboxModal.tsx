import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { ProductApp } from '../data/catalog';
import type { LanguageCode } from '../data/i18n';
import { trackGAEvent } from '../utils/analytics';
import { useEffect } from 'react';

interface AppSandboxModalProps {
  app: ProductApp | null;
  onClose: () => void;
  lang: LanguageCode;
}

export function AppSandboxModal({ app, onClose, lang }: AppSandboxModalProps) {
  useEffect(() => {
    if (app) {
      trackGAEvent('sandbox_interaction', { appId: app.id, appName: app.name });
    }
  }, [app]);

  if (!app) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        data-testid="app-sandbox-modal"
        className="relative w-full max-w-5xl h-[88vh] max-h-[850px] rounded-2xl border border-[var(--accent)]/50 theme-surface shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <h2 id="sandbox-modal-title" className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] truncate">
              {app.name} — <span className="text-[var(--accent-ink)] font-normal">{app.tagline}</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="sandbox-open-new-tab"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <span>{lang === 'hi' ? 'नए टैब में खोलें' : 'Open in New Tab'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              data-testid="sandbox-close-modal"
              onClick={onClose}
              aria-label={lang === 'hi' ? 'बंद करें' : 'Close Sandbox'}
              className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PWA Sandbox Iframe */}
        <div className="relative flex-1 w-full bg-slate-950">
          <iframe
            src={app.liveUrl}
            title={app.name}
            className="w-full h-full border-0 bg-white dark:bg-slate-900"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          />
        </div>

        {/* Modal Footer Security Banner */}
        <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
          <div className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'RR Tech Labs PWA सैंडबॉक्स — शून्य क्लाउड ट्रैकिंग, 100% सुरक्षित'
                : 'RR Tech Labs PWA Sandbox — Zero Cloud Telemetry, Local-First Secured'}
            </span>
          </div>
          <span className="font-mono">{app.sizeNote} · {app.platformNote}</span>
        </div>
      </div>
    </div>
  );
}
