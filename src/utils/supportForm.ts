import type { LanguageCode } from '../data/i18n';
import { SUPPORT_EMAIL, WHATSAPP_CHANNEL_URL } from '../data/verifiedApps';

export interface SupportFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export type SupportFormErrors = Partial<Record<keyof SupportFormInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSupportForm(input: SupportFormInput): SupportFormErrors {
  const errors: SupportFormErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.topic.trim()) {
    errors.topic = 'Please choose a product or compliance topic.';
  }
  if (input.message.trim().length < 12) {
    errors.message = 'Please describe your inquiry in at least 12 characters.';
  }

  return errors;
}

export function buildSupportMailto(
  input: SupportFormInput,
  recipient = SUPPORT_EMAIL
): string {
  const subject = encodeURIComponent(`[RR Tech Labs Support] ${input.topic.trim()}`);
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\nTopic: ${input.topic.trim()}\n\nMessage:\n${input.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export type ProjectOrderType =
  | '3D Website'
  | 'Mobile App'
  | 'Custom UI'
  | 'Purchase RR App Source-Code License';

export type InquiryCapabilityId =
  | 'business-portal'
  | 'billing-khata'
  | 'booking-lead'
  | 'ai-automation'
  | 'showcase-3d'
  | 'custom-idea';

export interface InquiryCapabilityOption {
  id: InquiryCapabilityId;
  labelEn: string;
  labelHi: string;
}

export const INQUIRY_CAPABILITIES: readonly InquiryCapabilityOption[] = [
  {
    id: 'business-portal',
    labelEn: 'Business & Shop Portal',
    labelHi: 'बिज़नेस व शॉप पोर्टल',
  },
  {
    id: 'billing-khata',
    labelEn: 'Billing / Khata System',
    labelHi: 'बिलिंग / खाता सिस्टम',
  },
  {
    id: 'booking-lead',
    labelEn: 'Booking & Lead Tool',
    labelHi: 'बुकिंग व लीड टूल',
  },
  {
    id: 'ai-automation',
    labelEn: 'AI / Automation Utility',
    labelHi: 'AI / ऑटोमेशन यूटिलिटी',
  },
  {
    id: 'showcase-3d',
    labelEn: '3D Showcase & Portfolio',
    labelHi: '3D शोकेस व पोर्टफोलियो',
  },
  {
    id: 'custom-idea',
    labelEn: 'Any Custom Idea',
    labelHi: 'कोई भी कस्टम आइडिया',
  },
];

export function resolveSelectedCapabilityLabels(
  selectedIds: readonly InquiryCapabilityId[],
  lang: LanguageCode
): string[] {
  const activeSet = new Set(selectedIds);
  return INQUIRY_CAPABILITIES.filter((cap) => activeSet.has(cap.id)).map((cap) =>
    lang === 'hi' ? cap.labelHi : cap.labelEn
  );
}

export function buildProjectOrderMailto(
  projectType: ProjectOrderType,
  requirement: string,
  recipient = SUPPORT_EMAIL,
  capabilities: readonly InquiryCapabilityId[] = [],
  lang: LanguageCode = 'en'
): string {
  const capLabels = resolveSelectedCapabilityLabels(capabilities, lang);
  const capSummary = capLabels.length > 0 ? capLabels.join(', ') : '';
  const cleanReq =
    requirement.trim() ||
    (lang === 'hi'
      ? `मैं RR Tech Labs से कस्टम ${projectType} प्रोजेक्ट के लिए कस्टम कोट चाहता हूँ।`
      : `Interested in requesting a custom quote for a ${projectType} build from RR Tech Labs.`);

  const subjectSuffix = capSummary ? ` — ${capSummary}` : '';
  const subject = encodeURIComponent(
    `[RR Tech Labs Custom Quote] ${projectType}${subjectSuffix}`
  );

  const lines = [
    `Project Type: ${projectType}`,
    ...(capSummary ? [`Capabilities Selected: ${capSummary}`] : []),
    '',
    'Project Requirement:',
    cleanReq,
    '',
    `Official Channel: ${WHATSAPP_CHANNEL_URL}`,
  ];
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function buildProjectOrderWhatsAppUrl(
  projectType: ProjectOrderType,
  requirement: string,
  capabilities: readonly InquiryCapabilityId[] = [],
  lang: LanguageCode = 'en'
): string {
  const capLabels = resolveSelectedCapabilityLabels(capabilities, lang);
  const capSummary = capLabels.length > 0 ? capLabels.join(', ') : '';
  const cleanReq =
    requirement.trim() ||
    (lang === 'hi'
      ? 'कृपया मेरे आइडिया के अनुसार कस्टम कोट और समय बताएं।'
      : 'Please share a custom quote and timeline for my project idea.');

  const text =
    lang === 'hi'
      ? `नमस्ते RR Tech Labs!\nप्रोजेक्ट प्रकार: ${projectType}${
          capSummary ? `\nज़रूरी मॉड्यूल: ${capSummary}` : ''
        }\nविवरण: ${cleanReq}\nआधिकारिक चैनल: ${WHATSAPP_CHANNEL_URL}`
      : `Hi RR Tech Labs!\nProject Type: ${projectType}${
          capSummary ? `\nWhat I Want to Build: ${capSummary}` : ''
        }\nDetails: ${cleanReq}\nOfficial Channel: ${WHATSAPP_CHANNEL_URL}`;

  return 'https://wa.me/?text=' + encodeURIComponent(text);
}
