import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Lock,
  Printer,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ANTI_ALIAS_TILT_STYLE,
  PKG_MOCKUP_ASSETS,
  StudioPhotoBackdrop,
  TitaniumPhoneFrame,
} from './MockupDevicePrimitives';

/**
 * Package 03 — Custom Tool / Portfolio Website (₹4,000 – ₹6,000)
 * 5 photorealistic 1280×720 studio mockups proving each checkmark feature directly.
 */
export function PackageSlidesPortfolio({ slideIndex }: { slideIndex: number }) {
  /* Slide 1/5: Ultrawide studio monitor + matching smartphone displaying "Apex Care Clinic & Academy" */
  if (slideIndex === 0) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.3} accent="blue">
        {/* Ultrawide Anodized Aluminum Studio Monitor */}
        <div className="absolute left-[72px] top-[64px] flex flex-col items-center">
          <div
            className="w-[850px] h-[515px] rounded-[24px] p-[11px] border border-slate-300/35 bg-gradient-to-b from-[#2A303C] via-[#0B0D12] to-[#05060A]"
            style={{
              boxShadow: '0 44px 85px -16px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.28)',
            }}
          >
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#070B12] flex flex-col text-white relative">
              {/* Top Browser / Portal Bar */}
              <div className="h-[42px] px-5 bg-[#0F141F] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-display font-bold text-[15px] tracking-tight text-white ml-2">
                    Apex Care Clinic &amp; Academy
                  </span>
                </div>
                <div className="flex items-center gap-5 text-[12px] text-slate-300 font-medium">
                  <span>Doctors &amp; Faculty</span>
                  <span>Batches</span>
                  <span>Gallery</span>
                  <span className="px-3 py-1 rounded-full bg-sky-500 text-[#02121D] font-bold">
                    Book Visit
                  </span>
                </div>
              </div>

              {/* Hero Banner with real clinic lobby photo */}
              <div className="relative h-[222px] w-full overflow-hidden">
                <img
                  src={PKG_MOCKUP_ASSETS.clinicLobby}
                  alt="Apex Care Clinic & Academy interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_40%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#070B12]/94 via-[#070B12]/62 to-transparent" />
                <div className="absolute inset-0 p-7 flex flex-col justify-center max-w-[520px]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-300">
                    Multi-Section Portal
                  </span>
                  <h3 className="mt-1.5 font-display text-[32px] font-bold leading-[1.1] text-white">
                    Apex Care Clinic &amp; Academy
                  </h3>
                  <p className="mt-2 text-[13.5px] text-slate-200/90">
                    Specialist consultations, diagnostic wing, and structured coaching batches — all inside one fast custom portal.
                  </p>
                </div>
              </div>

              {/* Faculty Cards & Batch Timings */}
              <div className="flex-1 p-5 grid grid-cols-3 gap-3.5 bg-[#070B12]">
                {[
                  {
                    role: 'Chief Physician',
                    name: 'Dr. Kavita Nair',
                    timing: 'Mon–Sat • 9:00 AM – 2:00 PM',
                    tag: 'MBBS, MD',
                  },
                  {
                    role: 'Academic Head',
                    name: 'Prof. Arjun Mehta',
                    timing: 'Morning Batch • 7:00 – 10:30 AM',
                    tag: 'NEET / JEE',
                  },
                  {
                    role: 'Diagnostics Lead',
                    name: 'Dr. Rohan Verma',
                    timing: 'Evening Batch • 4:30 – 8:00 PM',
                    tag: 'Lab & Guidance',
                  },
                ].map((f) => (
                  <div
                    key={f.name}
                    className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10.5px] font-mono text-sky-300 uppercase">{f.tag}</span>
                        <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                      </div>
                      <div className="mt-1.5 font-display font-bold text-[15px] text-white">
                        {f.name}
                      </div>
                      <div className="text-[11.5px] text-slate-400">{f.role}</div>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-white/10 text-[11px] font-medium text-emerald-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{f.timing}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Monitor Stand Neck + Base */}
          <div className="w-[104px] h-[54px] bg-gradient-to-b from-[#64748B] via-[#94A3B8] to-[#334155] rounded-b-sm shadow-xl" />
          <div className="w-[260px] h-[16px] rounded-full bg-gradient-to-r from-[#334155] via-[#CBD5E1] to-[#334155] shadow-[0_14px_30px_rgba(0,0,0,0.92)]" />
        </div>

        {/* Matching Smartphone Companion */}
        <div
          className="absolute right-[96px] top-[158px]"
          style={{
            transform: 'perspective(1400px) rotateY(-12deg) rotateX(3deg)',
            ...ANTI_ALIAS_TILT_STYLE,
          }}
        >
          <TitaniumPhoneFrame className="w-[248px] h-[492px]" screenBg="#070B12">
            <div className="h-full pt-[38px] px-3.5 pb-4 flex flex-col text-white">
              <div className="rounded-xl overflow-hidden h-[112px] relative">
                <img
                  src={PKG_MOCKUP_ASSETS.clinicLobby}
                  alt="Apex Care mobile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-black/35 to-transparent p-2.5 flex items-end">
                  <div className="font-display font-bold text-[13.5px] leading-tight">
                    Apex Care Clinic
                  </div>
                </div>
              </div>
              <div className="mt-3 space-y-2 flex-1">
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] font-mono text-sky-300">Morning Batch</div>
                  <div className="text-[12.5px] font-bold tabular-nums">7:00 AM – 10:30 AM</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] font-mono text-emerald-300">Evening Batch</div>
                  <div className="text-[12.5px] font-bold tabular-nums">4:30 PM – 8:00 PM</div>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                  <div className="text-[10px] font-mono text-amber-300">Chief Physician</div>
                  <div className="text-[12.5px] font-bold">Dr. Kavita Nair</div>
                </div>
              </div>
              <div className="h-[38px] rounded-xl bg-sky-500 text-[#02121D] font-bold text-[12px] flex items-center justify-center">
                Book Slot Now
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 2/5: Interactive custom estimator/tool inside realistic open laptop frame */
  if (slideIndex === 1) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.32} accent="amber">
        <div className="h-full w-full flex flex-col items-center justify-center pt-3">
          {/* Open Dark Aluminum Laptop Lid / Screen */}
          <div
            className="w-[850px] h-[518px] rounded-t-[26px] rounded-b-[10px] p-[12px] border border-slate-400/35 bg-gradient-to-b from-[#232833] to-[#0A0C10]"
            style={{
              boxShadow: '0 40px 80px rgba(0,0,0,0.92), inset 0 1px 0 rgba(255,255,255,0.26)',
            }}
          >
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#090C14] flex flex-col text-white">
              {/* Top Tool Bar */}
              <div className="h-[46px] px-6 bg-[#101522] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <SlidersHorizontal className="w-4 h-4 text-amber-300" />
                  <span className="font-display font-bold text-[16px]">
                    Interactive Fee &amp; Scope Estimator
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-bold text-emerald-300">
                  Live Calculation
                </span>
              </div>

              {/* Split Estimator Layout */}
              <div className="flex-1 p-7 grid grid-cols-12 gap-6">
                {/* Left Sliders */}
                <div className="col-span-7 space-y-6 flex flex-col justify-center">
                  <div>
                    <div className="flex justify-between text-[15px] mb-2">
                      <span className="font-semibold text-slate-200">Total Website Sections</span>
                      <span className="font-mono font-bold text-sky-300 tabular-nums">6 Pages</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 relative">
                      <div className="absolute inset-y-0 left-0 w-[68%] rounded-full bg-gradient-to-r from-sky-400 to-purple-400" />
                      <span className="absolute top-1/2 left-[68%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-4 border-sky-400 shadow-lg" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[15px] mb-2">
                      <span className="font-semibold text-slate-200">Custom Calculators / Forms</span>
                      <span className="font-mono font-bold text-amber-300 tabular-nums">2 Tools</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 relative">
                      <div className="absolute inset-y-0 left-0 w-[52%] rounded-full bg-gradient-to-r from-amber-400 to-orange-400" />
                      <span className="absolute top-1/2 left-[52%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-4 border-amber-400 shadow-lg" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[15px] mb-2">
                      <span className="font-semibold text-slate-200">Showcase Gallery Capacity</span>
                      <span className="font-mono font-bold text-emerald-300 tabular-nums">24 Photos</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 relative">
                      <div className="absolute inset-y-0 left-0 w-[80%] rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
                      <span className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-4 border-emerald-400 shadow-lg" />
                    </div>
                  </div>
                </div>

                {/* Right Readout Card */}
                <div className="col-span-5 rounded-2xl border border-amber-300/35 bg-gradient-to-b from-[#131826] to-[#0B0E17] p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-300">
                      Instant Estimate
                    </div>
                    <div className="mt-1 font-display text-[40px] font-bold text-white tabular-nums leading-none">
                      ₹5,200
                    </div>
                    <div className="mt-1 text-[12px] text-emerald-300 font-semibold">
                      Estimated Delivery: 7 Days
                    </div>

                    <div className="mt-5 space-y-2 text-[13px] border-t border-white/10 pt-3.5">
                      <div className="flex justify-between text-slate-300">
                        <span>Core Portal (6 Pages)</span>
                        <span className="font-mono">₹3,800</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Estimator &amp; Booking</span>
                        <span className="font-mono">₹1,400</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>SEO Meta Pack</span>
                        <span className="text-emerald-300 font-semibold">Included</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-[46px] rounded-xl bg-amber-400 text-[#1F1302] font-bold text-[14px] flex items-center justify-center gap-2 shadow-lg">
                    <Printer className="w-4 h-4" />
                    Printable Summary
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Realistic Laptop Aluminum Base Deck */}
          <div
            className="w-[1000px] h-[34px] rounded-b-[20px] rounded-t-[3px] border-t border-white/30 flex justify-center relative"
            style={{
              background: 'linear-gradient(180deg, #94A3B8 0%, #475569 35%, #1E293B 100%)',
              boxShadow: '0 26px 55px rgba(0,0,0,0.95)',
            }}
          >
            <div className="w-[140px] h-[8px] rounded-b-lg bg-[#0F172A]/80" />
          </div>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 3/5: High-contrast showcase gallery grid with real interior/project photos & full-screen lightbox preview */
  if (slideIndex === 2) {
    const galleryItems = [
      { img: PKG_MOCKUP_ASSETS.clinicLobby, title: 'Reception Lounge' },
      { img: PKG_MOCKUP_ASSETS.execLobby, title: 'Executive Wing' },
      { img: PKG_MOCKUP_ASSETS.aiLab, title: 'Modern Lab Suite' },
      { img: PKG_MOCKUP_ASSETS.founderDesk, title: 'Director Studio' },
      { img: PKG_MOCKUP_ASSETS.glassVilla, title: 'Architecture Block' },
      { img: PKG_MOCKUP_ASSETS.towerHq, title: 'Campus Exterior' },
    ];

    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.5} accent="violet">
        {/* Background Gallery Grid */}
        <div className="h-full w-full p-[62px] grid grid-cols-3 grid-rows-2 gap-5 opacity-45">
          {galleryItems.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl overflow-hidden border border-white/15 bg-black relative"
            >
              <img
                src={g.img}
                alt={g.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 text-[13px] font-semibold text-white drop-shadow">
                {g.title}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Full-Screen Lightbox Preview */}
        <div className="absolute inset-0 flex items-center justify-center p-[68px]">
          <div className="relative w-[920px] h-[548px] rounded-[28px] overflow-hidden border border-white/30 bg-[#07090F] shadow-[0_48px_100px_rgba(0,0,0,0.96)] flex flex-col">
            <div className="relative flex-1 overflow-hidden">
              <img
                src={PKG_MOCKUP_ASSETS.clinicLobby}
                alt="Apex Care Clinic showcase lightbox"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

              {/* Top Lightbox Header */}
              <div className="absolute top-5 inset-x-6 flex items-center justify-between text-white">
                <span className="px-3.5 py-1.5 rounded-full bg-black/70 border border-white/25 text-[13px] font-mono font-bold tabular-nums">
                  1 / 6 • Full HD Lightbox
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-black/70 border border-white/25 text-[13px] font-semibold">
                  Showcase Gallery
                </span>
              </div>

              {/* Prev / Next Arrows */}
              <div className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/65 border border-white/25 flex items-center justify-center text-white">
                <ChevronLeft className="w-6 h-6" />
              </div>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/65 border border-white/25 flex items-center justify-center text-white">
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>

            {/* Bottom Caption Bar */}
            <div className="h-[68px] px-7 bg-[#090C14] border-t border-white/12 flex items-center justify-between text-white">
              <div>
                <div className="font-display font-bold text-[19px]">
                  Apex Care Reception &amp; Consultation Lounge
                </div>
                <div className="text-[12.5px] text-slate-400">
                  Architectural photography with zoom &amp; swipe lightbox preview
                </div>
              </div>
              <div className="flex items-center gap-2">
                {galleryItems.slice(0, 4).map((t, idx) => (
                  <img
                    key={t.title}
                    src={t.img}
                    alt={t.title}
                    referrerPolicy="no-referrer"
                    className={`w-12 h-8 rounded-md object-cover border ${
                      idx === 0 ? 'border-sky-400 ring-2 ring-sky-400/40' : 'border-white/15 opacity-55'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 4/5: Clean appointment & project inquiry form on mobile screen with date/slot selector + confirmation card */
  if (slideIndex === 3) {
    return (
      <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.32} accent="emerald">
        <div className="h-full w-full flex items-center justify-between px-[92px]">
          <div className="w-[450px] text-white space-y-5">
            <div className="text-[14px] font-mono uppercase tracking-[0.22em] text-emerald-300">
              Online Booking Flow
            </div>
            <h3 className="font-display text-[44px] font-bold leading-[1.07] tracking-tight">
              Slot Selection &amp; Instant Confirmation
            </h3>
            <p className="text-[18px] leading-relaxed text-slate-200/85">
              Patients and clients pick a date, time slot, and service type right from their phone and get an instant booking receipt.
            </p>

            {/* Instant Confirmation Card floating beside phone */}
            <div className="rounded-2xl border border-emerald-400/50 bg-[#05150F]/92 p-5 shadow-[0_24px_48px_rgba(0,0,0,0.7)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <div className="text-[17px] font-bold text-white">Booking Confirmed</div>
                <div className="text-[13.5px] text-emerald-200 tabular-nums">
                  Tue, 13 Jan • 10:30 AM • Ref #AX-4082
                </div>
              </div>
            </div>
          </div>

          <TitaniumPhoneFrame className="w-[356px] h-[646px]" screenBg="#080B12">
            <div className="h-full pt-[46px] px-5 pb-5 flex flex-col justify-between text-white">
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display font-bold text-[20px]">Book Appointment</div>
                    <div className="text-[12px] text-slate-400">Apex Care Clinic &amp; Academy</div>
                  </div>
                  <Calendar className="w-5 h-5 text-sky-300" />
                </div>

                {/* Date Picker Row */}
                <div className="mt-4">
                  <div className="text-[11.5px] font-semibold text-slate-300 mb-2">Select Date</div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl py-2.5 border border-white/12 bg-white/[0.04]">
                      <div className="text-[10.5px] text-slate-400">Mon</div>
                      <div className="text-[14px] font-bold tabular-nums">12 Jan</div>
                    </div>
                    <div className="rounded-xl py-2.5 border-2 border-sky-400 bg-sky-500/20 shadow-md">
                      <div className="text-[10.5px] text-sky-200 font-semibold">Tue</div>
                      <div className="text-[14px] font-bold tabular-nums text-white">13 Jan</div>
                    </div>
                    <div className="rounded-xl py-2.5 border border-white/12 bg-white/[0.04]">
                      <div className="text-[10.5px] text-slate-400">Wed</div>
                      <div className="text-[14px] font-bold tabular-nums">14 Jan</div>
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                <div className="mt-4">
                  <div className="text-[11.5px] font-semibold text-slate-300 mb-2">Available Slots</div>
                  <div className="grid grid-cols-2 gap-2 text-[12.5px] font-mono tabular-nums">
                    <span className="py-2.5 rounded-xl bg-emerald-500 text-[#03150D] font-extrabold text-center">
                      10:30 AM ✓
                    </span>
                    <span className="py-2.5 rounded-xl border border-white/12 bg-white/[0.04] text-center text-slate-300">
                      12:00 PM
                    </span>
                    <span className="py-2.5 rounded-xl border border-white/12 bg-white/[0.04] text-center text-slate-300">
                      04:00 PM
                    </span>
                    <span className="py-2.5 rounded-xl border border-white/12 bg-white/[0.04] text-center text-slate-300">
                      06:30 PM
                    </span>
                  </div>
                </div>

                {/* Service Dropdown */}
                <div className="mt-4">
                  <div className="text-[11.5px] font-semibold text-slate-300 mb-1.5">Service Type</div>
                  <div className="h-[46px] rounded-xl bg-white/[0.06] border border-white/15 px-3.5 flex items-center justify-between text-[13px] font-medium">
                    <span>Clinic Consultation &amp; Batch Info</span>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </div>
                </div>

                {/* Name Input */}
                <div className="mt-3">
                  <div className="text-[11.5px] font-semibold text-slate-300 mb-1.5">Your Name</div>
                  <div className="h-[44px] rounded-xl bg-white/[0.06] border border-white/15 px-3.5 flex items-center text-[13px] text-white">
                    Prashant Tiwari • +91 98XXX 55410
                  </div>
                </div>
              </div>

              <div className="h-[50px] rounded-2xl bg-sky-500 text-[#02121D] font-extrabold text-[14.5px] flex items-center justify-center gap-2 shadow-lg">
                <Sparkles className="w-4 h-4" />
                Confirm Booking Slot
              </div>
            </div>
          </TitaniumPhoneFrame>
        </div>
      </StudioPhotoBackdrop>
    );
  }

  /* Slide 5/5: Desktop + Tablet + Phone responsive trio showing SEO header, performance score & custom domain bar */
  return (
    <StudioPhotoBackdrop photo={PKG_MOCKUP_ASSETS.walnutDesk} dim={0.34} accent="blue">
      {/* Top Performance & SEO Metric Strip */}
      <div className="absolute top-[38px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 px-6 py-2.5 rounded-full bg-[#090C14]/92 border border-white/18 shadow-2xl">
        <div className="flex items-center gap-2 text-[14px] font-semibold text-white">
          <Lock className="w-4 h-4 text-emerald-400" />
          <span className="font-mono text-sky-200">https://apexcareacademy.in</span>
        </div>
        <span className="text-slate-600">|</span>
        <div className="flex items-center gap-4 text-[13px] font-bold tabular-nums">
          <span className="text-emerald-300">Speed 99</span>
          <span className="text-emerald-300">SEO 100</span>
          <span className="text-sky-300">0.7s LCP</span>
        </div>
      </div>

      {/* Desktop Monitor (Center-Left) */}
      <div className="absolute left-[76px] bottom-[96px] flex flex-col items-center">
        <div className="w-[690px] h-[428px] rounded-[20px] p-[9px] border border-slate-400/35 bg-gradient-to-b from-[#252B37] to-[#0A0C10] shadow-[0_38px_72px_rgba(0,0,0,0.92)]">
          <div className="w-full h-full rounded-[12px] overflow-hidden bg-[#080B12] flex flex-col text-white">
            {/* Custom Domain Browser Bar */}
            <div className="h-[34px] px-4 bg-[#111723] border-b border-white/10 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2 px-3 py-0.5 rounded-full bg-black/60 border border-white/12 font-mono text-emerald-300">
                <Globe className="w-3 h-3" /> apexcareacademy.in
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> SSL &amp; Schema Ready
              </span>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <img
                src={PKG_MOCKUP_ASSETS.clinicLobby}
                alt="Responsive desktop layout"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/45 to-black/30 p-7 flex flex-col justify-end">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-300">
                  SEO-Ready Structured Header
                </span>
                <div className="font-display text-[32px] font-bold leading-tight">
                  Apex Care Clinic &amp; Academy
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {[
                    { label: 'Performance', score: '99' },
                    { label: 'SEO', score: '100' },
                    { label: 'Mobile', score: '100' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="px-3.5 py-2 rounded-xl bg-black/75 border border-emerald-400/45 flex items-center gap-2"
                    >
                      <span className="w-7 h-7 rounded-full border-2 border-emerald-400 flex items-center justify-center text-[11px] font-mono font-bold text-emerald-300 tabular-nums">
                        {m.score}
                      </span>
                      <span className="text-[12px] font-semibold text-white">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[82px] h-[36px] bg-gradient-to-b from-slate-500 to-slate-700" />
        <div className="w-[210px] h-[12px] rounded-full bg-gradient-to-r from-slate-700 via-slate-300 to-slate-700 shadow-xl" />
      </div>

      {/* Tablet Frame (Right-Mid) */}
      <div
        className="absolute right-[210px] bottom-[96px] w-[264px] h-[364px] rounded-[24px] p-[9px] border border-slate-300/35 bg-gradient-to-b from-[#2A303C] to-[#0B0D12] shadow-[0_34px_64px_rgba(0,0,0,0.92)]"
        style={{
          transform: 'perspective(1400px) rotateY(-8deg)',
          ...ANTI_ALIAS_TILT_STYLE,
        }}
      >
        <div className="w-full h-full rounded-[16px] overflow-hidden bg-[#080B12] flex flex-col text-white">
          <div className="relative h-[165px] overflow-hidden">
            <img
              src={PKG_MOCKUP_ASSETS.clinicLobby}
              alt="Responsive tablet layout"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] to-transparent" />
          </div>
          <div className="p-3.5 flex-1 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono text-sky-300">TABLET VIEW</div>
              <div className="font-display font-bold text-[15px] leading-tight mt-0.5">
                Apex Care Portal
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-[12px] font-bold">
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 py-2 text-emerald-300">
                SEO 100
              </div>
              <div className="rounded-xl bg-sky-500/15 border border-sky-400/40 py-2 text-sky-300">
                0.7s Load
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smartphone Frame (Right Front) */}
      <div
        className="absolute right-[78px] bottom-[90px]"
        style={{
          transform: 'perspective(1400px) rotateY(-14deg) rotateZ(1.5deg)',
          ...ANTI_ALIAS_TILT_STYLE,
        }}
      >
        <TitaniumPhoneFrame className="w-[172px] h-[338px]" screenBg="#080B12" hideIsland>
          <div className="h-full flex flex-col text-white">
            <img
              src={PKG_MOCKUP_ASSETS.clinicLobby}
              alt="Responsive phone layout"
              referrerPolicy="no-referrer"
              className="w-full h-[138px] object-cover"
            />
            <div className="p-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[9.5px] font-mono text-emerald-300">MOBILE • 100</div>
                <div className="font-display font-bold text-[13px] leading-tight mt-0.5">
                  Apex Care Clinic
                </div>
              </div>
              <div className="h-[30px] rounded-lg bg-sky-500 text-[#02121D] font-bold text-[10.5px] flex items-center justify-center">
                Book Visit
              </div>
            </div>
          </div>
        </TitaniumPhoneFrame>
      </div>
    </StudioPhotoBackdrop>
  );
}
