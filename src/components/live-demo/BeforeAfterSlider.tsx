import { useRef, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  MessageCircle,
  MoveHorizontal,
  Phone,
  Check,
} from 'lucide-react';
import { PKG_MOCKUP_ASSETS } from '../packages/MockupDevicePrimitives';

interface BeforeAfterSliderProps {
  shopName: string;
  city: string;
  accentHex?: string;
  heroVisualKey?: string;
}

const AFTER_PRODUCTS = [
  {
    id: 'gan-65w',
    name: '65W GaN Charger',
    price: '₹1,299',
    tag: 'Fast PD • Ready',
    img: PKG_MOCKUP_ASSETS.ganCharger,
  },
  {
    id: 'anc-earbuds',
    name: 'ANC Wireless Earbuds',
    price: '₹1,899',
    tag: '38dB ANC • BT 5.3',
    img: PKG_MOCKUP_ASSETS.ancEarbuds,
  },
] as const;

export function BeforeAfterSlider({
  shopName,
  city,
}: BeforeAfterSliderProps) {
  const [splitPct, setSplitPct] = useState(50);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const safeShop = shopName.trim() || 'Verma Electronics';
  const safeCity = city.trim() || 'Gomti Nagar, Lucknow';

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, raw)));
  };

  const toggleAdded = (id: string, e: React.PointerEvent | React.MouseEvent) => {
    e.stopPropagation();
    setAddedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      data-testid="before-after-slider-card"
      className="rounded-2xl border border-white/12 p-3.5 sm:p-4"
      style={{
        backgroundColor: 'rgba(10, 10, 15, 0.56)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="font-display text-sm sm:text-base font-bold text-white">
            Before vs After Transformation
          </h3>
          <p className="text-[11px] text-gray-400">
            Drag the handle to compare a cluttered basic page against RR Tech Labs Full HD UI
          </p>
        </div>
        <span className="text-[11px] font-semibold text-sky-300 tabular-nums">
          {Math.round(splitPct)}% After View
        </span>
      </div>

      <div
        ref={trackRef}
        data-testid="before-after-stage"
        className="relative w-full min-h-[250px] sm:min-h-0 sm:aspect-[16/9] rounded-xl overflow-hidden border border-white/15 select-none touch-none cursor-ew-resize bg-black"
        style={{ '--pos': `${splitPct}%` } as React.CSSProperties}
        onPointerDown={(e) => {
          const target = e.target as HTMLElement | null;
          if (target?.closest('button, a')) return;
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
      >
        {/* Base Layer: BEFORE — Basic Cluttered Page (Kept As-Is) */}
        <div className="absolute inset-0 bg-[#E7E5DF] text-[#222222] p-3 sm:p-6 flex flex-col justify-between">
          <div className="border-2 border-dashed border-gray-500/70 bg-yellow-100/90 px-3 py-2 text-[10px] sm:text-xs font-serif">
            <span className="font-bold uppercase text-red-700">WELCOME TO {safeShop}!!</span>{' '}
            <span>Call only for prices • No photo menu • Slow PDF download</span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 my-auto py-2">
            {[
              'Item #1 — Call for rate',
              'Item #2 — Price not listed',
              'Item #3 — Send WhatsApp msg',
              'Item #4 — Open PDF (18 MB)',
            ].map((line) => (
              <div
                key={line}
                className="bg-white border border-gray-400 p-2 sm:p-3 text-[9px] sm:text-xs font-serif text-gray-700"
              >
                <div className="w-full h-5 sm:h-10 bg-gray-300 mb-1.5 flex items-center justify-center text-[8px] sm:text-[10px] text-gray-500">
                  [No HD Photo]
                </div>
                <div className="font-semibold leading-tight truncate">{line}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[9px] sm:text-xs font-serif text-gray-600 border-t border-gray-400 pt-1.5">
            <span>{safeCity}</span>
            <span>Plain Unstyled Page</span>
          </div>

          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 text-white text-[10px] font-bold">
            Basic Cluttered Page
          </span>
        </div>

        {/* Top Clipped Layer: AFTER — Realistic Storefront Screen (Uses clip-path inset so width never shrinks) */}
        <div
          data-testid="before-after-after-pane"
          className="absolute inset-0 w-full h-full bg-[#06080E] text-white overflow-hidden"
          style={{
            clipPath: 'inset(0 calc(100% - var(--pos)) 0 0)',
          }}
        >
          {/* Ambient studio glow behind the miniature storefront screen */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 28% 18%, rgba(56,189,248,0.16), transparent 65%), radial-gradient(ellipse 65% 55% at 78% 82%, rgba(16,185,129,0.14), transparent 70%)',
            }}
          />

          {/* Full-width Fixed Miniature Storefront UI Container */}
          <div className="relative z-10 w-full h-full p-2.5 sm:p-4 flex flex-col justify-between gap-2 bg-[#0A0E17]/92">
            {/* Clean Storefront Top Bar */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-black/75 px-2.5 sm:px-3.5 py-1.5 sm:py-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-gradient-to-br from-sky-500/30 to-emerald-500/25 border border-sky-400/50 flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-300" />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-[11px] sm:text-sm font-extrabold text-white leading-tight truncate">
                    {safeShop}
                  </div>
                  <div className="text-[9px] sm:text-[10.5px] text-sky-300 font-semibold leading-tight truncate">
                    {safeCity} • Verified
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 px-2 py-0.5 sm:py-1 rounded-full bg-emerald-500/15 border border-emerald-400/45 text-[9px] sm:text-[10.5px] font-bold text-emerald-300 whitespace-nowrap shrink-0 tabular-nums">
                <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                <span>10:00 AM – 9:30 PM</span>
              </div>
            </div>

            {/* 2 Real High-Resolution Product Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 flex-1 min-h-0">
              {AFTER_PRODUCTS.map((item) => {
                const isAdded = Boolean(addedIds[item.id]);
                return (
                  <div
                    key={item.id}
                    data-testid={`after-product-${item.id}`}
                    className="rounded-xl border border-white/12 bg-black/72 overflow-hidden flex flex-col justify-between shadow-lg"
                  >
                    <div className="relative flex-1 min-h-[62px] sm:min-h-[86px] bg-black overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{ imageRendering: 'auto' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" />
                      <span className="absolute bottom-1.5 left-2 px-1.5 py-0.5 rounded bg-black/75 border border-white/15 text-[8.5px] sm:text-[9.5px] font-semibold text-gray-200">
                        {item.tag}
                      </span>
                    </div>

                    <div className="p-2 sm:p-2.5 flex items-center justify-between gap-1.5 bg-[#0C111C]">
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-xs font-bold text-white leading-tight truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] sm:text-[13px] font-mono font-extrabold text-emerald-300 tabular-nums mt-0.5">
                          {item.price}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => toggleAdded(item.id, e)}
                        className={`shrink-0 inline-flex items-center gap-0.5 px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-emerald-500 text-black'
                            : 'bg-sky-500/20 border border-sky-400/60 text-sky-100 hover:bg-sky-500/35'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Added</span>
                          </>
                        ) : (
                          <span>+ Add</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Docked Action Row */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="h-8 sm:h-9 rounded-xl border border-sky-400/55 bg-sky-500/20 hover:bg-sky-500/30 text-sky-100 text-[10.5px] sm:text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                <span>Call Now</span>
              </button>

              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="h-8 sm:h-9 rounded-xl bg-[#25D366] hover:bg-[#22c55e] text-[#03180B] text-[10.5px] sm:text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(37,211,102,0.35)] cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp Order</span>
              </button>
            </div>
          </div>
        </div>

        {/* Draggable Split Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] z-20 pointer-events-none"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-black shadow-xl flex items-center justify-center border-2 border-black/15">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        <input
          type="range"
          min={8}
          max={92}
          value={Math.round(splitPct)}
          aria-label="Adjust Before vs After comparison slider"
          data-testid="before-after-range"
          onChange={(e) => setSplitPct(Number(e.target.value))}
          className="sr-only"
        />
      </div>
    </div>
  );
}
