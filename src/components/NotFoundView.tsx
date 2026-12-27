import { ArrowLeft, Home } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import type { PageRoute } from '../utils/router';

interface NotFoundViewProps {
  lang: LanguageCode;
  onNavigate: (route: PageRoute) => void;
}

export function NotFoundView({ lang, onNavigate }: NotFoundViewProps) {
  return (
    <section
      data-testid="not-found-view"
      aria-labelledby="not-found-heading"
      className="mx-auto max-w-2xl px-4 py-12 sm:py-20 flex flex-col items-center text-center"
    >
      {/* Inline SVG Character Tugging a Disconnected Glowing Cable (GPU transform + opacity only) */}
      <div className="relative w-full max-w-[340px] h-[200px] sm:h-[220px] flex items-center justify-center mb-4">
        <svg
          viewBox="0 0 360 210"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label={
            lang === 'hi'
              ? 'कटे हुए केबल को खींचता एनिमेटेड कैरेक्टर'
              : 'Animated character tugging a disconnected cable'
          }
        >
          <defs>
            <radialGradient id="rr404Glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9D4EDD" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7B2CBF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="rrCableGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7B2CBF" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>

          <circle cx="198" cy="118" r="64" fill="url(#rr404Glow)" />

          <line
            x1="44"
            y1="176"
            x2="316"
            y2="176"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <g>
            <rect
              x="252"
              y="92"
              width="60"
              height="52"
              rx="10"
              fill="#11101C"
              stroke="#9D4EDD"
              strokeOpacity="0.7"
              strokeWidth="2"
            />
            <circle cx="272" cy="118" r="5" fill="#1F1B2E" stroke="#9D4EDD" strokeWidth="1.5" />
            <circle cx="292" cy="118" r="5" fill="#1F1B2E" stroke="#9D4EDD" strokeWidth="1.5" />
            <path
              d="M 252 118 Q 236 118 228 124"
              fill="none"
              stroke="#7B2CBF"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="214" y="114" width="16" height="16" rx="3" fill="#27273A" stroke="#C084FC" strokeWidth="1.5" />
          </g>

          <g className="animate-pulse">
            <path
              d="M 196 96 L 200 107 L 210 102"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 206 138 L 198 131 L 190 140"
              fill="none"
              stroke="#E879F9"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="203" cy="118" r="3" fill="#FDE047" />
          </g>

          <g className="rr-tug-actor">
            <path
              d="M 118 126 Q 150 132 178 120"
              fill="none"
              stroke="url(#rrCableGrad)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="174" y="110" width="16" height="18" rx="3" fill="#1E1B2E" stroke="#E879F9" strokeWidth="1.5" />
            <line x1="190" y1="115" x2="198" y2="115" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="190" y1="123" x2="198" y2="123" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />

            <g transform="translate(88, 120) rotate(-14)">
              <path d="M -6 22 L -18 48" stroke="#C4B5FD" strokeWidth="7" strokeLinecap="round" />
              <path d="M 10 20 L 4 50" stroke="#9D4EDD" strokeWidth="7" strokeLinecap="round" />
              <rect
                x="-15"
                y="-14"
                width="34"
                height="40"
                rx="12"
                fill="#161224"
                stroke="#9D4EDD"
                strokeWidth="2.2"
              />
              <rect x="-7" y="-2" width="18" height="10" rx="3" fill="#7B2CBF" fillOpacity="0.45" />
              <circle cx="-1" cy="3" r="2" fill="#E879F9" />
              <circle cx="5" cy="3" r="2" fill="#38BDF8" />
              <path d="M 14 -4 L 38 6" stroke="#C4B5FD" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M 8 8 L 36 10" stroke="#9D4EDD" strokeWidth="6" strokeLinecap="round" />
              <circle cx="2" cy="-32" r="19" fill="#0F0C1B" stroke="#C084FC" strokeWidth="2.2" />
              <rect x="-8" y="-39" width="22" height="14" rx="7" fill="#1E1036" stroke="#9D4EDD" strokeWidth="1.2" />
              <circle cx="-1" cy="-32" r="2.2" fill="#E879F9" />
              <circle cx="7" cy="-32" r="2.2" fill="#E879F9" />
              <line x1="2" y1="-51" x2="0" y2="-61" stroke="#C084FC" strokeWidth="2" />
              <circle cx="0" cy="-62" r="3" fill="#F59E0B" />
            </g>
          </g>
        </svg>
      </div>

      <p className="font-mono text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#C084FC] via-[#9D4EDD] to-[#7B2CBF] bg-clip-text text-transparent select-none">
        404
      </p>

      <h1
        id="not-found-heading"
        className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]"
      >
        {lang === 'hi' ? 'लगता है आप गलत पेज पर आ गए हैं' : "Looks like you're lost"}
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-muted)] max-w-md leading-relaxed">
        {lang === 'hi'
          ? 'जिस लिंक को आप खोल रहे हैं वह डिस्कनेक्ट या मौजूद नहीं है। होम पेज पर वापस जाएं।'
          : 'The link you followed appears to be unplugged or does not exist. Jump back to the main showcase.'}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          data-testid="not-found-home-btn"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#9D4EDD] to-[#7B2CBF] text-white text-sm font-bold shadow-[0_0_24px_rgba(157,78,221,0.55)] hover:shadow-[0_0_32px_rgba(157,78,221,0.8)] hover:scale-[1.02] transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'होम पर जाएं' : 'Go to Home'}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('3d-lab')}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] text-sm font-semibold hover:border-[var(--accent)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'hi' ? '3D स्टूडियो देखें' : 'Open 3D Studio'}</span>
        </button>
      </div>
    </section>
  );
}
