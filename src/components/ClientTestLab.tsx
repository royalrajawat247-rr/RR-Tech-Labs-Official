import { useRef, useState } from 'react';
import {
  Camera,
  Check,
  Clock,
  Gauge,
  MessageSquarePlus,
  Pause,
  Play,
  Sun,
} from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { SUPPORT_EMAIL } from '../data/verifiedApps';
import {
  buildScopeMailtoUrl,
  buildScopeWhatsAppUrl,
  calculateProjectScope,
  ESTIMATOR_FEATURES,
  nextSpeedMultiplier,
  SMOOTHNESS_SCENES,
  type EstimatorFeatureId,
  type SmoothnessSceneId,
  type SpeedMultiplier,
} from '../utils/projectEstimator';
import {
  clampLightingIntensity,
  formatLightingMultiplier,
  LIGHTING_INTENSITY_DEFAULT,
  LIGHTING_INTENSITY_MAX,
  LIGHTING_INTENSITY_MIN,
  STUDIO_ENV_PRESETS,
  type StudioEnvId,
} from '../utils/studioLighting';
import { LiquidBubbleButton } from './LiquidBubbleButton';
import { PhotoThumbIcon, type PhotoThumbKey } from './PhotoThumbIcon';
import { SmoothnessPrismCanvas } from './SmoothnessPrismCanvas';
import { ShowroomCutawayViewer } from './ShowroomCutawayViewer';

interface ClientTestLabProps {
  lang: LanguageCode;
}

export function ClientTestLab({ lang }: ClientTestLabProps) {
  const isHi = lang === 'hi';
  const [selectedIds, setSelectedIds] = useState<EstimatorFeatureId[]>(['digital-card']);
  const [customIdea, setCustomIdea] = useState<string>('');
  const [sceneId, setSceneId] = useState<SmoothnessSceneId>('cyan-jet-turbine');
  const [autoSpin, setAutoSpin] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<SpeedMultiplier>(1);
  const [lightingIntensity, setLightingIntensity] = useState<number>(LIGHTING_INTENSITY_DEFAULT);
  const [studioEnvId, setStudioEnvId] = useState<StudioEnvId>('studio-daylight');
  const [angles, setAngles] = useState<{ x: number; y: number }>({ x: 16, y: 28 });
  const captureFrameRef = useRef<(() => string | null) | null>(null);
  const activeScene =
    SMOOTHNESS_SCENES.find((s) => s.id === sceneId) || SMOOTHNESS_SCENES[0];
  const SCENE_THUMB_MAP: Record<SmoothnessSceneId, PhotoThumbKey> = {
    'cyan-jet-turbine': 'engine',
    'titanium-smartphone': 'mobile',
    'luxury-chronograph': 'watch',
    'studio-headphones': 'audio',
    'nfc-metal-card': 'quote',
    'forged-alloy-wheel': 'engine',
    'perfume-gift-box': 'sparkles',
    'cinema-gimbal-rig': 'drone',
    'cinema-prime-lens': 'webgl',
    'radial-aero-engine': 'engine',
  };

  const toggleFeature = (id: EstimatorFeatureId) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveFramePng = () => {
    const dataUrl = captureFrameRef.current?.();
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${sceneId}-rr-tech-labs.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const summary = calculateProjectScope(selectedIds, customIdea);
  const whatsappHref = buildScopeWhatsAppUrl(summary, lang);
  const mailtoHref = buildScopeMailtoUrl(summary, lang, SUPPORT_EMAIL);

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
        ? 'चुने गए मॉड्यूल के आधार पर 2 से 5 दिन में लाइव प्रीव्यू तैयार हो जाता है।'
        : 'Ready in 2 to 5 days depending on selected modules.',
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
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
          <PhotoThumbIcon icon="sparkles" size={20} rounded="md" />
          <span>{isHi ? 'क्लाइंट ट्रस्ट व इंटरैक्टिव टेस्ट लैब' : 'Client Trust & Interactive Test Lab'}</span>
        </div>
        <h2
          id="client-test-lab-heading"
          className="mt-1 font-display text-lg sm:text-2xl font-bold tracking-tight rr-gradient-text"
        >
          {isHi ? 'ऑर्डर करने से पहले खुद आज़माएँ (Try Before You Order)' : 'Try Before You Order'}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] max-w-2xl leading-relaxed">
          {isHi
            ? 'अपने प्रोजेक्ट के मॉड्यूल व कस्टम आइडिया चुनें, 10 लाइव PBR 3D ऑब्जेक्ट और रियल-टाइम लाइटिंग की स्मूदनेस चेक करें।'
            : 'Pick custom web modules and share your idea for a tailored quote, test 10 live photorealistic PBR 3D objects with real-time studio lighting, and review our transparent 4-step process.'}
        </p>
      </div>

      {/* Interactive Blocks (a) Custom Project Scope Builder + (b) 3D Smoothness Check */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* (a) Custom Project Scope Builder (Zero fixed ₹ prices) */}
        <div
          data-testid="live-project-estimator"
          className="lg:col-span-6 smoked-card-hover rounded-2xl border p-4 sm:p-5 theme-surface flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <PhotoThumbIcon icon="scope" size={34} rounded="lg" />
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft truncate">
                    {isHi ? 'कस्टम प्रोजेक्ट स्कोप बिल्डर' : 'Custom Project Scope Builder'}
                  </h3>
                  <p className="text-[11px] text-gray-400 truncate">
                    {isHi
                      ? 'जरूरी मॉड्यूल चुनें और अपना कस्टम आइडिया लिखें'
                      : 'Select features & add your idea for a tailored quote'}
                  </p>
                </div>
              </div>
              <span
                data-testid="scope-selected-count"
                className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 shrink-0 tabular-nums"
              >
                {summary.selectedCount} / {summary.totalModules} {isHi ? 'चुने गए' : 'Selected'}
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

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${
                        checked
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                          : 'border-white/12 bg-black/60 text-gray-400'
                      }`}
                    >
                      {checked ? (isHi ? 'शामिल' : 'Included') : isHi ? 'जोड़ें' : 'Add'}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Free-text Your Custom Idea Input Box */}
            <div className="mt-3">
              <label
                htmlFor="scope-custom-idea"
                className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200 mb-1.5"
              >
                <MessageSquarePlus className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'आपका कस्टम आइडिया (Your Custom Idea)' : 'Your Custom Idea'}</span>
              </label>
              <input
                id="scope-custom-idea"
                data-testid="scope-custom-idea-input"
                type="text"
                maxLength={180}
                value={customIdea}
                onChange={(e) => setCustomIdea(e.target.value)}
                placeholder={
                  isHi
                    ? 'जैसे: क्लिनिक बुकिंग, ज्वेलरी 3D शोकेस या कस्टम PDF टूल...'
                    : 'e.g., Clinic slot booking, 3D jewelry catalog, or custom PDF workflow...'
                }
                className="w-full px-3 py-2 rounded-xl border border-white/15 bg-black/80 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-400/70"
              />
            </div>
          </div>

          {/* Live Turnaround & 1-Tap Request Custom Quote Dispatch */}
          <div className="pt-3 border-t border-white/10 space-y-3">
            <div className="rounded-xl border border-white/15 bg-black/75 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-medium text-gray-400">
                  {isHi ? 'प्रोजेक्ट स्कोप सारांश' : 'Selected Scope'}
                </div>
                <div
                  data-testid="estimator-scope-summary"
                  className="font-display text-base sm:text-lg font-extrabold rr-gradient-text tabular-nums leading-tight"
                >
                  {summary.selectedCount} / {summary.totalModules}{' '}
                  {isHi ? 'मॉड्यूल चुने गए' : 'Modules Selected'}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10.5px] font-medium text-gray-400 flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3 text-sky-300" aria-hidden="true" />
                  <span>{isHi ? 'अनुमानित समय' : 'Estimated Turnaround'}</span>
                </div>
                <div
                  data-testid="estimator-delivery-days"
                  className="font-display text-xs sm:text-sm font-bold text-sky-200 tabular-nums mt-0.5"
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
                {isHi ? 'WhatsApp पर कस्टम कोट पाएं' : 'Request Custom Quote on WhatsApp'}
              </LiquidBubbleButton>

              <LiquidBubbleButton
                variant="email"
                href={mailtoHref}
                testId="estimator-email-btn"
              >
                {isHi ? 'ईमेल से कस्टम कोट पाएं' : 'Request Custom Quote via Email'}
              </LiquidBubbleButton>
            </div>
          </div>
        </div>

        {/* (b) Hands-On 3D Smoothness Check Card — 10 Original Photorealistic PBR 3D Objects + Real-Time Lighting Switcher */}
        <div
          data-testid="smoothness-prism-card"
          data-active-accent={activeScene.swatchHex}
          className="lg:col-span-6 smoked-card-hover rounded-2xl border p-4 sm:p-5 theme-surface flex flex-col justify-between gap-3.5 transition-all duration-300"
          style={{
            borderColor: `${activeScene.swatchHex}52`,
            boxShadow: `0 0 28px -12px ${activeScene.swatchHex}45, inset 0 1px 0 rgba(255,255,255,0.12)`,
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <PhotoThumbIcon
                  icon={SCENE_THUMB_MAP[sceneId]}
                  size={34}
                  rounded="lg"
                  active
                  ringColor={activeScene.swatchHex}
                />
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft truncate">
                    {isHi ? 'लाइव 3D स्मूदनेस चेक' : 'Hands-On 3D Smoothness Check'}
                  </h3>
                  <p className="text-[11px] text-gray-400 truncate">
                    {isHi
                      ? '10 लाइव PBR 3D ऑब्जेक्ट — खींचकर घुमाएँ व ज़ूम करें'
                      : 'Drag to orbit & pinch/scroll zoom — 10 live PBR 3D objects'}
                  </p>
                </div>
              </div>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black border tabular-nums shrink-0"
                style={{
                  borderColor: `${activeScene.swatchHex}55`,
                  color: activeScene.swatchHex,
                }}
              >
                {activeScene.num}/10 · {angles.y}°
              </span>
            </div>

            <div className="mt-3 relative">
              <SmoothnessPrismCanvas
                sceneId={sceneId}
                autoSpin={autoSpin}
                speedMultiplier={speedMultiplier}
                lightingIntensity={lightingIntensity}
                studioEnvId={studioEnvId}
                onRotationChange={(x, y) => setAngles({ x, y })}
                captureRef={captureFrameRef}
              />
              <span
                data-testid="active-model-badge"
                className="pointer-events-none absolute top-2 left-2.5 px-2.5 py-0.5 rounded-md bg-black/82 border border-white/20 text-[10px] font-mono font-semibold text-gray-100 tabular-nums max-w-[82%] truncate"
              >
                {activeScene.num}. {isHi ? activeScene.labelHi : activeScene.labelEn}
              </span>
              <span className="pointer-events-none absolute bottom-2 right-2.5 px-2 py-0.5 rounded-full bg-black/80 border border-white/15 text-[9.5px] font-mono text-gray-300 tabular-nums">
                {isHi ? `कोण: ${angles.x}° / ${angles.y}°` : `Tilt: ${angles.x}° / ${angles.y}°`}
              </span>
            </div>

            {/* 3 Compact Utility Controls inside card: Auto-Spin, Speed (0.5x/1x/2x), Save Frame PNG */}
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              <button
                type="button"
                data-testid="smoothness-autospin-btn"
                aria-pressed={autoSpin}
                onClick={() => setAutoSpin((v) => !v)}
                className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  autoSpin
                    ? 'border-sky-400/60 bg-sky-500/15 text-sky-100'
                    : 'border-white/12 bg-black/60 text-gray-300 hover:border-white/30'
                }`}
              >
                {autoSpin ? (
                  <Pause className="w-3 h-3 text-sky-300 shrink-0" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3 text-emerald-300 shrink-0" aria-hidden="true" />
                )}
                <span>{isHi ? 'ऑटो-स्पिन' : 'Auto-Spin'}</span>
              </button>

              <button
                type="button"
                data-testid="smoothness-speed-btn"
                onClick={() => setSpeedMultiplier((prev) => nextSpeedMultiplier(prev))}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold border border-purple-400/50 bg-purple-500/15 hover:bg-purple-500/25 text-purple-100 transition-colors cursor-pointer whitespace-nowrap tabular-nums"
              >
                <Gauge className="w-3 h-3 text-purple-300 shrink-0" aria-hidden="true" />
                <span>{speedMultiplier}x</span>
              </button>

              <button
                type="button"
                data-testid="smoothness-save-png-btn"
                onClick={handleSaveFramePng}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Camera className="w-3 h-3 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'PNG सेव' : 'Save Frame'}</span>
              </button>
            </div>

            {/* Real-Time Lighting Intensity & Studio Environment Switcher Panel (outside canvas) */}
            <div
              data-testid="studio-lighting-panel"
              className="mt-3 rounded-xl border border-white/12 bg-[rgba(10,10,15,0.56)] backdrop-blur-[10px] p-2.5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="studio-lighting-intensity"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-200"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'रियल-टाइम लाइटिंग तीव्रता' : 'Lighting Intensity'}</span>
                </label>
                <span
                  data-testid="studio-lighting-readout"
                  className="font-mono text-[11px] font-bold text-sky-200 tabular-nums px-1.5 py-0.5 rounded bg-black/70 border border-white/10"
                >
                  {formatLightingMultiplier(lightingIntensity)}
                </span>
              </div>

              <input
                id="studio-lighting-intensity"
                data-testid="studio-lighting-slider"
                type="range"
                min={LIGHTING_INTENSITY_MIN}
                max={LIGHTING_INTENSITY_MAX}
                step={0.05}
                value={lightingIntensity}
                onChange={(e) => setLightingIntensity(clampLightingIntensity(Number(e.target.value)))}
                className="w-full h-1.5 rounded-lg appearance-none bg-white/15 accent-sky-400 cursor-pointer"
              />

              <div className="space-y-1">
                <div className="text-[10.5px] font-medium text-gray-400">
                  {isHi ? 'स्टूडियो एनवायरनमेंट:' : 'Studio Environment:'}
                </div>
                <div
                  role="group"
                  aria-label={isHi ? 'स्टूडियो एनवायरनमेंट चुनें' : 'Select Studio Environment'}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
                >
                  {STUDIO_ENV_PRESETS.map((env) => {
                    const active = studioEnvId === env.id;
                    return (
                      <button
                        key={env.id}
                        type="button"
                        data-testid={`studio-env-${env.id}`}
                        aria-pressed={active}
                        onClick={() => setStudioEnvId(env.id)}
                        className={`inline-flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[10.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white/[0.12] text-white border-sky-400/75 shadow-[0_0_10px_rgba(56,189,248,0.28)]'
                            : 'bg-black/65 text-gray-300 border-white/12 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: env.swatchHex }}
                        />
                        <span className="truncate">{isHi ? env.labelHi : env.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-gray-300">
              {isHi ? 'लाइव 3D प्रोडक्ट चुनें (1 से 10):' : 'Select Live 3D Object (1 to 10):'}
            </div>
            <div
              role="group"
              aria-label={isHi ? '3D ऑब्जेक्ट चुनें' : 'Select 3D Object'}
              className="grid grid-cols-5 sm:grid-cols-10 gap-2"
            >
              {SMOOTHNESS_SCENES.map((scene) => {
                const active = sceneId === scene.id;
                const title = `${scene.num}. ${isHi ? scene.labelHi : scene.labelEn}`;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    data-testid={`smoothness-scene-${scene.id}`}
                    aria-pressed={active}
                    aria-label={title}
                    title={title}
                    onClick={() => setSceneId(scene.id)}
                    className={`aspect-square w-full rounded-md border flex items-center justify-center font-mono text-sm sm:text-[13px] font-bold tabular-nums transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-white/[0.16] text-white'
                        : 'border-white/16 bg-black/65 text-gray-300 hover:border-white/40 hover:text-white'
                    }`}
                    style={
                      active
                        ? {
                            borderColor: scene.swatchHex,
                            boxShadow: `0 0 12px ${scene.swatchHex}55`,
                          }
                        : undefined
                    }
                  >
                    {scene.num}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Photorealistic 3D Isometric Architectural Cutaway — Electronics & Mobile Showroom */}
      <ShowroomCutawayViewer lang={lang} />

      {/* (c) Transparent 4-Step Order & Payment Trust Strip */}
      <div
        data-testid="order-trust-strip"
        className="smoked-card-hover rounded-2xl border p-4 theme-surface"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <PhotoThumbIcon icon="shield" size={26} rounded="lg" />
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
        <div className="flex items-center gap-2.5 mb-3">
          <PhotoThumbIcon icon="faq" size={26} rounded="lg" />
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
