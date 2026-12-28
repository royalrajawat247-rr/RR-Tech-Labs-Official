import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, ExternalLink, Printer, Sparkles, X } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import {
  buildVerifiedAppUrl,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  TELEGRAM_URL,
  UPCOMING_APPS,
  VERIFIED_LIVE_APPS,
  WHATSAPP_CHANNEL_URL,
} from '../data/verifiedApps';
import { buildReadableAppDirectoryText } from '../utils/appDirectory';
import { AppIcon3D } from './AppIcons';
import { GooeyLiquidButton } from './GooeyLiquidButton';

interface AppDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
}

export function AppDirectoryModal({ isOpen, onClose, lang }: AppDirectoryModalProps) {
  const isHi = lang === 'hi';
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleCopyReadable = async () => {
    const plainText = buildReadableAppDirectoryText(lang);
    try {
      await navigator.clipboard.writeText(plainText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = plainText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handlePrintSheet = () => {
    window.print();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-directory-modal-title"
      data-testid="app-directory-modal"
      onClick={onClose}
      className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto print:static print:bg-white print:p-0"
    >
      <div
        id="printable-app-directory-sheet"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-purple-400/45 bg-[#050509] text-slate-100 p-4 sm:p-5 shadow-2xl max-h-[90vh] flex flex-col print:max-h-none print:border-slate-300 print:bg-white print:text-black print:shadow-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10 shrink-0 print:border-slate-300">
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold text-purple-300 print:text-indigo-700">
              RR Tech Labs • {isHi ? 'आधिकारिक ऐप निर्देशिका' : 'Official App Directory'}
            </p>
            <h2
              id="app-directory-modal-title"
              className="mt-0.5 font-display text-base sm:text-xl font-bold rr-gradient-text print:text-black print:bg-none"
            >
              {isHi ? 'ऐप डायरेक्टरी शीट (App Directory Sheet)' : 'App Directory Sheet'}
            </h2>
            <p className="mt-0.5 text-[11px] text-gray-400 print:text-slate-600">
              {isHi
                ? 'सभी 6 लाइव ऐप्स और 3 आगामी प्रोजेक्ट्स के सीधे लिंक — बिना किसी जटिल फाइल के।'
                : 'Clean human-readable catalog of all 6 Live Apps and 3 Coming Soon releases.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="close-directory-modal-btn"
            aria-label={isHi ? 'डायरेक्टरी बंद करें' : 'Close App Directory Sheet'}
            className="w-8 h-8 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center text-gray-200 hover:text-white cursor-pointer shrink-0 print:hidden"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Human-Readable Rows */}
        <div className="mt-3.5 flex-1 overflow-y-auto pr-1 space-y-4 print:overflow-visible">
          {/* 6 Live Apps */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 print:text-emerald-800">
                {isHi ? 'सत्यापित लाइव ऐप्स (6)' : 'Verified Live Apps (6)'}
              </h3>
              <span className="text-[10.5px] font-mono text-emerald-300/90 tabular-nums print:text-emerald-800">
                6 / 6 Live
              </span>
            </div>
            <div className="space-y-2">
              {VERIFIED_LIVE_APPS.map((app) => {
                const url = buildVerifiedAppUrl(app.host);
                const appName = isHi ? app.nameHi : app.name;
                const appSub = isHi ? app.subtitleHi : app.subtitle;
                return (
                  <div
                    key={app.id}
                    data-testid={`directory-live-row-${app.id}`}
                    className="rounded-xl border border-white/10 bg-black/70 px-3 py-2.5 flex items-center justify-between gap-3 print:border-slate-300 print:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs font-bold text-sky-300 tabular-nums shrink-0 print:text-slate-700">
                        {app.indexLabel}.
                      </span>
                      <div className="shrink-0 print:hidden">
                        <AppIcon3D id={app.iconId} size={34} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-bold text-white truncate print:text-black">
                          {appName}
                        </div>
                        <div className="text-[10.5px] text-gray-400 truncate print:text-slate-600">
                          {appSub} • {app.sizeNote}
                        </div>
                        <div className="hidden print:block text-[9.5px] font-mono text-indigo-700 break-all">
                          {url}
                        </div>
                      </div>
                    </div>

                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold border border-sky-400/45 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25 hover:border-purple-400 transition-colors shrink-0 whitespace-nowrap print:hidden"
                    >
                      <span>{isHi ? 'ओपन' : 'Open'}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Coming Soon Apps */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 print:text-amber-800">
                {isHi ? 'जल्द आ रहे प्रोजेक्ट्स (3)' : 'Upcoming Releases (3)'}
              </h3>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-amber-300/90 print:text-amber-800">
                <Sparkles className="w-3 h-3 print:hidden" aria-hidden="true" />
                3 Coming Soon
              </span>
            </div>
            <div className="space-y-2">
              {UPCOMING_APPS.map((app, i) => {
                const appName = isHi ? app.nameHi : app.name;
                const appSub = isHi ? app.subtitleHi : app.subtitle;
                return (
                  <div
                    key={app.id}
                    data-testid={`directory-upcoming-row-${app.id}`}
                    className="rounded-xl border border-white/10 bg-black/55 px-3 py-2 flex items-center justify-between gap-3 print:border-slate-300 print:bg-slate-50"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs font-bold text-amber-300 tabular-nums shrink-0 print:text-slate-700">
                        {i + 1}.
                      </span>
                      <div className="shrink-0 print:hidden">
                        <AppIcon3D id={app.iconId} size={32} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate print:text-black">
                          {appName}
                        </div>
                        <div className="text-[10.5px] text-gray-400 truncate print:text-slate-600">
                          {appSub}
                        </div>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 border border-amber-400/40 text-amber-200 shrink-0 whitespace-nowrap print:border-amber-600 print:text-amber-900">
                      {isHi ? 'जल्द आ रहा है' : 'Coming Soon'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Official Links Footer inside Print Sheet */}
          <div className="rounded-xl border border-white/10 bg-black/60 px-3 py-2.5 text-[11px] text-gray-300 space-y-1 print:border-slate-300 print:bg-white print:text-black">
            <div className="font-bold text-sky-200 print:text-black">
              {isHi ? 'आधिकारिक चैनल्स व सपोर्ट' : 'Official Channels & Support'}
            </div>
            <div className="text-[10.5px] break-all">Instagram: {INSTAGRAM_URL}</div>
            <div className="text-[10.5px] break-all">Telegram: {TELEGRAM_URL}</div>
            <div className="text-[10.5px] break-all">WhatsApp Channel: {WHATSAPP_CHANNEL_URL}</div>
            <div className="text-[10.5px] break-all">Email: {SUPPORT_EMAIL}</div>
          </div>
        </div>

        {/* 2 Action Buttons: Copy Readable List (WhatsApp Ready) & Save / Print PDF Sheet */}
        <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 shrink-0 print:hidden">
          <GooeyLiquidButton
            variant="install"
            testId="copy-directory-list-btn"
            onClick={() => void handleCopyReadable()}
            className="w-full min-h-[42px] px-3 text-xs"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
            )}
            <span className="rr-gradient-text-soft truncate">
              {copied
                ? isHi
                  ? 'कॉपी हो गया! (WhatsApp पेस्ट करें)'
                  : 'Copied! Ready for WhatsApp'
                : isHi
                ? 'पढ़ने योग्य सूची कॉपी करें (WhatsApp रेडी)'
                : 'Copy Readable List (WhatsApp Ready)'}
            </span>
          </GooeyLiquidButton>

          <GooeyLiquidButton
            variant="primary"
            testId="print-directory-sheet-btn"
            onClick={handlePrintSheet}
            className="w-full min-h-[42px] px-3 text-xs"
          >
            <Printer className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
            <span className="rr-gradient-text-soft truncate">
              {isHi ? 'PDF शीट सेव / प्रिंट करें' : 'Save / Print PDF Sheet'}
            </span>
          </GooeyLiquidButton>
        </div>
      </div>
    </div>,
    document.body
  );
}
