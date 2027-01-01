import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock3,
  Lock,
  QrCode,
  Search,
  Send,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  BASE_ESTIMATOR_OPTIONS,
  BUSINESS_CATEGORIES,
  DELIVERY_HANDOVER_CHECKLIST,
  type BaseEstimatorAddonId,
  type BusinessCategoryId,
} from '../data/liveBusinessCatalog';
import {
  buildDemoInquiryDraft,
  computeBaseEstimator,
  formatRupees,
  getResolvedCategory,
  lookupOrderStatus,
} from '../utils/liveBusinessMath';
import { BeforeAfterSlider } from './live-demo/BeforeAfterSlider';
import { LiveDemoPhone } from './live-demo/LiveDemoPhone';
import { LiveSpeedCheckCard } from './live-demo/LiveSpeedCheckCard';
import { QrStandeeModal } from './live-demo/QrStandeeModal';

interface BusinessLiveDemoSectionProps {
  onPrefillInquiry: (draftText: string) => void;
}

export function BusinessLiveDemoSection({ onPrefillInquiry }: BusinessLiveDemoSectionProps) {
  const [shopName, setShopName] = useState('Verma Electronics');
  const [city, setCity] = useState('Gomti Nagar, Lucknow');
  const [categoryId, setCategoryId] = useState<BusinessCategoryId>('electronics');
  const [customBusinessType, setCustomBusinessType] = useState('Mobile Repair Shop');

  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [variants, setVariants] = useState<Record<string, string>>({});

  const [selectedAddons, setSelectedAddons] = useState<BaseEstimatorAddonId[]>(['starter-page']);
  const [qrOpen, setQrOpen] = useState(false);

  const [trackerInput, setTrackerInput] = useState('RR-101');
  const [trackerRecord, setTrackerRecord] = useState(() => lookupOrderStatus('RR-101'));
  const [trackerSearched, setTrackerSearched] = useState(true);

  const category = getResolvedCategory(categoryId, customBusinessType);
  const categoryLabel =
    categoryId === 'custom'
      ? customBusinessType.trim() || 'Other / Custom Business'
      : category.label;

  const estimator = computeBaseEstimator(selectedAddons);

  const handleSelectCategory = (nextId: BusinessCategoryId) => {
    setCategoryId(nextId);
    setQuantities({});
    setVariants({});
  };

  const handleChangeQty = (itemId: string, delta: number, variant?: string) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
    if (variant) {
      setVariants((prev) => ({ ...prev, [itemId]: variant }));
    }
  };

  const toggleAddon = (id: BaseEstimatorAddonId, locked?: boolean) => {
    if (locked) return;
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOrderExactApp = (billSummaryText: string) => {
    const draft = buildDemoInquiryDraft({
      shopName,
      city,
      categoryLabel,
      billSummary: billSummaryText || undefined,
      estimatorTotal: estimator.total,
      estimatorLabels: estimator.selectedLabels,
    });
    onPrefillInquiry(draft);
  };

  const handleAskFreePreview = () => {
    const draft = buildDemoInquiryDraft({
      shopName,
      city,
      categoryLabel,
      estimatorTotal: estimator.total,
      estimatorLabels: estimator.selectedLabels,
      freePreview: true,
    });
    onPrefillInquiry(draft);
  };

  const handleEstimatorSubmit = () => {
    const draft = buildDemoInquiryDraft({
      shopName,
      city,
      categoryLabel,
      estimatorTotal: estimator.total,
      estimatorLabels: estimator.selectedLabels,
    });
    onPrefillInquiry(draft);
  };

  const handleLookupOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackerSearched(true);
    setTrackerRecord(lookupOrderStatus(trackerInput));
  };

  const glassStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.56)',
    backdropFilter: 'blur(10px)',
  };

  return (
    <section
      id="live-business-demo"
      data-testid="business-live-demo-section"
      aria-labelledby="live-business-demo-heading"
      className="mt-6 space-y-4"
    >
      {/* Header + Top Category Selector Box */}
      <div className="rounded-2xl border border-white/12 p-3.5 sm:p-5" style={glassStyle}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-300">
              <Store className="w-3.5 h-3.5" />
              <span>Instant Live Demo • Zero Reload</span>
            </p>
            <h2
              id="live-business-demo-heading"
              className="mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-tight rr-gradient-text"
            >
              Test Your Own Business App Live
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-300 max-w-2xl">
              Type your shop name and city below, switch between all 13 business types, and tap
              items inside the phone to test a real live bill before you order.
            </p>
          </div>

          <button
            type="button"
            data-testid="open-qr-standee-btn"
            onClick={() => setQrOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-xl border border-sky-400/40 bg-sky-500/15 hover:bg-sky-500/25 text-sky-100 text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <QrCode className="w-4 h-4 text-sky-300" />
            <span>Preview Counter QR Standee</span>
          </button>
        </div>

        {/* Inputs Row */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <div>
            <label
              htmlFor="demo-shop-name-input"
              className="block text-[11px] font-semibold text-gray-300 mb-1"
            >
              Shop Name
            </label>
            <input
              id="demo-shop-name-input"
              data-testid="demo-shop-name-input"
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="Verma Electronics"
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/80 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label
              htmlFor="demo-city-input"
              className="block text-[11px] font-semibold text-gray-300 mb-1"
            >
              City / Area
            </label>
            <input
              id="demo-city-input"
              data-testid="demo-city-input"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Gomti Nagar, Lucknow"
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/80 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label
              htmlFor="demo-category-select"
              className="block text-[11px] font-semibold text-gray-300 mb-1"
            >
              Business Category (13 Types)
            </label>
            <select
              id="demo-category-select"
              data-testid="demo-category-select"
              value={categoryId}
              onChange={(e) => handleSelectCategory(e.target.value as BusinessCategoryId)}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm rounded-xl border border-white/15 bg-black/90 text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {BUSINESS_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.num}. {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Custom Business Type Input when #13 is selected */}
        {categoryId === 'custom' && (
          <div className="mt-2.5">
            <label
              htmlFor="demo-custom-type-input"
              className="block text-[11px] font-semibold text-sky-300 mb-1"
            >
              Type Your Custom Business Name (Generates 4 Live Cards)
            </label>
            <input
              id="demo-custom-type-input"
              data-testid="demo-custom-type-input"
              type="text"
              value={customBusinessType}
              onChange={(e) => setCustomBusinessType(e.target.value)}
              placeholder="e.g. Bakery, Dental Studio, Laundry, Florist"
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm rounded-xl border border-sky-400/50 bg-black/85 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
        )}

        {/* Scrollable Quick Category Chip Strip */}
        <div
          data-testid="demo-category-chips"
          className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar max-w-full"
        >
          {BUSINESS_CATEGORIES.map((cat) => {
            const active = cat.id === categoryId;
            return (
              <button
                key={cat.id}
                type="button"
                data-testid={`demo-cat-chip-${cat.id}`}
                aria-pressed={active}
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                  active
                    ? 'bg-white text-black border-white font-extrabold'
                    : 'bg-black/65 text-gray-300 border-white/15 hover:border-white/35 hover:text-white'
                }`}
              >
                {cat.num}. {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Stage: Live Titanium Phone + Before/After & Speed Check */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5">
          <LiveDemoPhone
            shopName={shopName}
            city={city}
            category={category}
            quantities={quantities}
            variants={variants}
            onChangeQty={handleChangeQty}
            onOrderThisApp={handleOrderExactApp}
          />
        </div>

        <div className="lg:col-span-7 space-y-4 min-w-0">
          <BeforeAfterSlider
            shopName={shopName}
            city={city}
            accentHex={category.accentHex}
            heroVisualKey={category.heroVisualKey}
          />
          <LiveSpeedCheckCard />

          {/* Delivery Handover Checklist (4 Exact Items) */}
          <div
            data-testid="delivery-handover-checklist"
            className="rounded-2xl border border-white/12 p-3.5 sm:p-4"
            style={glassStyle}
          >
            <h3 className="font-display text-sm sm:text-base font-bold text-white mb-2.5">
              What You Receive at Handover
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DELIVERY_HANDOVER_CHECKLIST.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl border border-white/10 bg-black/60 p-2.5 flex items-start gap-2.5"
                >
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white leading-snug">{item.title}</div>
                    <p className="text-[11px] text-gray-400 leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Split: ₹499 Base Estimator + Sample 4-Step Order Tracker (RR-101) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* ₹499 Base Estimator */}
        <div
          data-testid="base-499-estimator"
          className="lg:col-span-7 rounded-2xl border border-white/12 p-3.5 sm:p-5"
          style={glassStyle}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-white">
                Build Your Own Estimate (₹499 Base)
              </h3>
              <p className="text-[11px] text-gray-400">
                Select only the modules your shop needs — live total &amp; delivery time update
                instantly
              </p>
            </div>
            <div className="text-right">
              <div
                data-testid="estimator-total-value"
                className="font-display text-2xl font-extrabold text-white tabular-nums"
              >
                {formatRupees(estimator.total)}
              </div>
              <div
                data-testid="estimator-days-value"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300 tabular-nums"
              >
                <Clock3 className="w-3 h-3" />
                <span>{estimator.days} days delivery</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {BASE_ESTIMATOR_OPTIONS.map((opt) => {
              const checked = opt.locked || selectedAddons.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`estimator-option-${opt.id}`}
                  aria-pressed={checked}
                  disabled={opt.locked}
                  onClick={() => toggleAddon(opt.id, opt.locked)}
                  className={`w-full text-left rounded-xl border px-3 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                    checked
                      ? 'border-sky-400/60 bg-sky-500/12 text-white'
                      : 'border-white/10 bg-black/60 text-gray-300 hover:border-white/25'
                  } ${opt.locked ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-sky-400 border-sky-300 text-black'
                          : 'border-white/25 bg-black/50 text-transparent'
                      }`}
                    >
                      {opt.locked ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13px] font-bold truncate">
                        {opt.num}. {opt.label}
                      </div>
                      <div className="text-[10.5px] text-gray-400 tabular-nums">
                        {opt.locked
                          ? 'Base included • 2 days'
                          : opt.days === 0
                          ? '+0 days'
                          : `+${opt.days} day${opt.days === 1 ? '' : 's'}`}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm font-extrabold tabular-nums shrink-0 text-white">
                    {opt.locked ? formatRupees(opt.price) : `+${formatRupees(opt.price)}`}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            data-testid="estimator-advance-line"
            className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-[11.5px] sm:text-xs font-semibold text-emerald-200 tabular-nums"
          >
            Start with 50% advance: {formatRupees(estimator.advance50)} • Balance only after live
            phone preview
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              data-testid="estimator-submit-btn"
              onClick={handleEstimatorSubmit}
              className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-xl bg-sky-500 hover:bg-sky-400 text-black text-xs font-extrabold transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send This Estimate ({formatRupees(estimator.total)})</span>
            </button>
            <button
              type="button"
              data-testid="ask-free-name-preview-btn"
              onClick={handleAskFreePreview}
              className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-xl border border-purple-400/50 bg-purple-500/15 hover:bg-purple-500/25 text-purple-100 text-xs font-bold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              <span>Ask for Free Name Preview</span>
            </button>
          </div>
        </div>

        {/* Sample 4-Step Order Status Tracker (Demo ID: RR-101) */}
        <div
          data-testid="sample-order-tracker"
          className="lg:col-span-5 rounded-2xl border border-white/12 p-3.5 sm:p-5"
          style={glassStyle}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-white">
                Order Status Tracker
              </h3>
              <p className="text-[11px] text-gray-400">
                Sample preview pre-loaded with Demo ID: <strong className="text-sky-300">RR-101</strong>
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md border border-amber-400/35 bg-amber-500/10 text-amber-200 text-[10px] font-bold shrink-0">
              Sample Preview
            </span>
          </div>

          <form onSubmit={handleLookupOrder} className="flex gap-2 mb-3">
            <input
              type="text"
              data-testid="order-tracker-input"
              value={trackerInput}
              onChange={(e) => setTrackerInput(e.target.value)}
              placeholder="Enter Order ID (e.g. RR-101)"
              className="flex-1 min-w-0 px-3 py-2 text-xs rounded-xl border border-white/15 bg-black/85 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-400 uppercase"
            />
            <button
              type="submit"
              data-testid="order-tracker-lookup-btn"
              className="inline-flex items-center gap-1 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track</span>
            </button>
          </form>

          {trackerRecord ? (
            <div data-testid="order-tracker-result" className="space-y-2.5">
              <div className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-white truncate">{trackerRecord.shopName}</div>
                  <div className="text-[10.5px] text-gray-400">
                    ID: {trackerRecord.orderId} • {trackerRecord.category}
                  </div>
                </div>
                <span className="text-[10.5px] font-semibold text-emerald-300 shrink-0">
                  {trackerRecord.eta}
                </span>
              </div>

              <div className="space-y-2">
                {trackerRecord.stages.map((stage) => {
                  const isDone = stage.status === 'done';
                  const isActive = stage.status === 'active';
                  return (
                    <div
                      key={stage.step}
                      className={`rounded-xl border p-2.5 flex items-start gap-2.5 ${
                        isActive
                          ? 'border-sky-400/55 bg-sky-500/12'
                          : isDone
                          ? 'border-emerald-400/30 bg-emerald-500/8'
                          : 'border-white/10 bg-black/50'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 tabular-nums ${
                          isDone
                            ? 'bg-emerald-500 text-black'
                            : isActive
                            ? 'bg-sky-400 text-black'
                            : 'bg-white/10 text-gray-400'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : stage.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white leading-snug">
                            {stage.step}. {stage.title}
                          </span>
                          <span className="text-[10px] font-semibold text-gray-400 shrink-0">
                            {stage.dateLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-300 leading-snug mt-0.5">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : trackerSearched ? (
            <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-center text-xs text-gray-400">
              No order found for &ldquo;{trackerInput}&rdquo;. Try sample ID{' '}
              <button
                type="button"
                onClick={() => {
                  setTrackerInput('RR-101');
                  setTrackerRecord(lookupOrderStatus('RR-101'));
                }}
                className="text-sky-300 font-bold underline cursor-pointer"
              >
                RR-101
              </button>
              .
            </div>
          ) : null}
        </div>
      </div>

      {/* Printable Counter QR Standee Modal */}
      <QrStandeeModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        shopName={shopName}
        city={city}
        categoryLabel={categoryLabel}
        accentHex={category.accentHex}
      />
    </section>
  );
}
