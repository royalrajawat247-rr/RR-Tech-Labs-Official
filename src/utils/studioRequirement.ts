import type { LanguageCode } from '../data/i18n';

export const STUDIO_SUPPORT_EMAIL = 'royalrajawat247@gmail.com';
export const STUDIO_WHATSAPP_BASE_URL = 'https://' + 'whatsapp.com';

export type BudgetTierId = 'starter' | 'professional' | 'enterprise';

export interface BudgetTierOption {
  id: BudgetTierId;
  en: string;
  hi: string;
  scopeEn: string;
  scopeHi: string;
  accentColor: string;
}

export const BUDGET_TIER_OPTIONS: readonly BudgetTierOption[] = [
  {
    id: 'starter',
    en: 'Starter',
    hi: 'स्टार्टर',
    scopeEn: 'Core Launch',
    scopeHi: 'कोर लॉन्च',
    accentColor: '#38BDF8',
  },
  {
    id: 'professional',
    en: 'Professional',
    hi: 'प्रोफेशनल',
    scopeEn: 'Full Suite + 3D',
    scopeHi: 'फुल सूट + 3D',
    accentColor: '#C084FC',
  },
  {
    id: 'enterprise',
    en: 'Enterprise',
    hi: 'एंटरप्राइज़',
    scopeEn: 'Custom Flagship',
    scopeHi: 'कस्टम फ्लैगशिप',
    accentColor: '#FB923C',
  },
];

export interface StudioRequirementInput {
  projectFor: string;
  budgetTier: BudgetTierId;
  timeline: string;
  idea: string;
  activeModelName?: string;
}

export function resolveBudgetTier(id: BudgetTierId): BudgetTierOption {
  return (
    BUDGET_TIER_OPTIONS.find((tier) => tier.id === id) ?? BUDGET_TIER_OPTIONS[0]
  );
}

export function formatBudgetTierLabel(
  id: BudgetTierId,
  lang: LanguageCode = 'en'
): string {
  const tier = resolveBudgetTier(id);
  return lang === 'hi'
    ? `${tier.hi} (${tier.scopeHi})`
    : `${tier.en} (${tier.scopeEn})`;
}

export function buildStudioMailtoUrl(input: StudioRequirementInput): string {
  const tier = resolveBudgetTier(input.budgetTier);
  const tierLabel = `${tier.en} (${tier.scopeEn})`;
  const ideaText = input.idea.trim() || 'Custom website / 3D web experience';
  const modelText = input.activeModelName || 'None';

  const subject = encodeURIComponent(
    `[RR Tech Labs Brief] ${input.projectFor} • ${tier.en} • ${input.timeline}`
  );
  const body = encodeURIComponent(
    [
      'Hello RR Tech Labs & Royal Rajawat,',
      '',
      'Here is my 1-minute project requirement from the 3D Studio:',
      '',
      `1. Project For: ${input.projectFor}`,
      `2. Budget Tier: ${tierLabel}`,
      `3. Desired Timeline: ${input.timeline}`,
      `4. Idea / Specific Goals: ${ideaText}`,
      `5. Reference Model in Studio: ${modelText}`,
      '',
      'Please share estimated scope, feasibility check, and next steps.',
      '',
      'Best regards,',
      'Client',
    ].join('\n')
  );
  return `mailto:${STUDIO_SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
}

export function formatStudioBrief(input: StudioRequirementInput): string {
  const tier = resolveBudgetTier(input.budgetTier);
  const ideaText = input.idea.trim() || 'Tailored web / 3D build';
  const modelText = input.activeModelName || 'RR Studio';

  return [
    '*RR TECH LABS • 1-MINUTE PROJECT BRIEF*',
    `• Project For: ${input.projectFor}`,
    `• Budget Tier: ${tier.en} (${tier.scopeEn})`,
    `• Timeline: ${input.timeline}`,
    `• Custom Idea: ${ideaText}`,
    `• Reference Model: ${modelText}`,
    `• Direct Support: ${STUDIO_SUPPORT_EMAIL}`,
  ].join('\n');
}
