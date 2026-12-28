import { Check, CheckCircle2, CloudOff, Copy, Database, ExternalLink, MessageCircle, Printer, Search, Star } from 'lucide-react';
import type { MiniScreenProps } from './LiveAppScreensPartA';

function MiniTopBar({ label, badge, accent = 'text-sky-300 border-sky-400/35' }: { label: string; badge: string; accent?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 border-b border-white/10 bg-white/[0.03] shrink-0">
      <span className="text-[10px] font-semibold text-gray-200 truncate">{label}</span>
      <span className={`px-1.5 py-0.5 rounded-full text-[8.5px] font-mono font-bold border shrink-0 whitespace-nowrap ${accent}`}>
        {badge}
      </span>
    </div>
  );
}

/** 15 realistic animated mini app-UI screens for RR Digital Seva, Stylish Fonts & Nicknames, and BillBook GST */
export function renderLiveScreensPartB({ slideId, lang, zoomed = false }: MiniScreenProps) {
  const isHi = lang === 'hi';
  const pad = zoomed ? 'p-3.5 text-xs gap-2.5' : 'p-2.5 text-[10px] gap-1.5';

  switch (slideId) {
    /* ───────────── 4. RR DIGITAL SEVA (5 SLIDES) ───────────── */
    case 'ds-1':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'द्विभाषी योजना सर्च' : 'Bilingual Scheme Search'} badge="EN / हिंदी" accent="text-orange-300 border-orange-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md border border-orange-400/40 bg-black text-[9px] text-amber-200">
              <Search className="w-3 h-3 shrink-0 text-orange-300" />
              <span className="truncate">{isHi ? 'PM आवास / स्कॉलरशिप' : 'PM Awas / Scholarship'}</span>
              <span className="rr-caret-blink text-white">|</span>
            </div>
            <div className="space-y-1">
              {[
                { name: isHi ? 'PM किसान सम्मान निधि' : 'PM-Kisan Samman Nidhi', tag: '₹6,000/yr' },
                { name: isHi ? 'आयुष्मान भारत कार्ड' : 'Ayushman Bharat Card', tag: '₹5 Lakh' },
              ].map((s) => (
                <div key={s.name} className="flex items-center justify-between px-2 py-1 rounded bg-white/[0.05] border border-white/10">
                  <span className="text-[9px] font-semibold text-white truncate">{s.name}</span>
                  <span className="text-[8px] font-mono text-emerald-300 font-bold shrink-0">{s.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'ds-2':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'दस्तावेज़ चेकलिस्ट' : 'Document Checklist'} badge="4 / 4 READY" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 grid grid-cols-2 gap-1.5 ${pad}`}>
            {[
              isHi ? 'आधार कार्ड' : 'Aadhaar Card',
              isHi ? 'आय प्रमाण पत्र' : 'Income Cert.',
              isHi ? 'बैंक पासबुक' : 'Bank Passbook',
              isHi ? 'पासपोर्ट फोटो' : 'Passport Photo',
            ].map((doc, idx) => (
              <div key={doc} className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 ${idx === 3 ? 'rr-pulse-soft' : ''}`}>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span className="text-[8.5px] font-semibold text-white leading-tight">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ds-3':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'पात्रता जांच कार्ड' : 'Eligibility Step Card'} badge="MATCHED" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="text-[8.5px] text-gray-300">{isHi ? 'छात्र • आय < ₹2.5L • भारत' : 'Student • Income < ₹2.5L • India'}</div>
            <div className="space-y-1">
              {[
                { label: 'National Scholarship Portal', ok: 'Eligible' },
                { label: 'PM Vishwakarma Toolkit', ok: 'Check Docs' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between px-2 py-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10">
                  <span className="text-[9px] font-bold text-white truncate">{row.label}</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200 text-[7.5px] font-bold shrink-0">{row.ok}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'ds-4':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'सीधे आधिकारिक पोर्टल' : 'Official Portal Shortcuts'} badge="VERIFIED" accent="text-amber-300 border-amber-400/40" />
          <div className={`flex-1 grid grid-cols-2 gap-1.5 ${pad}`}>
            {[
              { name: 'UIDAI Aadhaar', sub: 'Direct Link' },
              { name: 'DigiLocker', sub: 'Verified Docs' },
              { name: 'Income Tax PAN', sub: 'e-Filing' },
              { name: 'UMANG Hub', sub: 'All Services' },
            ].map((p) => (
              <div key={p.name} className="flex items-center justify-between px-2 py-1.5 rounded-lg border border-white/15 bg-white/[0.04]">
                <div className="min-w-0">
                  <div className="text-[8.5px] font-bold text-white truncate">{p.name}</div>
                  <div className="text-[7.5px] text-emerald-300">{p.sub}</div>
                </div>
                <ExternalLink className="w-2.5 h-2.5 text-sky-300 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'ds-5':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'ऑफ़लाइन सेव गाइड्स' : 'Offline Saved Guides'} badge="AIRPLANE OK" accent="text-purple-300 border-purple-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            {[
              { title: isHi ? 'पैन कार्ड सुधार गाइड' : 'PAN Correction Guide', size: 'Offline • 4 Steps' },
              { title: isHi ? 'राशन कार्ड KYC चेक' : 'Ration Card KYC Guide', size: 'Offline • 3 Steps' },
            ].map((g) => (
              <div key={g.title} className="flex items-center justify-between px-2 py-1.5 rounded-lg border border-purple-400/30 bg-purple-500/10">
                <div>
                  <div className="text-[9px] font-bold text-white">{g.title}</div>
                  <div className="text-[7.5px] text-purple-200">{g.size}</div>
                </div>
                <CloudOff className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              </div>
            ))}
            <div className="text-center text-[8px] font-semibold text-emerald-300">Works without internet</div>
          </div>
        </div>
      );

    /* ───────────── 5. STYLISH FONTS & NICKNAMES (5 SLIDES) ───────────── */
    case 'sf-1':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'लाइव यूनिकोड फ़ॉन्ट ट्रांसफ़ॉर्म' : 'Live Unicode Transform'} badge="4 STYLES" accent="text-pink-300 border-pink-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="px-2 py-1 rounded border border-pink-400/45 bg-black text-[9px] text-amber-200 font-semibold flex items-center justify-between">
              <span>Input: <strong className="text-white">Royal</strong><span className="rr-caret-blink text-pink-300">|</span></span>
              <span className="text-[7.5px] text-gray-400">Live</span>
            </div>
            <div className="grid grid-cols-2 gap-1 text-[10px] text-center">
              <div className="rounded bg-white/[0.05] border border-white/10 py-1 text-sky-200 font-bold">𝕽𝖔𝖞𝖆𝖑</div>
              <div className="rounded bg-white/[0.05] border border-white/10 py-1 text-purple-200 font-bold">𝓡𝓸𝔂𝓪𝓵</div>
              <div className="rounded bg-white/[0.05] border border-white/10 py-1 text-amber-200 font-bold">ℝ𝕠𝕪𝕒𝕝</div>
              <div className="rounded bg-white/[0.05] border border-white/10 py-1 text-emerald-200 font-bold">ʀᴏʏᴀʟ</div>
            </div>
          </div>
        </div>
      );

    case 'sf-2':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'गेमिंग क्लैन नेम जनरेटर' : 'Gaming Clan Tag Maker'} badge="ESPORTS" accent="text-orange-300 border-orange-400/40" />
          <div className={`flex-1 flex flex-col justify-center gap-1.5 ${pad} text-center`}>
            <div className="rounded-lg border border-orange-400/50 bg-orange-500/15 py-1.5 font-bold text-amber-200 text-[11px] rr-fade-cycle-a">
              ꧁★ 𝕽𝖔𝖞𝖆𝖑 • 𝕶𝖎𝖓𝖌 ★꧂
            </div>
            <div className="rounded-lg border border-sky-400/40 bg-sky-500/10 py-1 font-bold text-sky-200 text-[10px] rr-fade-cycle-b">
              彡[ ⚡ APEX • RIDER ⚡ ]彡
            </div>
            <div className="rounded-lg border border-purple-400/40 bg-purple-500/10 py-1 font-bold text-purple-200 text-[10px] rr-fade-cycle-c">
              ◥ ツ SHADOW • PRO ツ ◤
            </div>
          </div>
        </div>
      );

    case 'sf-3':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'इंस्टा बायो मेकर कार्ड' : 'Instagram Bio Maker'} badge="CREATOR" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 flex flex-col justify-center ${pad}`}>
            <div className="rounded-xl border border-pink-400/35 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-sky-500/10 p-2 text-[9px] leading-relaxed text-gray-100">
              <div className="font-bold rr-gradient-text-soft">✨ 𝕽𝖔𝖞𝖆𝖑 𝕽𝖆𝖏𝖆𝖜𝖆𝖙</div>
              <div>💻 Building Offline Apps &amp; 3D Web</div>
              <div>🚀 Founder • RR Tech Labs</div>
              <div className="text-sky-300 font-semibold">🇮🇳 Made in India</div>
            </div>
          </div>
        </div>
      );

    case 'sf-4':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? '1-टैप इंस्टेंट कॉपी' : '1-Tap Instant Copy'} badge="CLIPBOARD" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col items-center justify-center gap-2 ${pad}`}>
            <div className="w-full px-2.5 py-2 rounded-lg border border-white/15 bg-white/[0.05] text-center font-bold text-xs text-amber-200">
              ꧁♛ 𝓢𝓽𝔂𝓵𝓲𝓼𝓱 ♛꧂
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#C084FC] text-black font-bold text-[9.5px]">
                <Copy className="w-3 h-3" /> Copy Style
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-bold text-[9px] rr-pulse-soft">
                <Check className="w-2.5 h-2.5" /> Copied!
              </span>
            </div>
          </div>
        </div>
      );

    case 'sf-5':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'पिन की गई पसंदीदा स्टाइल्स' : 'Favorite Styles Shelf'} badge="PINNED" accent="text-amber-300 border-amber-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            {[
              { style: '𝕽𝖔𝖞𝖆𝖑 𝕷𝖆𝖇𝖘', cat: 'Gothic' },
              { style: '★ ʀᴏʏᴀʟ ★', cat: 'Small Caps' },
              { style: '【﻿Ｒｏｙａｌ】', cat: 'Wide' },
            ].map((item) => (
              <div key={item.cat} className="flex items-center justify-between px-2 py-1 rounded-md border border-white/10 bg-white/[0.04]">
                <span className="text-[9.5px] font-bold text-white">{item.style}</span>
                <span className="inline-flex items-center gap-0.5 text-[8px] text-amber-300 font-semibold">
                  <Star className="w-2.5 h-2.5 fill-amber-300" /> {item.cat}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    /* ───────────── 6. BILLBOOK: GST & UDHAAR KHATA (5 SLIDES) ───────────── */
    case 'bb-1':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'GST इनवॉइस बिल्डर' : 'Itemized GST Invoice'} badge="18% GST" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="rounded-lg border border-white/15 bg-white/[0.04] p-2 space-y-1 font-mono text-[8.5px]">
              <div className="flex justify-between text-gray-300 border-b border-white/10 pb-0.5">
                <span>Item × Qty</span><span>Rate</span>
              </div>
              <div className="flex justify-between text-white">
                <span>Steel Flask ×2</span><span>₹1,000</span>
              </div>
              <div className="flex justify-between text-sky-300">
                <span>CGST 9% + SGST 9%</span><span>₹180</span>
              </div>
              <div className="flex justify-between border-t border-white/15 pt-1 text-emerald-300 font-bold text-[9.5px]">
                <span>Grand Total</span><span>₹1,180</span>
              </div>
            </div>
            <div className="text-[8px] text-center text-gray-300">Auto Tax Split • Zero Error</div>
          </div>
        </div>
      );

    case 'bb-2':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'उधार खाता लेजर' : 'Customer Udhaar Ledger'} badge="LIVE BALANCE" accent="text-amber-300 border-amber-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            {[
              { name: 'Ramesh Traders', amt: '+₹1,500 Received', color: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10' },
              { name: 'Verma Kirana', amt: '-₹800 Due', color: 'text-orange-300 border-orange-400/30 bg-orange-500/10' },
              { name: 'Gupta Mobile', amt: '+₹2,200 Received', color: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10' },
            ].map((row) => (
              <div key={row.name} className={`flex items-center justify-between px-2 py-1 rounded-md border ${row.color}`}>
                <span className="text-[9px] font-bold text-white truncate">{row.name}</span>
                <span className="text-[8.5px] font-mono font-bold shrink-0">{row.amt}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'bb-3':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'WhatsApp पेमेंट रिमाइंडर' : 'WhatsApp Reminder Card'} badge="1-TAP SEND" accent="text-emerald-300 border-emerald-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="rounded-xl border border-emerald-400/35 bg-[#0a291d] p-2 text-[8.5px] text-emerald-50 leading-snug">
              <div className="font-bold text-emerald-300 mb-0.5">Namaste Verma Ji 🙏</div>
              <div>Pending bill balance: <strong className="text-amber-200 font-mono">₹800</strong></div>
              <div className="text-emerald-200/80 text-[7.5px] mt-0.5">Sent politely via BillBook GST</div>
            </div>
            <div className="inline-flex items-center justify-center gap-1 rounded-full bg-emerald-500 text-black font-bold py-1 text-[9px] rr-pulse-soft">
              <MessageCircle className="w-3 h-3" /> Send Reminder
            </div>
          </div>
        </div>
      );

    case 'bb-4':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'थर्मल / PDF रसीद प्रीव्यू' : 'Thermal / PDF Receipt'} badge="PRINT READY" accent="text-sky-300 border-sky-400/40" />
          <div className={`flex-1 flex items-center justify-center ${pad}`}>
            <div className="w-[82%] rounded bg-white text-slate-900 p-2 font-mono text-[8px] leading-tight shadow-md border-t-2 border-dashed border-slate-400">
              <div className="text-center font-black text-[9px]">ROYAL MART • GST BILL</div>
              <div className="text-center text-[7px] text-slate-600 border-b border-dashed border-slate-400 pb-0.5 mb-1">Inv #INV-1042 • Paid UPI</div>
              <div className="flex justify-between"><span>Rice 5kg</span><span>₹340</span></div>
              <div className="flex justify-between"><span>Oil 1L + GST</span><span>₹195</span></div>
              <div className="flex justify-between font-black border-t border-dashed border-slate-400 pt-0.5 mt-0.5">
                <span>TOTAL</span><span>₹535</span>
              </div>
              <div className="mt-1 flex items-center justify-center gap-1 text-[7px] font-bold text-indigo-700">
                <Printer className="w-2.5 h-2.5" /> 58mm Thermal / A4 PDF
              </div>
            </div>
          </div>
        </div>
      );

    case 'bb-5':
      return (
        <div className="flex flex-col h-full bg-[#05050a]">
          <MiniTopBar label={isHi ? 'लोकल JSON बैकअप और रिस्टोर' : 'Local JSON Backup'} badge="ON-DEVICE DB" accent="text-purple-300 border-purple-400/40" />
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-purple-400/35 bg-purple-500/10">
              <Database className="w-4 h-4 text-purple-300 shrink-0" />
              <div className="min-w-0">
                <div className="text-[9px] font-bold text-white truncate">billbook_backup.json</div>
                <div className="text-[7.5px] text-emerald-300">128 Invoices • 42 Customers</div>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-[#C084FC] to-[#34D399] rr-progress-loop" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[8.5px] font-bold text-center">
              <span className="py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">Save JSON</span>
              <span className="py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200">Restore</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
