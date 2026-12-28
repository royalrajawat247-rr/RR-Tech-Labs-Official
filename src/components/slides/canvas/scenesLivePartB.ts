import {
  drawGlassCard,
  drawPaperCard,
  drawPill,
  drawStudioBackdrop,
  fillRound,
  gradMulti,
  hexAlpha,
  strokeRound,
  type SceneCtx,
} from './canvasPrimitives';

/** Draw 15 rich photorealistic dark-studio scenes: RR Digital Seva, Stylish Fonts, BillBook GST. */
export function drawSceneLivePartB(slideId: string, s: SceneCtx): boolean {
  const { ctx, w, h, t } = s;

  switch (slideId) {
    /* ================= 4. RR DIGITAL SEVA ================= */
    case 'ds-1': {
      drawStudioBackdrop(s, '#FB923C', '#EF4444', {
        topBarTitle: 'Bilingual Scheme Finder',
        topBarBadge: 'EN / हिंदी',
        badgeColor: '#FB923C',
      });
      // Search bar
      drawGlassCard(ctx, 18, 38, w - 36, 28, 14, 'rgba(251,146,60,0.55)', t, false);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FED7AA';
      ctx.font = '600 9.5px ui-sans-serif, system-ui, sans-serif';
      const q = Math.floor(t * 0.5) % 2 === 0 ? 'Search: Kisan / किसान योजना...' : 'Search: Ayushman / स्वास्थ्य...';
      ctx.fillText(`⌕  ${q}`, 32, 52);

      const cards = [
        { title: 'PM-Kisan Samman Nidhi', sub: '₹6,000 / year • Farmer Benefit', color: '#34D399' },
        { title: 'Ayushman Bharat Card', sub: '₹5 Lakh Health Coverage', color: '#38BDF8' },
        { title: 'PM Awas Yojana (Urban)', sub: 'Housing Subsidy Guide • EN/HI', color: '#FB923C' },
      ];
      cards.forEach((c, i) => {
        const cy = 76 + i * 44;
        const active = Math.floor(t * 0.8) % 3 === i;
        drawGlassCard(ctx, 18, cy, w - 36, 38, 9, active ? c.color : 'rgba(255,255,255,0.12)', t, false);
        fillRound(ctx, 26, cy + 8, 4, 22, 2, c.color);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(c.title, 38, cy + 14);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '500 8.2px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(c.sub, 38, cy + 27);
        drawPill(ctx, w - 28, cy + 19, 'OPEN', c.color, 'right', 7.5, active);
      });
      return true;
    }

    case 'ds-2': {
      // Realistic paper checklist with ticked Aadhaar, Income Cert, Bank Passbook, Photo
      drawStudioBackdrop(s, '#34D399', '#0EA5E9', {
        woodDesk: true,
        topBarTitle: 'Document Checklist Sheet',
        topBarBadge: '4 / 4 READY',
        badgeColor: '#34D399',
      });
      const pw = Math.min(w - 40, 290);
      const px = (w - pw) / 2;
      drawPaperCard(ctx, px, 38, pw, 168, 7, '#FEFCE8');
      fillRound(ctx, px, 38, pw, 24, 7, '#0F172A');
      ctx.fillStyle = '#FDE047';
      ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('REQUIRED CITIZEN DOCUMENTS', px + 14, 50);

      const items = [
        'Aadhaar Card (Linked Mobile)',
        'Income Certificate (Tehsil)',
        'Bank Passbook (First Page)',
        'Passport Size Color Photo',
      ];
      items.forEach((it, i) => {
        const iy = 78 + i * 28;
        fillRound(ctx, px + 14, iy - 9, 16, 16, 4, '#10B981');
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✓', px + 22, iy - 0.5);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(it, px + 38, iy);
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(px + 14, iy + 13, pw - 28, 0.8);
      });
      drawPill(ctx, px + pw - 12, 190, 'VERIFIED PACK', '#059669', 'right', 7.5, true);
      return true;
    }

    case 'ds-3': {
      // Benefit eligibility breakdown highlighting matching rows
      drawStudioBackdrop(s, '#38BDF8', '#A855F7', {
        topBarTitle: 'Eligibility Match Breakdown',
        topBarBadge: '100% MATCH',
        badgeColor: '#34D399',
      });
      const rows = [
        { k: 'Residency Status', v: 'India Citizen', ok: true },
        { k: 'Annual Family Income', v: 'Under ₹2.5L', ok: true },
        { k: 'Age / Student Group', v: '18–60 Eligible', ok: true },
        { k: 'Aadhaar Bank Seed', v: 'DBT Linked', ok: true },
      ];
      drawGlassCard(ctx, 18, 40, w - 36, 152, 12, 'rgba(56,189,248,0.4)', t);
      rows.forEach((r, i) => {
        const ry = 56 + i * 32;
        const hi = Math.floor(t * 0.9) % 4 === i;
        fillRound(ctx, 28, ry, w - 56, 25, 6, hi ? 'rgba(52,211,153,0.18)' : 'rgba(255,255,255,0.05)');
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 9px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(r.k, 38, ry + 12.5);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '700 8.5px ui-monospace, monospace';
        ctx.fillText(`✓ ${r.v}`, w - 38, ry + 12.5);
      });
      drawPill(ctx, w / 2, 198, '3 Eligible Schemes Found', '#34D399', 'center', 8, true);
      return true;
    }

    case 'ds-4': {
      // Verified official portal shortcut cards
      drawStudioBackdrop(s, '#FDE047', '#22C55E', {
        topBarTitle: 'Verified Portal Shortcuts',
        topBarBadge: 'OFFICIAL',
        badgeColor: '#22C55E',
      });
      const portals = [
        { name: 'UIDAI Aadhaar', url: 'uidai.gov.in', color: '#38BDF8' },
        { name: 'DigiLocker Vault', url: 'digilocker.gov.in', color: '#C084FC' },
        { name: 'PAN e-Services', url: 'incometax.gov.in', color: '#FB923C' },
        { name: 'UMANG Portal', url: 'web.umang.gov.in', color: '#34D399' },
      ];
      const cw = (w - 46) / 2;
      portals.forEach((p, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const px = 18 + col * (cw + 10);
        const py = 46 + row * 78;
        drawGlassCard(ctx, px, py, cw, 68, 10, hexAlpha(p.color, 0.5), t, false);
        fillRound(ctx, px + 10, py + 12, 26, 26, 7, hexAlpha(p.color, 0.22));
        ctx.fillStyle = p.color;
        ctx.font = '800 10px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GOV', px + 23, py + 25);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(p.name, px + 44, py + 20);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '500 7.8px ui-monospace, monospace';
        ctx.fillText(p.url, px + 44, py + 33);
        drawPill(ctx, px + 12, py + 53, '✓ HTTPS Verified', '#34D399', 'left', 7);
      });
      return true;
    }

    case 'ds-5': {
      // Offline saved guide folder readable without internet
      drawStudioBackdrop(s, '#C084FC', '#38BDF8', {
        topBarTitle: 'Offline Saved Guide Folder',
        topBarBadge: 'AIRPLANE OK',
        badgeColor: '#34D399',
      });
      drawGlassCard(ctx, 18, 42, w - 36, 152, 12, 'rgba(192,132,252,0.4)', t);
      // Folder tab
      fillRound(ctx, 32, 56, 78, 18, 5, '#C084FC');
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 8.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Saved_Guides/', 71, 65);

      const guides = [
        { name: 'Ration_Card_Steps_HI.pdf', size: '310 KB' },
        { name: 'Scholarship_Docs_EN.pdf', size: '245 KB' },
        { name: 'PM_Kisan_KYC_Guide.pdf', size: '188 KB' },
      ];
      guides.forEach((g, i) => {
        const gy = 86 + i * 32;
        fillRound(ctx, 32, gy, w - 64, 26, 6, 'rgba(255,255,255,0.06)');
        ctx.textAlign = 'left';
        ctx.fillStyle = '#F8FAFC';
        ctx.font = '600 9px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`▤  ${g.name}`, 42, gy + 13);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#38BDF8';
        ctx.font = '600 8px ui-monospace, monospace';
        ctx.fillText(g.size, w - 42, gy + 13);
      });
      drawPill(ctx, w - 30, 65, '0 KB DATA USED', '#34D399', 'right', 7.5, true);
      return true;
    }

    /* ================= 5. STYLISH FONTS & NICKNAMES ================= */
    case 'sf-1': {
      // Live preview transforming "Royal Rajawat" into 4 crisp Unicode styles simultaneously
      drawStudioBackdrop(s, '#EC4899', '#A855F7', {
        topBarTitle: 'Live Unicode Font Engine',
        topBarBadge: '4 LIVE STYLES',
        badgeColor: '#EC4899',
      });
      const styles = [
        { tag: 'Bold Serif', text: '𝐑𝐨𝐲𝐚𝐥 𝐑𝐚𝐣𝐚𝐰𝐚𝐭', color: '#38BDF8' },
        { tag: 'Gothic', text: '𝕽𝖔𝖞𝖆𝖑 𝕽𝖆𝖏𝖆𝖜𝖆𝖙', color: '#C084FC' },
        { tag: 'Cursive', text: '𝓡𝓸𝔂𝓪𝓵 𝓡𝓪𝓳𝓪𝔀𝓪𝓽', color: '#FB923C' },
        { tag: 'Wide Aesthetic', text: 'Ｒｏｙａｌ  Ｒａｊａｗａｔ', color: '#34D399' },
      ];
      styles.forEach((st, i) => {
        const sy = 38 + i * 42;
        const active = Math.floor(t * 0.9) % 4 === i;
        drawGlassCard(ctx, 16, sy, w - 32, 35, 8, active ? st.color : 'rgba(255,255,255,0.12)', t, false);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = st.color;
        ctx.font = '700 8px ui-monospace, monospace';
        ctx.fillText(st.tag.toUpperCase(), 28, sy + 11);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 12.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(st.text, 28, sy + 24);
        drawPill(ctx, w - 26, sy + 17.5, active ? 'COPIED ✓' : 'COPY', st.color, 'right', 7.2, active);
      });
      return true;
    }

    case 'sf-2': {
      // Framed gaming clan nicknames with symbol borders
      drawStudioBackdrop(s, '#FB923C', '#FDE047', {
        topBarTitle: 'Gaming Clan Nickname Maker',
        topBarBadge: 'ESPORTS VIP',
        badgeColor: '#FDE047',
      });
      const tags = [
        '꧁༒☬ 𝐑𝐎𝐘𝐀𝐋_𝐎𝐏 ☬༒꧂',
        '★彡 APEX_KING 彡★',
        '『RR』 VORTEX 亗',
      ];
      tags.forEach((tg, i) => {
        const ty = 46 + i * 54;
        const lift = Math.sin(t * 1.4 + i) * 2;
        drawGlassCard(ctx, 20, ty + lift, w - 40, 44, 11, i === 0 ? '#FDE047' : i === 1 ? '#FB923C' : '#38BDF8', t);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 13.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(tg, w / 2, ty + lift + 22);
      });
      return true;
    }

    case 'sf-3': {
      // Formatted creator bio card over dark phone frame
      drawStudioBackdrop(s, '#38BDF8', '#EC4899', {
        topBarTitle: 'Creator Bio Studio',
        topBarBadge: 'BIO READY',
        badgeColor: '#EC4899',
      });
      const pw = Math.min(w - 40, 262);
      const px = (w - pw) / 2;
      // Dark smartphone bezel frame
      fillRound(ctx, px, 36, pw, 172, 22, '#0A0D16');
      strokeRound(ctx, px, 36, pw, 172, 22, gradMulti(ctx, px, 36, px + pw, 208), 1.6);
      // Notch pill
      fillRound(ctx, w / 2 - 22, 43, 44, 6, 3, '#1E293B');

      // Avatar + bio lines
      ctx.strokeStyle = '#EC4899';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px + 34, 78, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('RR', px + 34, 81);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('@rrtechlabs_official', px + 58, 73);
      ctx.fillStyle = '#38BDF8';
      ctx.font = '600 8px ui-monospace, monospace';
      ctx.fillText('Verified Creator Bio', px + 58, 86);

      const bioLines = [
        '⚡ Offline Apps & 3D WebGL Studio',
        '👑 6 Live PWAs • Zero Watermark',
        '🇮🇳 Made in India • Global Ops',
      ];
      bioLines.forEach((b, i) => {
        fillRound(ctx, px + 14, 108 + i * 24, pw - 28, 18, 6, 'rgba(255,255,255,0.06)');
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 8.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(b, px + 22, 120 + i * 24);
      });
      drawPill(ctx, w / 2, 192, 'Copy Full Bio', '#EC4899', 'center', 8, true);
      return true;
    }

    case 'sf-4': {
      // Glowing "Copied!" toast confirmation pulse
      drawStudioBackdrop(s, '#34D399', '#22D3EE', {
        topBarTitle: '1-Tap Instant Copy',
        topBarBadge: 'CLIPBOARD',
        badgeColor: '#34D399',
      });
      drawGlassCard(ctx, 22, 56, w - 44, 72, 12, 'rgba(52,211,153,0.45)', t);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 16px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('𝐑𝐨𝐲𝐚𝐥 • 𝐓𝐞𝐜𝐡 👑', w / 2, 92);

      // Expanding toast ripple
      const pulse = (t * 0.9) % 1;
      ctx.save();
      ctx.strokeStyle = hexAlpha('#34D399', (1 - pulse) * 0.75);
      ctx.lineWidth = 2;
      strokeRound(ctx, w / 2 - 64 - pulse * 26, 148 - pulse * 10, 128 + pulse * 52, 32 + pulse * 20, 22, hexAlpha('#34D399', (1 - pulse) * 0.7), 2);
      ctx.restore();

      drawPill(ctx, w / 2, 164, '✓ Copied to Clipboard!', '#34D399', 'center', 10, true);
      return true;
    }

    case 'sf-5': {
      // Pinned favorites deck saved locally
      drawStudioBackdrop(s, '#C084FC', '#34D399', {
        topBarTitle: 'Pinned Favorites Deck',
        topBarBadge: 'OFFLINE',
        badgeColor: '#C084FC',
      });
      const favs = [
        { name: '★ 𝐑𝐨𝐲𝐚𝐥 𝐂𝐫𝐨𝐰𝐧', cat: 'Bio Header' },
        { name: '★ 『PRO』SNIPER', cat: 'Clan Tag' },
        { name: '★ 𝓢𝓽𝔂𝓵𝓲𝓼𝓱 𝓣𝓮𝔁𝓽', cat: 'Reel Caption' },
      ];
      favs.forEach((f, i) => {
        const fy = 46 + i * 50;
        drawGlassCard(ctx, 18, fy, w - 36, 40, 10, 'rgba(192,132,252,0.4)', t, false);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FDE047';
        ctx.font = '700 11.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(f.name, 30, fy + 16);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '600 8px ui-monospace, monospace';
        ctx.fillText(f.cat, 30, fy + 30);
        drawPill(ctx, w - 28, fy + 20, 'PINNED', '#34D399', 'right', 7.5);
      });
      return true;
    }

    /* ================= 6. BILLBOOK GST & UDHAAR KHATA ================= */
    case 'bb-1': {
      // Realistic thermal/A4 GST invoice with qty, rate, CGST 9%, SGST 9%, ₹ total
      drawStudioBackdrop(s, '#10B981', '#0EA5E9', {
        topBarTitle: 'Itemized GST Invoice',
        topBarBadge: '18% GST',
        badgeColor: '#10B981',
      });
      const pw = Math.min(w - 34, 304);
      const px = (w - pw) / 2;
      drawPaperCard(ctx, px, 36, pw, 172, 6, '#FFFFFF');
      fillRound(ctx, px, 36, pw, 26, 6, '#064E3B');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('SHARMA ELECTRONICS • TAX INV #408', px + 10, 49);

      // Table header
      ctx.fillStyle = '#64748B';
      ctx.font = '700 7.5px ui-monospace, monospace';
      ctx.fillText('ITEM', px + 10, 72);
      ctx.textAlign = 'right';
      ctx.fillText('QTY × RATE', px + pw - 74, 72);
      ctx.fillText('AMT', px + pw - 10, 72);
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(px + 10, 79, pw - 20, 0.8);

      const items = [
        { n: 'LED Smart Bulb', q: '4 × ₹250', a: '₹1,000' },
        { n: 'Wi-Fi Router AC', q: '1 × ₹1,500', a: '₹1,500' },
      ];
      items.forEach((it, i) => {
        const y = 94 + i * 18;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(it.n, px + 10, y);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#475569';
        ctx.font = '600 8px ui-monospace, monospace';
        ctx.fillText(it.q, px + pw - 74, y);
        ctx.fillStyle = '#0F172A';
        ctx.fillText(it.a, px + pw - 10, y);
      });

      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(px + 10, 126, pw - 20, 0.8);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#475569';
      ctx.font = '600 8px ui-monospace, monospace';
      ctx.fillText('CGST (9%):  ₹225', px + pw - 10, 140);
      ctx.fillText('SGST (9%):  ₹225', px + pw - 10, 154);

      fillRound(ctx, px + 10, 166, pw - 20, 28, 5, '#ECFDF5');
      ctx.textAlign = 'left';
      ctx.fillStyle = '#065F46';
      ctx.font = '800 10px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('GRAND TOTAL', px + 18, 180);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#059669';
      ctx.font = '800 13px ui-monospace, monospace';
      ctx.fillText('₹2,950', px + pw - 18, 180);
      return true;
    }

    case 'bb-2': {
      // Customer khata book with "+₹1,500 Jama" and "-₹800 Baaki" entries
      drawStudioBackdrop(s, '#FDE047', '#FB923C', {
        topBarTitle: 'Udhaar Khata Ledger Book',
        topBarBadge: '₹ SYNC',
        badgeColor: '#FDE047',
      });
      const rows = [
        { name: 'Ramesh Traders', date: 'Today • Cash', amt: '+₹1,500 Jama', color: '#34D399' },
        { name: 'Gupta Hardware', date: 'Today • Credit', amt: '−₹800 Baaki', color: '#FB7185' },
        { name: 'Saini Kirana', date: 'Yesterday • UPI', amt: '+₹2,200 Jama', color: '#34D399' },
      ];
      rows.forEach((r, i) => {
        const ry = 42 + i * 50;
        drawGlassCard(ctx, 18, ry, w - 36, 42, 9, hexAlpha(r.color, 0.4), t, false);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(r.name, 32, ry + 15);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '500 8px ui-monospace, monospace';
        ctx.fillText(r.date, 32, ry + 29);
        drawPill(ctx, w - 28, ry + 21, r.amt, r.color, 'right', 8.5, true);
      });
      drawPill(ctx, w / 2, h - 14, 'Net Balance: +₹2,900', '#FDE047', 'center', 8);
      return true;
    }

    case 'bb-3': {
      // WhatsApp payment reminder message card with ₹ balance
      drawStudioBackdrop(s, '#34D399', '#22C55E', {
        topBarTitle: 'WhatsApp Payment Reminder',
        topBarBadge: '₹800 DUE',
        badgeColor: '#25D366',
      });
      drawGlassCard(ctx, 20, 44, w - 40, 146, 14, 'rgba(37,211,102,0.5)', t);
      // WhatsApp green bubble
      fillRound(ctx, 34, 58, w - 68, 86, 12, '#075E54');
      strokeRound(ctx, 34, 58, w - 68, 86, 12, 'rgba(37,211,102,0.5)', 1);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#DCF8C6';
      ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Namaste Gupta Hardware Ji 🙏', 46, 76);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '500 9px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Your Udhaar balance due is:', 46, 96);
      ctx.fillStyle = '#6EE7B7';
      ctx.font = '800 15px ui-monospace, monospace';
      ctx.fillText('₹800.00', 46, 118);
      ctx.fillStyle = '#A7F3D0';
      ctx.font = '500 7.8px ui-monospace, monospace';
      ctx.fillText('— Sharma Electronics ✓✓', w - 46 - 108, 134);

      drawPill(ctx, w / 2, 166, 'Send Reminder on WhatsApp ↗', '#25D366', 'center', 8.5, true);
      return true;
    }

    case 'bb-4': {
      // Shop header thermal receipt roll preview
      drawStudioBackdrop(s, '#38BDF8', '#6366F1', {
        woodDesk: true,
        topBarTitle: '58mm Thermal Receipt Roll',
        topBarBadge: 'PRINT READY',
        badgeColor: '#38BDF8',
      });
      const rw = Math.min(182, w * 0.56);
      const rx = (w - rw) / 2;
      drawPaperCard(ctx, rx, 36, rw, 170, 4, '#F8FAFC');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 10px ui-monospace, monospace';
      ctx.fillText('ROYAL MART STORE', w / 2, 54);
      ctx.fillStyle = '#475569';
      ctx.font = '600 7.5px ui-monospace, monospace';
      ctx.fillText('GSTIN: 08AAACR4291K1Z5', w / 2, 68);
      ctx.fillText('- - - - - - - - - - - - -', w / 2, 80);
      ctx.textAlign = 'left';
      ctx.fillText('Sugar 2kg          ₹92', rx + 14, 96);
      ctx.fillText('Cooking Oil 1L    ₹148', rx + 14, 112);
      ctx.fillText('Tea Pack 500g     ₹210', rx + 14, 128);
      ctx.fillText('GST 5% Included    ₹22', rx + 14, 144);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 11px ui-monospace, monospace';
      ctx.fillText('TOTAL: ₹450.00', w / 2, 168);
      ctx.fillStyle = '#64748B';
      ctx.font = '600 7.2px ui-monospace, monospace';
      ctx.fillText('Thank You • Visit Again', w / 2, 188);
      return true;
    }

    case 'bb-5': {
      // Local JSON backup vault saving ledger records on-device
      drawStudioBackdrop(s, '#C084FC', '#34D399', {
        topBarTitle: 'Local JSON Backup Vault',
        topBarBadge: 'OFFLINE DB',
        badgeColor: '#34D399',
      });
      drawGlassCard(ctx, 20, 44, w - 40, 144, 12, 'rgba(192,132,252,0.45)', t);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#38BDF8';
      ctx.font = '700 10px ui-monospace, monospace';
      ctx.fillText('billbook_backup_2026.json', 34, 66);
      ctx.fillStyle = '#A7F3D0';
      ctx.font = '600 8.5px ui-monospace, monospace';
      ctx.fillText('{', 34, 86);
      ctx.fillText('  "customers": 142,', 34, 100);
      ctx.fillText('  "invoices": 528,', 34, 114);
      ctx.fillText('  "cloudUpload": "0 KB"', 34, 128);
      ctx.fillText('}', 34, 142);
      const pct = 0.78 + Math.sin(t * 1.3) * 0.12;
      fillRound(ctx, 34, 158, w - 68, 10, 5, 'rgba(255,255,255,0.1)');
      fillRound(ctx, 34, 158, (w - 68) * pct, 10, 5, gradMulti(ctx, 34, 158, w - 34, 158));
      drawPill(ctx, w - 34, 66, '1-TAP SAVE', '#34D399', 'right', 7.5, true);
      return true;
    }

    default:
      return false;
  }
}
