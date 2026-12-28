import type { LanguageCode } from '../../data/i18n';

export const REAL_HARDWARE_SLIDE_IDS = new Set([
  'bb-4',
  'bb-2',
  'sf-3',
  'rv-4',
  'pdf-3',
  'pdf-5',
]);

interface RealHardwareSlideStageProps {
  slideId: string;
  lang: LanguageCode;
  zoomed?: boolean;
}

/**
 * Unified, straight-aligned real counter hardware & physical copy scenes.
 * Every graphic element and its printed text share a single `overflow-hidden rounded-[14px]`
 * AMOLED-black studio frame with zero detached CSS-skewed/rotated overlays, locking
 * text 100% cleanly inside every paper sheet, phone viewport, vault plate, binder page,
 * and keycap center in BOTH inline carousels and the fullscreen Zoom modal.
 */
export function RealHardwareSlideStage({
  slideId,
  lang,
  zoomed = false,
}: RealHardwareSlideStageProps) {
  const isHi = lang === 'hi';

  switch (slideId) {
    /* =====================================================================
       1A. BILLBOOK: GST & UDHAAR KHATA — Slide 4/5: POS Billing Machine + Receipt
       ===================================================================== */
    case 'bb-4':
      return (
        <div
          data-testid="hardware-slide-bb-4"
          className="relative w-full h-full rounded-[14px] overflow-hidden bg-black border border-white/15 flex flex-col items-center justify-start px-3 pt-2.5 pb-2 select-none"
        >
          {/* Dark studio top directional key light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.18),rgba(192,132,252,0.06)_45%,transparent_72%)]"
          />

          {/* Matte-black Countertop Thermal POS Printer Head */}
          <div className="relative z-10 w-[86%] max-w-[300px] rounded-t-xl border border-slate-700/80 bg-gradient-to-b from-[#1e2432] via-[#131722] to-[#0b0d14] px-3 pt-1.5 pb-2 shadow-[0_8px_18px_rgba(0,0,0,0.85)] shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span className="font-mono text-[8px] sm:text-[8.5px] font-bold tracking-wider text-slate-300">
                  POS-58MM • THERMAL
                </span>
              </div>
              <span className="px-1.5 py-[1px] rounded bg-sky-500/20 border border-sky-400/40 font-mono text-[7.5px] font-bold text-sky-200">
                READY
              </span>
            </div>
            {/* Serrated Paper Cutter Mouth Slot */}
            <div className="mt-1.5 h-1.5 rounded-full bg-black border-t border-slate-600/60 shadow-inner" />
          </div>

          {/* Straight-Aligned White Thermal Paper Receipt Copy Fed Directly Downward */}
          <div
            className={`relative z-10 -mt-0.5 w-[76%] max-w-[264px] bg-[#f8fafc] text-zinc-900 rounded-b-md border-x border-b border-slate-300 shadow-[0_10px_24px_rgba(0,0,0,0.9)] font-mono flex flex-col justify-between ${
              zoomed ? 'px-3.5 py-2.5' : 'px-2.5 py-1.5'
            }`}
          >
            <div className="text-center border-b border-dashed border-slate-400 pb-1">
              <div className="text-[7.5px] sm:text-[8.5px] font-black tracking-tight text-zinc-950 truncate">
                SHARMA TRADERS • GSTIN 09ABCDE1234F1Z5
              </div>
              <div className="text-[7px] sm:text-[8px] font-bold text-slate-700 mt-0.5">
                Bill #408 • 28 Dec 2026
              </div>
            </div>

            <div className="py-1 space-y-0.5 text-[7.5px] sm:text-[8.5px] font-bold text-zinc-900 tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate">2x Rice Bag 25kg</span>
                <span className="shrink-0">₹2,000</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-slate-700">
                <span className="truncate">CGST 9% + SGST 9%</span>
                <span className="shrink-0">₹360</span>
              </div>
            </div>

            <div className="pt-1 border-t border-dashed border-slate-500 flex items-center justify-between gap-2 text-[8.5px] sm:text-[9.5px] font-black text-black tabular-nums">
              <span>TOTAL PAID</span>
              <span className="text-emerald-800">₹2,360</span>
            </div>
          </div>
        </div>
      );

    /* =====================================================================
       1B. BILLBOOK: GST & UDHAAR KHATA — Slide 2/5: Stitched Physical Khata Register
       ===================================================================== */
    case 'bb-2':
      return (
        <div
          data-testid="hardware-slide-bb-2"
          className="relative w-full h-full rounded-[14px] overflow-hidden bg-black border border-white/15 flex flex-col items-center justify-center p-2.5 sm:p-3 select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_10%,rgba(251,146,60,0.16),rgba(52,211,153,0.08)_50%,transparent_75%)]"
          />

          {/* Open Stitched Red-Spine Physical Ledger Register Copy */}
          <div className="relative z-10 w-full max-w-[330px] flex-1 max-h-[168px] rounded-lg border-2 border-[#7f1d1d] bg-[#fdfbf5] text-zinc-900 shadow-[0_12px_28px_rgba(0,0,0,0.92)] overflow-hidden grid grid-cols-[1fr_10px_1fr]">
            {/* Left Ruled Page — JAMA (Credit) */}
            <div className="p-2 flex flex-col justify-between bg-[repeating-linear-gradient(180deg,transparent,transparent_18px,rgba(148,163,184,0.28)_19px)]">
              <div>
                <div className="text-[8.5px] sm:text-[9.5px] font-black text-emerald-800 border-b border-emerald-700/45 pb-0.5 font-mono">
                  {isHi ? 'जमा (JAMA)' : 'JAMA • CREDIT'}
                </div>
                <div className="mt-1 space-y-1 font-mono text-[8px] sm:text-[8.5px] font-bold tabular-nums">
                  <div className="flex justify-between gap-1">
                    <span className="truncate text-zinc-800">Rahul</span>
                    <span className="text-emerald-700 shrink-0">+₹1,500</span>
                  </div>
                  <div className="flex justify-between gap-1">
                    <span className="truncate text-zinc-800">Suresh</span>
                    <span className="text-emerald-700 shrink-0">+₹950</span>
                  </div>
                  <div className="flex justify-between gap-1">
                    <span className="truncate text-zinc-800">Amit</span>
                    <span className="text-emerald-700 shrink-0">+₹2,200</span>
                  </div>
                </div>
              </div>
              <div className="pt-1 border-t border-emerald-700/40 flex justify-between font-mono text-[8px] font-black text-emerald-900 tabular-nums">
                <span>JAMA</span>
                <span>+₹4,650</span>
              </div>
            </div>

            {/* Red Stitched Register Spine */}
            <div className="bg-gradient-to-b from-[#991b1b] via-[#7f1d1d] to-[#450a0a] flex flex-col items-center justify-evenly py-2 border-x border-black/30">
              {[0, 1, 2, 3, 4].map((idx) => (
                <span key={idx} className="w-1 h-2.5 rounded-full bg-amber-200/80 shadow-xs" />
              ))}
            </div>

            {/* Right Ruled Page — BAAKI (Debit) */}
            <div className="p-2 flex flex-col justify-between bg-[repeating-linear-gradient(180deg,transparent,transparent_18px,rgba(148,163,184,0.28)_19px)]">
              <div>
                <div className="text-[8.5px] sm:text-[9.5px] font-black text-orange-800 border-b border-orange-700/45 pb-0.5 font-mono">
                  {isHi ? 'बाकी (BAAKI)' : 'BAAKI • DEBIT'}
                </div>
                <div className="mt-1 space-y-1 font-mono text-[8px] sm:text-[8.5px] font-bold tabular-nums">
                  <div className="flex justify-between gap-1">
                    <span className="truncate text-zinc-800">Vikas</span>
                    <span className="text-orange-700 shrink-0">-₹800</span>
                  </div>
                  <div className="flex justify-between gap-1">
                    <span className="truncate text-zinc-800">Anil</span>
                    <span className="text-orange-700 shrink-0">-₹420</span>
                  </div>
                  <div className="flex justify-between gap-1">
                    <span className="truncate text-zinc-800">Deepak</span>
                    <span className="text-orange-700 shrink-0">-₹1,150</span>
                  </div>
                </div>
              </div>
              <div className="pt-1 border-t border-orange-700/40 flex justify-between font-mono text-[8px] font-black text-red-900 tabular-nums">
                <span>DUE</span>
                <span>-₹2,370</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-1.5 px-2.5 py-0.5 rounded-full bg-black/85 border border-emerald-400/50 font-mono text-[8.5px] font-bold text-emerald-200 tabular-nums">
            +₹1,500 Jama • -₹800 Baaki
          </div>
        </div>
      );

    /* =====================================================================
       2. STYLISH FONTS & NICKNAME GENERATOR — Slide 3/5: Upright Smartphone Bio
       ===================================================================== */
    case 'sf-3':
      return (
        <div
          data-testid="hardware-slide-sf-3"
          className="relative w-full h-full rounded-[14px] overflow-hidden bg-black border border-white/15 flex items-center justify-center px-3 py-2 select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(192,132,252,0.22),rgba(56,189,248,0.08)_50%,transparent_75%)]"
          />

          {/* Clean Upright Front-Angled Smartphone Bezel Frame */}
          <div className="relative z-10 w-[186px] sm:w-[205px] h-full max-h-[205px] rounded-[20px] border-[3px] border-slate-600/80 bg-[#05060c] shadow-[0_14px_30px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.2)] flex flex-col overflow-hidden">
            {/* Top Speaker / Camera Notch */}
            <div className="pt-1.5 pb-1 flex items-center justify-center gap-1.5 border-b border-white/10 bg-[#090b13] shrink-0">
              <span className="w-8 h-1 rounded-full bg-slate-700" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400/75" />
            </div>

            {/* Inner Screen Viewport strictly padded 12px with zero overflow */}
            <div
              style={{ padding: '12px' }}
              className="flex-1 flex flex-col items-center justify-between text-center overflow-hidden bg-gradient-to-b from-[#0b0e1a] via-[#070811] to-black"
            >
              <div className="flex flex-col items-center gap-1 w-full">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#38BDF8] via-[#C084FC] to-[#FB923C] p-[1.5px] shrink-0">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-display text-[9px] font-black text-white">
                    RR
                  </div>
                </div>
                <div className="text-[11px] font-black text-white leading-tight truncate max-w-full">
                  Royal Rajawat
                </div>
                <div className="text-[9px] font-bold text-pink-200 leading-tight truncate max-w-full">
                  Founder • RR Tech Labs
                </div>
              </div>

              <div className="w-full rounded-lg border border-sky-400/45 bg-sky-500/10 px-2 py-1.5 space-y-0.5">
                <div className="text-[8.5px] font-bold text-sky-100 leading-tight truncate">
                  100% Offline Free Apps
                </div>
                <div className="text-[8px] font-mono font-semibold text-emerald-300 leading-tight">
                  {isHi ? 'इंस्टा बायो • 1-टैप कॉपी' : '@rrtechlabs_official'}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* =====================================================================
       3. ROYAL VAULT — Slide 4/5: Brushed-Emerald Hardware Security Plate
       ===================================================================== */
    case 'rv-4':
      return (
        <div
          data-testid="hardware-slide-rv-4"
          className="relative w-full h-full rounded-[14px] overflow-hidden bg-black border border-white/15 flex items-center justify-center p-3 select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(52,211,153,0.2),rgba(16,185,129,0.06)_50%,transparent_75%)]"
          />

          {/* Straight Front-Facing Brushed-Emerald Hardware Vault Plate */}
          <div className="relative z-10 w-full max-w-[310px] rounded-xl border border-emerald-400/50 bg-gradient-to-br from-[#082c20] via-[#041912] to-[#020b08] p-3 shadow-[0_14px_28px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(167,243,208,0.25)]">
            {/* Corner Hardware Rivets + Header */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-emerald-300/60 bg-emerald-950" />
                <span className="font-mono text-[8.5px] font-extrabold tracking-wider text-emerald-200 uppercase">
                  {isHi ? 'सिक्योरिटी लेजर प्लेट' : 'SECURITY LEDGER PLATE'}
                </span>
              </div>
              <span className="w-2 h-2 rounded-full border border-emerald-300/60 bg-emerald-950" />
            </div>

            {/* Inner Recessed Dark Display */}
            <div className="rounded-lg border border-emerald-500/40 bg-[#020806] p-2 space-y-1.5 font-mono shadow-inner">
              {[
                { label: 'Bank PIN', value: '••••' },
                { label: 'Email Pass', value: '••••••••' },
                { label: 'Recovery Key', value: '••••-••••' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 px-2 py-1 rounded bg-emerald-500/[0.08] border border-emerald-400/25 text-[9px] sm:text-[9.5px]"
                >
                  <span className="font-bold text-emerald-100 truncate">{row.label}</span>
                  <span className="font-black text-amber-200 tracking-widest shrink-0">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Centered AES-256 Status Badge */}
            <div className="mt-2.5 flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/85 border border-emerald-400/60 font-mono text-[8.5px] font-extrabold text-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                AES-256 • {isHi ? 'लोकल एन्क्रिप्टेड' : 'LOCAL ENCRYPTED'}
              </span>
            </div>
          </div>
        </div>
      );

    /* =====================================================================
       4A. PUREPDF SCANNER — Slide 3/5: Flat-Open A4 Ring-Binder Copy
       ===================================================================== */
    case 'pdf-3':
      return (
        <div
          data-testid="hardware-slide-pdf-3"
          className="relative w-full h-full rounded-[14px] overflow-hidden bg-black border border-white/15 flex flex-col items-center justify-center p-2.5 sm:p-3 select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(192,132,252,0.18),rgba(56,189,248,0.08)_50%,transparent_75%)]"
          />

          {/* Flat-Open Physical A4 Ring-Binder Copy With 4 Clean Stacked Sheets */}
          <div className="relative z-10 w-full max-w-[332px] rounded-xl border border-slate-600/75 bg-[#121622] p-2 shadow-[0_12px_28px_rgba(0,0,0,0.92)]">
            <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
              <span className="font-mono text-[8px] font-bold text-purple-200 tracking-wide">
                A4 RING-BINDER • {isHi ? '4 पेज मर्ज' : '4 MERGED SHEETS'}
              </span>
              <span className="px-1.5 py-[1px] rounded bg-emerald-500/20 border border-emerald-400/45 font-mono text-[7.5px] font-bold text-emerald-200">
                1 PDF
              </span>
            </div>

            <div className="grid grid-cols-[12px_1fr] gap-2 items-stretch">
              {/* Metallic Ring-Binder Rings */}
              <div className="flex flex-col items-center justify-evenly py-1 bg-[#0b0e16] rounded border border-white/10">
                {[0, 1, 2, 3].map((ring) => (
                  <span
                    key={ring}
                    className="w-2.5 h-2 rounded-full border border-slate-300/80 bg-gradient-to-r from-slate-400 to-slate-200"
                  />
                ))}
              </div>

              {/* 4 Neatly Aligned A4 Sheets Inside Page Borders */}
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  {
                    title: isHi ? 'पेज 1: क्लास नोट्स' : 'Page 1: Class Notes',
                    sub: 'Linear Algebra • Ch.4',
                    bar: 'border-l-sky-500',
                  },
                  {
                    title: isHi ? 'पेज 2: आवेदन पत्र' : 'Page 2: Application Form',
                    sub: 'Dept: Science • Signed',
                    bar: 'border-l-purple-500',
                  },
                  {
                    title: isHi ? 'पेज 3: ID कॉपी' : 'Page 3: ID Copy',
                    sub: 'ID: RR-2026 • Verified',
                    bar: 'border-l-emerald-500',
                  },
                  {
                    title: isHi ? 'पेज 4: फीस रसीद' : 'Page 4: Fee Receipt',
                    sub: 'Paid: ₹4,500 • #88412',
                    bar: 'border-l-amber-500',
                  },
                ].map((sheet) => (
                  <div
                    key={sheet.title}
                    className={`rounded bg-[#f8fafc] text-zinc-900 border border-slate-300 border-l-[3px] ${sheet.bar} px-2 py-1.5 shadow-sm overflow-hidden`}
                  >
                    <div className="text-[8px] sm:text-[8.5px] font-black text-zinc-950 leading-tight truncate">
                      {sheet.title}
                    </div>
                    <div className="mt-0.5 text-[7px] sm:text-[7.5px] font-mono font-semibold text-slate-600 leading-tight truncate">
                      {sheet.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    /* =====================================================================
       4B. PUREPDF SCANNER — Slide 5/5: Gold Padlock + Centered 4-Key Metal Keypad
       ===================================================================== */
    case 'pdf-5':
      return (
        <div
          data-testid="hardware-slide-pdf-5"
          className="relative w-full h-full rounded-[14px] overflow-hidden bg-black border border-white/15 flex items-center justify-center p-3 select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(250,204,21,0.16),rgba(56,189,248,0.12)_52%,transparent_75%)]"
          />

          {/* Brushed-Metal PIN Locker Chassis */}
          <div className="relative z-10 w-full max-w-[292px] rounded-xl border border-slate-600/65 bg-gradient-to-b from-[#171c28] via-[#0e111a] to-[#07090e] px-4 py-3 shadow-[0_14px_28px_rgba(0,0,0,0.94)] flex flex-col items-center justify-between gap-2.5">
            {/* Centered Gold Padlock */}
            <div className="flex flex-col items-center">
              <div className="w-7 h-4 rounded-t-full border-[3px] border-amber-300 border-b-0" />
              <div className="w-10 h-7 rounded-md bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 border border-amber-100/80 shadow-[0_4px_14px_rgba(251,191,36,0.45)] flex items-center justify-center">
                <span className="w-2 h-2.5 rounded-full bg-[#1f1604]" />
              </div>
              <div className="mt-1 font-mono text-[8px] font-bold tracking-wider text-amber-200">
                {isHi ? 'पिन शील्ड • 0 KB अपलोड' : 'PIN SHIELD • AES-256'}
              </div>
            </div>

            {/* 4 Centered Circular Glowing Blue Metal Keycaps ("1", "4", "7", "8") */}
            <div className="flex items-center justify-center gap-3">
              {['1', '4', '7', '8'].map((digit) => (
                <div
                  key={digit}
                  data-testid={`pdf-5-keycap-${digit}`}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-sky-400/85 bg-gradient-to-b from-[#0b2a4a] to-[#030f1e] shadow-[0_0_14px_rgba(56,189,248,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)] font-mono text-sm sm:text-base font-black text-sky-100 tabular-nums"
                >
                  {digit}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
