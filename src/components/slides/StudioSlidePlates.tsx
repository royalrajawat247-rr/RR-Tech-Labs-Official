import React from 'react';
import type { LanguageCode } from '../../data/i18n';

interface StudioSlidePlatesProps {
  slideId: string;
  lang: LanguageCode;
}

const PILL =
  'pointer-events-none px-1.5 py-0.5 rounded bg-black/84 border text-[7.5px] font-mono font-bold tracking-wide backdrop-blur-sm shadow-[0_4px_12px_rgba(0,0,0,0.85)]';

const GLASS_ETCH =
  'pointer-events-none rounded-md border backdrop-blur-[2px] shadow-[0_6px_16px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)]';

/**
 * Photorealistic perspective-aligned bilingual text etched directly onto every
 * 3D paper sheet, curved thermal receipt, crystal tag, phone screen, locked album
 * tile, fanned binder page, glass plate, and board surface across all 9 apps.
 *
 * Uses percentage coordinates inside the shared aspect-[16/9] stage so overlays
 * stay locked pixel-for-pixel in both inline carousels (220px) and Zoom modals (260px).
 */
export function StudioSlidePlates({ slideId, lang }: StudioSlidePlatesProps): React.ReactNode {
  const isHi = lang === 'hi';

  switch (slideId) {
    /* ================================================================
       1. JOBREADY CV (Exact surface-printed benchmark style)
       ================================================================ */
    case 'cv-1':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="cv-1-surface-text">
          {/* Inside blue leather photo frame */}
          <div
            style={{
              left: '40%',
              top: '30%',
              width: '21%',
              transform: 'perspective(540px) rotateX(18deg) rotateY(8deg) rotateZ(15deg) skewX(-6deg)',
            }}
            className="absolute px-1 py-2 rounded bg-black/48 border border-sky-400/50 text-center"
          >
            <div className="text-[7px] font-extrabold text-sky-200 leading-tight">AARAV</div>
            <div className="text-[6px] text-slate-200/90 leading-tight">UI Eng.</div>
          </div>
          {/* Right silver metadata strips */}
          <div
            style={{
              left: '64%',
              top: '33%',
              width: '24%',
              transform: 'perspective(540px) rotateX(18deg) rotateY(8deg) rotateZ(15deg) skewX(-6deg)',
            }}
            className="absolute flex flex-col gap-1"
          >
            <div className="px-1.5 py-[1px] rounded bg-black/80 border border-white/25 text-[6.4px] font-bold text-white truncate">
              Aarav Rathore
            </div>
            <div className="px-1.5 py-[1px] rounded bg-black/80 border border-sky-400/45 text-[6px] font-bold text-sky-200 truncate">
              React • 3D UI
            </div>
            <div className="px-1.5 py-[1px] rounded bg-black/80 border border-emerald-400/45 text-[6px] font-bold text-emerald-200 truncate">
              {isHi ? 'ATS: 96% स्कोर' : 'ATS: 96% Match'}
            </div>
            <div className="px-1.5 py-[1px] rounded bg-black/80 border border-amber-400/45 text-[6px] font-bold text-amber-200 truncate">
              {isHi ? '4+ वर्ष अनुभव' : '4+ Yrs Exp.'}
            </div>
          </div>
        </div>
      );

    case 'cv-2':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="cv-2-skill-cards">
          {/* 4 translucent cyan glass cards to the right of the ATS 96% dial */}
          <div
            style={{
              left: '58.5%',
              top: '27%',
              width: '25.5%',
              transform: 'perspective(620px) rotateX(34deg) rotateY(-12deg) rotateZ(12deg) skewX(-22deg)',
            }}
            className="absolute px-1.5 py-1 rounded bg-[rgba(4,24,36,0.72)] border border-sky-400/60 shadow-[0_3px_10px_rgba(0,0,0,0.65)]"
          >
            <div className="text-[6.2px] font-bold text-sky-100 leading-tight whitespace-nowrap">
              {isHi ? 'React और TS • 100%' : 'React & TypeScript • 100%'}
            </div>
          </div>

          <div
            style={{
              left: '54.5%',
              top: '45%',
              width: '21.5%',
              transform: 'perspective(620px) rotateX(32deg) rotateY(-12deg) rotateZ(10deg) skewX(-18deg)',
            }}
            className="absolute px-1.5 py-[2px] rounded bg-[rgba(4,26,28,0.78)] border border-cyan-400/60 shadow-[0_3px_10px_rgba(0,0,0,0.65)]"
          >
            <div className="text-[5.9px] font-bold text-cyan-100 leading-tight whitespace-nowrap">
              UI / 3D Canvas • 95%
            </div>
          </div>

          <div
            style={{
              left: '67.5%',
              top: '51%',
              width: '24%',
              transform: 'perspective(620px) rotateX(34deg) rotateY(-12deg) rotateZ(11deg) skewX(-20deg)',
            }}
            className="absolute px-1.5 py-1 rounded bg-[rgba(3,28,22,0.76)] border border-emerald-400/60 shadow-[0_3px_10px_rgba(0,0,0,0.65)]"
          >
            <div className="text-[5.9px] font-bold text-emerald-100 leading-tight whitespace-nowrap">
              REST &amp; Offline PWA • 94%
            </div>
          </div>

          <div
            style={{
              left: '61%',
              top: '68%',
              width: '26%',
              transform: 'perspective(620px) rotateX(38deg) rotateY(-10deg) rotateZ(9deg) skewX(-20deg)',
            }}
            className="absolute px-1.5 py-1 rounded bg-[rgba(3,26,20,0.82)] border border-emerald-300/65 shadow-[0_3px_10px_rgba(0,0,0,0.72)]"
          >
            <div className="text-[6.2px] font-extrabold text-emerald-200 leading-tight whitespace-nowrap">
              {isHi ? 'ATS कीवर्ड्स • 18/19' : 'ATS Keywords • 18/19'}
            </div>
          </div>
        </div>
      );

    case 'cv-3':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="cv-3-template-sheets">
          {/* Classic Left Glass Sheet */}
          <div
            style={{
              left: '14%',
              top: '29%',
              width: '20.5%',
              transform: 'perspective(580px) rotateX(10deg) rotateY(14deg) rotateZ(-22deg) skewX(6deg)',
            }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1.5 bg-black/68 border-slate-300/55 text-slate-100`}
          >
            <div className="text-[7px] font-extrabold tracking-wide border-b border-white/25 pb-0.5">
              {isHi ? 'क्लासिक' : 'CLASSIC'}
            </div>
            <div className="mt-1 text-[5.4px] font-semibold text-slate-200">Aarav Rathore</div>
            <div className="text-[4.8px] text-slate-300/90 leading-snug">
              Summary • Education<br />A4 Serif Single Col
            </div>
          </div>

          {/* Modern Center Blue Glass Sheet */}
          <div
            style={{
              left: '40.5%',
              top: '25%',
              width: '21.5%',
              transform: 'perspective(580px) rotateX(10deg) rotateY(-10deg) rotateZ(20deg) skewX(-6deg)',
            }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1.5 bg-[rgba(6,16,38,0.72)] border-sky-400/65 text-sky-100`}
          >
            <div className="text-[7px] font-extrabold tracking-wide border-b border-sky-400/40 pb-0.5">
              {isHi ? 'मॉडर्न' : 'MODERN'}
            </div>
            <div className="mt-1 text-[5.4px] font-semibold text-white">React • 3D UI</div>
            <div className="text-[4.8px] text-sky-200/90 leading-snug">
              Skills | Experience<br />Dual Col • ATS 96%
            </div>
          </div>

          {/* Executive Right Rose-Gold Glass Sheet */}
          <div
            style={{
              left: '64.5%',
              top: '28%',
              width: '21%',
              transform: 'perspective(580px) rotateX(10deg) rotateY(-14deg) rotateZ(21deg) skewX(-7deg)',
            }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1.5 bg-[rgba(28,12,14,0.72)] border-rose-300/65 text-rose-100`}
          >
            <div className="text-[7px] font-extrabold tracking-wide border-b border-rose-300/40 pb-0.5">
              {isHi ? 'एक्जीक्यूटिव' : 'EXECUTIVE'}
            </div>
            <div className="mt-1 text-[5.4px] font-semibold text-white">Lead Engineer</div>
            <div className="text-[4.8px] text-rose-200/90 leading-snug">
              Impact • Awards<br />Projects • Leadership
            </div>
          </div>
        </div>
      );

    case 'cv-4':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="cv-4-white-a4-plate">
          {/* Printed directly on the glossy white angled A4 sheet beside the rainbow tube */}
          <div
            style={{
              left: '31%',
              top: '25%',
              width: '32%',
              transform: 'perspective(580px) rotateX(40deg) rotateY(-8deg) rotateZ(21deg) skewX(-24deg)',
            }}
            className="absolute text-zinc-900 text-left px-1"
          >
            <div className="text-[8.6px] font-black tracking-tight text-zinc-950 leading-none border-b border-zinc-800/40 pb-0.5">
              AARAV RATHORE
            </div>
            <div className="mt-0.5 text-[6px] font-bold text-indigo-800 leading-tight">
              Senior Frontend Engineer
            </div>
            <div className="mt-0.5 text-[5.4px] font-semibold text-zinc-800 leading-tight">
              {isHi ? 'अनुभव • प्रोजेक्ट्स • स्किल्स' : 'Experience • Projects • Skills'}
            </div>
            <div className="mt-1 inline-block px-1 py-[1px] rounded bg-emerald-700/15 border border-emerald-700/40 text-[5px] font-mono font-bold text-emerald-900">
              {isHi ? 'वेक्टर A4 • जीरो वॉटरमार्क' : 'Vector A4 • Zero Watermark'}
            </div>
          </div>
        </div>
      );

    case 'cv-5': {
      const drafts = [
        { label: 'Draft 1', sub: 'FE', left: '42.5%' },
        { label: 'Draft 2', sub: '3D UI', left: '50%' },
        { label: 'Draft 3', sub: 'Lead', left: '57.5%' },
        { label: 'Draft 4', sub: 'PDF', left: '65%' },
      ];
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="cv-5-draft-cartridges">
          {drafts.map((d) => (
            <div
              key={d.label}
              style={{
                left: d.left,
                top: '44%',
                width: '7%',
                transform: 'perspective(540px) rotateY(-14deg)',
              }}
              className="absolute text-center px-0.5 py-0.5 rounded bg-black/72 border border-cyan-300/60"
            >
              <div className="text-[4.6px] font-mono font-extrabold text-cyan-200 leading-none">
                {d.label}
              </div>
              <div className="text-[4.4px] font-bold text-white leading-tight">{d.sub}</div>
            </div>
          ))}
          <span
            className={`${PILL} absolute bottom-2.5 right-2.5 border-emerald-400/55 text-emerald-100`}
          >
            {isHi ? 'लोकल स्टोरेज • 0 KB क्लाउड' : 'On-Device • 0 KB Cloud'}
          </span>
        </div>
      );
    }

    /* ================================================================
       2. PUREPDF SCANNER (2–5; pdf-1 wood-desk canvas untouched)
       ================================================================ */
    case 'pdf-2':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="pdf-2-laser-text">
          {/* Left shadowed handwritten/printed form half */}
          <div
            style={{
              left: '21%',
              top: '39%',
              width: '27%',
              transform: 'perspective(620px) rotateX(40deg) rotateY(8deg) rotateZ(-30deg) skewX(24deg)',
            }}
            className="absolute text-left text-zinc-900/55 px-1"
          >
            <div className="text-[6.8px] font-bold tracking-tight line-clamp-1">
              {isHi ? 'आवेदन पत्र (छाया)' : 'APPLICATION FORM'}
            </div>
            <div className="text-[5.4px] font-medium leading-tight">
              Name: Aarav Rathore<br />
              Roll: 2026-CS-14<br />
              Fee: ₹1,250 (Pending)
            </div>
            <div className="mt-0.5 text-[4.8px] italic text-zinc-800/50">
              {isHi ? 'पहले: कम कॉन्ट्रास्ट छाया' : 'Before: Shadow & Skew'}
            </div>
          </div>

          {/* Right crisp laser-cleaned white A4 half */}
          <div
            style={{
              left: '51.5%',
              top: '23%',
              width: '28%',
              transform: 'perspective(620px) rotateX(40deg) rotateY(8deg) rotateZ(-30deg) skewX(24deg)',
            }}
            className="absolute text-left text-black px-1"
          >
            <div className="text-[7px] font-black tracking-tight border-b border-black/60 pb-[1px]">
              {isHi ? 'आवेदन पत्र • A4' : 'APPLICATION FORM • A4'}
            </div>
            <div className="mt-0.5 text-[5.4px] font-bold leading-tight text-black">
              Name: Aarav Rathore<br />
              Roll: 2026-CS-14<br />
              Status: Verified • 300 DPI
            </div>
            <div className="mt-0.5 text-[4.8px] font-mono font-extrabold text-sky-900">
              {isHi ? 'बाद: शार्प लेज़र B&W' : 'After: Crisp A4 B&W'}
            </div>
          </div>
        </div>
      );


    case 'pdf-4':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="pdf-4-compress-stats">
          {/* Amber Raw Input Chamber */}
          <div
            style={{
              left: '14%',
              top: '44%',
              width: '19%',
              transform: 'perspective(540px) rotateY(14deg) rotateZ(-6deg)',
            }}
            className="absolute text-center px-1 py-1 rounded bg-black/68 border border-amber-400/65"
          >
            <div className="text-[9px] font-black text-amber-200 leading-none">4.8 MB</div>
            <div className="text-[5.2px] font-mono font-bold text-amber-100/90 mt-0.5">
              {isHi ? 'रॉ स्कैन' : 'RAW SCAN'}
            </div>
          </div>

          {/* Center Titanium Pressure Gauge */}
          <div
            style={{
              left: '58.5%',
              top: '58%',
              width: '15%',
              transform: 'perspective(540px) rotateY(-12deg)',
            }}
            className="absolute text-center px-1 py-0.5 rounded bg-black/84 border border-cyan-400/60"
          >
            <div className="text-[7px] font-black text-cyan-200 leading-none">-87%</div>
            <div className="text-[4.6px] font-mono text-white/90">300 DPI</div>
          </div>

          {/* Green Compressed Output Chamber */}
          <div
            style={{
              left: '74.5%',
              top: '36%',
              width: '18%',
              transform: 'perspective(540px) rotateY(-14deg) rotateZ(-5deg)',
            }}
            className="absolute text-center px-1 py-1 rounded bg-black/68 border border-emerald-400/65"
          >
            <div className="text-[9px] font-black text-emerald-200 leading-none">620 KB</div>
            <div className="text-[5.2px] font-mono font-bold text-emerald-100/90 mt-0.5">
              {isHi ? 'शार्प PDF' : 'CRISP PDF'}
            </div>
          </div>
        </div>
      );


    /* ================================================================
       3. ROYAL VAULT (Calculator, Dial, 6 Album Tiles, Notes, Timer)
       ================================================================ */
    case 'rv-1':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="rv-1-calc-overlay">
          {/* Hardware LCD bezel label & secret PIN formula cue */}
          <div
            style={{
              left: '56%',
              top: '13%',
              width: '28%',
              transform: 'perspective(560px) rotateX(34deg) rotateZ(18deg) skewX(-16deg)',
            }}
            className="absolute text-center px-1.5 py-0.5 rounded bg-black/68 border border-amber-400/55 text-[5.8px] font-mono font-bold text-amber-200"
          >
            128×12 + √144 = 1,548
          </div>
          <div className="absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
            <span className={`${PILL} border-amber-400/60 text-amber-100`}>
              {isHi ? 'PIN: 2580 =' : 'PIN: 2580 = Unlock'}
            </span>
            <span className={`${PILL} border-purple-400/55 text-purple-100`}>
              {isHi ? 'सीक्रेट कैलकुलेटर' : 'Stealth Calc Mode'}
            </span>
          </div>
        </div>
      );

    case 'rv-2':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="rv-2-dial-digits">
          {/* Vault dial digits & center PIN dots */}
          {[
            { d: '0', left: '47.5%', top: '12%' },
            { d: '2', left: '68%', top: '26%' },
            { d: '4', left: '70%', top: '53%' },
            { d: '6', left: '25%', top: '53%' },
            { d: '8', left: '27%', top: '26%' },
          ].map((item) => (
            <span
              key={item.d}
              style={{ left: item.left, top: item.top }}
              className="absolute px-1 py-[1px] rounded bg-black/78 border border-amber-400/55 text-[6.8px] font-mono font-black text-amber-200"
            >
              {item.d}
            </span>
          ))}
          <div className="absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
            <span className={`${PILL} border-sky-400/65 text-sky-100`}>PIN: • • • •</span>
            <span className={`${PILL} border-amber-400/55 text-amber-100`}>
              {isHi ? 'डुअल-PIN वॉल्ट लॉक' : 'Dual-PIN Vault Lock'}
            </span>
          </div>
        </div>
      );

    case 'rv-3': {
      const tiles = [
        {
          title: isHi ? 'आधार और पैन' : 'Aadhaar & PAN',
          cue: 'ID • 2 Cards',
          left: '14%',
          top: '15%',
          tf: 'perspective(620px) rotateX(10deg) skewX(-8deg)',
          cls: 'border-sky-400/45 bg-black/52',
        },
        {
          title: isHi ? 'फैमिली एल्बम' : 'Family Album',
          cue: '48 Photos',
          left: '39.2%',
          top: '15%',
          tf: 'perspective(620px) rotateX(10deg)',
          cls: 'border-amber-300/55 bg-black/48',
        },
        {
          title: isHi ? 'बैंक बिल्स' : 'Bank Bills',
          cue: '14 Receipts',
          left: '64.5%',
          top: '15%',
          tf: 'perspective(620px) rotateX(10deg) skewX(8deg)',
          cls: 'border-emerald-400/45 bg-black/52',
        },
        {
          title: isHi ? 'प्राइवेट PDFs' : 'Private PDFs',
          cue: '9 Files • AES',
          left: '12.5%',
          top: '45%',
          tf: 'perspective(620px) rotateX(6deg) skewX(-9deg)',
          cls: 'border-cyan-400/45 bg-black/56',
        },
        {
          title: isHi ? 'वॉइस नोट्स' : 'Voice Notes',
          cue: '6 Audio Clips',
          left: '38.8%',
          top: '45%',
          tf: 'perspective(620px) rotateX(6deg)',
          cls: 'border-purple-300/55 bg-black/48',
        },
        {
          title: isHi ? 'हिडन क्लिप्स' : 'Hidden Clips',
          cue: 'Locked • 4 Videos',
          left: '65.2%',
          top: '45%',
          tf: 'perspective(620px) rotateX(6deg) skewX(9deg)',
          cls: 'border-amber-400/60 bg-black/54',
        },
      ];
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="rv-3-locked-tiles">
          {tiles.map((t) => (
            <div
              key={t.title}
              style={{ left: t.left, top: t.top, width: '21.5%', transform: t.tf }}
              className={`absolute rounded-lg border px-1.5 py-2 flex flex-col items-center justify-center text-center backdrop-blur-[2px] shadow-[0_4px_12px_rgba(0,0,0,0.65)] ${t.cls}`}
            >
              <span className="inline-flex items-center gap-0.5 px-1 py-[1px] rounded-full bg-black/78 border border-amber-300/50 text-[4.8px] font-mono font-bold text-amber-200 mb-0.5">
                🔒 LOCKED
              </span>
              <div className="text-[7px] font-extrabold text-white leading-tight">{t.title}</div>
              <div className="text-[5.2px] font-mono text-gray-200/90 leading-tight mt-0.5">
                {t.cue}
              </div>
            </div>
          ))}
        </div>
      );
    }


    case 'rv-5':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="rv-5-countdown-shield">
          <div
            style={{ left: '50%', top: '13%', transform: 'translateX(-50%)' }}
            className={`${INNER_BADGE} border-cyan-400/65 text-cyan-100`}
          >
            AUTO-LOCK • 00:05
          </div>
          <div
            style={{ left: '50%', bottom: '9%', transform: 'translateX(-50%)' }}
            className="absolute px-2.5 py-0.5 rounded-full bg-black/84 border border-purple-400/60 text-[6.8px] font-mono font-bold text-purple-100 whitespace-nowrap"
          >
            {isHi ? 'टैब स्विच शील्ड • 0.1s लॉक' : 'Tab Switch Shield • 0.1s Lock'}
          </div>
        </div>
      );

    /* ================================================================
       4. RR DIGITAL SEVA (5/5 bilingual perspective glass plates)
       ================================================================ */
    case 'ds-1':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="ds-1-glass-plates">
          {/* Amber Glass Plate (left) */}
          <div
            style={{
              left: '18%',
              top: '36%',
              width: '26%',
              transform: 'perspective(600px) rotateX(18deg) rotateZ(24deg)',
              transformOrigin: 'center center',
            }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1 bg-[rgba(22,12,2,0.80)] border-amber-400/65 text-left`}
          >
            <div className="text-[7.2px] font-extrabold leading-tight text-amber-200">
              {isHi ? 'PM-KISAN • ₹6,000/वर्ष' : 'PM-KISAN • ₹6,000/yr'}
            </div>
            <div className="mt-0.5 text-[5.4px] font-semibold leading-tight text-amber-50/95">
              {isHi ? '3 किस्तें • किसान लाभ' : '3 installments • Active'}
            </div>
          </div>

          {/* Emerald Glass Plate (center) */}
          <div
            style={{
              left: '39%',
              top: '22%',
              width: '27%',
              transform: 'perspective(600px) rotateX(18deg) rotateZ(24deg)',
              transformOrigin: 'center center',
            }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1 bg-[rgba(3,20,13,0.82)] border-emerald-400/65 text-left`}
          >
            <div className="text-[7.1px] font-extrabold leading-tight text-emerald-200">
              {isHi ? 'आयुष्मान • ₹5 लाख कवर' : 'Ayushman • ₹5 Lakh Cover'}
            </div>
            <div className="mt-0.5 text-[5.4px] font-semibold leading-tight text-emerald-50/95">
              {isHi ? 'PMJAY कार्ड • सत्यापित' : 'PMJAY Card • Family'}
            </div>
          </div>

          {/* Cyan Glass Plate (right) */}
          <div
            style={{
              left: '61%',
              top: '14%',
              width: '27%',
              transform: 'perspective(600px) rotateX(18deg) rotateZ(24deg)',
              transformOrigin: 'center center',
            }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1 bg-[rgba(4,16,28,0.82)] border-sky-400/65 text-left`}
          >
            <div className="text-[7.1px] font-extrabold leading-tight text-sky-200">
              {isHi ? 'PMAY आवास • सब्सिडी' : 'PMAY Awas • Subsidy Guide'}
            </div>
            <div className="mt-0.5 text-[5.4px] font-semibold leading-tight text-sky-50/95">
              {isHi ? 'शहरी व ग्रामीण आवास' : 'Urban & Gramin'}
            </div>
          </div>
        </div>
      );

    case 'ds-2': {
      const rows = isHi
        ? [
            { label: '✓ आधार कार्ड (लिंक)', top: '23%', left: '30%' },
            { label: '✓ आय प्रमाण पत्र', top: '34%', left: '36.5%' },
            { label: '✓ बैंक पासबुक (IFSC)', top: '47%', left: '43.5%' },
            { label: '✓ पासपोर्ट फोटो (2 कॉपी)', top: '61%', left: '51%' },
          ]
        : [
            { label: '✓ Aadhaar Card (Linked)', top: '23%', left: '30%' },
            { label: '✓ Income Certificate', top: '34%', left: '36.5%' },
            { label: '✓ Bank Passbook (IFSC)', top: '47%', left: '43.5%' },
            { label: '✓ Passport Photo (2 Copies)', top: '61%', left: '51%' },
          ];
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="ds-2-checklist-plates">
          {rows.map((r) => (
            <div
              key={r.label}
              style={{
                top: r.top,
                left: r.left,
                transform: 'perspective(580px) rotateX(14deg) rotateZ(-20deg)',
                transformOrigin: 'left center',
              }}
              className="absolute px-1.5 py-[2px] rounded bg-[rgba(3,20,14,0.82)] border border-emerald-400/60 text-[6.8px] font-bold text-emerald-100 shadow-[0_3px_10px_rgba(0,0,0,0.85)] whitespace-nowrap"
            >
              {r.label}
            </div>
          ))}
        </div>
      );
    }

    case 'ds-3':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="ds-3-filter-plates">
          <div
            style={{ top: '21%', right: '11%', transform: 'perspective(560px) rotateY(-8deg)' }}
            className={`${GLASS_ETCH} absolute px-2 py-1 bg-[rgba(4,24,18,0.82)] border-emerald-400/60 text-right max-w-[46%]`}
          >
            <div className="text-[6.2px] font-mono font-bold uppercase text-emerald-300">
              {isHi ? 'आय जांच' : 'Income Slab'}
            </div>
            <div className="text-[7.6px] font-bold text-emerald-50 leading-tight">
              {isHi ? 'वार्षिक आय स्लैब जाँच' : 'Annual Income Slab Check'}
            </div>
          </div>

          <div
            style={{ top: '44%', left: '34%', transform: 'perspective(560px) rotateX(6deg)' }}
            className={`${GLASS_ETCH} absolute px-2 py-1 bg-[rgba(22,8,34,0.82)] border-purple-400/60 max-w-[50%]`}
          >
            <div className="text-[6.2px] font-mono font-bold uppercase text-purple-300">
              {isHi ? 'श्रेणी फ़िल्टर' : 'Category Filter'}
            </div>
            <div className="text-[7.6px] font-bold text-purple-50 leading-tight">
              {isHi ? 'किसान • छात्र • परिवार' : 'Category: Farmer • Student • Family'}
            </div>
          </div>

          <div
            style={{ bottom: '12%', left: '12%', transform: 'perspective(560px) rotateY(8deg)' }}
            className={`${GLASS_ETCH} absolute px-2 py-1 bg-[rgba(4,20,30,0.84)] border-sky-400/60 max-w-[56%]`}
          >
            <div className="text-[6.2px] font-mono font-bold uppercase text-sky-300">
              {isHi ? 'राज्य चयन' : 'Region'}
            </div>
            <div className="text-[7.6px] font-bold text-sky-50 leading-tight">
              {isHi ? 'राज्य: उत्तर प्रदेश / संपूर्ण भारत' : 'State: Uttar Pradesh / All India'}
            </div>
          </div>
        </div>
      );

    case 'ds-4':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="ds-4-portal-plates">
          <div
            style={{ left: '7%', top: '23%', width: '27%' }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1.5 bg-[rgba(24,16,4,0.82)] border-amber-400/65 text-center`}
          >
            <div className="text-[7px] font-mono font-extrabold text-amber-200 leading-tight">
              pmkisan.gov.in
            </div>
            <div className="mt-0.5 text-[6.4px] font-semibold text-amber-50/90">
              {isHi ? 'स्टेटस जांच' : 'Status Check'}
            </div>
          </div>

          <div
            style={{ left: '36.5%', top: '20%', width: '27%' }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1.5 bg-[rgba(4,22,14,0.84)] border-emerald-400/65 text-center`}
          >
            <div className="text-[6.6px] font-mono font-extrabold text-emerald-200 leading-tight break-all">
              beneficiary.nha.gov.in
            </div>
            <div className="mt-0.5 text-[6.4px] font-semibold text-emerald-50/90">e-KYC</div>
          </div>

          <div
            style={{ right: '7%', top: '23%', width: '27%' }}
            className={`${GLASS_ETCH} absolute px-1.5 py-1.5 bg-[rgba(12,16,24,0.86)] border-sky-400/60 text-center`}
          >
            <div className="text-[7px] font-mono font-extrabold text-sky-200 leading-tight">
              pmaymis.gov.in
            </div>
            <div className="mt-0.5 text-[6.4px] font-semibold text-sky-50/90">
              {isHi ? 'लिस्ट जांच' : 'List Check'}
            </div>
          </div>

          <div
            style={{ left: '50%', bottom: '9%', transform: 'translateX(-50%)', width: '58%' }}
            className={`${GLASS_ETCH} absolute px-2.5 py-1 bg-[rgba(14,10,28,0.88)] border-purple-400/65 text-center`}
          >
            <span className="text-[7.2px] font-mono font-extrabold text-purple-100">
              edistrict.up.gov.in • {isHi ? 'प्रमाण पत्र' : 'Certificates'}
            </span>
          </div>
        </div>
      );

    case 'ds-5':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="ds-5-offline-plates">
          <div
            style={{
              left: '26%',
              top: '23%',
              width: '48%',
              transform: 'perspective(560px) rotateX(28deg) rotateZ(-13deg)',
            }}
            className={`${GLASS_ETCH} absolute px-2.5 py-1.5 bg-[rgba(8,14,28,0.78)] border-cyan-400/60 text-center`}
          >
            <div className="text-[8.4px] font-extrabold rr-gradient-text-soft leading-tight">
              {isHi ? 'सेव्ड ऑफ़लाइन गाइड: 12' : 'Saved Offline Guides: 12'}
            </div>
          </div>
          <div className="absolute bottom-2.5 inset-x-2.5 flex flex-wrap items-center justify-between gap-1.5">
            <span className={`${PILL} border-purple-400/55 text-purple-100`}>
              {isHi ? 'जीरो लॉगिन • जीरो अपलोड' : 'Zero Login • Zero Upload'}
            </span>
            <span className={`${PILL} border-emerald-400/55 text-emerald-100`}>
              {isHi ? 'बिना इंटरनेट के चले' : 'Works Without Internet'}
            </span>
          </div>
        </div>
      );

    /* ================================================================
       5. STYLISH FONTS & NICKNAMES (Bars, Shields, Phone Bio, Crystals)
       ================================================================ */
    case 'sf-1':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="sf-1-glass-bars">
          {[
            { txt: '𝐑𝐨𝐲𝐚𝐥 𝐑𝐚𝐣𝐚𝐰𝐚𝐭', top: '18%', cls: 'text-pink-100 drop-shadow-[0_0_8px_rgba(244,114,182,0.85)]' },
            { txt: '𝕽𝖔𝖞𝖆𝖑 𝕽𝖆𝖏𝖆𝖜𝖆𝖙', top: '36%', cls: 'text-cyan-100 drop-shadow-[0_0_8px_rgba(34,211,238,0.85)]' },
            { txt: '𝓡𝓸𝔂𝓪𝓵 𝓡𝓪𝓳𝓪𝔀𝓪𝓽', top: '53%', cls: 'text-purple-100 drop-shadow-[0_0_8px_rgba(192,132,252,0.85)]' },
            { txt: 'Ⓡⓞⓨⓐⓛ Ⓡⓐⓙⓐⓦⓐⓣ', top: '70%', cls: 'text-amber-100 drop-shadow-[0_0_8px_rgba(251,191,36,0.85)]' },
          ].map((row) => (
            <div
              key={row.txt}
              style={{
                left: '27%',
                top: row.top,
                width: '48%',
                transform: 'perspective(650px) rotateY(-12deg) rotateZ(-5.5deg) skewX(-5deg)',
              }}
              className={`absolute text-center text-[10px] font-bold tracking-wide ${row.cls}`}
            >
              {row.txt}
            </div>
          ))}
        </div>
      );

    case 'sf-2':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="sf-2-clan-shields">
          {[
            { txt: '亗 ROYAL 亗', left: '12%', top: '71%', tf: 'perspective(540px) rotateY(16deg) rotateZ(12deg)', c: 'border-amber-400/70 text-amber-100' },
            { txt: '么 APEX 么', left: '41%', top: '73%', tf: 'perspective(540px) rotateX(14deg)', c: 'border-orange-400/70 text-orange-100' },
            { txt: '★ TITAN ★', left: '69%', top: '71%', tf: 'perspective(540px) rotateY(-16deg) rotateZ(-10deg)', c: 'border-yellow-300/70 text-yellow-100' },
          ].map((s) => (
            <div
              key={s.txt}
              style={{ left: s.left, top: s.top, width: '19%', transform: s.tf }}
              className={`absolute px-1 py-[2px] rounded bg-black/84 border text-center text-[6.4px] font-bold shadow-lg ${s.c}`}
            >
              {s.txt}
            </div>
          ))}
        </div>
      );


    case 'sf-4':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="sf-4-copied-slab">
          <div
            style={{
              left: '31%',
              top: '21%',
              width: '38%',
              transform: 'perspective(540px) rotateX(34deg)',
            }}
            className="absolute text-center text-[8px] font-bold text-cyan-100 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            『RØYΛL』 • 𝕽𝖔𝖞𝖆𝖑 • 𝓡𝓸𝔂𝓪𝓵
          </div>
          <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-center gap-2">
            <span className={`${PILL} border-emerald-400/65 text-emerald-100 text-[8.5px] px-2.5`}>
              ✓ {isHi ? 'कॉपी हो गया!' : 'Copied!'}
            </span>
            <span className={`${PILL} border-cyan-400/55 text-cyan-100`}>1-Tap Clipboard</span>
          </div>
        </div>
      );

    case 'sf-5': {
      const crystals = [
        { glyph: '𝕽𝖔𝖞𝖆𝖑', left: '16.5%', top: '31.5%', color: 'text-purple-100 drop-shadow-[0_0_6px_rgba(192,132,252,0.95)]' },
        { glyph: '𝓡𝓸𝔂𝓪𝓵', left: '28.5%', top: '36.5%', color: 'text-emerald-100 drop-shadow-[0_0_6px_rgba(52,211,153,0.95)]' },
        { glyph: '『RØYΛL』', left: '40.8%', top: '42.5%', color: 'text-amber-100 drop-shadow-[0_0_6px_rgba(251,191,36,0.95)]' },
        { glyph: 'Ｒｏｙａｌ', left: '53.2%', top: '48.5%', color: 'text-blue-100 drop-shadow-[0_0_6px_rgba(96,165,250,0.95)]' },
        { glyph: '★ Rᴏʏᴀʟ ★', left: '66.2%', top: '54.5%', color: 'text-cyan-100 drop-shadow-[0_0_6px_rgba(34,211,238,0.95)]' },
      ];
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="sf-5-crystal-tags">
          {crystals.map((c) => (
            <div
              key={c.glyph}
              style={{
                left: c.left,
                top: c.top,
                width: '18%',
                transform: 'perspective(620px) rotateX(18deg) rotateZ(-58deg)',
                transformOrigin: 'center center',
              }}
              className={`absolute text-center text-[7.8px] font-black tracking-wide whitespace-nowrap ${c.color}`}
            >
              {c.glyph}
            </div>
          ))}
        </div>
      );
    }

    /* ================================================================
       6. BILLBOOK: GST & UDHAAR KHATA (Etched slab, ledger & curved receipt)
       ================================================================ */
    case 'bb-1':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="bb-1-gst-slab">
          <div
            style={{
              left: '26%',
              top: '23%',
              width: '41%',
              transform: 'perspective(620px) rotateX(40deg) rotateY(-12deg) rotateZ(29deg) skewX(-22deg)',
            }}
            className="absolute px-1.5 py-1 rounded bg-[rgba(3,22,16,0.68)] border border-emerald-400/55 text-left font-mono"
          >
            <div className="flex justify-between text-[5.4px] font-bold text-emerald-300 border-b border-emerald-400/35 pb-[1px]">
              <span>SHARMA TRADERS</span>
              <span>#408</span>
            </div>
            <div className="mt-0.5 flex justify-between text-[5.2px] text-white">
              <span>2x Rice Bag 25kg</span>
              <span>₹2,000</span>
            </div>
            <div className="flex justify-between text-[5px] text-emerald-200">
              <span>CGST 9% + SGST 9%</span>
              <span>₹360</span>
            </div>
            <div className="mt-0.5 pt-[1px] border-t border-amber-400/40 flex justify-between text-[5.8px] font-extrabold text-amber-200">
              <span>TOTAL</span>
              <span>₹2,360</span>
            </div>
            <div className="mt-0.5 flex justify-between text-[4.6px] font-bold">
              <span className="text-emerald-300">+₹1,500 Jama</span>
              <span className="text-orange-300">-₹800 Baaki</span>
            </div>
          </div>
        </div>
      );


    case 'bb-3':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="bb-3-whatsapp-slab">
          <div
            style={{
              left: '37%',
              top: '31%',
              width: '34%',
              transform: 'perspective(620px) rotateX(10deg) rotateY(-12deg) rotateZ(-14.5deg) skewX(3deg)',
            }}
            className="absolute px-2 py-1.5 rounded bg-[rgba(4,24,14,0.72)] border border-emerald-400/55 text-left font-mono"
          >
            <div className="text-[6px] font-extrabold text-emerald-300 border-b border-emerald-400/35 pb-0.5">
              {isHi ? 'WhatsApp पेमेंट रिमाइंडर' : 'WHATSAPP REMINDER'}
            </div>
            <div className="mt-0.5 text-[5.8px] font-bold text-white">
              Bill #408 • Sharma Traders
            </div>
            <div className="mt-0.5 flex justify-between text-[5.4px] font-bold">
              <span className="text-emerald-300">+₹1,500 Jama</span>
              <span className="text-amber-300">-₹800 Baaki</span>
            </div>
            <div className="mt-0.5 text-[5.1px] text-emerald-100/90">
              UPI Pay Link • 1-Tap Send
            </div>
          </div>
        </div>
      );


    case 'bb-5':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="bb-5-json-backup">
          <div
            style={{
              left: '44%',
              top: '36%',
              width: '13%',
              transform: 'perspective(540px) rotateY(10deg)',
            }}
            className="absolute text-center px-1 py-1 rounded bg-black/78 border border-purple-400/65 font-mono"
          >
            <div className="text-[5.2px] font-extrabold text-purple-200 leading-tight">JSON</div>
            <div className="text-[4.6px] font-bold text-emerald-200 leading-tight">142 Bills</div>
            <div className="text-[4.2px] text-white/90">18.4 KB</div>
          </div>
          <div className="absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
            <span className={`${PILL} border-emerald-400/55 text-emerald-100`}>
              +₹1,500 Jama / -₹800 Baaki
            </span>
            <span className={`${PILL} border-purple-400/55 text-purple-100`}>1-Tap Restore</span>
          </div>
        </div>
      );

    /* ================================================================
       7. ROYAL LUDO: APEX EDITION
       ================================================================ */
    case 'ld-1':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="ld-1-ludo-bases">
          {[
            { txt: 'HOME • GREEN', left: '40%', top: '24%', c: 'text-emerald-100' },
            { txt: 'HOME • YELLOW', left: '66%', top: '38%', c: 'text-amber-100' },
            { txt: 'HOME • RED', left: '16%', top: '48%', c: 'text-rose-100' },
            { txt: 'HOME • BLUE', left: '42%', top: '63%', c: 'text-sky-100' },
          ].map((b) => (
            <div
              key={b.txt}
              style={{
                left: b.left,
                top: b.top,
                transform: 'perspective(620px) rotateX(48deg) rotateZ(-28deg)',
              }}
              className={`absolute px-1 py-[1px] rounded bg-black/52 text-[5.2px] font-mono font-extrabold ${b.c}`}
            >
              {b.txt}
            </div>
          ))}
        </div>
      );
    case 'ld-2':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-amber-400/55 text-amber-100`}>Crystal Pawns • 4 Sets</span>
          <span className={`${PILL} border-sky-400/55 text-sky-100`}>Ruby • Emerald • Gold</span>
        </div>
      );
    case 'ld-3':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-sky-400/55 text-sky-100`}>Physics 3D Die</span>
          <span className={`${PILL} border-amber-400/55 text-amber-100`}>Roll 6 • Bonus Turn!</span>
        </div>
      );
    case 'ld-4':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-amber-400/60 text-amber-100`}>Apex Crown Trophy</span>
          <span className={`${PILL} border-purple-400/55 text-purple-100`}>Match Winner</span>
        </div>
      );
    case 'ld-5':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-purple-400/55 text-purple-100`}>2–4 Players Local</span>
          <span className={`${PILL} border-emerald-400/55 text-emerald-100`}>Zero Ads • 60 FPS</span>
        </div>
      );

    /* ================================================================
       8. ASTROVANI: DESI TAROT & KUNDLI AI
       ================================================================ */
    case 'av-1':
      return (
        <div className="pointer-events-none absolute bottom-2 inset-x-2.5 flex flex-wrap items-center justify-between gap-1">
          {['Lagna • मेष', 'Guru • IX', 'Shani • X', 'Surya • I'].map((lbl) => (
            <span key={lbl} className={`${PILL} border-amber-400/55 text-amber-100`}>
              {lbl}
            </span>
          ))}
        </div>
      );
    case 'av-2':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="av-2-tarot-tags">
          {[
            { t: 'SUN', s: isHi ? 'ऊर्जा • विजय' : 'Energy • Clarity', left: '16%', top: '76%', tf: 'perspective(540px) rotateZ(-22deg)' },
            { t: 'STAR', s: isHi ? 'आशा • दिशा' : 'Hope • Guidance', left: '38%', top: '57%', tf: 'perspective(540px) rotateZ(12deg)' },
            { t: 'MOON', s: isHi ? 'अंतर्ज्ञान' : 'Intuition • Calm', left: '61%', top: '76%', tf: 'perspective(540px) rotateZ(20deg)' },
          ].map((card) => (
            <div
              key={card.t}
              style={{ left: card.left, top: card.top, width: '21%', transform: card.tf }}
              className={`${GLASS_ETCH} absolute px-1 py-0.5 bg-black/84 border-amber-400/60 text-center`}
            >
              <div className="text-[5.5px] font-extrabold text-amber-200 leading-tight">{card.t} • {card.s}</div>
            </div>
          ))}
        </div>
      );
    case 'av-3':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-sky-400/55 text-sky-100`}>9 Graha Armillary</span>
          <span className={`${PILL} border-amber-400/55 text-amber-100`}>Vedic Ephemeris</span>
        </div>
      );
    case 'av-4':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="av-4-dossier-lines">
          {/* Printed directly inside the blank dark horizontal lines below the golden compass */}
          <div
            style={{
              left: '35%',
              top: '50%',
              width: '28%',
              transform: 'perspective(620px) rotateX(22deg) rotateY(-10deg) rotateZ(26deg) skewX(-12deg)',
            }}
            className="absolute text-left font-mono text-amber-100 px-1"
          >
            <div className="text-[5.8px] font-bold border-b border-amber-400/35 pb-[1px]">
              {isHi ? 'लग्न: मेष • राशि: सिंह' : 'Lagna: Aries • Moon: Leo'}
            </div>
            <div className="text-[5.3px] text-amber-200/95 border-b border-amber-400/30 py-[1px]">
              {isHi ? 'महादशा: गुरु (2026–42)' : 'Dasha: Jupiter (2026–42)'}
            </div>
            <div className="text-[5.1px] text-purple-200 pt-[1px]">
              {isHi ? 'शुभ अंक: 3 • रंग: सुनहरा' : 'Lucky: 3 • Gold • EN/HI'}
            </div>
          </div>
        </div>
      );
    case 'av-5':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-emerald-400/55 text-emerald-100`}>Local Birth Chart</span>
          <span className={`${PILL} border-sky-400/55 text-sky-100`}>0 KB Uploaded</span>
        </div>
      );

    /* ================================================================
       9. RR QUICKTOOLS HUB (6 Hex Pods + JSON Slates)
       ================================================================ */
    case 'qt-1': {
      const pods = [
        { label: 'QR Studio', left: '16.5%', top: '34%', c: 'border-cyan-400/65 text-cyan-100' },
        { label: 'JSON Lint', left: '41.5%', top: '34%', c: 'border-purple-400/65 text-purple-100' },
        { label: 'Unit Conv.', left: '66.5%', top: '34%', c: 'border-amber-400/65 text-amber-100' },
        { label: 'EMI Calc', left: '16.5%', top: '65%', c: 'border-emerald-400/65 text-emerald-100' },
        { label: 'Color Hex', left: '41.5%', top: '65%', c: 'border-purple-400/65 text-purple-100' },
        { label: 'Base64', left: '66.5%', top: '65%', c: 'border-sky-400/65 text-sky-100' },
      ];
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="qt-1-hex-pods">
          {pods.map((p) => (
            <div
              key={p.label}
              style={{ left: p.left, top: p.top, width: '16.5%', transform: 'perspective(540px) rotateX(22deg)' }}
              className={`absolute px-1 py-[2px] rounded bg-black/82 border text-center text-[5.8px] font-mono font-extrabold shadow-lg ${p.c}`}
            >
              {p.label}
            </div>
          ))}
        </div>
      );
    }
    case 'qt-2':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-purple-400/55 text-purple-100`}>UPI • Wi-Fi • Link QR</span>
          <span className={`${PILL} border-sky-400/55 text-sky-100`}>PNG / SVG</span>
        </div>
      );
    case 'qt-3':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-orange-400/55 text-orange-100`}>10 km = 6.21 mi</span>
          <span className={`${PILL} border-amber-400/55 text-amber-100`}>EMI: ₹4,249 / mo</span>
        </div>
      );
    case 'qt-4':
      return (
        <div className="pointer-events-none absolute inset-0" data-testid="qt-4-json-slates">
          {/* Printed directly inside the green front beveled glass code slate */}
          <div
            style={{
              left: '51%',
              top: '34%',
              width: '31%',
              transform: 'perspective(620px) rotateX(12deg) rotateY(-12deg) rotateZ(-21deg) skewX(6deg)',
            }}
            className="absolute px-1.5 py-1 rounded bg-[rgba(3,20,16,0.72)] border border-emerald-400/55 font-mono text-[5.2px] leading-snug text-emerald-100 text-left"
          >
            <div className="text-emerald-300 font-bold">{'{'}</div>
            <div className="pl-1">&quot;app&quot;: &quot;QuickTools&quot;,</div>
            <div className="pl-1">&quot;valid&quot;: true,</div>
            <div className="pl-1">&quot;offline&quot;: 100%</div>
            <div className="text-emerald-300 font-bold">{'}'}</div>
          </div>
          <span className={`${PILL} absolute bottom-2.5 left-2.5 border-purple-400/55 text-purple-100`}>
            Format • Minify
          </span>
        </div>
      );
    case 'qt-5':
      return (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex justify-between gap-1.5">
          <span className={`${PILL} border-sky-400/55 text-sky-100`}>&lt; 0.8s Cold Launch</span>
          <span className={`${PILL} border-emerald-400/55 text-emerald-100`}>100% Offline</span>
        </div>
      );

    default:
      return null;
  }
}

const INNER_BADGE =
  'absolute px-2 py-0.5 rounded-full bg-black/84 border text-[6.4px] font-mono font-extrabold whitespace-nowrap shadow-md';
