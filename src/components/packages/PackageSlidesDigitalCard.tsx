import {
  BadgeCheck,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  UserPlus,
  Wrench,
  Tv,
  BatteryCharging,
  Zap,
  CheckCircle2,
  ScanLine,
} from 'lucide-react';
import {
  ANTI_ALIAS_TILT_STYLE,
  PKG_MOCKUP_ASSETS,
  QrMatrixSvg,
  StudioPhotoBackdrop,
  TitaniumPhoneFrame,
} from './MockupDevicePrimitives';
import { SupersampledTiltedMockupLayer } from './SupersampledTiltedMockups';

/**
 * Package 01 — Digital Business Card + WhatsApp Link Page (₹799 – ₹1,499)
 * 5 photorealistic 1280×720 studio mockups proving each checkmark feature directly.
 */
export function PackageSlidesDigitalCard({ slideIndex }: { slideIndex: number }) {
  /* Slide 1/5: Real smartphone on dark walnut desk showing "Verma Electronics" storefront hero + verified badge */
  if (slideIndex === 0) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.2} accent="amber">
        {/* Soft cast shadow on desk */}
        <div
          className="absolute left-1/2 top-[600px] -translate-x-1/2 w-[560px] h-[90px] rounded-full bg-black/80 blur-2xl"
          aria-hidden="true"
        />

        {/* Editorial subtle studio accent card on left */}
        <div className="absolute left-[74px] top-[185px] w-[360px] text-white">
          <div className="text-[14px] font-mono uppercase tracking-[0.22em] text-amber-300/90">
            Digital Identity Card
          </div>
          <h3 className="mt-3 font-display text-[44px] font-bold leading-[1.06] tracking-tight text-white">
            Verma Electronics
          </h3>
          <p className="mt-3 text-[19px] leading-relaxed text-slate-200/85">
            Instant mobile storefront profile with verified trust badge, showroom photography, and live directions.
          </p>
          <div className="mt-6 flex items-center gap-3 text-[15px] font-medium text-emerald-300">
            <BadgeCheck className="w-5 h-5" />
            <span>Verified Local Business • Lucknow</span>
          </div>
        </div>

        {/* Hero tilted smartphone on walnut desk */}
        <div
          className="absolute right-[135px] top-[44px]"
          style={{
            transform: 'perspective(1500px) rotateY(-12deg) rotateX(6deg) rotateZ(-1.5deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[330px] h-[636px]" screenBg="#090C12">
            <div className="relative h-full flex flex-col text-white">
              {/* Storefront hero banner */}
              <div className="relative h-[265px] w-full shrink-0 overflow-hidden">
                <img
                  src={PKG_MOCKUP_ASSETS.showroom}
                  alt="Verma Electronics showroom interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090C12] via-[#090C12]/30 to-black/35" />
                <div className="absolute top-[46px] right-4 px-2.5 py-1 rounded-full bg-emerald-500/90 text-[11px] font-bold text-black flex items-center gap-1 shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-black" />
                  Open Now
                </div>
                <div className="absolute bottom-3 left-5 right-5 flex items-end gap-3.5">
                  <div className="w-[62px] h-[62px] rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 p-[2px] shadow-xl shrink-0">
                    <div className="w-full h-full rounded-[14px] bg-[#0B0F17] flex items-center justify-center font-display font-bold text-[22px] text-amber-300">
                      VE
                    </div>
                  </div>
                  <div className="min-w-0 pb-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-[20px] leading-tight text-white truncate">
                        Verma Electronics
                      </span>
                      <BadgeCheck className="w-5 h-5 text-sky-400 shrink-0 fill-sky-400/20" />
                    </div>
                    <div className="text-[12px] text-slate-300 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="truncate">Gomti Nagar, Lucknow</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 px-5 pt-3 pb-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between py-2.5 px-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-[13px] font-bold text-white tabular-nums">4.9</span>
                      <span className="text-[12px] text-slate-400">(284 reviews)</span>
                    </div>
                    <span className="text-[11px] font-semibold text-sky-300">Verified Shop</span>
                  </div>

                  <p className="mt-3 text-[12.5px] leading-relaxed text-slate-300">
                    Authorized sales &amp; same-day service for LED TVs, Split ACs, Inverters, and Home Appliances.
                  </p>

                  {/* Quick Services preview */}
                  <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
                    {[
                      { icon: Zap, label: 'AC Repair' },
                      { icon: Tv, label: 'LED TV' },
                      { icon: BatteryCharging, label: 'Inverter' },
                    ].map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="rounded-xl py-2.5 px-2 bg-white/[0.05] border border-white/10 flex flex-col items-center gap-1"
                      >
                        <Icon className="w-4 h-4 text-amber-300" />
                        <span className="text-[11px] font-medium text-slate-200">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action row */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="h-[46px] rounded-2xl bg-sky-500 text-white font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-lg">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </div>
                  <div className="h-[46px] rounded-2xl bg-emerald-500 text-[#03150D] font-bold text-[13px] flex items-center justify-center gap-1.5 shadow-lg">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </div>
                </div>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>

        {/* Desk subtle warm reflection strip */}
        <div
          className="absolute right-[130px] bottom-[0px] w-[420px] h-[54px] bg-gradient-to-t from-amber-400/10 to-transparent blur-xl pointer-events-none"
          aria-hidden="true"
        />
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 2/5: Angled phone screen displaying embedded Google Map route pin ("Gomti Nagar, Lucknow"), live distance, and "Get Directions" */
  if (slideIndex === 1) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.28} accent="blue">
        {/* Background context text on right */}
        <div className="absolute right-[78px] top-[195px] w-[405px] text-white">
          <div className="text-[14px] font-mono uppercase tracking-[0.22em] text-sky-300">
            Embedded Navigation
          </div>
          <h3 className="mt-3 font-display text-[42px] font-bold leading-[1.08] tracking-tight">
            One-Tap Map Pin &amp; Live Route
          </h3>
          <p className="mt-3.5 text-[19px] leading-relaxed text-slate-200/85">
            Customers see your exact shop location in Gomti Nagar, Lucknow with distance, travel time, and instant Google Maps routing.
          </p>
          <div className="mt-6 rounded-2xl border border-white/15 bg-black/55 backdrop-blur-md px-5 py-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center shrink-0">
              <Navigation className="w-6 h-6 text-sky-300" />
            </div>
            <div>
              <div className="text-[16px] font-bold text-white tabular-nums">1.8 km • 6 min drive</div>
              <div className="text-[13px] text-slate-300">Vibhuti Khand, Gomti Nagar, Lucknow</div>
            </div>
          </div>
        </div>

        {/* Angled phone showing realistic embedded map */}
        <div
          className="absolute left-[145px] top-[40px]"
          style={{
            transform: 'perspective(1500px) rotateY(14deg) rotateX(7deg) rotateZ(1.5deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[344px] h-[646px]" screenBg="#E8EEF4" lightChrome>
            <div className="relative w-full h-full overflow-hidden flex flex-col">
              {/* Realistic vector Google-style Map Canvas */}
              <div className="relative flex-1 bg-[#EAECEF]">
                <svg viewBox="0 0 344 500" className="w-full h-full block" aria-hidden="true">
                  {/* Parks & River */}
                  <rect x="0" y="0" width="344" height="500" fill="#ECEFF1" />
                  <path d="M-10 385 Q90 345 190 390 T360 355 L360 445 L-10 475 Z" fill="#C7E0F4" />
                  <path d="M18 65 L120 48 L140 165 L28 180 Z" fill="#CEE5C9" />
                  <path d="M235 215 L335 195 L344 315 L245 322 Z" fill="#D2E8CC" />

                  {/* City blocks */}
                  <rect x="155" y="40" width="70" height="58" rx="4" fill="#DFE3E7" />
                  <rect x="240" y="50" width="84" height="65" rx="4" fill="#DFE3E7" />
                  <rect x="156" y="114" width="66" height="64" rx="4" fill="#DFE3E7" />
                  <rect x="34" y="210" width="88" height="72" rx="4" fill="#DFE3E7" />
                  <rect x="142" y="210" width="76" height="72" rx="4" fill="#DFE3E7" />
                  <rect x="34" y="300" width="90" height="44" rx="4" fill="#DFE3E7" />

                  {/* Major Roads */}
                  <path d="M0 194 L344 176" stroke="#FFFFFF" strokeWidth="14" />
                  <path d="M0 194 L344 176" stroke="#FCD385" strokeWidth="6" />
                  <path d="M132 0 L132 500" stroke="#FFFFFF" strokeWidth="14" />
                  <path d="M230 0 L226 375" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M0 292 L344 274" stroke="#FFFFFF" strokeWidth="8" />
                  <path d="M0 98 L344 82" stroke="#FFFFFF" strokeWidth="7" />

                  {/* Route polyline */}
                  <path
                    d="M74 345 L74 290 L132 290 L132 186 L252 182 L252 146"
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M74 345 L74 290 L132 290 L132 186 L252 182 L252 146"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="6 6"
                  />

                  {/* Current User Blue Dot */}
                  <circle cx="74" cy="345" r="14" fill="rgba(37,99,235,0.22)" />
                  <circle cx="74" cy="345" r="6.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />

                  {/* Destination red Google-style map pin */}
                  <g transform="translate(252,144)">
                    <ellipse cx="0" cy="2" rx="11" ry="4" fill="rgba(0,0,0,0.26)" />
                    <path
                      d="M0 0 C-12 -15 -18 -24 -18 -34 A18 18 0 1 1 18 -34 C18 -24 12 -15 0 0 Z"
                      fill="#EA4335"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <circle cx="0" cy="-34" r="7" fill="#FFFFFF" />
                  </g>

                  {/* Crisp Street Labels */}
                  <text x="148" y="191" fontSize="9.5" fontWeight="700" fill="#475569">
                    Vibhuti Khand Rd
                  </text>
                  <text x="36" y="114" fontSize="10" fontWeight="700" fill="#2F6F3E">
                    Central Park
                  </text>
                  <text x="150" y="405" fontSize="10" fontWeight="700" fill="#2563EB">
                    Gomti Riverfront
                  </text>
                </svg>

                {/* Top search pill */}
                <div className="absolute top-[46px] left-4 right-4 h-[44px] rounded-full bg-white shadow-[0_10px_24px_rgba(15,23,42,0.18)] border border-slate-200 px-4 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                  <span className="text-[13px] font-semibold text-slate-900 truncate">
                    Verma Electronics, Gomti Nagar
                  </span>
                </div>

                {/* Live distance badge floating above pin */}
                <div className="absolute top-[110px] right-[18px] px-2.5 py-1 rounded-lg bg-[#0F172A] text-white text-[11px] font-bold shadow-lg tabular-nums">
                  6 min • 1.8 km
                </div>
              </div>

              {/* Bottom Directions Drawer */}
              <div className="bg-white px-5 pt-4 pb-6 shadow-[0_-12px_30px_rgba(15,23,42,0.15)] rounded-t-[26px] -mt-6 relative z-10 border-t border-slate-200">
                <div className="mx-auto w-10 h-1 rounded-full bg-slate-300 mb-3" />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-[19px] text-slate-900 leading-tight">
                      Verma Electronics
                    </div>
                    <div className="text-[12.5px] text-slate-600 mt-0.5">
                      Gomti Nagar, Lucknow • UP 226010
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold shrink-0">
                    Open
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-4 text-[12.5px] text-slate-700 font-medium tabular-nums">
                  <span className="inline-flex items-center gap-1 text-blue-700 font-bold">
                    <Navigation className="w-3.5 h-3.5" /> 1.8 km away
                  </span>
                  <span>•</span>
                  <span>Fastest route via NH-27</span>
                </div>
                <div className="mt-4 h-[48px] rounded-2xl bg-[#1A73E8] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(26,115,232,0.38)]">
                  <Navigation className="w-4 h-4 fill-white" />
                  Get Directions
                </div>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 3/5: Complete service list (AC Repair, LED TV Setup, Inverter Service) + "10:00 AM – 9:30 PM" & "Open Now" green pill */
  if (slideIndex === 2) {
    const services = [
      {
        icon: Zap,
        name: 'AC Repair & Gas Refill',
        desc: 'Split & window AC cooling service',
        price: '₹499+',
        eta: 'Same Day',
      },
      {
        icon: Tv,
        name: 'LED TV Setup & Wall Mount',
        desc: '32" to 75" Smart TV installation',
        price: '₹399+',
        eta: '60 Min',
      },
      {
        icon: BatteryCharging,
        name: 'Inverter Service & Battery',
        desc: 'Water top-up, wiring & backup check',
        price: '₹599+',
        eta: 'At Home',
      },
      {
        icon: Wrench,
        name: 'Stabilizer & Wiring Check',
        desc: 'Voltage protection & socket repair',
        price: '₹249+',
        eta: 'Express',
      },
    ];

    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.28} accent="emerald">
        <div className="h-full w-full flex items-center justify-between px-[92px]">
          <div className="w-[450px] text-white">
            <div className="text-[14px] font-mono uppercase tracking-[0.22em] text-emerald-300">
              Service Menu &amp; Timings
            </div>
            <h3 className="mt-3 font-display text-[44px] font-bold leading-[1.07] tracking-tight">
              Clear Rates &amp; Live Open Hours
            </h3>
            <p className="mt-3.5 text-[19px] leading-relaxed text-slate-200/85">
              Every service — AC Repair, LED TV Setup, and Inverter Service — displayed cleanly with transparent working hours and instant booking.
            </p>
            <div className="mt-7 inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/12">
              <span className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              <span className="text-[16px] font-bold text-emerald-200">Open Now</span>
              <span className="text-slate-400">|</span>
              <span className="text-[16px] font-mono text-white tabular-nums">10:00 AM – 9:30 PM</span>
            </div>
          </div>

          <TitaniumPhoneFrame className="w-[348px] h-[646px]" screenBg="#0B0F17">
            <div className="h-full flex flex-col pt-[48px] px-5 pb-5 text-white">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-[19px] leading-tight">
                    Our Services
                  </div>
                  <div className="text-[12px] text-slate-400 mt-0.5">Verma Electronics • Lucknow</div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500 text-[#03180F] text-[11px] font-extrabold shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#03180F]" />
                  Open Now
                </span>
              </div>

              {/* Hours Card */}
              <div className="mt-4 rounded-2xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/15 to-sky-500/10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
                  <div>
                    <div className="text-[11px] text-emerald-200/85 font-medium">Shop Timings (All Days)</div>
                    <div className="text-[14px] font-bold text-white tabular-nums">10:00 AM – 9:30 PM</div>
                  </div>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>

              {/* Complete Service List */}
              <div className="mt-4 space-y-2.5 flex-1">
                {services.map(({ icon: Icon, name, desc, price, eta }) => (
                  <div
                    key={name}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-3 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-sky-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-bold text-white truncate">{name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{desc}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[13.5px] font-mono font-bold text-emerald-300 tabular-nums">
                        {price}
                      </div>
                      <div className="text-[10px] text-slate-400">{eta}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 h-[46px] rounded-2xl bg-emerald-500 text-[#03150D] font-bold text-[13.5px] flex items-center justify-center gap-2 shadow-lg">
                <MessageCircle className="w-4 h-4" />
                Book Service on WhatsApp
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 4/5: Macro close-up studio shot of prominent 1-tap "Call Now" and green "Chat on WhatsApp" buttons */
  if (slideIndex === 3) {
    const fallbackPhone = (
      <div className="h-full w-full flex items-center justify-center relative">
        {/* Dramatic macro angled close-up phone */}
        <div
          style={{
            transform: 'perspective(1300px) rotateX(14deg) rotateY(-8deg) rotateZ(-2deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[560px] h-[540px]" screenBg="#080B12" hideIsland>
            <div className="h-full w-full p-10 flex flex-col justify-between text-white">
              {/* Profile mini header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-600 p-[2px] shadow-xl">
                    <div className="w-full h-full rounded-[14px] bg-[#0B0F17] flex items-center justify-center font-display font-bold text-[24px] text-amber-300">
                      VE
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-[26px] text-white">
                        Verma Electronics
                      </span>
                      <BadgeCheck className="w-6 h-6 text-sky-400" />
                    </div>
                    <div className="text-[15px] text-slate-300">Tap below for instant response</div>
                  </div>
                </div>
              </div>

              {/* Thumb-ready 1-tap primary action stack */}
              <div className="space-y-5 my-4">
                {/* Call Now Button */}
                <div
                  className="h-[92px] w-full rounded-[26px] px-7 flex items-center justify-between border border-sky-300/60"
                  style={{
                    background: 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)',
                    boxShadow: '0 22px 44px -10px rgba(14,165,233,0.55), inset 0 1.5px 0 rgba(255,255,255,0.45)',
                  }}
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                      <Phone className="w-7 h-7 text-white fill-white/20" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-[28px] leading-tight text-white">
                        Call Now
                      </div>
                      <div className="text-[14px] font-mono text-sky-100 tabular-nums">
                        1-Tap Direct • +91 98XXX 42108
                      </div>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/20 text-[13px] font-bold text-white">
                    Instant
                  </span>
                </div>

                {/* Chat on WhatsApp Button */}
                <div
                  className="h-[92px] w-full rounded-[26px] px-7 flex items-center justify-between border border-emerald-200/70"
                  style={{
                    background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                    boxShadow: '0 22px 44px -10px rgba(37,211,102,0.55), inset 0 1.5px 0 rgba(255,255,255,0.5)',
                  }}
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-white/22 flex items-center justify-center">
                      <MessageCircle className="w-8 h-8 text-white fill-white/20" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-[28px] leading-tight text-white">
                        Chat on WhatsApp
                      </div>
                      <div className="text-[14px] text-emerald-50 font-medium">
                        Pre-filled inquiry &amp; quick quote
                      </div>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-black/20 text-[13px] font-bold text-white">
                    Live
                  </span>
                </div>
              </div>

              {/* Secondary thumb row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="h-[58px] rounded-2xl border border-white/15 bg-white/[0.06] flex items-center justify-center gap-2.5 text-[16px] font-semibold text-slate-100">
                  <UserPlus className="w-5 h-5 text-amber-300" />
                  Save Contact
                </div>
                <div className="h-[58px] rounded-2xl border border-white/15 bg-white/[0.06] flex items-center justify-center gap-2.5 text-[16px] font-semibold text-slate-100">
                  <Navigation className="w-5 h-5 text-sky-300" />
                  Directions
                </div>
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </div>
    );

    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.34} accent="emerald">
        <div className="w-full h-full relative">
          <SupersampledTiltedMockupLayer
            variant="digital-card-call-whatsapp"
            alt="Verma Electronics 1-Tap Call Now and Chat on WhatsApp macro smartphone mockup"
            fallback={fallbackPhone}
          />
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 5/5: Printed QR standee on shop counter beside smartphone scanning it into live card */
  return (
    <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.showroom} blurPx={5} dim={0.42} accent="amber">
      {/* Dark wooden shop counter surface in foreground */}
      <div
        className="absolute inset-x-0 bottom-0 h-[175px] border-t border-white/15"
        style={{
          background:
            'linear-gradient(180deg, rgba(44,29,18,0.96) 0%, rgba(26,17,11,0.99) 55%, rgba(12,8,5,1) 100%)',
          boxShadow: 'inset 0 2px 0 rgba(251,191,36,0.28)',
        }}
      />

      {/* Printed Acrylic & Brushed-Brass Counter QR Standee */}
      <div
        className="absolute left-[185px] top-[98px] flex flex-col items-center"
        style={{
          transform: 'perspective(1300px) rotateY(12deg) rotateX(3deg)',
          ...ANTI_ALIAS_TILT_STYLE,
        }}
      >
        <div
          className="w-[340px] h-[458px] rounded-[26px] border-2 border-amber-300/65 bg-gradient-to-b from-[#13151C] via-[#0A0C12] to-[#050609] p-6 flex flex-col items-center justify-between text-center"
          style={{
            boxShadow:
              '0 36px 65px rgba(0,0,0,0.92), inset 0 1px 0 rgba(253,230,138,0.45), 0 0 40px rgba(251,191,36,0.12)',
          }}
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[12px] font-mono font-bold tracking-[0.22em] text-amber-300 uppercase">
              <QrCode className="w-4 h-4" />
              Scan To Connect
            </div>
            <div className="font-display font-bold text-[26px] text-white tracking-tight">
              Verma Electronics
            </div>
            <div className="text-[13px] text-slate-400">Gomti Nagar, Lucknow</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white shadow-[0_12px_28px_rgba(0,0,0,0.65)] ring-4 ring-amber-300/30">
            <QrMatrixSvg size={196} fg="#090C12" bg="#FFFFFF" seed={19} />
          </div>

          <div className="space-y-1.5 w-full">
            <div className="flex items-center justify-center gap-3 text-[12px] font-semibold text-slate-200">
              <span>Call</span>
              <span className="text-amber-300">•</span>
              <span>WhatsApp</span>
              <span className="text-amber-300">•</span>
              <span>Map Pin</span>
            </div>
            <div className="text-[11px] font-mono text-amber-200/80">
              Instant Mobile Business Card
            </div>
          </div>
        </div>
        {/* Heavy brass standee pedestal */}
        <div
          className="w-[376px] h-[24px] -mt-1 rounded-b-xl border-x border-b border-amber-200/50"
          style={{
            background: 'linear-gradient(90deg, #78480E 0%, #FCD34D 28%, #D97706 54%, #FDE68A 78%, #6B3E09 100%)',
            boxShadow: '0 18px 34px rgba(0,0,0,0.9)',
          }}
        />
      </div>

      {/* Scanning Smartphone beside the standee */}
      <div
        className="absolute right-[195px] top-[64px]"
        style={{
          transform: 'perspective(1350px) rotateY(-15deg) rotateX(5deg) rotateZ(3deg)',
          ...ANTI_ALIAS_TILT_STYLE,
        }}
      >
        <TitaniumPhoneFrame className="w-[308px] h-[592px]" screenBg="#0C0F16">
          <div className="relative h-full w-full overflow-hidden flex flex-col">
            {/* Live camera viewfinder showing counter standee */}
            <img
              src={PKG_MOCKUP_ASSETS.showroom}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
              style={{ imageRendering: 'auto' }}
            />
            <div className="absolute inset-0 bg-black/58" />

            {/* Scanning frame reticle */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-10">
              <div className="relative w-[198px] h-[198px] flex items-center justify-center bg-white/95 rounded-2xl p-3 shadow-2xl">
                <QrMatrixSvg size={160} fg="#090C12" bg="#FFFFFF" seed={19} />
                {/* Glowing cyan scan laser line */}
                <div className="absolute inset-x-2 top-1/2 h-[3px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_rgba(251,191,36,0.95)]" />
                {/* Corner viewfinder brackets */}
                <span className="absolute -top-2.5 -left-2.5 w-8 h-8 border-t-4 border-l-4 border-amber-400 rounded-tl-xl" />
                <span className="absolute -top-2.5 -right-2.5 w-8 h-8 border-t-4 border-r-4 border-amber-400 rounded-tr-xl" />
                <span className="absolute -bottom-2.5 -left-2.5 w-8 h-8 border-b-4 border-l-4 border-amber-400 rounded-bl-xl" />
                <span className="absolute -bottom-2.5 -right-2.5 w-8 h-8 border-b-4 border-r-4 border-amber-400 rounded-br-xl" />
              </div>

              <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 border border-amber-300/45 text-[12px] font-semibold text-amber-200">
                <ScanLine className="w-3.5 h-3.5" />
                QR Code Detected
              </div>
            </div>

            {/* Detected live link popup banner */}
            <div className="relative z-10 mx-4 mb-6 rounded-2xl bg-[#0D131F]/95 border border-emerald-400/50 p-4 shadow-2xl text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center font-display font-bold text-amber-300 shrink-0">
                  VE
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-bold flex items-center gap-1 truncate">
                    Verma Electronics
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  </div>
                  <div className="text-[11px] text-emerald-300 font-mono truncate">
                    Tap to open live card →
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              </div>
            </div>
          </div>
        </TitaniumPhoneFrame>
      </div>
    </StudioPhotoBackdrop>
  );
}
