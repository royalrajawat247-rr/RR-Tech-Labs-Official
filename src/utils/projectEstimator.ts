import type { LanguageCode } from '../data/i18n';
import { SUPPORT_EMAIL, WHATSAPP_CHANNEL_URL } from '../data/verifiedApps';

export type EstimatorFeatureId =
  | 'digital-card'
  | 'catalog-ratelist'
  | 'inquiry-form'
  | 'custom-tool'
  | 'bilingual-switch';

export interface EstimatorFeatureOption {
  id: EstimatorFeatureId;
  minDays: number;
  maxDays: number;
  labelEn: string;
  labelHi: string;
  hintEn: string;
  hintHi: string;
}

export const ESTIMATOR_FEATURES: readonly EstimatorFeatureOption[] = [
  {
    id: 'digital-card',
    minDays: 1,
    maxDays: 2,
    labelEn: 'Digital Business Card',
    labelHi: 'डिजिटल बिज़नेस कार्ड',
    hintEn: 'Shop/office info, map & direct contact',
    hintHi: 'दुकान/ऑफिस जानकारी, मैप व सीधा संपर्क',
  },
  {
    id: 'catalog-ratelist',
    minDays: 1,
    maxDays: 2,
    labelEn: 'Catalog / Rate-List',
    labelHi: 'कैटलॉग / रेट-लिस्ट',
    hintEn: 'Product showcase cards & direct order flow',
    hintHi: 'प्रोडक्ट शोकेस कार्ड व सीधा ऑर्डर फ्लो',
  },
  {
    id: 'inquiry-form',
    minDays: 1,
    maxDays: 1,
    labelEn: 'Appointment / Inquiry Form',
    labelHi: 'अपॉइंटमेंट / इन्क्वायरी फॉर्म',
    hintEn: 'Slot request & direct lead details',
    hintHi: 'स्लॉट बुकिंग व ग्राहक विवरण फॉर्म',
  },
  {
    id: 'custom-tool',
    minDays: 1,
    maxDays: 2,
    labelEn: 'Custom Calculator / Tool',
    labelHi: 'कस्टम कैलकुलेटर / टूल',
    hintEn: 'Interactive EMI, fee or quote utility',
    hintHi: 'इंटरैक्टिव फीस, EMI या रेट कैलकुलेटर',
  },
  {
    id: 'bilingual-switch',
    minDays: 1,
    maxDays: 1,
    labelEn: 'EN + हिंदी Bilingual Switch',
    labelHi: 'EN + हिंदी बाइलिंगुअल स्विच',
    hintEn: 'Instant English & Hindi language toggle',
    hintHi: 'तुरंत अंग्रेजी और हिंदी भाषा बदलाव',
  },
];

export interface ProjectScopeSummary {
  selectedOptions: EstimatorFeatureOption[];
  selectedCount: number;
  totalModules: number;
  customIdea: string;
  minDays: number;
  maxDays: number;
  deliveryLabelEn: string;
  deliveryLabelHi: string;
}

export function calculateProjectScope(
  selectedIds: readonly EstimatorFeatureId[],
  customIdea = ''
): ProjectScopeSummary {
  const uniqueSet = new Set(selectedIds);
  const selectedOptions = ESTIMATOR_FEATURES.filter((opt) => uniqueSet.has(opt.id));
  const cleanIdea = customIdea.trim();
  const totalModules = ESTIMATOR_FEATURES.length;

  if (selectedOptions.length === 0) {
    return {
      selectedOptions: [],
      selectedCount: 0,
      totalModules,
      customIdea: cleanIdea,
      minDays: 0,
      maxDays: 0,
      deliveryLabelEn: cleanIdea ? '2 to 5 Days • Custom Quote' : 'Select modules or type idea',
      deliveryLabelHi: cleanIdea ? '2 से 5 दिन • कस्टम कोट' : 'मॉड्यूल चुनें या आइडिया लिखें',
    };
  }

  const rawMin = selectedOptions.reduce((sum, item) => sum + item.minDays, 0);
  const rawMax = selectedOptions.reduce((sum, item) => sum + item.maxDays, 0);

  const minDays = Math.min(4, Math.max(2, rawMin));
  const maxDays = Math.min(5, Math.max(minDays + 1, rawMax));

  const deliveryLabelEn = `${minDays} to ${maxDays} Days • Custom Quote`;
  const deliveryLabelHi = `${minDays} से ${maxDays} दिन • कस्टम कोट`;

  return {
    selectedOptions,
    selectedCount: selectedOptions.length,
    totalModules,
    customIdea: cleanIdea,
    minDays,
    maxDays,
    deliveryLabelEn,
    deliveryLabelHi,
  };
}

export function buildScopeQuoteMessage(
  summary: ProjectScopeSummary,
  lang: LanguageCode
): string {
  const isHi = lang === 'hi';
  if (summary.selectedOptions.length === 0 && !summary.customIdea) {
    return isHi
      ? `नमस्ते RR Tech Labs! मुझे अपने कस्टम वेब प्रोजेक्ट का कोटेशन चाहिए।\nआधिकारिक WhatsApp चैनल: ${WHATSAPP_CHANNEL_URL}`
      : `Hi RR Tech Labs! I would like to request a custom quote for my website / web-app.\nOfficial Channel: ${WHATSAPP_CHANNEL_URL}`;
  }

  const lines = summary.selectedOptions.map(
    (opt) => `- ${isHi ? opt.labelHi : opt.labelEn}`
  );
  const daysStr = isHi ? summary.deliveryLabelHi : summary.deliveryLabelEn;
  const ideaLine = summary.customIdea
    ? isHi
      ? `\n\nमेरा कस्टम आइडिया:\n"${summary.customIdea}"`
      : `\n\nCustom Idea:\n"${summary.customIdea}"`
    : '';

  if (isHi) {
    const modBlock =
      lines.length > 0
        ? `चुने गए मॉड्यूल (${summary.selectedCount}/${summary.totalModules}):\n${lines.join('\n')}`
        : 'चुने गए मॉड्यूल: 0';
    return `नमस्ते RR Tech Labs!\n\nमैंने कस्टम प्रोजेक्ट स्कोप बिल्डर से यह आवश्यकता तैयार की है:\n${modBlock}${ideaLine}\n\nअनुमानित समय: ${daysStr}\nकृपया कस्टम कोटेशन व आगे की प्रक्रिया साझा करें।\nआधिकारिक WhatsApp चैनल: ${WHATSAPP_CHANNEL_URL}`;
  }

  const modBlock =
    lines.length > 0
      ? `Selected Modules (${summary.selectedCount}/${summary.totalModules}):\n${lines.join('\n')}`
      : 'Selected Modules: Custom Brief';
  return `Hi RR Tech Labs!\n\nHere is my project scope from the Custom Project Scope Builder:\n${modBlock}${ideaLine}\n\nTurnaround: ${daysStr}\nPlease share a custom quote and next steps.\nOfficial Channel: ${WHATSAPP_CHANNEL_URL}`;
}

export function buildScopeWhatsAppUrl(
  summary: ProjectScopeSummary,
  lang: LanguageCode
): string {
  const text = buildScopeQuoteMessage(summary, lang);
  return 'https://wa.me/?text=' + encodeURIComponent(text);
}

export function buildScopeMailtoUrl(
  summary: ProjectScopeSummary,
  lang: LanguageCode,
  recipient = SUPPORT_EMAIL
): string {
  const countLabel =
    summary.selectedCount > 0
      ? `${summary.selectedCount}/${summary.totalModules}`
      : 'Custom Idea';
  const subject = encodeURIComponent(
    lang === 'hi'
      ? `[RR Tech Labs कस्टम कोट] ${countLabel} मॉड्यूल • कस्टम प्रोजेक्ट`
      : `[RR Tech Labs Custom Quote] ${countLabel} Modules • Custom Project`
  );
  const body = encodeURIComponent(buildScopeQuoteMessage(summary, lang));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export type SmoothnessSceneId =
  | 'flagship-phone'
  | 'nfc-card'
  | 'pos-printer'
  | 'studio-laptop'
  | 'counter-qr'
  | 'smart-kiosk';

export interface SmoothnessSceneSpec {
  id: SmoothnessSceneId;
  labelEn: string;
  labelHi: string;
  swatchHex: string;
  bgPrimaryHex: string;
  bgSecondaryHex: string;
  bgAccentHex: string;
}

export const SMOOTHNESS_SCENES: readonly SmoothnessSceneSpec[] = [
  {
    id: 'flagship-phone',
    labelEn: 'Flagship Phone UI',
    labelHi: 'फ्लैगशिप फोन यूआई',
    swatchHex: '#38BDF8',
    bgPrimaryHex: '#38BDF8',
    bgSecondaryHex: '#C084FC',
    bgAccentHex: '#FB923C',
  },
  {
    id: 'nfc-card',
    labelEn: 'NFC Smart Card',
    labelHi: 'एनएफसी स्मार्ट कार्ड',
    swatchHex: '#34D399',
    bgPrimaryHex: '#34D399',
    bgSecondaryHex: '#38BDF8',
    bgAccentHex: '#C084FC',
  },
  {
    id: 'pos-printer',
    labelEn: 'POS Billing Unit',
    labelHi: 'POS बिलिंग यूनिट',
    swatchHex: '#FB923C',
    bgPrimaryHex: '#FB923C',
    bgSecondaryHex: '#38BDF8',
    bgAccentHex: '#C084FC',
  },
  {
    id: 'studio-laptop',
    labelEn: 'Studio Laptop View',
    labelHi: 'स्टूडियो लैपटॉप व्यू',
    swatchHex: '#C084FC',
    bgPrimaryHex: '#C084FC',
    bgSecondaryHex: '#FB923C',
    bgAccentHex: '#34D399',
  },
  {
    id: 'counter-qr',
    labelEn: 'Counter QR Stand',
    labelHi: 'काउंटर QR स्टैंड',
    swatchHex: '#38BDF8',
    bgPrimaryHex: '#38BDF8',
    bgSecondaryHex: '#34D399',
    bgAccentHex: '#C084FC',
  },
  {
    id: 'smart-kiosk',
    labelEn: 'Smart Kiosk Display',
    labelHi: 'स्मार्ट कियोस्क डिस्प्ले',
    swatchHex: '#34D399',
    bgPrimaryHex: '#34D399',
    bgSecondaryHex: '#FB923C',
    bgAccentHex: '#38BDF8',
  },
];

export type SpeedMultiplier = 0.5 | 1 | 2;

export const SPEED_MULTIPLIERS: readonly SpeedMultiplier[] = [0.5, 1, 2];

export function nextSpeedMultiplier(current: SpeedMultiplier): SpeedMultiplier {
  const idx = SPEED_MULTIPLIERS.indexOf(current);
  if (idx === -1) return 1;
  return SPEED_MULTIPLIERS[(idx + 1) % SPEED_MULTIPLIERS.length];
}

