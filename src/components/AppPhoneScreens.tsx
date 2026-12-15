import { useState } from 'react';
import {
  Camera,
  Check,
  Disc3,
  EyeOff,
  FileCheck2,
  FileText,
  FolderLock,
  Globe,
  HardDrive,
  Headphones,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Lock,
  Music2,
  Pause,
  PenTool,
  Play,
  Plus,
  ScanLine,
  Share2,
  Shield,
  ShieldCheck,
  Sliders,
  Sparkles,
  Timer,
  Wand2,
  Wifi,
  Battery,
} from 'lucide-react';
import type { AppScreenId } from '../data/appSlides';
import type { LanguageCode } from '../data/i18n';

interface AppPhoneScreensProps {
  screenId: AppScreenId;
  lang: LanguageCode;
}

const ACCENT_FRAME_GLOW: Record<string, string> = {
  cv: 'radial-gradient(circle at 50% 45%, rgba(79,70,229,0.28), rgba(16,185,129,0.12) 48%, transparent 74%)',
  pdf: 'radial-gradient(circle at 50% 45%, rgba(14,165,233,0.28), rgba(99,102,241,0.12) 48%, transparent 74%)',
  vault: 'radial-gradient(circle at 50% 45%, rgba(245,158,11,0.25), rgba(168,85,247,0.18) 48%, transparent 74%)',
  musi: 'radial-gradient(circle at 50% 45%, rgba(168,85,247,0.34), rgba(245,158,11,0.18) 48%, transparent 74%)',
};

function getAppGroup(screenId: AppScreenId): 'cv' | 'pdf' | 'vault' | 'musi' {
  if (screenId.startsWith('cv-')) return 'cv';
  if (screenId.startsWith('pdf-')) return 'pdf';
  if (screenId.startsWith('musi-')) return 'musi';
  return 'vault';
}

export function AppPhoneFrame({ screenId, lang }: AppPhoneScreensProps) {
  const group = getAppGroup(screenId);

  return (
    <div className="relative w-full h-full flex items-center justify-center px-10 py-2">
      {/* Subtle App-Toned Studio Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: ACCENT_FRAME_GLOW[group] }}
      />

      {/* Sleek Dark Anodized Titanium Smartphone Chassis */}
      <div
        data-testid={`phone-screen-${screenId}`}
        className="relative w-[206px] sm:w-[216px] h-[246px] rounded-[24px] p-[5px] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] border border-white/20 flex flex-col"
      >
        {/* Dynamic Titanium Edge Specular Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/15"
        />

        {/* Inner AMOLED Display Viewport */}
        <div className="relative flex-1 rounded-[19px] bg-[#090b12] text-slate-100 overflow-hidden flex flex-col border border-black">
          {/* Android / Flagship Status Bar + Dynamic Camera Island */}
          <div className="shrink-0 h-5 px-3 flex items-center justify-between text-[8.5px] font-mono text-slate-300/90 bg-black/40">
            <span className="tabular-nums font-semibold">9:41</span>
            <span className="w-10 h-2 rounded-full bg-black border border-slate-800" />
            <span className="inline-flex items-center gap-1">
              <Wifi className="w-2.5 h-2.5 text-slate-300" aria-hidden="true" />
              <Battery className="w-2.5 h-2.5 text-emerald-400" aria-hidden="true" />
            </span>
          </div>

          {/* Active Live App Screen Canvas */}
          <div className="flex-1 overflow-hidden p-2 flex flex-col">
            <ScreenContent screenId={screenId} lang={lang} />
          </div>

          {/* Sleek Home Gesture Indicator */}
          <div className="shrink-0 h-3 flex items-center justify-center bg-black/30">
            <span className="w-14 h-[2.5px] rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ScreenContent({ screenId, lang }: AppPhoneScreensProps) {
  const [selectedTpl, setSelectedTpl] = useState(0);
  const [selectedRole, setSelectedRole] = useState<'IT' | 'Banking' | 'Sales'>('IT');
  const [cvHindi, setCvHindi] = useState(lang === 'hi');
  const [pdfFilter, setPdfFilter] = useState<'Magic' | 'Shadow' | 'B&W'>('Magic');
  const [calcDisplay, setCalcDisplay] = useState('18,450');
  const [panicLock, setPanicLock] = useState(true);
  const [vaultTheme, setVaultTheme] = useState<'amoled' | 'emerald'>('amoled');
  const [vaultLang, setVaultLang] = useState<'en' | 'hi'>(lang);
  const [vinylSpin, setVinylSpin] = useState(true);
  const [bassLevel, setBassLevel] = useState<100 | 150 | 200>(200);
  const [djPreset, setDjPreset] = useState<'Club Arena' | '8D Spatial' | 'Deep Sub-Bass' | 'Lo-Fi Warm'>('Club Arena');
  const [tempo, setTempo] = useState<'0.5x' | '1.0x' | '1.5x' | '2.0x'>('1.0x');
  const [musiTheme, setMusiTheme] = useState<'cosmic' | 'light'>('cosmic');
  const [musiLang, setMusiLang] = useState<'en' | 'hi'>(lang);

  const stopProp = (e: React.MouseEvent) => e.stopPropagation();

  switch (screenId) {
    /* ==================== JOBREADY CV MAKER (10 SCREENS) ==================== */
    case 'cv-home':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[8px] font-semibold text-indigo-300">JobReady CV</div>
                <div className="text-[10.5px] font-bold text-white leading-tight">
                  Create New Resume
                </div>
              </div>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[7.5px] font-semibold border border-emerald-400/30">
                100% Offline
              </span>
            </div>

            <div className="mt-2 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-700 p-2 border border-white/15">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-bold text-white">New ATS CV</span>
                <Plus className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              </div>
              <div className="text-[8px] text-indigo-100 mt-0.5">
                Zero watermark · 1-Tap A4 PDF
              </div>
            </div>

            <div className="mt-2 text-[8px] text-slate-400 font-semibold">Recent Drafts</div>
            <div className="mt-1 space-y-1">
              {[
                { name: 'R. Rajawat — Lead Dev', score: '98%' },
                { name: 'Banking Officer CV', score: '95%' },
              ].map((d) => (
                <div
                  key={d.name}
                  className="flex items-center justify-between rounded-md bg-white/5 border border-white/10 px-2 py-1"
                >
                  <span className="text-[8.5px] text-slate-100 truncate">{d.name}</span>
                  <span className="text-[8px] font-mono text-emerald-300 tabular-nums">
                    {d.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 pt-1 border-t border-white/10 text-[7.5px] text-slate-400 text-center">
            <span className="text-indigo-300 font-semibold">Home</span>
            <span>Templates</span>
            <span>ATS Check</span>
          </div>
        </div>
      );

    case 'cv-preview':
      return (
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[8.5px] font-semibold text-slate-200">Executive A4 Sheet</span>
            <span className="text-[7.5px] font-mono text-emerald-300">Zero Watermark</span>
          </div>
          {/* Miniature Crisp White A4 Formatted Resume Sheet */}
          <div className="flex-1 rounded-md bg-white text-slate-900 p-2 shadow-inner flex flex-col justify-between border border-slate-300">
            <div>
              <div className="border-b border-indigo-600 pb-1 flex items-center justify-between">
                <div>
                  <div className="text-[9.5px] font-extrabold tracking-tight text-slate-900">
                    ARJUN VERMA
                  </div>
                  <div className="text-[7px] font-semibold text-indigo-700">
                    Senior Software Engineer
                  </div>
                </div>
                <div className="text-right text-[6.5px] text-slate-500 font-mono">
                  India · Offline CV
                </div>
              </div>
              <div className="mt-1.5">
                <div className="text-[7px] font-bold uppercase text-indigo-700">Experience</div>
                <div className="text-[7px] font-semibold text-slate-800 mt-0.5">
                  Lead Systems Architect (2023–2026)
                </div>
                <div className="text-[6.5px] text-slate-600 leading-tight mt-0.5">
                  • Engineered AES-256 mobile storage saving 42% latency.
                </div>
                <div className="text-[6.5px] text-slate-600 leading-tight">
                  • Scaled offline PDF engine to 98% ATS parse score.
                </div>
              </div>
              <div className="mt-1.5">
                <div className="text-[7px] font-bold uppercase text-indigo-700">Core Skills</div>
                <div className="text-[6.5px] text-slate-700 mt-0.5">
                  TypeScript · React · WebGL · Three.js · Kotlin
                </div>
              </div>
            </div>
            <div className="text-[6px] text-slate-400 border-t border-slate-200 pt-1 flex justify-between">
              <span>Clean Vector Typography</span>
              <span className="font-semibold text-emerald-700">ATS Ready</span>
            </div>
          </div>
        </div>
      );

    case 'cv-templates': {
      const tpls = [
        { name: 'Executive', accent: 'bg-indigo-500' },
        { name: 'Tech Slate', accent: 'bg-sky-500' },
        { name: 'Oxford Minimal', accent: 'bg-emerald-500' },
        { name: 'Gold Prime', accent: 'bg-amber-500' },
      ];
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white">16+ Pro Templates</span>
            <span className="text-[7.5px] text-indigo-300 font-mono">4 / 16 shown</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-1 flex-1">
            {tpls.map((tpl, idx) => (
              <button
                key={tpl.name}
                type="button"
                onClick={() => setSelectedTpl(idx)}
                className={`rounded-md p-1.5 border text-left flex flex-col justify-between cursor-pointer transition-colors ${
                  selectedTpl === idx
                    ? 'bg-indigo-500/20 border-indigo-400'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                <div className="w-full h-7 rounded-xs bg-white/95 p-1 flex flex-col gap-0.5">
                  <div className={`h-1 w-8 rounded-xs ${tpl.accent}`} />
                  <div className="h-0.5 w-full bg-slate-300" />
                  <div className="h-0.5 w-4/5 bg-slate-200" />
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-[7.5px] font-semibold text-white truncate">
                    {tpl.name}
                  </span>
                  {selectedTpl === idx && (
                    <Check className="w-2.5 h-2.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  )}
                </div>
              </button>
            ))}
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">
            Selected: <strong className="text-white">{tpls[selectedTpl].name}</strong>
          </div>
        </div>
      );
    }

    case 'cv-ats':
      return (
        <div className="flex-1 flex flex-col items-center justify-between py-0.5">
          <div className="w-full flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">ATS Score Checker</span>
            <span className="text-emerald-300 font-semibold">Passed</span>
          </div>

          {/* Circular 98% ATS Gauge */}
          <div className="relative w-20 h-20 flex items-center justify-center my-0.5">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.12)" strokeWidth="7" fill="none" />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#10b981"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="201"
                strokeDashoffset="5"
                fill="none"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-extrabold text-white tabular-nums leading-none">
                98%
              </span>
              <span className="text-[7px] text-emerald-300 font-semibold mt-0.5">ATS Match</span>
            </div>
          </div>

          <div className="w-full space-y-1">
            {[
              { label: 'Keywords & Action Verbs', val: '100%' },
              { label: 'Single-Column Parse Order', val: '96%' },
            ].map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between rounded bg-white/5 px-2 py-0.5 text-[7.5px]"
              >
                <span className="text-slate-300 truncate">{m.label}</span>
                <span className="font-mono text-emerald-300 font-bold tabular-nums">{m.val}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'cv-autofill': {
      const roleData: Record<'IT' | 'Banking' | 'Sales', { title: string; skill: string }> = {
        IT: { title: 'Full-Stack Developer', skill: 'React · TypeScript · REST APIs' },
        Banking: { title: 'Branch Credit Analyst', skill: 'KYC · Risk Audit · Financial Ops' },
        Sales: { title: 'Enterprise Account Lead', skill: 'B2B Pipeline · CRM · Quota 138%' },
      };
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div>
            <div className="text-[9px] font-bold text-white">1-Click Role Auto-Fill</div>
            <div className="mt-1.5 grid grid-cols-3 gap-1">
              {(['IT', 'Banking', 'Sales'] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`py-1 rounded text-[8px] font-semibold border cursor-pointer ${
                    selectedRole === role
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-lg bg-white/5 border border-white/10 p-2 space-y-1">
              <div className="text-[7.5px] text-amber-300 font-semibold">Auto-Filled Summary</div>
              <div className="text-[9px] font-bold text-white">
                {roleData[selectedRole].title}
              </div>
              <div className="text-[7.5px] text-slate-300 leading-snug">
                Skills: {roleData[selectedRole].skill}
              </div>
            </div>
          </div>
          <div className="rounded-md bg-indigo-600 py-1 text-center text-[8px] font-semibold text-white">
            Apply {selectedRole} Bullets
          </div>
        </div>
      );
    }

    case 'cv-cover':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white">Cover Letter Studio</span>
            <span className="text-[7.5px] text-indigo-300">Matched Font</span>
          </div>
          <div className="flex-1 my-1.5 rounded-md bg-white text-slate-800 p-2 border border-slate-300 flex flex-col justify-between">
            <div>
              <div className="text-[7.5px] font-bold text-indigo-700">To Hiring Manager,</div>
              <p className="mt-1 text-[6.8px] leading-relaxed text-slate-700">
                With 4+ years building offline-first software architecture and clean UI systems, I am excited to apply for the Senior Engineer position.
              </p>
            </div>
            <div className="text-[7px] font-semibold text-slate-900 border-t border-slate-200 pt-1">
              Sincerely, Royal Rajawat
            </div>
          </div>
          <div className="flex items-center justify-between text-[7.5px] text-emerald-300">
            <span>Synced with Active CV</span>
            <span>Export PDF</span>
          </div>
        </div>
      );

    case 'cv-hindi':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white">Language Switch</span>
            <button
              type="button"
              onClick={() => setCvHindi((v) => !v)}
              className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 text-[8px] font-bold cursor-pointer"
            >
              {cvHindi ? 'हिंदी' : 'English'}
            </button>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-2 space-y-1.5 my-1">
            <div className="text-[8px] text-amber-300 font-semibold">
              {cvHindi ? 'बायोडाटा / रिज्यूमे पूर्वावलोकन' : 'Live Resume Preview'}
            </div>
            <div className="text-[9.5px] font-bold text-white">
              {cvHindi ? 'शैक्षिक योग्यता एवं कार्य अनुभव' : 'Education & Work Experience'}
            </div>
            <div className="text-[7.5px] text-slate-300">
              {cvHindi
                ? 'देवनागरी और अंग्रेज़ी दोनों फ़ॉन्ट में बिना वॉटरमार्क निर्यात।'
                : 'Native Devanagari & Latin typography export.'}
            </div>
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">
            Tap badge above to preview toggle
          </div>
        </div>
      );

    case 'cv-pin':
      return (
        <div className="flex-1 flex flex-col items-center justify-between py-1">
          <div className="text-center">
            <div className="mx-auto w-7 h-7 rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center">
              <Lock className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
            </div>
            <div className="mt-1 text-[9.5px] font-bold text-white">4-Digit PIN Privacy Lock</div>
            <div className="mt-1.5 flex items-center justify-center gap-2">
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`w-2.5 h-2.5 rounded-full border ${
                    dot < 3 ? 'bg-rose-400 border-rose-300' : 'border-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="w-full grid grid-cols-3 gap-1 px-2 text-center font-mono text-[9px] text-slate-200">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
              <span key={n} className="py-0.5 rounded bg-white/5 border border-white/10">
                {n}
              </span>
            ))}
          </div>
        </div>
      );

    case 'cv-export':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/35 p-2 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <div>
              <div className="text-[9px] font-bold text-white">HD PDF Export Ready</div>
              <div className="text-[7.5px] text-emerald-200">300 DPI · A4 · 0 Watermark</div>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="rounded-md bg-emerald-600 px-2.5 py-1.5 flex items-center justify-between text-[8.5px] font-bold text-white">
              <span>Share to WhatsApp</span>
              <Share2 className="w-3 h-3" aria-hidden="true" />
            </div>
            <div className="rounded-md bg-white/10 border border-white/15 px-2.5 py-1.5 flex items-center justify-between text-[8.5px] font-semibold text-slate-100">
              <span>Save to Downloads</span>
              <HardDrive className="w-3 h-3 text-sky-300" aria-hidden="true" />
            </div>
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">
            No sign-up or cloud fee required
          </div>
        </div>
      );

    case 'cv-settings':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="text-[9px] font-bold text-white mb-1.5">Settings & Guarantee</div>
            <div className="space-y-1.5">
              {[
                { label: 'Offline Device Custody', val: 'Verified' },
                { label: 'Encrypted JSON Backup', val: 'Active' },
                { label: 'Telemetry / Trackers', val: '0 Bytes' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded bg-white/5 border border-white/10 px-2 py-1 text-[8px]"
                >
                  <span className="text-slate-300">{row.label}</span>
                  <span className="text-emerald-300 font-semibold">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md bg-indigo-500/15 border border-indigo-400/30 px-2 py-1.5 text-center">
            <div className="text-[8px] font-bold text-indigo-200">RR Tech Labs Offline Seal</div>
            <div className="text-[7px] text-slate-300">Zero External Server Storage</div>
          </div>
        </div>
      );

    /* ==================== PURE PDF SCANNER & EDITOR (10 SCREENS) ==================== */
    case 'pdf-home':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[9.5px] font-bold text-white">Pure PDF Scanner</span>
              <span className="text-[7.5px] text-sky-300 font-semibold">100% Offline</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-sky-600 p-2 text-white">
                <Camera className="w-3.5 h-3.5 mb-1" aria-hidden="true" />
                <div className="text-[8.5px] font-bold leading-tight">Scan Document</div>
              </div>
              <div className="rounded-lg bg-white/10 border border-white/15 p-2 text-slate-100">
                <ImageIcon className="w-3.5 h-3.5 mb-1 text-sky-300" aria-hidden="true" />
                <div className="text-[8.5px] font-bold leading-tight">Image to PDF</div>
              </div>
            </div>
            <div className="mt-2 text-[7.5px] text-slate-400 font-semibold">Recent Local PDFs</div>
            <div className="mt-1 space-y-1">
              {['Tax_Receipt_2026.pdf · 4p', 'Passport_Duplex.pdf · 1p'].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-1.5 rounded bg-white/5 border border-white/10 px-2 py-1 text-[8px]"
                >
                  <FileText className="w-2.5 h-2.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <span className="truncate text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">Zero Cloud Uploads</div>
        </div>
      );

    case 'pdf-scanner':
      return (
        <div className="flex-1 flex flex-col justify-between bg-slate-950 rounded-md p-1.5 border border-sky-500/30">
          <div className="flex items-center justify-between text-[7.5px] text-sky-300">
            <span className="inline-flex items-center gap-1">
              <ScanLine className="w-2.5 h-2.5" aria-hidden="true" />
              Auto-Edge Lock
            </span>
            <span className="font-mono">4 Corners</span>
          </div>

          {/* Paper Sheet with Cyan-Blue Laser Perspective Grid */}
          <div className="relative flex-1 my-1.5 flex items-center justify-center">
            <div
              className="relative w-28 h-24 rounded-xs bg-slate-100 text-slate-800 p-2 border-2 border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.45)]"
              style={{ transform: 'perspective(260px) rotateX(8deg) rotateY(-5deg)' }}
            >
              {/* Blue Laser Corners */}
              <span className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white" />
              <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white" />
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white" />
              {/* Horizontal Laser Beam */}
              <div className="absolute inset-x-0 top-1/2 h-[2px] bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <div className="h-1.5 w-14 bg-slate-700 rounded-xs mb-1.5" />
              <div className="space-y-1">
                <div className="h-1 w-full bg-slate-400 rounded-xs" />
                <div className="h-1 w-5/6 bg-slate-400 rounded-xs" />
                <div className="h-1 w-4/5 bg-slate-400 rounded-xs" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <span className="w-6 h-6 rounded-full border-2 border-white bg-cyan-400/90" />
          </div>
        </div>
      );

    case 'pdf-filter':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <Wand2 className="w-3 h-3 text-emerald-300" aria-hidden="true" />
              Magic Color Filter
            </span>
            <span className="text-emerald-300 font-mono text-[7.5px]">{pdfFilter}</span>
          </div>

          <div
            className={`flex-1 my-1.5 rounded-md p-2 border transition-colors ${
              pdfFilter === 'Magic'
                ? 'bg-white text-slate-900 border-emerald-400'
                : pdfFilter === 'Shadow'
                ? 'bg-slate-50 text-slate-900 border-sky-400'
                : 'bg-slate-200 text-black border-slate-500 grayscale contrast-150'
            }`}
          >
            <div className="text-[7.5px] font-bold">INVOICE #RR-204</div>
            <div className="text-[6.5px] mt-1 leading-snug">
              Shadow removed · Ink boosted cleanly with edge sharpness filter.
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1">
            {(['Magic', 'Shadow', 'B&W'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPdfFilter(mode)}
                className={`py-1 rounded text-[7.5px] font-semibold cursor-pointer ${
                  pdfFilter === mode
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      );

    case 'pdf-merge':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">Reorder & Merge</span>
            <span className="text-amber-300 font-mono text-[7.5px]">4 Pages</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-1 flex-1">
            {[1, 2, 3, 4].map((p) => (
              <div
                key={p}
                className="rounded bg-white/10 border border-white/15 p-1.5 flex flex-col justify-between"
              >
                <div className="h-7 rounded-xs bg-white/90 p-1">
                  <div className="h-1 w-8 bg-slate-700 mb-0.5" />
                  <div className="h-0.5 w-full bg-slate-400" />
                </div>
                <div className="flex items-center justify-between text-[7.5px] font-mono text-slate-200 mt-1">
                  <span>Page 0{p}</span>
                  <Layers className="w-2.5 h-2.5 text-amber-300" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded bg-amber-500 py-1 text-center text-[8px] font-bold text-slate-950">
            Merge 4 Pages into 1 PDF
          </div>
        </div>
      );

    case 'pdf-compress':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="text-[9px] font-bold text-white">Lossless Compressor</div>
          <div className="rounded-lg bg-white/5 border border-white/15 p-2 space-y-2">
            <div className="flex items-center justify-between text-[8px]">
              <span className="text-slate-400">Original Size</span>
              <span className="font-mono text-rose-300 line-through tabular-nums">14.0 MB</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[9%] bg-emerald-400 rounded-full" />
            </div>
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-emerald-300 font-semibold">Compressed Output</span>
              <span className="font-mono text-emerald-300 font-extrabold tabular-nums">1.2 MB</span>
            </div>
          </div>
          <div className="rounded bg-emerald-500/20 border border-emerald-400/35 py-1 text-center text-[7.5px] font-semibold text-emerald-200">
            Saved 91.4% · Zero Blur
          </div>
        </div>
      );

    case 'pdf-sign':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <PenTool className="w-3 h-3 text-indigo-300" aria-hidden="true" />
              Vector E-Signature
            </span>
            <span className="text-[7.5px] text-indigo-300">Smooth Ink</span>
          </div>
          <div className="flex-1 my-1.5 rounded-md bg-white border border-slate-300 p-2 flex flex-col items-center justify-center relative">
            {/* Realistic Vector Pen Stroke Signature */}
            <svg viewBox="0 0 180 70" className="w-full h-16" aria-hidden="true">
              <path
                d="M18 48 C 28 16, 48 16, 42 46 C 38 60, 56 26, 74 34 C 86 40, 72 56, 95 36 C 110 24, 122 52, 160 32"
                fill="none"
                stroke="#1e1b4b"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="w-full border-t border-dashed border-slate-300 pt-1 text-[6.5px] text-slate-500 text-center">
              Sign Here · Vector Ink Stamp
            </div>
          </div>
          <div className="rounded bg-indigo-600 py-1 text-center text-[8px] font-bold text-white">
            Stamp on Page 1
          </div>
        </div>
      );

    case 'pdf-lock':
      return (
        <div className="flex-1 flex flex-col justify-between py-0.5">
          <div className="text-center">
            <div className="mx-auto w-8 h-8 rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center">
              <Lock className="w-4 h-4 text-rose-300" aria-hidden="true" />
            </div>
            <div className="mt-1 text-[9.5px] font-bold text-white">PDF AES-256 Lock</div>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/15 p-2 space-y-1.5">
            <div className="text-[7.5px] text-slate-400">Document Password</div>
            <div className="rounded bg-black/50 border border-white/15 px-2 py-1 font-mono text-[9px] tracking-widest text-rose-200">
              ••••••••••
            </div>
          </div>
          <div className="rounded bg-rose-600 py-1 text-center text-[8px] font-bold text-white">
            Encrypt & Export PDF
          </div>
        </div>
      );

    case 'pdf-ocr':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">OCR Text Extractor</span>
            <span className="text-sky-300 font-mono text-[7.5px]">Offline</span>
          </div>
          <div className="flex-1 my-1.5 rounded-md bg-white/5 border border-sky-400/30 p-2 font-mono text-[7.2px] leading-relaxed text-sky-100">
            <div className="text-sky-300 font-bold mb-1">Extracted Block (99.1%):</div>
            <p className="bg-sky-500/20 px-1 py-0.5 rounded">
              RR Tech Labs Invoice #8841 — Verified Digital-First Software Studio.
            </p>
          </div>
          <div className="rounded bg-sky-600 py-1 text-center text-[8px] font-bold text-white">
            Copy Text to Clipboard
          </div>
        </div>
      );

    case 'pdf-viewer':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8px]">
            <span className="font-bold text-white truncate">Offer_Letter_HD.pdf</span>
            <span className="text-emerald-300 font-semibold">No Watermark</span>
          </div>
          <div className="flex-1 my-1.5 rounded-md bg-white text-slate-900 p-2 border border-slate-300 flex flex-col justify-between">
            <div>
              <div className="h-1.5 w-16 bg-slate-900 rounded-xs mb-1.5" />
              <div className="space-y-1">
                <div className="h-1 w-full bg-slate-400 rounded-xs" />
                <div className="h-1 w-11/12 bg-slate-400 rounded-xs" />
                <div className="h-1 w-4/5 bg-slate-400 rounded-xs" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[6.5px] text-emerald-700 font-bold border-t border-slate-200 pt-1">
              <span>HD Vector Crispness</span>
              <span>Page 1 / 2</span>
            </div>
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">Edge-to-Edge Reader</div>
        </div>
      );

    case 'pdf-vault':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-bold text-white">
            <span>Offline File Vault</span>
            <FolderLock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            {[
              { name: 'PAN & ID Locker', count: '6 PDFs' },
              { name: 'Zero Telemetry Mode', count: 'On' },
              { name: 'Auto-Clean Cache', count: 'Local' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded bg-white/5 border border-white/10 px-2 py-1 text-[8px]"
              >
                <span className="text-slate-200">{item.name}</span>
                <span className="text-amber-300 font-mono">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="text-[7.5px] text-emerald-300 text-center font-semibold">
            Private Device Sandbox Active
          </div>
        </div>
      );

    /* ==================== ROYAL CALCULATOR VAULT (10 SCREENS) ==================== */
    case 'vault-calc': {
      const keys = ['AC', '%', '÷', '×', '7', '8', '9', '-', '4', '5', '6', '+', '1', '2', '3', '='];
      const handleKey = (k: string) => {
        if (k === 'AC') {
          setCalcDisplay('0');
        } else if (k === '=') {
          setCalcDisplay('VAULT?');
        } else {
          setCalcDisplay((prev) =>
            prev === '0' || prev === '18,450' || prev === 'VAULT?'
              ? k
              : `${prev}${k}`.slice(0, 10)
          );
        }
      };
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="rounded-lg bg-black/80 border border-amber-500/35 px-2.5 py-2 text-right">
            <div className="text-[7px] text-amber-400/80 font-mono">DEG · SCIENTIFIC</div>
            <div className="text-base font-mono font-bold text-amber-200 tabular-nums leading-tight">
              {calcDisplay}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1 mt-1.5 flex-1">
            {keys.map((k) => {
              const isEq = k === '=';
              const isOp = ['÷', '×', '-', '+', 'AC', '%'].includes(k);
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleKey(k)}
                  className={`rounded-md text-[9.5px] font-bold cursor-pointer transition-colors ${
                    isEq
                      ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950'
                      : isOp
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {k}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'vault-pin':
      return (
        <div className="flex-1 flex flex-col items-center justify-between py-1">
          <div className="text-[8.5px] font-bold text-purple-300">Secret PIN Unlock</div>
          <div className="w-full rounded-lg bg-gradient-to-br from-purple-900/50 to-amber-500/20 border border-purple-400/40 p-2.5 text-center">
            <div className="font-mono text-sm font-extrabold tracking-[0.25em] text-amber-300">
              7 2 9 4 =
            </div>
            <div className="mt-1.5 flex items-center justify-center gap-1 text-[8px] text-emerald-300 font-semibold">
              <KeyRound className="w-3 h-3" aria-hidden="true" />
              <span>Morphing to Encrypted Vault</span>
            </div>
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">
            Zero visible vault launcher icon
          </div>
        </div>
      );

    case 'vault-photos':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">Hidden Photo Vault</span>
            <span className="text-indigo-300 font-mono text-[7.5px]">128 Files</span>
          </div>
          <div className="grid grid-cols-3 gap-1 my-1 flex-1">
            {[
              'from-indigo-600 to-purple-700',
              'from-amber-600 to-rose-700',
              'from-emerald-600 to-teal-700',
              'from-sky-600 to-indigo-700',
              'from-violet-600 to-fuchsia-700',
              'from-slate-700 to-slate-900',
            ].map((grad, idx) => (
              <div
                key={idx}
                className={`rounded bg-gradient-to-br ${grad} border border-white/15 flex items-end justify-end p-1`}
              >
                <Lock className="w-2.5 h-2.5 text-white/85" aria-hidden="true" />
              </div>
            ))}
          </div>
          <div className="text-[7.5px] text-emerald-300 text-center">
            Invisible to Phone System Gallery
          </div>
        </div>
      );

    case 'vault-video':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">Private Video Vault</span>
            <span className="text-sky-300 font-mono text-[7.5px]">4K Offline</span>
          </div>
          <div className="relative flex-1 my-1.5 rounded-lg bg-gradient-to-br from-slate-800 to-indigo-950 border border-sky-400/35 flex flex-col items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-sky-500/90 text-slate-950 flex items-center justify-center shadow-lg">
              <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
            </div>
            <div className="mt-2 w-4/5 h-1 rounded-full bg-white/15 overflow-hidden">
              <div className="w-3/5 h-full bg-sky-400" />
            </div>
            <div className="mt-1 text-[7px] font-mono text-slate-300 tabular-nums">
              02:14 / 03:48 · Encrypted Clip
            </div>
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">Built-in Sandbox Player</div>
        </div>
      );

    case 'vault-notes':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">Notes & Passwords</span>
            <Shield className="w-3 h-3 text-emerald-300" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 my-1">
            {[
              { title: 'Hardware Key Seed', hint: '•••••••••••••' },
              { title: 'Bank NetAccess PIN', hint: 'Encrypted Memo' },
              { title: 'Private Travel Docs', hint: 'AES-256 Sealed' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded bg-white/5 border border-white/10 px-2 py-1"
              >
                <div className="text-[8px] font-semibold text-white">{item.title}</div>
                <div className="text-[7px] font-mono text-emerald-300">{item.hint}</div>
              </div>
            ))}
          </div>
          <div className="text-[7.5px] text-slate-400 text-center">Zero Cloud Sync</div>
        </div>
      );

    case 'vault-decoy':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="text-[9px] font-bold text-white">Dual-PIN Decoy Space</div>
          <div className="space-y-1.5">
            <div className="rounded-lg bg-amber-500/15 border border-amber-400/40 p-2">
              <div className="flex items-center justify-between text-[8px] font-bold text-amber-300">
                <span>Primary Master PIN</span>
                <span className="font-mono">7294=</span>
              </div>
              <div className="text-[7px] text-slate-200 mt-0.5">
                Opens Private Photos, Videos & Key Safe
              </div>
            </div>
            <div className="rounded-lg bg-white/5 border border-white/15 p-2">
              <div className="flex items-center justify-between text-[8px] font-bold text-sky-300">
                <span>Secondary Decoy PIN</span>
                <span className="font-mono">1024=</span>
              </div>
              <div className="text-[7px] text-slate-300 mt-0.5">
                Opens isolated clean shell under inspection
              </div>
            </div>
          </div>
          <div className="text-[7.5px] text-amber-300 text-center">2 Independent PIN Spaces</div>
        </div>
      );

    case 'vault-panic':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white">Panic Shake-to-Lock</span>
            <EyeOff className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
          </div>
          <div className="rounded-lg bg-rose-500/15 border border-rose-400/40 p-2 flex items-center justify-between">
            <div>
              <div className="text-[8.5px] font-bold text-white">Shake / Flip Trigger</div>
              <div className="text-[7px] text-rose-200">0ms instant revert to Calculator</div>
            </div>
            <button
              type="button"
              onClick={() => setPanicLock((v) => !v)}
              aria-pressed={panicLock}
              className={`px-2 py-0.5 rounded-full text-[7.5px] font-bold cursor-pointer ${
                panicLock ? 'bg-emerald-500 text-slate-950' : 'bg-white/20 text-white'
              }`}
            >
              {panicLock ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="rounded bg-white/5 border border-white/10 px-2 py-1.5 text-[7.5px] text-slate-300">
            Active status: <strong className="text-white">{panicLock ? 'Armed (0ms)' : 'Paused'}</strong>
          </div>
        </div>
      );

    case 'vault-theme':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white">One-Tap 3D Theme</span>
            <Sparkles className="w-3 h-3 text-purple-300" aria-hidden="true" />
          </div>
          <div
            className={`flex-1 my-1.5 rounded-lg p-2 border flex flex-col justify-between transition-colors ${
              vaultTheme === 'amoled'
                ? 'bg-gradient-to-br from-black via-purple-950 to-slate-950 border-purple-400/50'
                : 'bg-gradient-to-br from-emerald-950 via-slate-950 to-amber-950 border-amber-400/50'
            }`}
          >
            <div className="text-[8.5px] font-bold text-white">
              {vaultTheme === 'amoled' ? 'AMOLED Neon Skin' : 'Emerald Gold Skin'}
            </div>
            <div className="text-[7px] text-slate-200">
              {vaultTheme === 'amoled'
                ? 'Pure black contrast + purple telemetry'
                : 'Deep emerald obsidian + gold numerals'}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setVaultTheme('amoled')}
              className={`py-1 rounded text-[7.5px] font-bold cursor-pointer ${
                vaultTheme === 'amoled'
                  ? 'bg-purple-500 text-white'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              AMOLED Neon
            </button>
            <button
              type="button"
              onClick={() => setVaultTheme('emerald')}
              className={`py-1 rounded text-[7.5px] font-bold cursor-pointer ${
                vaultTheme === 'emerald'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              Emerald Gold
            </button>
          </div>
        </div>
      );

    case 'vault-lang':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-white inline-flex items-center gap-1">
              <Globe className="w-3 h-3 text-indigo-300" aria-hidden="true" />
              App Language
            </span>
            <button
              type="button"
              onClick={() => setVaultLang((l) => (l === 'en' ? 'hi' : 'en'))}
              className="px-2 py-0.5 rounded bg-indigo-500 text-white text-[7.5px] font-bold cursor-pointer"
            >
              {vaultLang === 'hi' ? 'हिंदी' : 'EN'}
            </button>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/10 p-2 space-y-1">
            <div className="text-[9px] font-bold text-white">
              {vaultLang === 'hi' ? 'गुप्त वॉल्ट सेटिंग्स' : 'Private Vault Settings'}
            </div>
            <div className="text-[7.5px] text-slate-300">
              {vaultLang === 'hi'
                ? 'हिंदी और अंग्रेज़ी दोनों में सुरक्षा नियंत्रण उपलब्ध।'
                : 'All security alerts & vault menus adapt instantly.'}
            </div>
          </div>
          <div className="text-[7.5px] text-indigo-300 text-center">Bilingual Ready</div>
        </div>
      );

    case 'vault-aes':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/40 p-2 text-center">
            <ShieldCheck className="w-5 h-5 text-emerald-300 mx-auto" aria-hidden="true" />
            <div className="mt-1 text-[9.5px] font-bold text-white">AES-256 Local Storage</div>
            <div className="text-[7px] text-emerald-200 mt-0.5">
              Hardware Keystore Custody · Zero Cloud
            </div>
          </div>
          <div className="space-y-1 text-[7.5px]">
            {[
              { k: 'Cloud Sync', v: 'Disabled' },
              { k: 'Publisher', v: 'RR Tech Labs' },
            ].map((r) => (
              <div
                key={r.k}
                className="flex items-center justify-between rounded bg-white/5 px-2 py-1 border border-white/10"
              >
                <span className="text-slate-300">{r.k}</span>
                <span className="text-emerald-300 font-semibold">{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      );

    /* ==================== MUSIAMP: 3D OFFLINE MUSIC & BASS PRO (10 SCREENS) ==================== */
    case 'musi-vinyl':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-bold text-amber-300">MusiAmp 3D Deck</span>
            <span className="text-[7px] font-mono text-purple-300">FLAC · 24-Bit</span>
          </div>

          {/* 3D Tilted Holographic Vinyl Turntable */}
          <div className="relative flex-1 flex items-center justify-center my-0.5">
            <div
              className="relative w-24 h-24 rounded-full border-2 border-amber-400/70 shadow-[0_0_24px_rgba(168,85,247,0.55)] flex items-center justify-center"
              style={{
                background:
                  'conic-gradient(from 0deg, #1e1b4b, #581c87, #0f172a, #b45309, #1e1b4b)',
                transform: 'perspective(260px) rotateX(22deg)',
              }}
            >
              <div
                className={`w-20 h-20 rounded-full border border-white/20 flex items-center justify-center ${
                  vinylSpin ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '5s' }}
              >
                <div className="w-14 h-14 rounded-full border border-amber-300/35 flex items-center justify-center">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-purple-600 border border-white/40 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-slate-950" />
                  </div>
                </div>
              </div>
            </div>
            <span className="absolute top-1 right-4 w-1.5 h-1.5 rounded-full bg-amber-300" />
            <span className="absolute bottom-2 left-4 w-1.5 h-1.5 rounded-full bg-purple-400" />
          </div>

          <div className="flex items-center justify-between rounded-lg bg-white/5 border border-white/10 px-2 py-1">
            <div className="min-w-0">
              <div className="text-[8px] font-bold text-white truncate">Midnight Horizon.flac</div>
              <div className="text-[6.5px] text-purple-300 font-mono">02:18 / 04:05</div>
            </div>
            <button
              type="button"
              onClick={() => setVinylSpin((v) => !v)}
              aria-label={vinylSpin ? 'Pause turntable' : 'Play turntable'}
              className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
            >
              {vinylSpin ? (
                <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      );

    case 'musi-eq': {
      const bands = [
        { freq: '60Hz', pct: 86, db: '+9dB' },
        { freq: '230Hz', pct: 68, db: '+4dB' },
        { freq: '910Hz', pct: 54, db: '+1dB' },
        { freq: '3.6kHz', pct: 74, db: '+6dB' },
        { freq: '14kHz', pct: 82, db: '+8dB' },
      ];
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <Sliders className="w-3 h-3 text-indigo-300" aria-hidden="true" />
              5-Band Hardware EQ
            </span>
            <span className="text-emerald-300 font-mono text-[7px]">DSP ON</span>
          </div>

          <div className="flex-1 my-1.5 rounded-lg bg-white/5 border border-indigo-400/25 px-2 py-2 grid grid-cols-5 gap-1.5 items-end">
            {bands.map((b) => (
              <div key={b.freq} className="h-full flex flex-col items-center justify-between">
                <span className="text-[6.5px] font-mono text-amber-300 tabular-nums">{b.db}</span>
                <div className="relative w-2 flex-1 my-1 rounded-full bg-slate-800 overflow-hidden flex items-end">
                  <div
                    className="w-full rounded-full bg-gradient-to-t from-purple-500 via-indigo-400 to-amber-300"
                    style={{ height: `${b.pct}%` }}
                  />
                </div>
                <span className="text-[6.5px] font-mono text-slate-300">{b.freq}</span>
              </div>
            ))}
          </div>

          <div className="text-[7px] text-center text-indigo-200 font-mono">
            Sub-Bass 60Hz → Air Sparkle 14kHz
          </div>
        </div>
      );
    }

    case 'musi-8d':
      return (
        <div className="flex-1 flex flex-col items-center justify-between py-0.5">
          <div className="w-full flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <Headphones className="w-3 h-3 text-sky-300" aria-hidden="true" />
              8D Auto-Pan Audio
            </span>
            <span className="text-sky-300 font-mono text-[7px]">360° Orbit</span>
          </div>

          <div className="relative w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-dashed border-sky-400/45" />
            <div className="absolute inset-3 rounded-full border border-purple-400/50" />
            <div className="w-10 h-10 rounded-full bg-sky-500/20 border border-sky-300/60 flex items-center justify-center">
              <Headphones className="w-5 h-5 text-sky-200" aria-hidden="true" />
            </div>
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 font-mono text-[6.5px] font-bold">
              L ↔ R
            </span>
            <span className="absolute bottom-2 right-1 w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
          </div>

          <div className="w-full rounded bg-sky-500/15 border border-sky-400/35 px-2 py-1 text-center text-[7.5px] text-sky-200 font-semibold">
            Binaural 360° Surround Active
          </div>
        </div>
      );

    case 'musi-bass':
      return (
        <div className="flex-1 flex flex-col items-center justify-between" onClick={stopProp}>
          <div className="w-full flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">Mega Bass & Preamp</span>
            <span className="text-amber-300 font-mono text-[7.5px] font-bold tabular-nums">
              {bassLevel}%
            </span>
          </div>

          {/* Circular Bass Dial */}
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.12)" strokeWidth="7" fill="none" />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#f59e0b"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="201"
                strokeDashoffset={bassLevel === 200 ? 12 : bassLevel === 150 ? 60 : 105}
                fill="none"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs font-extrabold text-amber-300 tabular-nums leading-none">
                {bassLevel}%
              </span>
              <span className="text-[6.5px] text-slate-300 font-mono mt-0.5">MEGA BASS</span>
            </div>
          </div>

          <div className="w-full grid grid-cols-3 gap-1">
            {([100, 150, 200] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setBassLevel(lvl)}
                className={`py-1 rounded text-[7.5px] font-mono font-bold cursor-pointer ${
                  bassLevel === lvl
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                {lvl}%
              </button>
            ))}
          </div>
        </div>
      );

    case 'musi-fft': {
      const heights = [38, 72, 92, 58, 84, 96, 66, 88, 48, 78, 62, 42];
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">3D FFT Spectrum</span>
            <span className="text-purple-300 font-mono text-[7px]">60 FPS Live</span>
          </div>

          <div className="flex-1 my-1.5 rounded-lg bg-slate-950 border border-purple-500/35 p-2 flex items-end justify-between gap-1">
            {heights.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-purple-600 via-fuchsia-400 to-amber-300"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-[7px] font-mono text-slate-300">
            <span>20Hz</span>
            <span className="text-amber-300">Real-Time Analyzer</span>
            <span>20kHz</span>
          </div>
        </div>
      );
    }

    case 'musi-scanner':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <Music2 className="w-3 h-3 text-emerald-300" aria-hidden="true" />
              Local Track Scanner
            </span>
            <span className="text-emerald-300 font-mono text-[7px]">0ms Lag</span>
          </div>

          <div className="space-y-1 my-1">
            {[
              { title: 'Neon_Pulse_Master.flac', fmt: 'FLAC' },
              { title: 'SubBass_Test_320.mp3', fmt: '320k' },
              { title: 'Acoustic_Session.wav', fmt: 'WAV' },
            ].map((t) => (
              <div
                key={t.title}
                className="flex items-center justify-between rounded bg-white/5 border border-white/10 px-2 py-1 text-[7.5px]"
              >
                <span className="text-slate-100 truncate pr-1">{t.title}</span>
                <span className="px-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[6.5px] shrink-0">
                  {t.fmt}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded bg-emerald-500/15 border border-emerald-400/35 py-1 text-center text-[7.5px] text-emerald-200 font-semibold">
            342 Local Tracks Indexed Offline
          </div>
        </div>
      );

    case 'musi-presets': {
      const presets = ['Club Arena', '8D Spatial', 'Deep Sub-Bass', 'Lo-Fi Warm'] as const;
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white">VIP DJ Sound Presets</span>
            <span className="text-amber-300 font-mono text-[7px]">1-Tap</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 my-1 flex-1">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setDjPreset(p)}
                className={`rounded-lg p-1.5 border text-left flex flex-col justify-between cursor-pointer transition-colors ${
                  djPreset === p
                    ? 'bg-gradient-to-br from-purple-600/40 to-amber-500/25 border-amber-400 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/30'
                }`}
              >
                <Disc3 className="w-3 h-3 text-amber-300" aria-hidden="true" />
                <span className="text-[7.5px] font-bold leading-tight">{p}</span>
              </button>
            ))}
          </div>

          <div className="text-[7px] text-center text-amber-200 font-mono">
            Active Preset: {djPreset}
          </div>
        </div>
      );
    }

    case 'musi-timer':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <Timer className="w-3 h-3 text-sky-300" aria-hidden="true" />
              Sleep Timer & Tempo
            </span>
            <span className="text-sky-300 font-mono text-[7px]">{tempo}</span>
          </div>

          <div className="rounded-lg bg-white/5 border border-white/15 p-2 text-center">
            <div className="text-[7px] text-slate-400 font-mono">AUTO FADE-OUT TIMER</div>
            <div className="text-sm font-mono font-extrabold text-sky-300 tabular-nums mt-0.5">
              29:45
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1">
            {(['0.5x', '1.0x', '1.5x', '2.0x'] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setTempo(spd)}
                className={`py-1 rounded text-[7.5px] font-mono font-bold cursor-pointer ${
                  tempo === spd
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                {spd}
              </button>
            ))}
          </div>
        </div>
      );

    case 'musi-themes':
      return (
        <div className="flex-1 flex flex-col justify-between" onClick={stopProp}>
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-white inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-300" aria-hidden="true" />
              Themes & EN / हिंदी
            </span>
            <button
              type="button"
              onClick={() => setMusiLang((l) => (l === 'en' ? 'hi' : 'en'))}
              className="px-1.5 py-0.5 rounded bg-indigo-500 text-white text-[7px] font-bold cursor-pointer"
            >
              {musiLang === 'hi' ? 'हिंदी' : 'EN'}
            </button>
          </div>

          <div
            className={`flex-1 my-1.5 rounded-lg p-2 border flex flex-col justify-between transition-colors ${
              musiTheme === 'cosmic'
                ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 border-purple-400/50 text-white'
                : 'bg-slate-100 border-amber-400/60 text-slate-900'
            }`}
          >
            <div className="text-[8.5px] font-bold">
              {musiLang === 'hi' ? 'MusiAmp 3D प्लेयर थीम' : 'MusiAmp Studio Skin'}
            </div>
            <div className="text-[7px] opacity-80">
              {musiLang === 'hi'
                ? 'कॉस्मिक 3D, लाइट मोड और द्विभाषी इंटरफ़ेस'
                : 'Cosmic 3D, Light Mode & instant bilingual UI'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setMusiTheme('cosmic')}
              className={`py-1 rounded text-[7.5px] font-bold cursor-pointer ${
                musiTheme === 'cosmic' ? 'bg-purple-500 text-white' : 'bg-white/10 text-slate-300'
              }`}
            >
              Cosmic 3D
            </button>
            <button
              type="button"
              onClick={() => setMusiTheme('light')}
              className={`py-1 rounded text-[7.5px] font-bold cursor-pointer ${
                musiTheme === 'light' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-300'
              }`}
            >
              Light Mode
            </button>
          </div>
        </div>
      );

    case 'musi-privacy':
      return (
        <div className="flex-1 flex flex-col justify-between">
          <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/40 p-2 text-center">
            <ShieldCheck className="w-5 h-5 text-emerald-300 mx-auto" aria-hidden="true" />
            <div className="mt-1 text-[9px] font-bold text-white">100% Offline Audio</div>
            <div className="text-[7px] text-emerald-200 mt-0.5">
              Zero Ads · Zero Cloud Tracking
            </div>
          </div>

          <div className="space-y-1 text-[7.5px]">
            {[
              { k: 'Local Storage Only', v: 'Verified' },
              { k: 'Telemetry / Ads', v: '0 Bytes' },
            ].map((r) => (
              <div
                key={r.k}
                className="flex items-center justify-between rounded bg-white/5 px-2 py-1 border border-white/10"
              >
                <span className="text-slate-300">{r.k}</span>
                <span className="text-emerald-300 font-semibold">{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
