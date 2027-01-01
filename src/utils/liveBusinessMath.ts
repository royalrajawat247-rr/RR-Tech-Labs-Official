import {
  BASE_ESTIMATOR_OPTIONS,
  BUSINESS_CATEGORIES,
  SAMPLE_ORDER_RECORDS,
  type BaseEstimatorAddonId,
  type BusinessCategoryConfig,
  type BusinessCategoryId,
  type LiveDemoItem,
  type SampleOrderRecord,
} from '../data/liveBusinessCatalog';

export function buildCustomBusinessItems(customType: string): readonly LiveDemoItem[] {
  const clean = customType.trim() || 'Your Business';
  return [
    {
      id: 'cu-1',
      name: `${clean} Starter Pack`,
      price: 499,
      tab: 'Featured',
      subtitle: 'Quick service & inquiry setup',
      visualKey: 'cu-starter',
    },
    {
      id: 'cu-2',
      name: `${clean} Standard Plan`,
      price: 1299,
      tab: 'Standard',
      subtitle: 'Complete package with details',
      visualKey: 'cu-standard',
    },
    {
      id: 'cu-3',
      name: `${clean} Priority Booking`,
      price: 1999,
      tab: 'Express',
      subtitle: 'Same-day priority slot',
      visualKey: 'cu-priority',
    },
    {
      id: 'cu-4',
      name: `${clean} Annual Care Pass`,
      price: 3499,
      tab: 'Featured',
      subtitle: 'Best value yearly support',
      visualKey: 'cu-annual',
    },
  ];
}

export function getResolvedCategory(
  categoryId: BusinessCategoryId,
  customBusinessType = ''
): BusinessCategoryConfig {
  const found = BUSINESS_CATEGORIES.find((c) => c.id === categoryId) ?? BUSINESS_CATEGORIES[0];
  if (found.id === 'custom') {
    return {
      ...found,
      items: buildCustomBusinessItems(customBusinessType),
    };
  }
  return found;
}

export function formatRupees(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export interface CartSummaryLine {
  item: LiveDemoItem;
  qty: number;
  lineTotal: number;
  variant?: string;
}

export function computeDemoCartSummary(
  items: readonly LiveDemoItem[],
  quantities: Record<string, number>,
  variants: Record<string, string> = {}
): {
  lines: CartSummaryLine[];
  totalItems: number;
  subtotal: number;
} {
  const lines: CartSummaryLine[] = [];
  let totalItems = 0;
  let subtotal = 0;

  for (const item of items) {
    const qty = Math.max(0, Math.floor(quantities[item.id] ?? 0));
    if (qty <= 0) continue;
    const lineTotal = qty * item.price;
    totalItems += qty;
    subtotal += lineTotal;
    lines.push({
      item,
      qty,
      lineTotal,
      variant: variants[item.id],
    });
  }

  return { lines, totalItems, subtotal };
}

export interface BaseEstimatorSummary {
  total: number;
  days: number;
  advance50: number;
  balance50: number;
  selectedLabels: string[];
}

export function computeBaseEstimator(
  selectedIds: readonly BaseEstimatorAddonId[]
): BaseEstimatorSummary {
  const active = new Set<BaseEstimatorAddonId>(selectedIds);
  active.add('starter-page');

  let total = 0;
  let days = 0;
  const selectedLabels: string[] = [];

  for (const opt of BASE_ESTIMATOR_OPTIONS) {
    if (!active.has(opt.id)) continue;
    total += opt.price;
    days += opt.days;
    selectedLabels.push(opt.label);
  }

  const advance50 = Math.ceil(total / 2);
  const balance50 = total - advance50;

  return { total, days, advance50, balance50, selectedLabels };
}

export function lookupOrderStatus(rawId: string): SampleOrderRecord | null {
  const key = rawId.trim().toUpperCase();
  if (!key) return null;
  return SAMPLE_ORDER_RECORDS[key] ?? null;
}

export function buildDemoInquiryDraft(params: {
  shopName: string;
  city: string;
  categoryLabel: string;
  estimatorTotal?: number;
  estimatorLabels?: readonly string[];
  billSummary?: string;
  freePreview?: boolean;
}): string {
  const shop = params.shopName.trim() || 'Verma Electronics';
  const city = params.city.trim() || 'Gomti Nagar, Lucknow';
  const parts: string[] = [
    params.freePreview
      ? `FREE NAME PREVIEW REQUEST — Shop: "${shop}"`
      : `Live Demo Inquiry — Shop: "${shop}"`,
    `City: ${city}`,
    `Category: ${params.categoryLabel}`,
  ];
  if (params.billSummary) {
    parts.push(`Demo Items: ${params.billSummary}`);
  }
  if (params.estimatorTotal && params.estimatorLabels?.length) {
    parts.push(
      `Estimator: ${formatRupees(params.estimatorTotal)} (50% advance: ${formatRupees(
        Math.ceil(params.estimatorTotal / 2)
      )}) • Features: ${params.estimatorLabels.join(', ')}`
    );
  }
  return parts.join(' | ');
}
