import { useState, useId, useEffect } from 'react';
import { Mail, Check, Sparkles, Clock, Layers } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import {
  BUDGET_TIER_OPTIONS,
  buildStudioMailtoUrl,
  resolveBudgetTier,
  type BudgetTierId,
} from '../utils/studioRequirement';

interface StudioRequirementCardProps {
  lang: LanguageCode;
  activeModelName?: string;
}

interface CategoryOption {
  id: string;
  en: string;
  hi: string;
}

interface TimelineOption {
  id: string;
  en: string;
  hi: string;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'shop-business', en: 'Shop / Business', hi: 'दुकान / व्यापार' },
  { id: 'coaching-school', en: 'Coaching / School', hi: 'कोचिंग / स्कूल' },
  { id: 'clinic-service', en: 'Clinic / Service', hi: 'क्लिनिक / सेवा' },
  { id: 'personal-brand', en: 'Personal Brand', hi: 'पर्सनल ब्रांड' },
];

const TIMELINE_OPTIONS: TimelineOption[] = [
  { id: 'urgent-2-3d', en: 'Urgent (2 to 3 Days)', hi: 'अति-त्वरित (2 से 3 दिन)' },
  { id: 'this-week', en: 'This Week', hi: 'इस सप्ताह' },
  { id: 'flexible', en: 'Flexible', hi: 'लचीला समय' },
];

export function StudioRequirementCard({ lang, activeModelName }: StudioRequirementCardProps) {
  const isHi = lang === 'hi';
  const ideaInputId = useId();

  const [projectFor, setProjectFor] = useState<string>('Shop / Business');
  const [budgetTier, setBudgetTier] = useState<BudgetTierId>('professional');
  const [timeline, setTimeline] = useState<string>('Urgent (2 to 3 Days)');
  const [idea, setIdea] = useState<string>('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [docHidden, setDocHidden] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const visHandler = () => setDocHidden(document.hidden);
    mq?.addEventListener?.('change', handler);
    document.addEventListener('visibilitychange', visHandler);
    return () => {
      mq?.removeEventListener?.('change', handler);
      document.removeEventListener('visibilitychange', visHandler);
    };
  }, []);

  const activeTier = resolveBudgetTier(budgetTier);
  const briefInput = { projectFor, budgetTier, timeline, idea, activeModelName };
  const mailtoUrl = buildStudioMailtoUrl(briefInput);

  return (
    <section
      data-testid="studio-requirement-card"
      aria-label={isHi ? '1-मिनट प्रोजेक्ट आवश्यकता कार्ड' : '1-Minute Project Requirement Card'}
      className="mt-6 w-full max-w-4xl mx-auto relative rounded-3xl p-[1px] overflow-hidden"
    >
      {/* Crisp 1px outer border gradient sheen (contained strictly to the frame) */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#38BDF8] via-[#C084FC] via-[#FB923C] to-[#34D399]"
        style={{
          opacity: prefersReducedMotion || docHidden ? 0.36 : 0.55,
          transition: 'opacity 400ms ease',
        }}
        aria-hidden="true"
      />

      {/* Solid AMOLED #000000 backing prevents gradient bleed behind smoked glass */}
      <div className="relative rounded-[23px] bg-[#000000]">
        {/* Main Smoked-Glass Card */}
        <div
          className="relative rounded-[23px] p-5 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.9)]"
          style={{
            backgroundColor: 'rgba(10, 10, 15, 0.56)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500/20 via-purple-500/20 to-emerald-500/20 border border-white/15 flex items-center justify-center text-sky-400 shrink-0 shadow-inner">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display text-base sm:text-lg font-bold tracking-tight bg-gradient-to-r from-[#38BDF8] via-[#C084FC] via-[#FB923C] to-[#34D399] bg-clip-text text-transparent">
                  {isHi ? '1-मिनट प्रोजेक्ट आवश्यकता कार्ड' : '1-Minute Project Requirement Card'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  {isHi ? 'कस्टम स्कोप' : 'Custom Scope'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isHi
                  ? '4 त्वरित चरणों में अपना प्रोजेक्ट ब्रीफ तैयार करें। कोई निश्चित पैकेज नहीं, 100% अनुकूलित समाधान।'
                  : 'Craft your tailored project brief in 4 quick taps. Zero fixed packages, 100% tailored build.'}
              </p>
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-300 flex items-center gap-1.5 self-start sm:self-auto bg-white/5 px-2.5 py-1 rounded-xl border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{isHi ? 'डायरेक्ट फाउंडर डेस्क' : 'Direct Founder Desk'}</span>
          </div>
        </div>

        {/* 4 Quick Interactive Steps */}
        <div className="mt-5 space-y-5">
          {/* Step 1: Project For */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 font-mono text-xs flex items-center justify-center font-bold border border-sky-400/30 tabular-nums">
                1
              </span>
              <label className="text-xs font-semibold text-slate-200">
                {isHi ? 'प्रोजेक्ट किसके लिए:' : 'Project For:'}
              </label>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORY_OPTIONS.map((opt) => {
                const isSelected = projectFor === opt.en;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setProjectFor(opt.en)}
                    className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'border-sky-400 bg-sky-500/15 text-white shadow-[0_0_12px_rgba(56,189,248,0.25)]'
                        : 'border-white/10 bg-[#0e1018] text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <span>{isHi ? opt.hi : opt.en}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Budget Tier Selector */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs flex items-center justify-center font-bold border border-amber-400/30 tabular-nums">
                2
              </span>
              <label className="text-xs font-semibold text-slate-200">
                {isHi ? 'बजट व स्कोप टियर:' : 'Budget Tier:'}
              </label>
            </div>
            <div
              role="radiogroup"
              aria-label={isHi ? 'बजट टियर चुनें' : 'Select Budget Tier'}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              {BUDGET_TIER_OPTIONS.map((tier) => {
                const isSelected = budgetTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-testid={`budget-tier-${tier.id}`}
                    onClick={() => setBudgetTier(tier.id)}
                    className={`px-3 py-2.5 rounded-xl border transition-[border-color,background-color,box-shadow] duration-150 text-left flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-white/[0.08] text-white'
                        : 'border-white/10 bg-[#0e1018] text-slate-400 hover:border-white/25 hover:text-slate-200'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: tier.accentColor,
                            boxShadow: `0 0 14px ${tier.accentColor}38`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Layers
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: isSelected ? tier.accentColor : '#94a3b8' }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold leading-tight truncate">
                          {isHi ? tier.hi : tier.en}
                        </div>
                        <div className="text-[10.5px] text-slate-400 leading-tight mt-0.5 truncate">
                          {isHi ? tier.scopeHi : tier.scopeEn}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: tier.accentColor }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs flex items-center justify-center font-bold border border-purple-400/30 tabular-nums">
                3
              </span>
              <label className="text-xs font-semibold text-slate-200">
                {isHi ? 'आवश्यक समय-सीमा (टाइमलाइन):' : 'Desired Timeline:'}
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {TIMELINE_OPTIONS.map((opt) => {
                const isSelected = timeline === opt.en;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setTimeline(opt.en)}
                    className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'border-purple-400 bg-purple-500/15 text-white shadow-[0_0_12px_rgba(192,132,252,0.25)]'
                        : 'border-white/10 bg-[#0e1018] text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{isHi ? opt.hi : opt.en}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Optional 1-line idea input */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs flex items-center justify-center font-bold border border-emerald-400/30 tabular-nums">
                4
              </span>
              <label htmlFor={ideaInputId} className="text-xs font-semibold text-slate-200">
                {isHi ? 'आपका विचार या विशिष्ट आवश्यकता (वैकल्पिक):' : 'Your Idea or Specific Goal (Optional):'}
              </label>
            </div>
            <input
              id={ideaInputId}
              type="text"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder={
                isHi
                  ? 'उदा. व्हाट्सएप ऑर्डर सहित 3D शोकेस, या स्थानीय क्लिनिक बुकिंग पोर्टल...'
                  : 'e.g., 3D interactive jewelry showcase with WhatsApp orders, or local clinic booking portal...'
              }
              maxLength={140}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e1018] border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400/80 focus:ring-1 focus:ring-sky-400/80 transition-all font-sans"
            />
          </div>
        </div>

        {/* Live Summary Line */}
        <div
          data-testid="studio-requirement-summary"
          className="mt-5 p-3 rounded-2xl bg-gradient-to-r from-sky-950/40 via-purple-950/40 to-slate-900/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 text-xs min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: activeTier.accentColor }}
              aria-hidden="true"
            />
            <span className="text-slate-400 shrink-0">{isHi ? 'सक्रिय सारांश:' : 'Live Selection:'}</span>
            <span className="text-white font-medium truncate">
              {projectFor} • {isHi ? activeTier.hi : activeTier.en} • {timeline}
              {idea.trim() ? ` • "${idea.trim()}"` : ''}
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 shrink-0 self-start sm:self-auto">
            {isHi ? 'तुरंत कोट के लिए तैयार' : 'Ready For Scope Check'}
          </span>
        </div>

        {/* Action Button */}
        <div className="mt-5">
          <a
            href={mailtoUrl}
            data-testid="studio-requirement-email-btn"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-all cursor-pointer text-center"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'ईमेल द्वारा भेजें' : 'Send via Email'}</span>
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
