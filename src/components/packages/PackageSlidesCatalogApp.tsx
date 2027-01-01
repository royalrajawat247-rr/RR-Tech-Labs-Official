import {
  CheckCircle2,
  Home,
  LayoutGrid,
  MessageCircle,
  Minus,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  Sun,
  Zap,
} from 'lucide-react';
import {
  ANTI_ALIAS_TILT_STYLE,
  BicubicCroppedImg,
  PKG_MOCKUP_ASSETS,
  StudioPhotoBackdrop,
  TitaniumPhoneFrame,
} from './MockupDevicePrimitives';
import { SupersampledTiltedMockupLayer } from './SupersampledTiltedMockups';

const PRODUCTS = [
  {
    name: '65W GaN Charger',
    price: '₹1,299',
    stock: 'In Stock',
    stockTone: 'emerald',
    img: PKG_MOCKUP_ASSETS.ganCharger,
    pos: 'center center',
    cat: 'Chargers',
  },
  {
    name: 'ANC Earbuds',
    price: '₹1,899',
    stock: 'In Stock',
    stockTone: 'emerald',
    img: PKG_MOCKUP_ASSETS.ancEarbuds,
    pos: 'center center',
    cat: 'Audio',
  },
  {
    name: '20K Power Bank',
    price: '₹1,499',
    stock: '4 Left',
    stockTone: 'amber',
    img: PKG_MOCKUP_ASSETS.powerBankCable,
    pos: 'center center',
    crop: { sx: 0.0, sy: 0.08, sw: 0.54, sh: 0.84 },
    cat: 'Power',
  },
  {
    name: '100W Cable',
    price: '₹349',
    stock: 'In Stock',
    stockTone: 'emerald',
    img: PKG_MOCKUP_ASSETS.powerBankCable,
    pos: 'center center',
    crop: { sx: 0.48, sy: 0.14, sw: 0.52, sh: 0.78 },
    cat: 'Cables',
  },
] as const;

/**
 * Package 02 — Catalog / Rate-List Web App (₹2,000 – ₹3,500)
 * 5 photorealistic 1920×1080 supersampled studio mockups proving each checkmark feature directly.
 */
export function PackageSlidesCatalogApp({ slideIndex }: { slideIndex: number }) {
  /* Slide 1/5: Dual angled smartphones showing mobile-first storefront layout + category tabs + sticky bottom bar */
  if (slideIndex === 0) {
    const fallbackPhones = (
      <>
        {/* Left Phone: Home Storefront Grid */}
        <div
          className="absolute left-[225px] top-[50px]"
          style={{
            transform: 'perspective(1500px) rotateY(15deg) rotateX(5deg) rotateZ(-2deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[318px] h-[616px]" screenBg="#090D14">
            <div className="h-full flex flex-col pt-[44px] text-white">
              <div className="px-4 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono text-emerald-300">MOBILE STOREFRONT</div>
                  <div className="font-display font-bold text-[19px]">Sharma Tech Hub</div>
                </div>
                <div className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center relative">
                  <ShoppingBag className="w-4 h-4 text-emerald-300" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 text-[#03150D] text-[10px] font-bold flex items-center justify-center">
                    2
                  </span>
                </div>
              </div>

              {/* Category Tabs */}
              <div className="mt-3 px-4 flex items-center gap-2 text-[11px] font-semibold">
                <span className="px-3 py-1 rounded-full bg-emerald-400 text-[#03150D]">All</span>
                <span className="px-3 py-1 rounded-full bg-white/[0.08] text-slate-200">Chargers</span>
                <span className="px-3 py-1 rounded-full bg-white/[0.08] text-slate-200">Audio</span>
                <span className="px-3 py-1 rounded-full bg-white/[0.08] text-slate-200">Cables</span>
              </div>

              {/* Product Cards */}
              <div className="mt-3 px-4 grid grid-cols-2 gap-2.5 flex-1">
                {PRODUCTS.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-2xl overflow-hidden border border-white/12 bg-white/[0.05] flex flex-col"
                  >
                    <div className="h-[116px] w-full overflow-hidden bg-black">
                      <BicubicCroppedImg
                        src={p.img}
                        alt={p.name}
                        crop={'crop' in p ? p.crop : undefined}
                        className="w-full h-full object-cover"
                        style={{ objectPosition: p.pos }}
                      />
                    </div>
                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                      <div className="text-[11.5px] font-bold text-white leading-tight truncate">
                        {p.name}
                      </div>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-[12.5px] font-mono font-bold text-emerald-300 tabular-nums">
                          {p.price}
                        </span>
                        <span className="w-5 h-5 rounded-md bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-[13px] font-bold">
                          +
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sticky Bottom Bar */}
              <div className="h-[58px] px-5 bg-[#0E131D]/95 border-t border-white/12 flex items-center justify-between text-[10px]">
                <div className="flex flex-col items-center gap-0.5 text-emerald-300 font-bold">
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-slate-400">
                  <LayoutGrid className="w-4 h-4" />
                  <span>Catalog</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-slate-400">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cart (2)</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 text-emerald-400">
                  <MessageCircle className="w-4 h-4" />
                  <span>Order</span>
                </div>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>

        {/* Right Phone: Featured Product & Category Stream */}
        <div
          className="absolute right-[225px] top-[58px]"
          style={{
            transform: 'perspective(1500px) rotateY(-15deg) rotateX(5deg) rotateZ(2deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[318px] h-[616px]" screenBg="#090D14">
            <div className="h-full flex flex-col pt-[44px] text-white">
              {/* Promo Banner */}
              <div className="mx-4 rounded-2xl overflow-hidden relative h-[155px] border border-emerald-400/35">
                <img
                  src={PKG_MOCKUP_ASSETS.ancEarbuds}
                  alt="ANC Earbuds featured banner"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent p-4 flex flex-col justify-end">
                  <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider">
                    Trending Audio
                  </span>
                  <div className="font-display font-bold text-[19px] leading-tight">
                    ANC Earbuds
                  </div>
                  <div className="text-[13px] font-mono font-bold text-emerald-300 tabular-nums">
                    ₹1,899 • Ready Stock
                  </div>
                </div>
              </div>

              {/* Quick List */}
              <div className="px-4 mt-4 space-y-2.5 flex-1">
                <div className="text-[12px] font-bold text-slate-300 uppercase tracking-wider">
                  Fast-Moving Rate List
                </div>
                {PRODUCTS.slice(0, 3).map((p) => (
                  <div
                    key={p.name}
                    className="rounded-2xl p-2 bg-white/[0.05] border border-white/10 flex items-center gap-3"
                  >
                    <BicubicCroppedImg
                      src={p.img}
                      alt={p.name}
                      crop={'crop' in p ? p.crop : undefined}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 bg-black"
                      style={{ objectPosition: p.pos }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-bold text-white truncate">{p.name}</div>
                      <div className="text-[11px] text-emerald-300">{p.stock}</div>
                    </div>
                    <div className="text-[14px] font-mono font-bold text-white tabular-nums pr-1">
                      {p.price}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sticky Checkout Strip */}
              <div className="mx-4 mb-3 rounded-2xl bg-emerald-500 text-[#03150D] px-4 py-3 flex items-center justify-between font-bold text-[12.5px] shadow-xl">
                <span>2 Items • ₹3,198</span>
                <span>Checkout →</span>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </>
    );

    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.32} accent="emerald">
        <div className="w-full h-full relative">
          <SupersampledTiltedMockupLayer
            variant="catalog-mobile-storefront"
            alt="Sharma Tech Hub mobile storefront dual phones mockup"
            fallback={fallbackPhones}
          />
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 2/5: Split side-by-side studio mockup proving live Light & Dark theme switcher on exact same screen */
  if (slideIndex === 1) {
    const renderRateScreen = (mode: 'light' | 'dark') => {
      const isLight = mode === 'light';
      return (
        <div
          className={`w-full h-full pt-[48px] px-5 pb-5 flex flex-col ${
            isLight ? 'bg-[#F8FAFC] text-slate-900' : 'bg-[#070A11] text-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div
                className={`text-[10.5px] font-mono font-bold uppercase tracking-wider ${
                  isLight ? 'text-indigo-600' : 'text-emerald-300'
                }`}
              >
                {isLight ? 'Light Mode' : 'Dark Mode'}
              </div>
              <div className="font-display font-bold text-[19px]">Accessories Rate List</div>
            </div>
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center border ${
                isLight
                  ? 'bg-white border-slate-200 text-amber-500 shadow-sm'
                  : 'bg-white/10 border-white/15 text-sky-300'
              }`}
            >
              {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </div>
          </div>

          <div className="mt-4 space-y-2.5 flex-1">
            {PRODUCTS.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-2.5 flex items-center gap-3 border ${
                  isLight
                    ? 'bg-white border-slate-200 shadow-sm'
                    : 'bg-white/[0.05] border-white/10'
                }`}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  referrerPolicy="no-referrer"
                  className="w-[54px] h-[54px] rounded-xl object-cover shrink-0 bg-black"
                  style={{ objectPosition: p.pos }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold truncate">{p.name}</div>
                  <div className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {p.cat} • {p.stock}
                  </div>
                </div>
                <div
                  className={`text-[14px] font-mono font-bold tabular-nums pr-1 ${
                    isLight ? 'text-indigo-700' : 'text-emerald-300'
                  }`}
                >
                  {p.price}
                </div>
              </div>
            ))}
          </div>

          <div
            className={`mt-3 h-[44px] rounded-2xl flex items-center justify-center gap-2 font-bold text-[13px] ${
              isLight ? 'bg-slate-900 text-white' : 'bg-emerald-500 text-[#03150D]'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            Order on WhatsApp
          </div>
        </div>
      );
    };

    return (
      <div className="relative w-full h-full flex">
        {/* Left Half: Bright Studio Light Theme */}
        <div className="relative w-1/2 h-full bg-gradient-to-br from-[#EEF2F7] via-[#DDE5EE] to-[#CBD5E1] flex items-center justify-center">
          <div className="mr-6">
            <TitaniumPhoneFrame className="w-[330px] h-[630px]" lightChrome screenBg="#F8FAFC">
              {renderRateScreen('light')}
            </TitaniumPhoneFrame>
          </div>
          <div className="absolute left-6 bottom-[46px] px-4 py-1.5 rounded-full bg-slate-900 text-white text-[13px] font-bold flex items-center gap-2 shadow-lg">
            <Sun className="w-4 h-4 text-amber-400" /> Daylight Light Theme
          </div>
        </div>

        {/* Right Half: Pure AMOLED Studio Dark Theme */}
        <div className="relative w-1/2 h-full bg-gradient-to-bl from-[#0E1320] via-[#06080E] to-[#000000] flex items-center justify-center">
          <div className="ml-6">
            <TitaniumPhoneFrame className="w-[330px] h-[630px]" screenBg="#070A11">
              {renderRateScreen('dark')}
            </TitaniumPhoneFrame>
          </div>
          <div className="absolute right-6 bottom-[46px] px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-[13px] font-bold flex items-center gap-2 shadow-lg">
            <Moon className="w-4 h-4 text-sky-300" /> AMOLED Dark Theme
          </div>
        </div>

        {/* Center Switcher Pill Divider */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-amber-300/60 via-white to-sky-400/70 z-20" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[86px] h-[44px] rounded-full bg-[#0C0F16] border-2 border-white/80 shadow-[0_14px_34px_rgba(0,0,0,0.65)] px-2.5 flex items-center justify-between">
          <Sun className="w-5 h-5 text-amber-400" />
          <Moon className="w-5 h-5 text-sky-300" />
        </div>
      </div>
    );
  }

  /* Slide 3/5: Sharp 2x2 product catalog cards with realistic electronics photos & stock badges */
  if (slideIndex === 2) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.42} accent="blue">
        <div className="h-full w-full px-[84px] py-[56px] flex flex-col justify-between">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[13px] font-mono uppercase tracking-[0.22em] text-sky-300">
                Full Catalog Showcase • 2×2 Grid
              </div>
              <h3 className="mt-1 font-display text-[34px] font-bold text-white tracking-tight">
                Live Electronics Rate-List Cards
              </h3>
            </div>
            <div className="text-[14px] text-slate-300 font-medium">
              Real product photography • Stock status • Direct ₹ pricing
            </div>
          </div>

          <div className="grid grid-cols-4 gap-5 flex-1 mt-6 items-stretch">
            {PRODUCTS.map((p) => (
              <div
                key={p.name}
                className="rounded-[26px] overflow-hidden border border-white/15 bg-[#0A0D14]/92 shadow-[0_28px_60px_rgba(0,0,0,0.85)] flex flex-col"
              >
                <div className="relative h-[290px] w-full overflow-hidden bg-black">
                  <BicubicCroppedImg
                    src={p.img}
                    alt={p.name}
                    crop={'crop' in p ? p.crop : undefined}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: p.pos }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-black/25" />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[12px] font-bold shadow-md ${
                      p.stockTone === 'emerald'
                        ? 'bg-emerald-500 text-[#03150D]'
                        : 'bg-amber-400 text-[#1F1202]'
                    }`}
                  >
                    {p.stock}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[12px] font-mono uppercase tracking-wider text-slate-400">
                      {p.cat}
                    </div>
                    <div className="mt-1 font-display font-bold text-[22px] text-white leading-tight">
                      {p.name}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono font-bold text-[26px] text-emerald-300 tabular-nums">
                      {p.price}
                    </span>
                    <span className="px-3.5 py-2 rounded-xl bg-sky-500/20 border border-sky-400/45 text-[13px] font-bold text-sky-200">
                      Add +
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 4/5: Fast product detail sheet with quantity selector, total calculation & pre-filled "Order on WhatsApp" */
  if (slideIndex === 3) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.34} accent="emerald">
        {/* Left Explanatory Callout */}
        <div className="absolute left-[84px] top-[190px] w-[420px] text-white">
          <div className="text-[14px] font-mono uppercase tracking-[0.22em] text-emerald-300">
            Zero-Friction Ordering
          </div>
          <h3 className="mt-3 font-display text-[42px] font-bold leading-[1.08] tracking-tight">
            Instant Quantity Math &amp; WhatsApp Order
          </h3>
          <p className="mt-3.5 text-[18px] leading-relaxed text-slate-200/85">
            Customers pick quantity, see the live ₹ total immediately, and tap once to open WhatsApp with the exact item name and price pre-filled.
          </p>
          <div className="mt-6 rounded-2xl border border-emerald-400/40 bg-[#05140E]/90 p-4 font-mono text-[14px] text-emerald-200 leading-relaxed">
            <div className="text-[11px] text-emerald-400 uppercase tracking-wider mb-1">
              Pre-Filled WhatsApp Message
            </div>
            &ldquo;Hi! Order: 2× 65W GaN Charger (₹1,299) — Total ₹2,598. Please confirm delivery.&rdquo;
          </div>
        </div>

        {/* Right Phone: Fast Product Detail Sheet */}
        <div
          className="absolute right-[160px] top-[40px]"
          style={{
            transform: 'perspective(1500px) rotateY(-12deg) rotateX(5deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[348px] h-[646px]" screenBg="#080B12">
            <div className="h-full flex flex-col text-white">
              {/* Top Product Studio Photo */}
              <div className="relative h-[268px] w-full bg-black overflow-hidden">
                <img
                  src={PKG_MOCKUP_ASSETS.ganCharger}
                  alt="65W GaN Charger detail"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-black/35" />
                <span className="absolute bottom-4 left-5 px-3 py-1 rounded-full bg-emerald-500 text-[#03150D] text-[11px] font-bold">
                  In Stock • Fast Dispatch
                </span>
              </div>

              {/* Detail Sheet Body */}
              <div className="flex-1 px-5 pt-2 pb-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display font-bold text-[22px] leading-tight">
                        65W GaN Charger
                      </div>
                      <div className="text-[12px] text-slate-400 mt-0.5">
                        Dual USB-C PD • Universal Voltage
                      </div>
                    </div>
                    <div className="font-mono font-bold text-[20px] text-sky-300 tabular-nums">
                      ₹1,299
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 flex items-center justify-between">
                    <span className="text-[14px] font-semibold text-slate-200">Quantity</span>
                    <div className="flex items-center gap-4">
                      <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                        <Minus className="w-4 h-4" />
                      </span>
                      <span className="font-mono font-bold text-[20px] tabular-nums w-6 text-center">
                        2
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-emerald-500/25 border border-emerald-400/50 text-emerald-300 flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Live Total Calculation */}
                  <div className="mt-3.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 space-y-1.5 text-[13px]">
                    <div className="flex justify-between text-slate-300 tabular-nums">
                      <span>2 × ₹1,299</span>
                      <span className="font-mono">₹2,598</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Store Pickup</span>
                      <span className="text-emerald-300 font-semibold">Free</span>
                    </div>
                    <div className="pt-1.5 border-t border-white/15 flex justify-between items-center text-[16px] font-bold">
                      <span>Total Payable</span>
                      <span className="font-mono text-emerald-300 text-[19px] tabular-nums">
                        ₹2,598
                      </span>
                    </div>
                  </div>
                </div>

                {/* Direct Order on WhatsApp Button */}
                <div className="h-[54px] rounded-2xl bg-[#25D366] text-[#03180B] font-extrabold text-[15px] flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(37,211,102,0.45)]">
                  <MessageCircle className="w-5 h-5" />
                  Order on WhatsApp
                </div>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 5/5: Shop owner's phone showing quick rate-list search & instant category filter */
  return (
    <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.32} accent="violet">
      <div className="h-full w-full flex items-center justify-between px-[95px]">
        {/* Upright angled Owner Phone */}
        <div
          style={{
            transform: 'perspective(1500px) rotateY(13deg) rotateX(5deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[356px] h-[646px]" screenBg="#0A0D14">
            <div className="h-full pt-[46px] px-5 pb-5 flex flex-col text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono text-purple-300">OWNER QUICK VIEW</div>
                  <div className="font-display font-bold text-[20px]">Rate-List Search</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-bold text-emerald-300">
                  <Zap className="w-3 h-3" /> 0.4s
                </span>
              </div>

              {/* Search Input */}
              <div className="mt-4 h-[48px] rounded-2xl bg-white/[0.08] border border-sky-400/60 px-4 flex items-center gap-2.5 shadow-[0_0_20px_rgba(56,189,248,0.18)]">
                <Search className="w-4 h-4 text-sky-300 shrink-0" />
                <span className="text-[14px] text-white font-medium">
                  GaN Charger<span className="text-sky-400 ml-0.5">|</span>
                </span>
              </div>

              {/* Instant Category Filter Pills */}
              <div className="mt-3.5 flex items-center gap-2 text-[12px] font-bold">
                <span className="px-3.5 py-1.5 rounded-full bg-sky-500 text-[#02121D] shadow-md">
                  Chargers
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/12 text-slate-300">
                  Audio
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/12 text-slate-300">
                  Cables
                </span>
              </div>

              {/* Filtered Live Results */}
              <div className="mt-4 space-y-3 flex-1">
                {[
                  {
                    name: '65W GaN Dual USB-C',
                    sku: 'SKU-CH65 • 18 pcs',
                    price: '₹1,299',
                    img: PKG_MOCKUP_ASSETS.ganCharger,
                    pos: 'center center',
                  },
                  {
                    name: '33W PD Turbo Adapter',
                    sku: 'SKU-CH33 • 24 pcs',
                    price: '₹699',
                    img: PKG_MOCKUP_ASSETS.ganCharger,
                    pos: 'center top',
                  },
                  {
                    name: '100W Braided Cable',
                    sku: 'SKU-CB100 • 42 pcs',
                    price: '₹349',
                    img: PKG_MOCKUP_ASSETS.powerBankCable,
                    pos: '88% 58%',
                  },
                ].map((row) => (
                  <div
                    key={row.sku}
                    className="rounded-2xl p-3 bg-white/[0.06] border border-white/12 flex items-center gap-3"
                  >
                    <img
                      src={row.img}
                      alt={row.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover shrink-0 bg-black"
                      style={{ objectPosition: row.pos }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-bold text-white truncate">{row.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{row.sku}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[15px] font-mono font-bold text-emerald-300 tabular-nums">
                        {row.price}
                      </div>
                      <div className="text-[10.5px] text-sky-300 font-semibold">Share</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[12px] text-slate-300">
                <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> Instant filter active
                </span>
                <span className="font-mono">3 / 48 items</span>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>

        {/* Right Copy */}
        <div className="w-[450px] text-white">
          <div className="text-[14px] font-mono uppercase tracking-[0.22em] text-purple-300">
            Instant Search &amp; Filter
          </div>
          <h3 className="mt-3 font-display text-[44px] font-bold leading-[1.07] tracking-tight">
            Find Any Price in Half a Second
          </h3>
          <p className="mt-3.5 text-[19px] leading-relaxed text-slate-200/85">
            Quote customers instantly at the counter using fast keyword search and one-tap category chips — Chargers, Audio, and Cables load with zero lag.
          </p>
        </div>
      </div>
    </StudioPhotoBackdrop>
  );
}
