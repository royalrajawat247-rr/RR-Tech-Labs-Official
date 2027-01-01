import { useState } from 'react';
import {
  MapPin,
  Moon,
  Plus,
  Minus,
  ReceiptText,
  ShoppingBag,
  Sun,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  CLOTHING_SIZES,
  type BusinessCategoryConfig,
  type ClothingSize,
} from '../../data/liveBusinessCatalog';
import { resolveBizVisual } from '../../utils/bizPhotoAssets';
import { computeDemoCartSummary, formatRupees } from '../../utils/liveBusinessMath';

interface LiveDemoPhoneProps {
  shopName: string;
  city: string;
  category: BusinessCategoryConfig;
  quantities: Record<string, number>;
  variants: Record<string, string>;
  onChangeQty: (itemId: string, delta: number, variant?: string) => void;
  onOrderThisApp: (billSummaryText: string) => void;
}

export function LiveDemoPhone({
  shopName,
  city,
  category,
  quantities,
  variants,
  onChangeQty,
  onOrderThisApp,
}: LiveDemoPhoneProps) {
  const [phoneTheme, setPhoneTheme] = useState<'dark' | 'light'>('dark');
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedSize, setSelectedSize] = useState<ClothingSize>('M');
  const [orderMode, setOrderMode] = useState<'Dine-In' | 'Delivery'>('Delivery');
  const [showBill, setShowBill] = useState(false);

  const safeShop = shopName.trim() || 'Verma Electronics';
  const safeCity = city.trim() || 'Gomti Nagar, Lucknow';
  const isLight = phoneTheme === 'light';

  const heroVisual = resolveBizVisual(category.heroVisualKey);
  const effectiveTab =
    activeTab === 'All' || category.tabs.includes(activeTab) ? activeTab : 'All';

  const visibleItems =
    effectiveTab === 'All'
      ? category.items
      : category.items.filter((item) => item.tab === effectiveTab);

  const cart = computeDemoCartSummary(category.items, quantities, variants);
  const billSummaryText = cart.lines
    .map((l) => `${l.qty}x ${l.item.name}${l.variant ? ` (${l.variant})` : ''} = ${formatRupees(l.lineTotal)}`)
    .join(', ');

  return (
    <div className="flex flex-col items-center">
      {/* Unbranded Flat-Edged Brushed Titanium Flagship Phone Frame */}
      <div
        data-testid="live-demo-phone-frame"
        className="relative w-full max-w-[360px] rounded-[42px] p-[9px] shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
        style={{
          background:
            'linear-gradient(145deg, #4b5563 0%, #1f242e 28%, #6b7280 52%, #181c24 78%, #374151 100%)',
        }}
      >
        {/* Side titanium buttons */}
        <div className="absolute -left-[2.5px] top-24 w-[2.5px] h-9 rounded-l bg-gray-400/70" />
        <div className="absolute -left-[2.5px] top-36 w-[2.5px] h-14 rounded-l bg-gray-400/70" />
        <div className="absolute -right-[2.5px] top-28 w-[2.5px] h-16 rounded-r bg-gray-400/70" />

        {/* Screen surface */}
        <div
          data-testid="live-demo-phone-screen"
          data-phone-theme={phoneTheme}
          className={`relative rounded-[34px] overflow-hidden border transition-colors ${
            isLight
              ? 'bg-[#F5F7FB] text-[#0F172A] border-black/10'
              : 'bg-[#070A11] text-white border-white/10'
          }`}
        >
          {/* Punch-hole status bar */}
          <div
            className={`relative flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-bold ${
              isLight ? 'bg-white text-slate-700' : 'bg-[#05070D] text-gray-300'
            }`}
          >
            <span className="tabular-nums">9:41</span>
            <div className="w-3 h-3 rounded-full bg-black border border-gray-700/80 shadow-inner" />
            <span>5G • 100%</span>
          </div>

          {/* Hero banner inside phone */}
          <div className="relative h-36 overflow-hidden">
            <img
              src={heroVisual.src}
              alt={`${safeShop} storefront preview`}
              style={heroVisual.imgStyle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

            {/* Light / Dark Mode Switch inside phone */}
            <button
              type="button"
              data-testid="phone-theme-toggle-btn"
              onClick={() => setPhoneTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 border border-white/25 text-white text-[10px] font-bold backdrop-blur-md cursor-pointer hover:bg-black/90"
            >
              {isLight ? (
                <>
                  <Moon className="w-3 h-3 text-sky-300" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3 h-3 text-amber-300" />
                  <span>Light</span>
                </>
              )}
            </button>

            <div className="absolute bottom-2.5 left-3 right-3 text-white">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: category.accentHex }}
                />
                <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-200 truncate">
                  {category.shortLabel}
                </span>
              </div>
              <div
                data-testid="phone-shop-name"
                className="font-display text-lg font-extrabold leading-tight truncate mt-0.5"
              >
                {safeShop}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-gray-200 truncate mt-0.5">
                <MapPin className="w-3 h-3 shrink-0" />
                <span data-testid="phone-shop-city" className="truncate">
                  {safeCity}
                </span>
              </div>
            </div>
          </div>

          {/* Controls strip inside phone */}
          <div className="px-3 pt-2.5 pb-2 space-y-2">
            {/* Category filter tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {['All', ...category.tabs].map((tab) => {
                const active = effectiveTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                      active
                        ? 'text-black border-transparent'
                        : isLight
                        ? 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                        : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/25'
                    }`}
                    style={active ? { backgroundColor: category.accentHex } : undefined}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Clothing size selector */}
            {category.hasSizes && (
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-bold ${
                    isLight ? 'text-slate-600' : 'text-gray-300'
                  }`}
                >
                  Select Size:
                </span>
                <div className="flex items-center gap-1">
                  {CLOTHING_SIZES.map((sz) => {
                    const active = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        data-testid={`phone-size-${sz}`}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-7 h-6 rounded text-[10px] font-extrabold border cursor-pointer ${
                          active
                            ? 'bg-purple-500 text-white border-purple-400'
                            : isLight
                            ? 'bg-white text-slate-700 border-slate-300'
                            : 'bg-white/5 text-gray-300 border-white/15'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Restaurant Dine-In / Delivery toggle */}
            {category.hasDineToggle && (
              <div
                data-testid="phone-dine-toggle"
                className={`grid grid-cols-2 rounded-lg p-0.5 border ${
                  isLight ? 'bg-slate-200/70 border-slate-300' : 'bg-white/5 border-white/10'
                }`}
              >
                {(['Dine-In', 'Delivery'] as const).map((mode) => {
                  const active = orderMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderMode(mode)}
                      className={`py-1 rounded-md text-[10px] font-extrabold transition-colors cursor-pointer ${
                        active
                          ? 'bg-orange-500 text-white'
                          : isLight
                          ? 'text-slate-600'
                          : 'text-gray-300'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product / Service Cards */}
          <div className="px-3 pb-3 grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
            {visibleItems.map((item) => {
              const visual = resolveBizVisual(item.visualKey);
              const qty = quantities[item.id] ?? 0;
              const activeVariant = category.hasSizes
                ? selectedSize
                : category.hasDineToggle
                ? orderMode
                : undefined;

              return (
                <div
                  key={item.id}
                  data-testid={`phone-item-${item.id}`}
                  className={`rounded-xl overflow-hidden border flex flex-col ${
                    isLight
                      ? 'bg-white border-slate-200 shadow-sm'
                      : 'bg-white/[0.04] border-white/10'
                  }`}
                >
                  <div className="relative h-20 overflow-hidden bg-black">
                    <img
                      src={visual.src}
                      alt={item.name}
                      style={visual.imgStyle}
                      className="w-full h-full object-cover"
                    />
                    {item.veg && (
                      <span
                        title="Pure Veg"
                        className="absolute top-1.5 left-1.5 w-3.5 h-3.5 rounded-[3px] bg-white border border-emerald-600 flex items-center justify-center"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      </span>
                    )}
                  </div>
                  <div className="p-2 flex flex-col flex-1 justify-between gap-1.5">
                    <div>
                      <div className="text-[11px] font-bold leading-tight line-clamp-1">
                        {item.name}
                      </div>
                      <div
                        className={`text-[9.5px] leading-tight line-clamp-1 mt-0.5 ${
                          isLight ? 'text-slate-500' : 'text-gray-400'
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-1 pt-0.5">
                      <span className="text-[11px] font-extrabold tabular-nums">
                        {item.priceLabel ?? formatRupees(item.price)}
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          data-testid={`phone-add-${item.id}`}
                          onClick={() => onChangeQty(item.id, 1, activeVariant)}
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold text-black cursor-pointer"
                          style={{ backgroundColor: category.accentHex }}
                        >
                          <Plus className="w-2.5 h-2.5" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1 rounded-md bg-black/80 text-white px-1 py-0.5 border border-white/15">
                          <button
                            type="button"
                            aria-label={`Remove one ${item.name}`}
                            onClick={() => onChangeQty(item.id, -1, activeVariant)}
                            className="p-0.5 cursor-pointer"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-[10px] font-bold tabular-nums min-w-[10px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one ${item.name}`}
                            onClick={() => onChangeQty(item.id, 1, activeVariant)}
                            className="p-0.5 cursor-pointer"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky subtotal & bill footer inside phone */}
          <div
            className={`px-3 py-2.5 border-t space-y-2 ${
              isLight ? 'bg-white border-slate-200' : 'bg-[#0B0F18] border-white/10'
            }`}
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <ShoppingBag className="w-3.5 h-3.5" style={{ color: category.accentHex }} />
                <span data-testid="phone-cart-count" className="tabular-nums">
                  {cart.totalItems} item{cart.totalItems === 1 ? '' : 's'}
                </span>
              </span>
              <span
                data-testid="phone-cart-subtotal"
                className="font-extrabold text-xs tabular-nums"
              >
                {formatRupees(cart.subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="view-live-bill-btn"
                onClick={() => setShowBill(true)}
                className={`inline-flex items-center justify-center gap-1 py-2 rounded-lg text-[10.5px] font-bold border cursor-pointer ${
                  isLight
                    ? 'bg-slate-100 text-slate-900 border-slate-300'
                    : 'bg-white/10 text-white border-white/15'
                }`}
              >
                <ReceiptText className="w-3.5 h-3.5" />
                <span>View Live Bill</span>
              </button>
              <button
                type="button"
                data-testid="order-exact-app-btn"
                onClick={() => onOrderThisApp(billSummaryText)}
                className="inline-flex items-center justify-center gap-1 py-2 rounded-lg text-[10.5px] font-extrabold text-black cursor-pointer"
                style={{ backgroundColor: category.accentHex }}
              >
                <span>Order This Exact App</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Live Mini Bill Receipt Overlay inside Phone */}
          {showBill && (
            <div
              data-testid="live-bill-receipt"
              className="absolute inset-0 z-30 bg-black/85 backdrop-blur-sm p-3 flex flex-col justify-end"
            >
              <div className="rounded-2xl bg-white text-slate-900 p-3.5 shadow-2xl border border-slate-200 max-h-[82%] flex flex-col">
                <div className="flex items-start justify-between gap-2 border-b border-dashed border-slate-300 pb-2">
                  <div>
                    <div className="font-display text-sm font-extrabold">{safeShop}</div>
                    <div className="text-[10px] text-slate-500">
                      {safeCity} • {category.shortLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Close bill receipt"
                    onClick={() => setShowBill(false)}
                    className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="py-2.5 space-y-1.5 overflow-y-auto text-[11px]">
                  {cart.lines.length === 0 ? (
                    <p className="text-slate-500 text-center py-4">
                      Tap &ldquo;+ Add&rdquo; on any item to generate a live itemized bill.
                    </p>
                  ) : (
                    cart.lines.map((line) => (
                      <div key={line.item.id} className="flex items-center justify-between gap-2">
                        <div className="min-w-0 truncate">
                          <span className="font-bold">{line.qty}×</span> {line.item.name}
                          {line.variant ? (
                            <span className="text-[10px] text-slate-500"> ({line.variant})</span>
                          ) : null}
                        </div>
                        <span className="font-bold tabular-nums shrink-0">
                          {formatRupees(line.lineTotal)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <div className="border-t border-dashed border-slate-300 pt-2 flex items-center justify-between text-xs font-extrabold">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatRupees(cart.subtotal)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowBill(false);
                    onOrderThisApp(billSummaryText);
                  }}
                  className="mt-2.5 w-full py-2 rounded-lg bg-slate-900 text-white text-[11px] font-bold cursor-pointer hover:bg-slate-800"
                >
                  Order This Exact App
                </button>
              </div>
            </div>
          )}

          {/* Home gesture indicator */}
          <div className={`py-1.5 flex justify-center ${isLight ? 'bg-white' : 'bg-[#0B0F18]'}`}>
            <div className={`w-24 h-1 rounded-full ${isLight ? 'bg-slate-300' : 'bg-white/25'}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
