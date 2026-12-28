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
  priceInr: number;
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
    priceInr: 799,
    minDays: 1,
    maxDays: 2,
    labelEn: 'Digital Business Card',
    labelHi: 'डिजिटल बिज़नेस कार्ड',
    hintEn: 'Shop/office info, map & direct contact',
    hintHi: 'दुकान/ऑफिस जानकारी, मैप व सीधा संपर्क',
  },
  {
    id: 'catalog-ratelist',
    priceInr: 1500,
    minDays: 1,
    maxDays: 2,
    labelEn: 'Catalog / Rate-List',
    labelHi: 'कैटलॉग / रेट-लिस्ट',
    hintEn: 'Item cards with ₹ prices & order flow',
    hintHi: '₹ कीमतों के साथ आइटम कार्ड व ऑर्डर सुविधा',
  },
  {
    id: 'inquiry-form',
    priceInr: 800,
    minDays: 1,
    maxDays: 1,
    labelEn: 'Appointment / Inquiry Form',
    labelHi: 'अपॉइंटमेंट / इन्क्वायरी फॉर्म',
    hintEn: 'Slot request & direct lead details',
    hintHi: 'स्लॉट बुकिंग व ग्राहक विवरण फॉर्म',
  },
  {
    id: 'custom-tool',
    priceInr: 1500,
    minDays: 1,
    maxDays: 2,
    labelEn: 'Custom Calculator / Tool',
    labelHi: 'कस्टम कैलकुलेटर / टूल',
    hintEn: 'Interactive EMI, fee or quote utility',
    hintHi: 'इंटरैक्टिव फीस, EMI या रेट कैलकुलेटर',
  },
  {
    id: 'bilingual-switch',
    priceInr: 400,
    minDays: 1,
    maxDays: 1,
    labelEn: 'EN + हिंदी Bilingual Switch',
    labelHi: 'EN + हिंदी बाइलिंगुअल स्विच',
    hintEn: 'Instant English & Hindi language toggle',
    hintHi: 'तुरंत अंग्रेजी और हिंदी भाषा बदलाव',
  },
];

export interface EstimateSummary {
  selectedOptions: EstimatorFeatureOption[];
  totalInr: number;
  minDays: number;
  maxDays: number;
  deliveryLabelEn: string;
  deliveryLabelHi: string;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateProjectEstimate(
  selectedIds: readonly EstimatorFeatureId[]
): EstimateSummary {
  const uniqueSet = new Set(selectedIds);
  const selectedOptions = ESTIMATOR_FEATURES.filter((opt) => uniqueSet.has(opt.id));

  if (selectedOptions.length === 0) {
    return {
      selectedOptions: [],
      totalInr: 0,
      minDays: 0,
      maxDays: 0,
      deliveryLabelEn: 'Select at least 1 module',
      deliveryLabelHi: 'कम से कम 1 मॉड्यूल चुनें',
    };
  }

  const totalInr = selectedOptions.reduce((sum, item) => sum + item.priceInr, 0);
  const rawMin = selectedOptions.reduce((sum, item) => sum + item.minDays, 0);
  const rawMax = selectedOptions.reduce((sum, item) => sum + item.maxDays, 0);

  // Realistic studio delivery envelope clamped within 2 to 6 days when active
  const minDays = Math.min(5, Math.max(2, rawMin));
  const maxDays = Math.min(6, Math.max(minDays + (selectedOptions.length > 1 ? 1 : 0), rawMax));

  const deliveryLabelEn = minDays === maxDays ? `${minDays} days` : `${minDays} to ${maxDays} days`;
  const deliveryLabelHi =
    minDays === maxDays ? `${minDays} दिन` : `${minDays} से ${maxDays} दिन`;

  return {
    selectedOptions,
    totalInr,
    minDays,
    maxDays,
    deliveryLabelEn,
    deliveryLabelHi,
  };
}

export function buildEstimateMessage(
  summary: EstimateSummary,
  lang: LanguageCode
): string {
  const isHi = lang === 'hi';
  if (summary.selectedOptions.length === 0) {
    return isHi
      ? 'नमस्ते RR Tech Labs! मुझे अपनी वेबसाइट / वेब-ऐप का एस्टीमेट चाहिए।'
      : 'Hi RR Tech Labs! I would like a custom website / web-app estimate.';
  }

  const lines = summary.selectedOptions.map(
    (opt) => `- ${isHi ? opt.labelHi : opt.labelEn} (${formatInr(opt.priceInr)})`
  );
  const totalStr = formatInr(summary.totalInr);
  const daysStr = isHi ? summary.deliveryLabelHi : summary.deliveryLabelEn;

  return isHi
    ? `नमस्ते RR Tech Labs!\n\nमैंने आपके लाइव प्रोजेक्ट एस्टीमेटर से यह प्लान चुना है:\n${lines.join('\n')}\n\nअनुमानित कुल राशि: ${totalStr}\nअनुमानित डिलीवरी: ${daysStr}\n\nकृपया आगे की प्रक्रिया बताएं।\nआधिकारिक WhatsApp चैनल: ${WHATSAPP_CHANNEL_URL}`
    : `Hi RR Tech Labs!\n\nHere is my selected estimate from your Live Project Cost Estimator:\n${lines.join('\n')}\n\nEstimated Total: ${totalStr}\nEstimated Delivery: ${daysStr}\n\nPlease share the next steps to get started.\nOfficial Channel: ${WHATSAPP_CHANNEL_URL}`;
}

export function buildEstimateWhatsAppUrl(
  summary: EstimateSummary,
  lang: LanguageCode
): string {
  const text = buildEstimateMessage(summary, lang);
  return 'https://wa.me/?text=' + encodeURIComponent(text);
}

export function buildEstimateMailtoUrl(
  summary: EstimateSummary,
  lang: LanguageCode,
  recipient = SUPPORT_EMAIL
): string {
  const totalStr = formatInr(summary.totalInr);
  const subject = encodeURIComponent(
    lang === 'hi'
      ? `[RR Tech Labs एस्टीमेट] ${totalStr} • कस्टम वेब प्रोजेक्ट`
      : `[RR Tech Labs Estimate] ${totalStr} • Custom Web Project`
  );
  const body = encodeURIComponent(buildEstimateMessage(summary, lang));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export interface PrismAccentPreset {
  id: 'cyan-violet' | 'emerald-gold' | 'amber-rose';
  labelEn: string;
  labelHi: string;
  primaryRgb: string;
  secondaryRgb: string;
  swatchHex: string;
}

export const PRISM_ACCENTS: readonly PrismAccentPreset[] = [
  {
    id: 'cyan-violet',
    labelEn: 'Cyan Glow',
    labelHi: 'सियान ग्लो',
    primaryRgb: '56, 189, 248',
    secondaryRgb: '192, 132, 252',
    swatchHex: '#38BDF8',
  },
  {
    id: 'emerald-gold',
    labelEn: 'Emerald Mint',
    labelHi: 'एमराल्ड मिंट',
    primaryRgb: '52, 211, 153',
    secondaryRgb: '251, 146, 60',
    swatchHex: '#34D399',
  },
  {
    id: 'amber-rose',
    labelEn: 'Sunset Violet',
    labelHi: 'सनसेट वॉयलेट',
    primaryRgb: '251, 146, 60',
    secondaryRgb: '192, 132, 252',
    swatchHex: '#FB923C',
  },
];
