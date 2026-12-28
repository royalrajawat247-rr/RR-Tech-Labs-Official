import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { COMPANY_INFO } from '../data/catalog';
import { shareContent } from '../utils/share';
import {
  GmailBrandIcon,
  InstagramBrandIcon,
  TelegramBrandIcon,
  WhatsAppBrandIcon,
} from './SocialBrandIcons';
import { CopyInstagramButton } from './CopyInstagramButton';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  TELEGRAM_URL,
  WHATSAPP_CHANNEL_URL,
} from '../data/verifiedApps';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
}

export function ShareModal({ isOpen, onClose, lang }: ShareModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [shareUrl, setShareUrl] = useState<string>('https://rrtechlabs.in/');
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const currentUrl =
      typeof window !== 'undefined' && window.location.origin
        ? `${window.location.origin}${window.location.pathname || '/'}`
        : 'https://rrtechlabs.in/';
    setShareUrl(currentUrl);
    setShareFeedback(null);
    setCopyState('idle');

    let cancelled = false;
    QRCode.toDataURL(currentUrl, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#050509',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isHi = lang === 'hi';

  const handleNativeShare = async () => {
    setIsSharing(true);
    const result = await shareContent({
      title: 'RR Tech Labs',
      text: isHi
        ? 'RR Tech Labs — बिना लॉगिन, बिना वॉटरमार्क, 100% ऑफलाइन ऐप्स और 3D WebGL स्टूडियो।'
        : 'RR Tech Labs — Offline-first mobile web apps, zero watermarks, and 3D WebGL studio.',
      url: shareUrl,
    });
    setIsSharing(false);
    if (result.success) {
      setShareFeedback(
        result.method === 'native'
          ? isHi
            ? 'शेयर किया गया'
            : 'Shared successfully'
          : isHi
            ? 'लिंक कॉपी किया गया'
            : 'Link copied to clipboard'
      );
      window.setTimeout(() => setShareFeedback(null), 2600);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2200);
    } catch {
      setCopyState('idle');
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = 'rr-tech-labs-qr.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const encodedText = encodeURIComponent(
    `Check out RR Tech Labs — offline-first mobile apps & 3D WebGL studio: ${shareUrl}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      data-testid="share-modal"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3.5 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[rgba(10,10,15,0.92)] backdrop-blur-xl p-5 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)] overflow-y-auto max-h-[90vh]">
        {/* Subtle studio rim glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-36 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'linear-gradient(90deg, #38BDF8 0%, #C084FC 35%, #FB923C 70%, #34D399 100%)',
          }}
        />

        {/* Header */}
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <h2
              id="share-modal-title"
              className="font-display text-lg sm:text-xl font-extrabold tracking-tight rr-gradient-text"
            >
              {isHi ? 'RR Tech Labs शेयर करें' : 'Share RR Tech Labs'}
            </h2>
            <p className="mt-0.5 text-xs text-gray-300">
              {isHi
                ? 'QR कोड स्कैन करें या दोस्तों को सीधा लिंक भेजें।'
                : 'Scan the QR code or share the direct link with friends.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share modal"
            data-testid="share-modal-close"
            className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-gray-300 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* QR Code Display */}
        <div className="relative mt-5 flex flex-col items-center">
          <div className="p-3 rounded-2xl border border-white/20 bg-white shadow-[0_0_32px_rgba(56,189,248,0.18)]">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR code to open RR Tech Labs"
                data-testid="share-qr-image"
                width={176}
                height={176}
                className="w-44 h-44 block rounded-lg"
              />
            ) : (
              <div className="w-44 h-44 flex items-center justify-center text-xs font-semibold text-gray-700">
                Generating QR…
              </div>
            )}
          </div>

          <div className="mt-2.5 flex items-center gap-2 text-[11px] font-mono text-gray-300 max-w-full px-3 py-1 rounded-full border border-white/10 bg-black/60">
            <span className="truncate">{shareUrl}</span>
          </div>
        </div>

        {/* Primary Share / Copy / Download Actions */}
        <div className="relative mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleNativeShare}
            disabled={isSharing}
            data-testid="share-native-btn"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white border border-purple-400/50 bg-gradient-to-r from-sky-500/80 via-purple-600/85 to-emerald-500/80 hover:brightness-110 shadow-[0_8px_24px_rgba(168,85,247,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all cursor-pointer active:scale-[0.98]"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>
              {shareFeedback
                ? shareFeedback
                : isHi
                  ? 'दोस्तों के साथ शेयर करें'
                  : 'Share with Friends'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            data-testid="share-copy-btn"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-white/15 bg-black/70 hover:border-sky-400/60 text-gray-100 transition-colors cursor-pointer"
          >
            {copyState === 'copied' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            )}
            <span>{copyState === 'copied' ? (isHi ? 'कॉपी हुआ' : 'Copied') : isHi ? 'लिंक कॉपी करें' : 'Copy Link'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadQr}
            disabled={!qrDataUrl}
            data-testid="share-download-qr-btn"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-white/15 bg-black/70 hover:border-emerald-400/60 text-gray-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>{isHi ? 'QR डाउनलोड करें' : 'Save QR PNG'}</span>
          </button>
        </div>

        {/* Direct Quick-Share Channels */}
        <div className="relative mt-4 pt-3.5 border-t border-white/10">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
            {isHi ? 'सीधा शेयर व ऑफिशियल चैनल' : 'Official Channels & Support'}
          </div>
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-between gap-2 px-3 py-2 rounded-full border border-pink-400/35 bg-black/70 hover:border-pink-400 text-pink-100 transition-colors"
              >
                <span className="inline-flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]">
                  <InstagramBrandIcon size={18} />
                  <span className="font-medium">Follow • @{INSTAGRAM_HANDLE}</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-400/40 text-[10px] font-bold text-pink-200 shrink-0">
                  Follow
                </span>
              </a>
              <CopyInstagramButton />
            </div>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-full border border-sky-400/35 bg-black/70 hover:border-sky-400 text-sky-100 transition-colors"
            >
              <span className="inline-flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]">
                <TelegramBrandIcon size={18} />
                <span className="font-medium">Join • RR Free Tech &amp; AI Tools</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-[10px] font-bold text-sky-200 shrink-0">
                Join
              </span>
            </a>

            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-full border border-emerald-400/40 bg-black/70 hover:border-emerald-300 text-emerald-100 transition-colors"
            >
              <span className="inline-flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]">
                <WhatsAppBrandIcon size={18} />
                <span className="font-medium">Join • WhatsApp Channel</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-[10px] font-bold text-emerald-200 shrink-0">
                Join
              </span>
            </a>

            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Check out RR Tech Labs')}&body=${encodedText}`}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-full border border-amber-400/35 bg-black/70 hover:border-amber-300 text-amber-100 transition-colors [overflow-wrap:anywhere]"
            >
              <GmailBrandIcon size={18} />
              <span className="font-medium">Direct Support: {SUPPORT_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
