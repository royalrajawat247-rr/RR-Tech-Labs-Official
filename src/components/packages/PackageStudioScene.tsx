import {
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Monitor,
  Navigation,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  UserPlus,
  Wifi,
} from 'lucide-react';
import type { ServicePackageItem } from '../../utils/servicePackages';

interface PackageStudioSceneProps {
  packageId: ServicePackageItem['id'];
  slideIndex: number;
  expanded?: boolean;
}

/**
 * Renders 15 genuinely distinct dark-studio 3D product hardware scenes
 * (5 scenes per package × 3 packages) with obsidian reflections, soft contact shadows,
 * zero background text clutter, and crisp realistic surfaces.
 */
export function PackageStudioScene({
  packageId,
  slideIndex,
  expanded = false,
}: PackageStudioSceneProps) {
  const scale = expanded ? 'scale-[1.18] sm:scale-[1.28]' : '';

  /* ── PACKAGE 01: Digital Business Card + WhatsApp Link Page ───────────────── */
  if (packageId === 'digital-card') {
    if (slideIndex === 0) {
      // 1/5 Matte-black metallic NFC business card on dark slate ("Verma Electronics • Gomti Nagar, Lucknow")
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div className="relative w-[76%] max-w-[244px] h-[68%] rounded-2xl overflow-hidden border border-amber-300/45 shadow-[0_22px_34px_-10px_rgba(0,0,0,0.98),0_0_24px_-8px_rgba(251,191,36,0.3)]"
            style={{
              transform: 'perspective(680px) rotateX(18deg) rotateY(-14deg) rotateZ(-3deg)',
            }}
          >
            <img
              src="/src/assets/images/pkg_nfc_card_1798447920031.jpg"
              alt="Matte-black NFC card render"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/35 to-amber-500/10" />
            <div className="relative z-10 h-full p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-1.5 py-0.5 rounded bg-amber-400/15 border border-amber-300/40 text-[8px] font-mono tracking-wider text-amber-200">
                  SMART NFC
                </span>
                <Wifi className="w-3.5 h-3.5 text-amber-300 rotate-90" />
              </div>
              <div>
                <div className="font-display font-bold text-[12px] tracking-tight text-amber-100 drop-shadow">
                  Verma Electronics
                </div>
                <div className="text-[8.5px] text-amber-200/85 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 shrink-0" />
                  <span>Gomti Nagar, Lucknow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (slideIndex === 1) {
      // 2/5 Angled smartphone showing 1-tap Call, WhatsApp, and Directions glass buttons
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div
            className="w-[46%] max-w-[138px] h-[84%] rounded-[18px] border border-slate-300/30 bg-gradient-to-b from-[#0C1220] via-[#06080F] to-[#020307] p-2 shadow-[0_20px_32px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.22)] flex flex-col justify-between"
            style={{
              transform: 'perspective(640px) rotateY(-18deg) rotateX(8deg)',
            }}
          >
            <div className="mx-auto w-8 h-1 rounded-full bg-white/20" />
            <div className="text-center my-0.5">
              <div className="text-[9.5px] font-display font-bold text-white leading-tight">Verma Electronics</div>
              <div className="text-[7px] text-sky-300/85">Instant Business Page</div>
            </div>
            <div className="space-y-1">
              <div className="px-2 py-1 rounded-lg border border-sky-400/40 bg-sky-500/15 flex items-center gap-1.5 text-[8px] font-semibold text-sky-100">
                <Phone className="w-2.5 h-2.5 text-sky-300" />
                <span>1-Tap Call</span>
              </div>
              <div className="px-2 py-1 rounded-lg border border-emerald-400/45 bg-emerald-500/18 flex items-center gap-1.5 text-[8px] font-semibold text-emerald-100">
                <MessageCircle className="w-2.5 h-2.5 text-emerald-300" />
                <span>WhatsApp Chat</span>
              </div>
              <div className="px-2 py-1 rounded-lg border border-purple-400/40 bg-purple-500/15 flex items-center gap-1.5 text-[8px] font-semibold text-purple-100">
                <Navigation className="w-2.5 h-2.5 text-purple-300" />
                <span>Directions</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (slideIndex === 2) {
      // 3/5 Laser-engraved brass/obsidian QR stand on a shop counter
      return (
        <div className={`relative w-full h-full flex flex-col items-center justify-center ${scale}`}>
          <div
            className="w-[44%] max-w-[126px] h-[68%] rounded-xl border border-amber-300/50 bg-gradient-to-b from-zinc-900 via-[#09090E] to-black p-2 shadow-[0_18px_28px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(253,230,138,0.35)] flex flex-col items-center justify-between"
            style={{
              transform: 'perspective(620px) rotateX(10deg) rotateY(14deg)',
            }}
          >
            <span className="text-[7px] font-mono tracking-widest text-amber-300">SCAN TO CONNECT</span>
            <div className="w-14 h-14 rounded-lg border border-amber-300/40 bg-black flex items-center justify-center shadow-inner">
              <QrCode className="w-10 h-10 text-amber-200" strokeWidth={1.6} />
            </div>
            <span className="text-[7.5px] font-display font-bold text-white">Verma Electronics</span>
          </div>
          {/* Brass Pedestal Base */}
          <div className="w-[48%] max-w-[140px] h-2 rounded-b-md bg-gradient-to-r from-amber-700/70 via-amber-300/80 to-amber-700/70 shadow-[0_8px_18px_rgba(0,0,0,0.95)]" />
        </div>
      );
    }

    if (slideIndex === 3) {
      // 4/5 Dark-mode map pin card highlighting location route & daily hours (10:00 AM - 9:30 PM)
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div
            className="w-[74%] max-w-[238px] h-[72%] rounded-xl border border-sky-400/35 bg-[#070B14] p-2.5 shadow-[0_20px_30px_rgba(0,0,0,0.95)] flex flex-col justify-between relative overflow-hidden"
            style={{ transform: 'perspective(680px) rotateX(10deg) rotateY(-10deg)' }}
          >
            {/* Dark Street Vector Lines */}
            <svg viewBox="0 0 220 90" className="absolute inset-0 w-full h-full opacity-35" fill="none">
              <path d="M0 24H220M0 62H220M52 0V90M148 0V90" stroke="#38BDF8" strokeWidth="1" />
              <path d="M26 76 C68 68, 92 22, 162 28" stroke="#34D399" strokeWidth="2.5" strokeDasharray="4 3" />
            </svg>
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-full bg-black/80 border border-sky-400/40 text-[8px] font-semibold text-sky-200 inline-flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-sky-400" />
                Gomti Nagar, Lucknow
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-[7.5px] font-bold text-emerald-300">
                OPEN
              </span>
            </div>
            <div className="relative z-10 rounded-lg border border-white/15 bg-black/85 px-2.5 py-1.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[8px] text-slate-200">
                <Clock className="w-2.5 h-2.5 text-amber-300" />
                10:00 AM - 9:30 PM
              </span>
              <span className="text-[7.5px] font-mono text-sky-300">4.9★ Route</span>
            </div>
          </div>
        </div>
      );
    }

    // 5/5 Shareable vCard contact sheet saving directly into phone contacts
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
        <div
          className="w-[70%] max-w-[224px] h-[72%] rounded-xl border border-emerald-400/35 bg-gradient-to-br from-[#0A111A] via-[#06080E] to-black p-2.5 shadow-[0_20px_32px_rgba(0,0,0,0.95)] flex flex-col justify-between"
          style={{ transform: 'perspective(660px) rotateX(8deg) rotateY(10deg)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-purple-500 flex items-center justify-center font-display font-bold text-[10px] text-black shrink-0">
              VE
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-display font-bold text-white truncate">Verma Electronics</div>
              <div className="text-[7.5px] font-mono text-slate-400">+91 98XXX 42108 • .VCF</div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
            <span className="text-[7.5px] text-slate-300">Auto-fill Name &amp; Map</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/50 text-[8px] font-semibold text-emerald-200 inline-flex items-center gap-1 shrink-0">
              <UserPlus className="w-2.5 h-2.5" />
              Save Contact
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* ── PACKAGE 02: Catalog / Rate-List Web App ──────────────────────────────── */
  if (packageId === 'catalog-webapp') {
    if (slideIndex === 0) {
      // 1/5 Dark studio flat-lay of a sleek phone displaying a crisp 2x2 product rate-list grid with ₹ prices
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div
            className="w-[74%] max-w-[238px] h-[74%] rounded-2xl border border-white/20 bg-[#070911] p-2 shadow-[0_22px_34px_rgba(0,0,0,0.95)] flex flex-col justify-between"
            style={{ transform: 'perspective(680px) rotateX(18deg) rotateZ(-4deg)' }}
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-[8.5px] font-display font-bold text-sky-200">Store Rate List</span>
              <span className="text-[7.5px] font-mono text-emerald-300">2x2 Grid</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 flex-1 mt-1">
              {[
                { name: '65W GaN Charger', price: '₹1,299' },
                { name: 'ANC Earbuds', price: '₹1,899' },
                { name: '20K Power Bank', price: '₹1,499' },
                { name: '100W Cable', price: '₹349' },
              ].map((p) => (
                <div key={p.name} className="rounded-lg border border-white/12 bg-white/[0.04] px-1.5 py-1 flex flex-col justify-between">
                  <span className="text-[7.5px] text-slate-200 truncate font-medium">{p.name}</span>
                  <span className="text-[8.5px] font-mono font-bold text-emerald-300">{p.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (slideIndex === 1) {
      // 2/5 Interactive category filter bar showcase (Chargers, Audio, Power Banks, Cables)
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div
            className="w-[78%] max-w-[248px] rounded-xl border border-purple-400/35 bg-[#080A12] p-2.5 shadow-[0_20px_32px_rgba(0,0,0,0.95)] space-y-2"
            style={{ transform: 'perspective(660px) rotateX(10deg) rotateY(-8deg)' }}
          >
            <div className="flex flex-wrap items-center gap-1">
              <span className="px-2 py-0.5 rounded-full bg-sky-500/30 border border-sky-300/60 text-[8px] font-semibold text-white">Chargers</span>
              <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/15 text-[8px] text-slate-300">Audio</span>
              <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/15 text-[8px] text-slate-300">Power Banks</span>
              <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/15 text-[8px] text-slate-300">Cables</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-sky-400/25 bg-black/75 p-1.5">
                <div className="text-[8px] font-semibold text-white">65W GaN Dual</div>
                <div className="text-[8px] font-mono text-sky-300">₹1,299</div>
              </div>
              <div className="rounded-lg border border-sky-400/25 bg-black/75 p-1.5">
                <div className="text-[8px] font-semibold text-white">33W PD Turbo</div>
                <div className="text-[8px] font-mono text-sky-300">₹699</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (slideIndex === 2) {
      // 3/5 Close-up smoked-glass cart summary slab showing itemized ₹ total
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div
            className="w-[72%] max-w-[230px] rounded-xl border border-emerald-400/35 bg-[#060B10] p-2.5 shadow-[0_20px_32px_rgba(0,0,0,0.95)] space-y-1.5"
            style={{ transform: 'perspective(660px) rotateX(9deg) rotateY(10deg)' }}
          >
            <div className="text-[8px] font-mono text-emerald-300 border-b border-white/10 pb-1 flex justify-between">
              <span>CART SUMMARY</span>
              <span>3 ITEMS</span>
            </div>
            <div className="flex justify-between text-[8px] text-slate-200">
              <span>2x 65W GaN Charger</span>
              <span className="font-mono">₹2,598</span>
            </div>
            <div className="flex justify-between text-[8px] text-slate-200">
              <span>1x 100W Braided Cable</span>
              <span className="font-mono">₹349</span>
            </div>
            <div className="pt-1 border-t border-white/15 flex justify-between items-center text-[9.5px] font-bold">
              <span className="text-white">Total Payable</span>
              <span className="font-mono text-emerald-300">₹2,947</span>
            </div>
          </div>
        </div>
      );
    }

    if (slideIndex === 3) {
      // 4/5 One-tap formatted WhatsApp order slip resting on obsidian glass
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
          <div
            className="w-[72%] max-w-[232px] rounded-xl border border-emerald-400/45 bg-[#05100D] p-2.5 shadow-[0_20px_32px_rgba(0,0,0,0.95)] space-y-1.5"
            style={{ transform: 'perspective(660px) rotateX(12deg) rotateY(-8deg)' }}
          >
            <div className="flex items-center justify-between text-[8px] font-semibold text-emerald-300">
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="w-2.5 h-2.5" />
                WhatsApp Order Slip
              </span>
              <span className="font-mono text-emerald-200/75">#RR-204</span>
            </div>
            <div className="rounded-lg bg-black/75 border border-white/10 p-1.5 font-mono text-[7.5px] text-slate-200 leading-relaxed">
              • 1x ANC Earbuds — ₹1,899<br />
              • 1x Power Bank — ₹1,499<br />
              <span className="text-emerald-300 font-bold">Total: ₹3,398</span>
            </div>
          </div>
        </div>
      );
    }

    // 5/5 Light/Dark theme split comparison slab on a clean dark desk
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
        <div
          className="w-[76%] max-w-[242px] h-[68%] rounded-xl overflow-hidden border border-white/25 shadow-[0_22px_34px_rgba(0,0,0,0.95)] grid grid-cols-2"
          style={{ transform: 'perspective(660px) rotateX(12deg) rotateY(8deg)' }}
        >
          <div className="bg-slate-100 text-slate-900 p-2 flex flex-col justify-between">
            <span className="text-[7px] font-bold uppercase tracking-wider text-slate-500">Light Theme</span>
            <div>
              <div className="text-[8.5px] font-bold">65W GaN</div>
              <div className="text-[8.5px] font-mono font-bold text-indigo-600">₹1,299</div>
            </div>
            <span className="text-[7px] px-1.5 py-0.5 rounded bg-slate-900 text-white w-fit">Order</span>
          </div>
          <div className="bg-[#05060B] text-white p-2 flex flex-col justify-between border-l border-purple-400/40">
            <span className="text-[7px] font-bold uppercase tracking-wider text-sky-300">AMOLED Dark</span>
            <div>
              <div className="text-[8.5px] font-bold">65W GaN</div>
              <div className="text-[8.5px] font-mono font-bold text-emerald-300">₹1,299</div>
            </div>
            <span className="text-[7px] px-1.5 py-0.5 rounded bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 w-fit">Order</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── PACKAGE 03: Custom Tool / Portfolio Website ──────────────────────────── */
  if (slideIndex === 0) {
    // 1/5 Angled anodized-aluminum studio monitor displaying a multi-section clinic & coaching site
    return (
      <div className={`relative w-full h-full flex flex-col items-center justify-center ${scale}`}>
        <div
          className="w-[74%] max-w-[238px] h-[64%] rounded-xl overflow-hidden border-2 border-slate-400/45 bg-black shadow-[0_18px_32px_rgba(0,0,0,0.95)] relative"
          style={{ transform: 'perspective(660px) rotateY(-12deg) rotateX(6deg)' }}
        >
          <div className="h-3.5 px-2 bg-zinc-900/95 border-b border-white/10 flex items-center justify-between">
            <span className="text-[7.5px] font-display font-bold text-sky-200">Apex Care Clinic &amp; Academy</span>
            <span className="text-[6.5px] text-emerald-300 font-mono">LIVE PORTAL</span>
          </div>
          <div className="p-2 grid grid-cols-3 gap-1.5">
            <div className="col-span-2 rounded-lg border border-sky-400/25 bg-sky-500/10 p-1.5">
              <div className="text-[8px] font-bold text-white">Clinic &amp; Coaching</div>
              <div className="text-[6.5px] text-slate-300 mt-0.5">Faculty • Services • Inquiry</div>
            </div>
            <div className="rounded-lg border border-purple-400/30 bg-purple-500/12 p-1.5 flex flex-col justify-center items-center">
              <span className="text-[8px] font-mono font-bold text-purple-200">4.9★</span>
              <span className="text-[6.5px] text-slate-400">Rated</span>
            </div>
            <div className="col-span-3 h-5 rounded border border-white/10 bg-white/[0.04] px-2 flex items-center justify-between text-[7px] text-slate-300">
              <span>Multi-section Gallery</span>
              <span className="text-sky-300 font-semibold">Book Visit →</span>
            </div>
          </div>
        </div>
        {/* Anodized Aluminum Monitor Stand */}
        <div className="w-4 h-3 bg-gradient-to-b from-slate-400 to-slate-700" />
        <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-slate-600 via-slate-300 to-slate-600 shadow-[0_6px_12px_rgba(0,0,0,0.9)]" />
      </div>
    );
  }

  if (slideIndex === 1) {
    // 2/5 Sculpted dark glass appointment calendar plate with selectable time slots
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
        <div
          className="w-[74%] max-w-[236px] rounded-xl border border-purple-400/40 bg-[#080912] p-2.5 shadow-[0_20px_32px_rgba(0,0,0,0.95)] space-y-2"
          style={{ transform: 'perspective(660px) rotateX(10deg) rotateY(10deg)' }}
        >
          <div className="flex items-center justify-between text-[8px] font-semibold">
            <span className="text-purple-200">Tue, 30 Dec</span>
            <span className="text-emerald-300 font-mono">Slot Picker</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <span className="py-1 px-2 rounded-lg border border-sky-300/70 bg-sky-500/25 text-center text-[8px] font-mono font-bold text-white">10:30 AM ✓</span>
            <span className="py-1 px-2 rounded-lg border border-white/15 bg-white/[0.04] text-center text-[8px] font-mono text-slate-300">12:00 PM</span>
            <span className="py-1 px-2 rounded-lg border border-white/15 bg-white/[0.04] text-center text-[8px] font-mono text-slate-300">03:30 PM</span>
            <span className="py-1 px-2 rounded-lg border border-white/15 bg-white/[0.04] text-center text-[8px] font-mono text-slate-300">06:00 PM</span>
          </div>
        </div>
      </div>
    );
  }

  if (slideIndex === 2) {
    // 3/5 Interactive project estimate meter slab with clean scope tiers
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
        <div
          className="w-[74%] max-w-[236px] rounded-xl border border-amber-300/40 bg-[#090A10] p-2.5 shadow-[0_20px_32px_rgba(0,0,0,0.95)] space-y-2"
          style={{ transform: 'perspective(660px) rotateX(10deg) rotateY(-10deg)' }}
        >
          <div className="flex items-center justify-between text-[8px]">
            <span className="font-semibold text-amber-200">Scope &amp; Cost Meter</span>
            <span className="font-mono font-bold text-emerald-300">₹5,400</span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-sky-400 via-purple-400 to-amber-300" />
          </div>
          <div className="grid grid-cols-3 gap-1 text-center text-[7px] font-mono">
            <span className="py-0.5 rounded bg-white/[0.05] text-slate-300">Core ₹4,000</span>
            <span className="py-0.5 rounded bg-purple-500/25 border border-purple-400/50 text-purple-100">+Booking</span>
            <span className="py-0.5 rounded bg-sky-500/25 border border-sky-400/50 text-sky-100">+SEO Pack</span>
          </div>
        </div>
      </div>
    );
  }

  if (slideIndex === 3) {
    // 4/5 Responsive phone + tablet + desktop trio on brushed dark slate
    return (
      <div className={`relative w-full h-full flex items-end justify-center pb-5 gap-1.5 ${scale}`}>
        <div className="w-[104px] h-[68px] rounded-lg border border-slate-400/40 bg-[#090B12] p-1.5 shadow-[0_14px_24px_rgba(0,0,0,0.95)] flex flex-col justify-between">
          <Monitor className="w-3.5 h-3.5 text-sky-300" />
          <div className="space-y-1">
            <div className="h-1.5 w-14 rounded bg-sky-400/60" />
            <div className="h-1 w-20 rounded bg-white/20" />
          </div>
          <span className="text-[6.5px] font-mono text-slate-400">Desktop</span>
        </div>
        <div className="w-[54px] h-[62px] rounded-lg border border-purple-400/40 bg-[#0A0A14] p-1.5 shadow-[0_14px_24px_rgba(0,0,0,0.95)] flex flex-col justify-between">
          <Tablet className="w-3 h-3 text-purple-300" />
          <div className="h-1.5 w-8 rounded bg-purple-400/60" />
          <span className="text-[6.5px] font-mono text-slate-400">Tablet</span>
        </div>
        <div className="w-[36px] h-[56px] rounded-lg border border-emerald-400/45 bg-[#060E10] p-1 shadow-[0_14px_24px_rgba(0,0,0,0.95)] flex flex-col justify-between">
          <Smartphone className="w-2.5 h-2.5 text-emerald-300" />
          <div className="h-1 w-5 rounded bg-emerald-400/65" />
          <span className="text-[6px] font-mono text-slate-400">Phone</span>
        </div>
      </div>
    );
  }

  // 5/5 SEO & fast-load performance plaque (0.7s load • Mobile Ready)
  return (
    <div className={`relative w-full h-full flex items-center justify-center ${scale}`}>
      <div
        className="w-[74%] max-w-[238px] rounded-xl border border-emerald-400/40 bg-gradient-to-br from-[#071014] via-[#06070C] to-black p-3 shadow-[0_20px_32px_rgba(0,0,0,0.95)] flex items-center justify-between gap-2.5"
        style={{ transform: 'perspective(660px) rotateX(8deg) rotateY(-8deg)' }}
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 text-[8px] font-mono text-emerald-300">
            <Sparkles className="w-2.5 h-2.5" />
            <span>PERFORMANCE PLAQUE</span>
          </div>
          <div className="font-display font-bold text-sm text-white leading-tight">
            0.7s Load
          </div>
          <div className="inline-flex items-center gap-1 text-[8px] text-sky-200">
            <ShieldCheck className="w-2.5 h-2.5 text-sky-400" />
            <span>Mobile Ready • SEO 99</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full border-2 border-emerald-400/75 bg-emerald-500/10 flex flex-col items-center justify-center shrink-0 shadow-[0_0_16px_rgba(52,211,153,0.3)]">
          <Check className="w-4 h-4 text-emerald-300" strokeWidth={2.5} />
          <span className="text-[7px] font-mono font-bold text-white">99/100</span>
        </div>
      </div>
    </div>
  );
}
