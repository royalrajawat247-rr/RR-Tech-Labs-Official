import { useState } from 'react';
import {
  Calculator,
  Check,
  Clock,
  HelpCircle,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { SUPPORT_EMAIL } from '../data/verifiedApps';
import {
  buildEstimateMailtoUrl,
  buildEstimateWhatsAppUrl,
  calculateProjectEstimate,
  ESTIMATOR_FEATURES,
  formatInr,
  PRISM_ACCENTS,
  type EstimatorFeatureId,
  type PrismAccentPreset,
} from '../utils/projectEstimator';
import { LiquidBubbleButton } from './LiquidBubbleButton';
import { SmoothnessPrismCanvas } from './SmoothnessPrismCanvas';

interface ClientTestLabProps {
  lang: LanguageCode;
}

export function ClientTestLab({ lang }: ClientTestLabProps) {
  const isHi = lang === 'hi';
  const [selectedIds, setSelectedIds] = useState<EstimatorFeatureId[]>(['digital-card']);
  const [activeAccent, setActiveAccent] = useState<PrismAccentPreset>(PRISM_ACCENTS[0]);
  const [angles, setAngles] = useState<{ x: number; y: number }>({ x: 19, y: 33 });

  const toggleFeature = (id: EstimatorFeatureId) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const summary = calculateProjectEstimate(selectedIds);
  const whatsappHref = buildEstimateWhatsAppUrl(summary, lang);
  const mailtoHref = buildEstimateMailtoUrl(summary, lang, SUPPORT_EMAIL);

  const trustSteps = [
    {
      num: '1',
      title: isHi ? 'WhatsApp या ईमेल भेजें' : 'Send Requirement',
      desc: isHi
        ? 'WhatsApp या ईमेल पर अपनी ज़रूरत भेजें (कोई दबाव नहीं)।'
        : 'Send requirement on WhatsApp or Email (zero obligation).',
    },
    {
      num: '2',
      title: isHi ? '50% एडवांस से शुरुआत' : '50% Advance Start',
      desc: isHi
        ? 'डिज़ाइन व डेवलपमेंट शुरू करने के लिए 50% एडवांस।'
        : '50% advance to start design & build.',
    },
    {
      num: '3',
      title: isHi ? 'अपने फोन पर लाइव चेक' : 'Live Phone Preview',
      desc: isHi
        ? 'वर्किंग लाइव प्रीव्यू लिंक सीधे अपने ही फोन पर जांचें।'
        : 'Check working live preview link directly on your own phone.',
    },
    {
      num: '4',
      title: isHi ? 'डिलीवरी के बाद बाकी 50%' : 'Pay After Delivery',
      desc: isHi
        ? 'लाइव वेरिफिकेशन व डिलीवरी के बाद ही बाकी 50% भुगतान।'
        : 'Pay remaining 50% only after live verification & delivery.',
    },
  ];

  const clientFaqs = [
    {
      num: '1',
      q: isHi ? 'प्रोजेक्ट कितने दिन में तैयार होता है?' : 'How fast is delivery?',
      a: isHi
        ? 'चुने गए मॉड्यूल के आधार पर 2 से 6 दिन में लाइव प्रीव्यू तैयार हो जाता है।'
        : 'Ready in 2 to 6 days depending on selected features.',
    },
    {
      num: '2',
      q: isHi ? 'पेमेंट सुरक्षा और भरोसा कैसे है?' : 'Is payment safe before delivery?',
      a: isHi
        ? 'शुरुआत में केवल 50% एडवांस; बाकी 50% अपने फोन पर लाइव लिंक जांचने के बाद।'
        : '50% advance to start, and remaining 50% only after checking the live preview on your phone.',
    },
    {
      num: '3',
      q: isHi ? 'बदलाव व सपोर्ट कैसे मिलेगा?' : 'How do edits & support work?',
      a: isHi
        ? `रेट, टेक्स्ट या फोटो अपडेट और सपोर्ट सीधे WhatsApp या ${SUPPORT_EMAIL} पर उपलब्ध है।`
        : `Direct edits and fast support anytime via WhatsApp or ${SUPPORT_EMAIL}.`,
    },
  ];

  return (
    <section
      id="client-test-lab"
      data-testid="client-test-lab"
      aria-labelledby="client-test-lab-heading"
      className="mt-6 space-y-4"
    >
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isHi ? 'क्लाइंट ट्रस्ट व इंटरैक्टिव टेस्ट लैब' : 'Client Trust & Interactive Test Lab'}</span>
        </div>
        <h2
          id="client-test-lab-heading"
          className="mt-0.5 font-display text-lg sm:text-2xl font-bold tracking-tight rr-gradient-text"
        >
          {isHi ? 'ऑर्डर करने से पहले खुद आज़माएँ (Try Before You Order)' : 'Try Before You Order'}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl leading-relaxed">
          {isHi
            ? 'अपने प्रोजेक्ट का अनुमानित खर्च और समय तुरंत देखें, उंगली से 3D स्मूदनेस चेक करें और 4-स्टेप सुरक्षित ऑर्डर प्रक्रिया समझें।'
            : 'Calculate exact project cost & delivery days, test live touch 3D smoothness on your phone, and review our transparent 4-step payment process.'}
        </p>
      </div>

      {/* Interactive Blocks (a) Cost Estimator + (b) 3D Smoothness Check */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* (a) Live Project Cost & Delivery Estimator */}
        <div
          data-testid="live-project-estimator"
          className="lg:col-span-7 smoked-card-hover rounded-2xl border p-4 sm:p-5 theme-surface flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-purple-400/35 flex items-center justify-center text-sky-300 shrink-0">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft truncate">
                    {isHi ? 'लाइव प्रोजेक्ट खर्च व डिलीवरी एस्टीमेटर' : 'Live Project Cost & Delivery Estimator'}
                  </h3>
                  <p className="text-[11px] text-gray-400 truncate">
                    {isHi ? 'जरूरी फीचर्स चुनें और तुरंत ₹ टोटल देखें' : 'Toggle features below for instant ₹ estimate'}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 shrink-0">
                {selectedIds.length} / {ESTIMATOR_FEATURES.length}
              </span>
            </div>

            {/* Interactive Feature Checkboxes */}
            <div className="mt-3 space-y-2">
              {ESTIMATOR_FEATURES.map((opt) => {
                const checked = selectedIds.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    data-testid={`estimator-option-${opt.id}`}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 cursor-pointer transition-colors ${
                      checked
                        ? 'border-purple-400/60 bg-purple-500/10'
                        : 'border-white/10 bg-black/50 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFeature(opt.id)}
                        data-testid={`estimator-checkbox-${opt.id}`}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-gradient-to-br from-[#38BDF8] to-[#C084FC] border-transparent text-black'
                            : 'border-white/30 bg-black/70'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-semibold text-white leading-tight">
                          {isHi ? opt.labelHi : opt.labelEn}
                        </div>
                        <div className="text-[10.5px] text-gray-400 leading-tight mt-0.5 truncate">
                          {isHi ? opt.hintHi : opt.hintEn}
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-xs sm:text-[13px] font-bold text-emerald-300 tabular-nums shrink-0">
                      {formatInr(opt.priceInr)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Live Calculated Total & Direct WhatsApp / Email Dispatch */}
          <div className="pt-3 border-t border-white/10 space-y-3">
            <div className="rounded-xl border border-white/15 bg-black/75 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-medium text-gray-400">
                  {isHi ? 'अनुमानित कुल राशि' : 'Estimated Total'}
                </div>
                <div
                  data-testid="estimator-total-price"
                  className="font-display text-xl sm:text-2xl font-extrabold rr-gradient-text tabular-nums leading-tight"
                >
                  {formatInr(summary.totalInr)}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10.5px] font-medium text-gray-400 flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3 text-sky-300" aria-hidden="true" />
                  <span>{isHi ? 'अनुमानित डिलीवरी' : 'Estimated Delivery'}</span>
                </div>
                <div
                  data-testid="estimator-delivery-days"
                  className="font-display text-sm sm:text-base font-bold text-sky-200 tabular-nums mt-0.5"
                >
                  {isHi ? summary.deliveryLabelHi : summary.deliveryLabelEn}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <LiquidBubbleButton
                variant="whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                testId="estimator-whatsapp-btn"
              >
                {isHi ? 'यह एस्टीमेट WhatsApp पर भेजें' : 'Send This Estimate on WhatsApp'}
              </LiquidBubbleButton>

              <LiquidBubbleButton
                variant="email"
                href={mailtoHref}
                testId="estimator-email-btn"
              >
                {isHi ? 'यह एस्टीमेट ईमेल करें' : 'Email This Estimate'}
              </LiquidBubbleButton>
            </div>
          </div>
        </div>

        {/* (b) Hands-On 3D Smoothness Check Card */}
        <div
          data-testid="smoothness-prism-card"
          className="lg:col-span-5 smoked-card-hover rounded-2xl border p-4 sm:p-5 theme-surface flex flex-col justify-between gap-3.5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-300 shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft truncate">
                    {isHi ? 'लाइव 3D स्मूदनेस चेक' : 'Hands-On 3D Smoothness Check'}
                  </h3>
                  <p className="text-[11px] text-gray-400 truncate">
                    {isHi ? 'उंगली या माउस से ग्लास प्रिज़्म घुमाएँ' : 'Drag the 3D glass prism directly on your phone'}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black border border-white/15 text-sky-200 tabular-nums shrink-0">
                {angles.y}°
              </span>
            </div>

            <div className="mt-3 relative">
              <SmoothnessPrismCanvas
                accent={activeAccent}
                onRotationChange={(x, y) => setAngles({ x, y })}
              />
              <span className="pointer-events-none absolute bottom-2 right-2.5 px-2 py-0.5 rounded-full bg-black/80 border border-white/15 text-[9.5px] font-mono text-gray-300">
                {isHi ? `कोण: ${angles.x}° / ${angles.y}°` : `Tilt: ${angles.x}° / ${angles.y}°`}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-gray-300">
              {isHi ? 'लाइव एक्सेंट रंग चुनें:' : 'Switch Live Studio Accent:'}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PRISM_ACCENTS.map((preset) => {
                const active = activeAccent.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`prism-accent-${preset.id}`}
                    aria-pressed={active}
                    onClick={() => setActiveAccent(preset)}
                    className={`inline-flex items-center justify-center gap-1.5 px-2 py-2 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-purple-400/70 bg-white/[0.08] text-white'
                        : 'border-white/12 bg-black/50 text-gray-300 hover:border-white/30'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: preset.swatchHex }}
                    />
                    <span className="truncate">{isHi ? preset.labelHi : preset.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* (c) Transparent 4-Step Order & Payment Trust Strip */}
      <div
        data-testid="order-trust-strip"
        className="smoked-card-hover rounded-2xl border p-4 theme-surface"
      >
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft">
            {isHi ? 'पारदर्शी 4-स्टेप ऑर्डर व पेमेंट सुरक्षा' : 'Transparent 4-Step Order & Payment Trust'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {trustSteps.map((step) => (
            <div
              key={step.num}
              data-testid={`trust-step-${step.num}`}
              className="rounded-xl border border-white/10 bg-black/65 p-3 flex items-start gap-2.5"
            >
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#38BDF8]/30 to-[#C084FC]/35 border border-sky-400/45 flex items-center justify-center font-mono text-xs font-bold text-white shrink-0 tabular-nums">
                {step.num}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-sky-200 leading-tight">
                  {isHi ? `स्टेप ${step.num}: ${step.title}` : `Step ${step.num}: ${step.title}`}
                </div>
                <p className="mt-1 text-[11px] text-gray-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* (d) Quick Client Help & FAQ (3 real pre-order buyer questions) */}
      <div
        data-testid="quick-client-faq"
        className="smoked-card-hover rounded-2xl border p-4 theme-surface"
      >
        <div className="flex items-center gap-2 mb-3">
          <HelpCircle className="w-4 h-4 text-purple-300 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft">
            {isHi ? 'त्वरित क्लाइंट सहायता व सामान्य प्रश्न (FAQ)' : 'Quick Client Help & FAQ'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {clientFaqs.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-white/10 bg-black/65 p-3"
            >
              <div className="text-xs font-bold rr-gradient-text-soft leading-snug tabular-nums">
                {item.num}. {item.q}
              </div>
              <p className="mt-1 text-[11px] text-gray-300 leading-relaxed break-words">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
