import { Share2 } from 'lucide-react';
import type { SiteDictionary } from '../data/i18n';
import { COMPANY_INFO } from '../data/catalog';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  TELEGRAM_URL,
  WHATSAPP_CHANNEL_URL,
} from '../data/verifiedApps';
import {
  GmailBrandIcon,
  InstagramBrandIcon,
  TelegramBrandIcon,
  WhatsAppBrandIcon,
} from './SocialBrandIcons';
import { CopyInstagramButton } from './CopyInstagramButton';

interface FooterProps {
  copy: SiteDictionary;
  onOpenShareModal?: () => void;
}

export function Footer({ copy, onOpenShareModal }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/10 glass-nav bg-black/95">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="shrink-0">
          <div className="font-display text-sm font-bold rr-gradient-text">
            {COMPANY_INFO.brand}
          </div>
          <p className="mt-0.5 text-xs text-gray-400">
            {copy.footer.foundedBy}
          </p>
        </div>

        <nav
          aria-label="Official contact and social links"
          className="flex flex-wrap items-center gap-2 text-xs max-w-full"
        >
          <span className="inline-flex items-center gap-1 max-w-full">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 max-w-full pl-2.5 pr-1.5 py-1 rounded-full border border-pink-400/35 bg-[rgba(10,10,15,0.78)] backdrop-blur-md hover:border-pink-400 hover:bg-pink-500/10 text-pink-100 transition-colors [overflow-wrap:anywhere] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <InstagramBrandIcon size={18} />
              <span className="font-medium tracking-tight">Follow • @{INSTAGRAM_HANDLE}</span>
              <span className="px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-400/40 text-[10px] font-bold text-pink-200 shrink-0">
                Follow
              </span>
            </a>
            <CopyInstagramButton compact />
          </span>

          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="RR Free Tech & AI Tools — Telegram Channel"
            className="inline-flex items-center gap-2 max-w-full pl-2.5 pr-1.5 py-1 rounded-full border border-sky-400/35 bg-[rgba(10,10,15,0.78)] backdrop-blur-md hover:border-sky-400 hover:bg-sky-500/10 text-sky-100 transition-colors [overflow-wrap:anywhere] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <TelegramBrandIcon size={18} />
            <span className="font-medium tracking-tight">Join • RR Free Tech &amp; AI Tools</span>
            <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-[10px] font-bold text-sky-200 shrink-0">
              Join
            </span>
          </a>

          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp Channel"
            className="inline-flex items-center gap-2 max-w-full pl-2.5 pr-1.5 py-1 rounded-full border border-emerald-400/40 bg-[rgba(10,10,15,0.78)] backdrop-blur-md hover:border-emerald-300 hover:bg-emerald-500/10 text-emerald-100 transition-colors [overflow-wrap:anywhere] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <WhatsAppBrandIcon size={18} />
            <span className="font-medium tracking-tight">Join • WhatsApp Channel</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-[10px] font-bold text-emerald-200 shrink-0">
              Join
            </span>
          </a>

          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center gap-2 max-w-full px-3 py-1.5 rounded-full border border-amber-400/35 bg-[rgba(10,10,15,0.78)] backdrop-blur-md hover:border-amber-300 hover:bg-amber-500/10 text-amber-100 transition-colors [overflow-wrap:anywhere] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <GmailBrandIcon size={18} />
            <span className="font-medium tracking-tight">Direct Support: {SUPPORT_EMAIL}</span>
          </a>

          {onOpenShareModal && (
            <button
              type="button"
              onClick={onOpenShareModal}
              data-testid="footer-share-modal-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-400/40 bg-[rgba(10,10,15,0.78)] hover:border-purple-300 hover:bg-purple-500/15 text-purple-100 font-semibold transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              <span>Share QR</span>
            </button>
          )}
        </nav>

        <p className="text-[11px] text-gray-400 shrink-0">{copy.footer.rights}</p>
      </div>
    </footer>
  );
}
