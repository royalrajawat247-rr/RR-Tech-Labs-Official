import { Check, Copy, Download, FileText, FolderLock, HardDrive, KeyRound, Lock, ShieldCheck, Smartphone, Unlock } from 'lucide-react';
import type { LanguageCode } from '../../data/i18n';

export interface MiniScreenProps {
  slideId: string;
  lang: LanguageCode;
  zoomed?: boolean;
}

function MiniTopBar({ label, badge, accent = 'text-sky-300 border-sky-400/35' }: { label: string; badge: string; accent?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 border-b border-white/10 bg-white/[0.03] shrink-0">
      <span className="text-[10px] font-semibold text-gray-200 truncate">{label}</span>
      <span className={`px-1.5 py-0.5 rounded-full text-[8.5px] font-mono font-bold border shrink-0 whitespace-nowrap ${accent}`}>
        {badge}
      </span>
    </div>
  );
}

/** 15 realistic animated mini app-UI screens for JobReady CV, PurePDF Scanner, and Royal Vault */
export function renderLiveScreensPartA({ slideId, lang, zoomed = false }: MiniScreenProps) {
  const isHi = lang === 'hi';
  const pad = zoomed ? 'p-3.5 text-xs gap-2.5' : 'p-2.5 text-[10px] gap-1.5';

  switch (slideId) {
    /* ───────────── 1. JOBREADY CV (5 SLIDES) ───────────── */
    case 'cv-1':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'JobReady CV • लाइव रिज्यूमे' : 'JobReady CV • Live Sheet'} badge="A4 DRAFT" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 grid grid-cols-12 ${pad} overflow-hidden`}>
            <div className="col-span-4 rounded-lg bg-gradient-to-b from-[#0f172a] to-[#0b0a14] border border-sky-400/30 p-2 flex flex-col items-center justify-between text-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] via-[#C084FC] to-[#34D399] p-[1.5px] rr-float-y">
                <div className="w-full h-full rounded-full bg-[#090b12] flex items-center justify-center font-display font-bold text-[11px] text-white">
                  AR
                </div>
              </div>
              <div className="mt-1">
                <div className="font-bold text-white leading-tight">Aarav Rathore</div>
                <div className="text-[8.5px] text-sky-300">Frontend Dev</div>
              </div>
              <div className="text-[8px] text-emerald-300 font-mono">Jaipur, IN</div>
            </div>
            <div className="col-span-8 rounded-lg bg-white text-slate-900 p-2 flex flex-col justify-between shadow-inner">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                  <span className="font-bold text-[10px] text-slate-900">Aarav Rathore</span>
                  <span className="text-[8px] font-semibold text-indigo-600">4 Yrs Exp</span>
                </div>
                <div className="mt-1 text-[8.5px] font-bold text-indigo-700">EXPERIENCE</div>
                <div className="text-[8px] text-slate-700 leading-snug">
                  • Lead UI Engineer • Shipped 6 offline PWAs
                </div>
                <div className="text-[8px] text-slate-700 leading-snug">
                  • Cut load time 42% using React &amp; Vite
                </div>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                <span className="text-[8px] font-semibold text-slate-600">React • TS • Tailwind</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[7.5px] font-bold">Saved</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cv-2':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'ATS कीवर्ड एनालाइज़र' : 'ATS Score Analyzer'} badge="LIVE SCAN" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[9px] text-gray-400">{isHi ? 'मैच स्कोर' : 'ATS Match Score'}</div>
                <div className="font-display font-black text-xl sm:text-2xl rr-gradient-text leading-none tabular-nums">96%</div>
              </div>
              <div className="text-right">
                <div className="text-[9px] text-emerald-300 font-bold">14 / 15 Matched</div>
                <div className="text-[8px] text-gray-400">Zero formatting issues</div>
              </div>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#34D399] rr-progress-loop" />
            </div>
            <div className="flex flex-wrap gap-1">
              {['React.js', 'TypeScript', 'REST API', 'Tailwind', 'Git', 'PWA'].map((kw, i) => (
                <span
                  key={kw}
                  className={`px-1.5 py-0.5 rounded text-[8.5px] font-semibold border ${
                    i % 2 === 0
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      : 'bg-sky-500/15 border-sky-400/40 text-sky-200'
                  }`}
                >
                  ✓ {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'cv-3':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? '3 लाइव टेम्पलेट लेआउट' : 'Live Template Switcher'} badge="3 LAYOUTS" accent="text-purple-300 border-purple-400/40" />
          <div className={`flex-1 grid grid-cols-3 ${pad}`}>
            {[
              { name: 'Classic', role: '1-Col', accent: 'border-sky-400/60 bg-sky-500/10', anim: 'rr-fade-cycle-a', lines: ['Name', 'Summary', 'Work'] },
              { name: 'Modern', role: '2-Col', accent: 'border-purple-400/70 bg-purple-500/15', anim: 'rr-fade-cycle-b', lines: ['Photo', 'Skills', 'Exp'] },
              { name: 'Exec', role: 'Minimal', accent: 'border-emerald-400/60 bg-emerald-500/10', anim: 'rr-fade-cycle-c', lines: ['Title', 'KPIs', 'Edu'] },
            ].map((tpl) => (
              <div key={tpl.name} className={`rounded-lg border p-1.5 flex flex-col justify-between ${tpl.accent} ${tpl.anim}`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[9px] text-white">{tpl.name}</span>
                  <span className="text-[7.5px] text-amber-200 font-mono">{tpl.role}</span>
                </div>
                <div className="space-y-0.5 text-[7.5px] text-gray-200">
                  {tpl.lines.map((l) => (
                    <div key={l} className="px-1 py-0.5 rounded bg-black/45 text-gray-100">{l}</div>
                  ))}
                </div>
                <span className="text-center text-[7.5px] font-bold text-emerald-300">Active</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'cv-4':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'A4 वेक्टर PDF प्रीव्यू' : 'A4 Vector PDF Export'} badge="210×297 mm" accent="text-amber-300 border-amber-400/40" />
          <div className={`flex-1 flex items-center justify-between gap-2.5 ${pad}`}>
            <div className="w-[46%] h-full rounded border border-white/25 bg-white text-slate-900 p-2 flex flex-col justify-between">
              <div>
                <div className="text-[8.5px] font-black text-indigo-700 border-b border-indigo-200 pb-0.5">AARAV RATHORE</div>
                <div className="mt-1 text-[7px] text-slate-700 leading-tight">Senior React Developer</div>
                <div className="mt-0.5 text-[7px] text-slate-600 leading-tight">• Built GST Billing App</div>
                <div className="text-[7px] text-slate-600 leading-tight">• 100% ATS Compliant</div>
              </div>
              <div className="text-[7px] font-mono text-emerald-700 font-bold">Page 1 of 1 • HD</div>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-2">
              <div className="flex items-center justify-between text-[9px]">
                <span className="text-gray-200 font-semibold">Aarav_CV.pdf</span>
                <span className="text-emerald-300 font-mono">142 KB</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-[#38BDF8] to-[#34D399] rr-progress-loop" />
              </div>
              <div className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#38BDF8]/80 to-[#34D399]/80 text-black font-bold py-1 text-[9px]">
                <Download className="w-2.5 h-2.5" />
                <span>{isHi ? 'A4 PDF डाउनलोड' : 'Export A4 PDF'}</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cv-5':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'ऑफ़लाइन CV ड्राफ्ट्स' : 'Saved CV Drafts'} badge="0 KB CLOUD" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            {[
              { name: 'Software_Dev_CV', time: '2m ago', tag: 'ATS 96%' },
              { name: 'Campus_Fresher_CV', time: 'Yesterday', tag: 'ATS 91%' },
            ].map((doc) => (
              <div key={doc.name} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5">
                <div className="min-w-0">
                  <div className="text-[9.5px] font-bold text-white truncate">{doc.name}</div>
                  <div className="text-[8px] text-gray-400">{doc.time} • {doc.tag}</div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200 text-[8px] font-semibold">Edit</span>
                  <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200 text-[8px] font-semibold inline-flex items-center gap-0.5">
                    <Copy className="w-2 h-2" /> Copy
                  </span>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-center gap-1 text-[8.5px] text-emerald-300 font-semibold">
              <HardDrive className="w-3 h-3" />
              <span>{isHi ? 'सिर्फ डिवाइस स्टोरेज में सुरक्षित' : 'Stored strictly on device'}</span>
            </div>
          </div>
        </div>
      );

    /* ───────────── 2. PUREPDF SCANNER (5 SLIDES) ───────────── */
    case 'pdf-1':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'ऑटो-क्रॉप कैमरा व्यू' : 'Camera Auto-Crop'} badge="✓ SNAPPED" accent="text-emerald-300 border-emerald-400/45" />
          <div className={`flex-1 flex items-center justify-center ${pad}`}>
            <div className="relative w-[84%] h-full rounded bg-[#f8fafc] text-slate-900 p-2 shadow-md overflow-hidden flex flex-col justify-between">
              <div>
                <div className="text-[8.5px] font-black text-slate-900">TAX INVOICE #204</div>
                <div className="text-[7.5px] text-slate-700">Sharma Hardware Store</div>
              </div>
              <div className="border-t border-slate-300 pt-0.5 space-y-0.5">
                <div className="flex justify-between text-[7.5px]">
                  <span>LED Bulb ×4</span><span className="font-bold">₹480</span>
                </div>
                <div className="flex justify-between text-[7.5px]">
                  <span>Switch Box ×2</span><span className="font-bold">₹360</span>
                </div>
              </div>
              <div className="border-t border-slate-900 pt-0.5 flex justify-between text-[8px] font-black">
                <span>TOTAL</span><span>₹840</span>
              </div>
              {/* Animated snapping crop corners */}
              <div className="absolute inset-0 pointer-events-none rr-crop-snap">
                <span className="absolute top-0.5 left-0.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FB923C]" />
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#FB923C]" />
                <span className="absolute bottom-0.5 left-0.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#34D399]" />
                <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#34D399]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'pdf-2':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'लेज़र B&W एन्हांसमेंट' : 'Laser B&W Sweep'} badge="CLEAR TEXT" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 relative flex items-center justify-center ${pad}`}>
            <div className="relative w-[84%] h-full rounded-lg bg-white text-black p-2 overflow-hidden border border-sky-400/50">
              <div className="text-[8.5px] font-black">BANK STATEMENT • MAR</div>
              <div className="text-[7.5px] text-slate-800 mt-0.5">A/C: XXXX 4821 • IFSC SBIN00041</div>
              <div className="text-[7.5px] text-slate-800 mt-0.5">Opening Balance: ₹24,500.00</div>
              <div className="text-[7.5px] text-slate-900 font-bold mt-0.5">Closing Balance: ₹31,240.00</div>
              <div className="text-[7px] text-emerald-700 font-bold mt-1">B&amp;W Crisp • Shadow Removed</div>
              {/* Laser sweep line */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#34D399] shadow-[0_0_12px_rgba(56,189,248,0.95)] rr-scan-sweep"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      );

    case 'pdf-3':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'मल्टी-पेज मर्ज क्यू' : 'Multi-Page Merge Queue'} badge="3 PAGES" accent="text-purple-300 border-purple-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            {[
              { p: 'Page 1', title: 'Aadhaar_Front.jpg', size: '210 KB', cls: 'rr-fade-cycle-a' },
              { p: 'Page 2', title: 'Aadhaar_Back.jpg', size: '198 KB', cls: 'rr-fade-cycle-b' },
              { p: 'Page 3', title: 'PAN_Card.jpg', size: '212 KB', cls: 'rr-fade-cycle-c' },
            ].map((row) => (
              <div key={row.p} className={`flex items-center justify-between px-2 py-1 rounded-md border border-white/15 bg-white/[0.04] ${row.cls}`}>
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="px-1 py-0.5 rounded bg-purple-500/25 text-purple-200 font-mono text-[8px] font-bold">{row.p}</span>
                  <span className="text-[9px] text-white truncate">{row.title}</span>
                </div>
                <span className="text-[8px] font-mono text-gray-300 shrink-0">{row.size}</span>
              </div>
            ))}
            <div className="text-center text-[8.5px] font-bold text-emerald-300">Merged_KYC.pdf • Ready to Save</div>
          </div>
        </div>
      );

    case 'pdf-4':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'स्मार्ट PDF कम्प्रेशन' : 'PDF Compress Slider'} badge="-87% SIZE" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="grid grid-cols-3 items-center text-center gap-1">
              <div className="rounded-lg bg-rose-500/15 border border-rose-400/35 p-1.5">
                <div className="text-[8px] text-rose-200">Before</div>
                <div className="font-mono font-bold text-xs text-white">4.8 MB</div>
              </div>
              <div className="font-bold text-amber-300 text-xs">→</div>
              <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/45 p-1.5 rr-pulse-soft">
                <div className="text-[8px] text-emerald-200">After</div>
                <div className="font-mono font-bold text-xs text-emerald-200">620 KB</div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[8px] text-gray-300 mb-1">
                <span>Compression Level</span><span className="font-mono text-sky-300">Sharp Text</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-[#FB923C] via-[#C084FC] to-[#34D399] rr-progress-loop" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'pdf-5':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'लोकल 4-अंक पिन लॉक' : 'Local 4-Digit PIN Lock'} badge="ZERO UPLOAD" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex items-center justify-between gap-2 ${pad}`}>
            <div className="flex flex-col items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-500/10 p-2 w-[45%] h-full">
              <Lock className="w-5 h-5 text-emerald-300 rr-float-y" />
              <div className="mt-1 text-[9px] font-bold text-white">KYC_Locked.pdf</div>
              <div className="text-[7.5px] text-emerald-200">AES On-Device</div>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5">
              <div className="flex gap-1.5">
                {['4', '8', '2', '•'].map((d, i) => (
                  <span key={i} className="w-6 h-6 rounded-md border border-sky-400/50 bg-black flex items-center justify-center font-mono font-bold text-xs text-sky-200">
                    {d}
                  </span>
                ))}
              </div>
              <span className="text-[8px] text-gray-300">Protected locally</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 text-[8px] font-bold">
                Seal PDF
              </span>
            </div>
          </div>
        </div>
      );

    /* ───────────── 3. ROYAL VAULT (5 SLIDES) ───────────── */
    case 'rv-1':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'साइंटिफिक कैलकुलेटर' : 'Scientific Calculator'} badge="DISGUISED" accent="text-amber-300 border-amber-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${zoomed ? 'p-3.5 gap-2' : 'p-2 gap-1'}`}>
            <div className="rounded-lg bg-black border border-white/15 px-2 py-0.5 text-right shrink-0">
              <div className="text-[7.5px] text-gray-400 font-mono leading-tight">128 × 12 + √144</div>
              <div className="font-mono font-bold text-xs text-amber-200 tabular-nums leading-tight">
                1,548<span className="rr-caret-blink text-sky-300">|</span>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-1 font-mono text-[8.5px] font-bold text-center flex-1 items-center">
              {['7', '8', '9', '÷', '√', '4', '5', '6', '×', 'x²', '1', '2', '3', '−', '='].map((k) => (
                <span
                  key={k}
                  className={`py-0.5 rounded ${
                    k === '='
                      ? 'bg-gradient-to-r from-[#FB923C] to-[#C084FC] text-black'
                      : 'bg-white/[0.08] text-gray-100'
                  }`}
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'rv-2':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'सीक्रेट पिन अनलॉक' : 'Secret PIN Unlock'} badge="VAULT DOOR" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 relative overflow-hidden rounded-b-lg ${pad} flex items-center justify-center`}>
            <div className="text-center z-0">
              <Unlock className="w-6 h-6 text-emerald-300 mx-auto" />
              <div className="text-[10px] font-bold text-emerald-200 mt-0.5">Vault Unlocked</div>
              <div className="text-[8px] text-gray-300">24 Photos • 8 Notes</div>
            </div>
            {/* Animated vault steel doors sliding open */}
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#111827] to-[#1e1b4b] border-r border-sky-400/40 flex items-center justify-end pr-1 rr-door-open-l">
              <span className="text-[8px] font-mono font-bold text-amber-300">PIN</span>
            </div>
            <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#111827] to-[#1e1b4b] border-l border-purple-400/40 flex items-center justify-start pl-1 rr-door-open-r">
              <span className="text-[8px] font-mono font-bold text-sky-300">7429</span>
            </div>
          </div>
        </div>
      );

    case 'rv-3':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'प्राइवेट फ़ोटो ग्रिड' : 'Private Photo Grid'} badge="HIDDEN" accent="text-purple-300 border-purple-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="grid grid-cols-3 gap-1.5 flex-1">
              {[
                { label: 'ID Scan', tone: 'from-sky-900/70 to-indigo-900/70' },
                { label: 'Family', tone: 'from-purple-900/70 to-pink-900/70' },
                { label: 'Bills', tone: 'from-emerald-900/70 to-teal-900/70' },
              ].map((item) => (
                <div key={item.label} className={`rounded-lg bg-gradient-to-br ${item.tone} border border-white/15 flex flex-col items-center justify-center p-1`}>
                  <FolderLock className="w-4 h-4 text-amber-300" />
                  <span className="text-[8px] font-bold text-white mt-0.5">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between px-2 py-1 rounded-md bg-white/[0.05] border border-white/10">
              <span className="text-[8.5px] text-gray-200">Instant Hide Toggle</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 text-[8px] font-bold">ON</span>
            </div>
          </div>
        </div>
      );

    case 'rv-4':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'एन्क्रिप्टेड नोट्स और पासवर्ड' : 'Encrypted Notes & Passwords'} badge="AES-256" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            {[
              { label: 'Bank App PIN', val: '•••• ••••', reveal: '4920 81' },
              { label: 'Wi-Fi Key', val: '••••••••••', reveal: 'RR#2026' },
            ].map((row, idx) => (
              <div key={row.label} className="flex items-center justify-between px-2 py-1.5 rounded-lg border border-white/10 bg-white/[0.04]">
                <div>
                  <div className="text-[8.5px] font-bold text-white">{row.label}</div>
                  <div className="font-mono text-[8.5px] text-sky-300">{idx === 0 ? row.val : row.reveal}</div>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200 text-[8px] font-semibold inline-flex items-center gap-0.5">
                  <KeyRound className="w-2.5 h-2.5" /> {idx === 0 ? 'Reveal' : 'Hide'}
                </span>
              </div>
            ))}
            <div className="text-[8px] text-center text-emerald-300">1-Tap Masked Reveal • Local Only</div>
          </div>
        </div>
      );

    case 'rv-5':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'ऑटो-लॉक काउंटडाउन शील्ड' : 'Auto-Lock Countdown Shield'} badge="0.1s LOCK" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 flex items-center justify-between gap-2.5 ${pad}`}>
            <div className="w-14 h-14 rounded-full border-2 border-sky-400/70 bg-sky-500/10 flex flex-col items-center justify-center shrink-0 rr-pulse-soft">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span className="font-mono font-bold text-[10px] text-white tabular-nums">03s</span>
            </div>
            <div className="flex-1 space-y-1">
              <div className="font-bold text-[10px] text-white">{isHi ? 'टैब बदलते ही लॉक' : 'Locks on Tab Switch'}</div>
              <div className="text-[8.5px] text-gray-300 leading-snug">
                {isHi ? 'स्क्रीन छोड़ते ही तुरंत कैलकुलेटर मोड सक्रिय।' : 'Instantly drops back to calculator disguise.'}
              </div>
              <div className="inline-flex items-center gap-1 text-[8px] text-emerald-300 font-semibold">
                <Check className="w-2.5 h-2.5" /> Zero cloud trace
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex items-center justify-center h-full text-xs text-gray-400">
          <FileText className="w-4 h-4 mr-1" /> <Smartphone className="w-4 h-4" />
        </div>
      );
  }
}
