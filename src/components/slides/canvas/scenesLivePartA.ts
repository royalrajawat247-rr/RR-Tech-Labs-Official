import {
  drawCornerBrackets,
  drawGlassCard,
  drawPaperCard,
  drawPill,
  drawRadialRing,
  drawStudioBackdrop,
  fillRound,
  gradMulti,
  hexAlpha,
  strokeRound,
  type SceneCtx,
} from './canvasPrimitives';

/** Draw 15 rich photorealistic dark-studio scenes: JobReady CV, PurePDF Scanner, Royal Vault. */
export function drawSceneLivePartA(slideId: string, s: SceneCtx): boolean {
  const { ctx, w, h, t } = s;

  switch (slideId) {
    /* ================= 1. JOBREADY CV ================= */
    case 'cv-1': {
      drawStudioBackdrop(s, '#38BDF8', '#6366F1', {
        topBarTitle: 'JobReady CV • Live Sheet',
        topBarBadge: 'A4 DRAFT',
        badgeColor: '#38BDF8',
      });
      const pw = Math.min(w - 34, 308);
      const ph = h - 50;
      const px = (w - pw) / 2;
      const py = 36;

      // Subtle desk pen silhouette on right edge
      ctx.save();
      ctx.translate(w - 18, h * 0.62);
      ctx.rotate(-0.42);
      fillRound(ctx, -4, -46, 8, 92, 4, '#1e293b');
      fillRound(ctx, -2, -46, 4, 22, 2, '#94a3b8');
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(-4, 46);
      ctx.lineTo(4, 46);
      ctx.lineTo(0, 56);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Resume paper sheet on dark studio desk
      ctx.save();
      ctx.translate(px + pw / 2, py + ph / 2);
      ctx.rotate(-0.015 + Math.sin(t * 0.7) * 0.008);
      drawPaperCard(ctx, -pw / 2, -ph / 2, pw, ph, 7, '#F8FAFC');

      const lx = -pw / 2;
      const ly = -ph / 2;
      const sideW = pw * 0.31;

      // Left dark navy headshot column
      fillRound(ctx, lx, ly, sideW, ph, 7, '#0F172A');
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(lx + sideW - 8, ly, 8, ph);

      // Headshot portrait ring
      const avX = lx + sideW / 2;
      const avY = ly + 36;
      ctx.strokeStyle = gradMulti(ctx, avX - 20, avY - 20, avX + 20, avY + 20);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(avX, avY, 20, 0, Math.PI * 2);
      ctx.stroke();
      fillRound(ctx, avX - 17, avY - 17, 34, 34, 17, '#1E293B');
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '800 12px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('AR', avX, avY + 0.5);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Aarav Rathore', avX, ly + 70);
      ctx.fillStyle = '#38BDF8';
      ctx.font = '600 8px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Frontend Dev', avX, ly + 82);

      // Skills chips in dark column
      const skills = ['React 19', 'TypeScript', 'Three.js', 'Tailwind'];
      skills.forEach((sk, i) => {
        fillRound(ctx, lx + 10, ly + 98 + i * 16, sideW - 20, 12.5, 4, 'rgba(56,189,248,0.16)');
        ctx.fillStyle = '#E0F2FE';
        ctx.font = '600 7.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(sk, avX, ly + 104.5 + i * 16);
      });

      // Right crisp resume content columns
      const rx = lx + sideW + 12;
      const rw = pw - sideW - 22;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 13.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Aarav Rathore', rx, ly + 22);
      ctx.fillStyle = '#6366F1';
      ctx.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('SENIOR UI ENGINEER • 4 YRS EXP', rx, ly + 35);

      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(rx, ly + 44, rw, 1);

      ctx.fillStyle = '#334155';
      ctx.font = '800 8px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('EXPERIENCE', rx, ly + 56);

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Lead Engineer • RR Tech Labs', rx, ly + 69);
      ctx.fillStyle = '#475569';
      ctx.font = '500 7.8px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('• Shipped 6 offline PWA utilities', rx, ly + 82);
      ctx.fillText('• Cut bundle load time by 42%', rx, ly + 94);
      ctx.fillText('• Zero-cloud local encryption', rx, ly + 106);

      ctx.fillStyle = '#334155';
      ctx.font = '800 8px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('EDUCATION', rx, ly + 124);
      ctx.fillStyle = '#475569';
      ctx.font = '500 7.8px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('B.Tech Computer Science • Jaipur', rx, ly + 136);

      drawPill(ctx, lx + pw - 10, ly + ph - 16, 'ATS 96%', '#10B981', 'right', 8, true);
      ctx.restore();
      return true;
    }

    case 'cv-2': {
      drawStudioBackdrop(s, '#34D399', '#38BDF8', {
        topBarTitle: 'ATS Score Analyzer',
        topBarBadge: 'LIVE SCAN',
        badgeColor: '#34D399',
      });
      const cx = w * 0.27;
      const cy = h * 0.56;
      const r = Math.min(48, h * 0.24);
      const pulse = 0.91 + (Math.sin(t * 1.4) * 0.5 + 0.5) * 0.05;
      const displayPct = Math.round(pulse * 100);

      drawGlassCard(ctx, 14, 40, w - 28, h - 54, 12, 'rgba(52,211,153,0.35)', t);
      drawRadialRing(ctx, cx, cy, r, pulse, 'rgba(255,255,255,0.1)', 10);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 22px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(`${displayPct}%`, cx, cy - 4);
      ctx.fillStyle = '#34D399';
      ctx.font = '700 8.5px ui-monospace, monospace';
      ctx.fillText('ATS MATCH', cx, cy + 16);

      // Right matched keyword chips
      const rx = w * 0.5;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 11.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('14 / 15 Keywords Matched', rx, 62);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 9px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Zero formatting or table issues', rx, 77);

      const chips = ['✓ React.js', '✓ TypeScript', '✓ REST API', '✓ Tailwind', '✓ Git', '✓ PWA'];
      const colW = Math.min(78, (w - rx - 28) / 2);
      chips.forEach((chip, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const bx = rx + col * (colW + 6);
        const by = 92 + row * 24;
        fillRound(ctx, bx, by, colW, 18, 9, 'rgba(52,211,153,0.16)');
        strokeRound(ctx, bx, by, colW, 18, 9, 'rgba(52,211,153,0.5)', 0.9);
        ctx.fillStyle = '#A7F3D0';
        ctx.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(chip, bx + colW / 2, by + 9.5);
      });

      // Live scanning laser line across ring
      const ly = cy - r + ((t * 42) % (r * 2));
      const lg = ctx.createLinearGradient(cx - r, ly, cx + r, ly);
      lg.addColorStop(0, 'rgba(52,211,153,0)');
      lg.addColorStop(0.5, 'rgba(52,211,153,0.7)');
      lg.addColorStop(1, 'rgba(52,211,153,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(cx - r, ly, r * 2, 2);
      return true;
    }

    case 'cv-3': {
      drawStudioBackdrop(s, '#C084FC', '#EC4899', {
        topBarTitle: 'Live Template Switcher',
        topBarBadge: '3 LAYOUTS',
        badgeColor: '#C084FC',
      });
      const cards = [
        { name: 'Classic', tag: '1-Col', accent: '#38BDF8', angle: -0.09, dx: -82, active: false },
        { name: 'Modern', tag: '2-Col', accent: '#C084FC', angle: 0, dx: 0, active: true },
        { name: 'Exec', tag: 'Minimal', accent: '#FB923C', angle: 0.09, dx: 82, active: false },
      ];
      const cw = Math.min(92, w * 0.27);
      const ch = 142;

      cards.forEach((c, idx) => {
        const lift = Math.sin(t * 1.6 + idx * 2.1) * 4 + (c.active ? -6 : 6);
        ctx.save();
        ctx.translate(w / 2 + c.dx, h / 2 + 16 + lift);
        ctx.rotate(c.angle);
        drawPaperCard(ctx, -cw / 2, -ch / 2, cw, ch, 6, c.active ? '#FFFFFF' : '#E2E8F0');
        fillRound(ctx, -cw / 2, -ch / 2, cw, 22, 6, c.accent);
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.name, 0, -ch / 2 + 11);

        ctx.fillStyle = '#334155';
        ctx.font = '700 7.5px ui-monospace, monospace';
        ctx.fillText(c.tag, 0, -ch / 2 + 34);

        const rows = c.name === 'Modern' ? ['Photo', 'Summary', 'Work Exp', 'Skills', 'Awards'] : ['Header', 'Summary', 'History', 'Skills', 'Edu'];
        rows.forEach((rLabel, ri) => {
          ctx.fillStyle = '#E2E8F0';
          ctx.fillRect(-cw / 2 + 8, -ch / 2 + 46 + ri * 17, cw - 16, 11);
          ctx.fillStyle = '#475569';
          ctx.font = '600 7.5px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(rLabel, -cw / 2 + 12, -ch / 2 + 52 + ri * 17);
        });
        if (c.active) {
          strokeRound(ctx, -cw / 2 - 2, -ch / 2 - 2, cw + 4, ch + 4, 8, c.accent, 2);
        }
        ctx.restore();
      });
      return true;
    }

    case 'cv-4': {
      drawStudioBackdrop(s, '#FB923C', '#F59E0B', {
        topBarTitle: 'A4 Vector PDF Export',
        topBarBadge: '210×297 mm',
        badgeColor: '#FB923C',
      });
      const pw = Math.min(118, w * 0.34);
      const ph = 148;
      const px = 22;
      const py = 42;
      drawPaperCard(ctx, px, py, pw, ph, 5, '#FFFFFF');
      fillRound(ctx, px + 8, py + 10, pw - 16, 16, 3, '#1E293B');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 8px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('AARAV RATHORE', px + 13, py + 21);

      const lines = ['Senior React Dev', '• Built GST App', '• 6 Offline PWAs', '• ATS Score 96%', '• Zero Watermark', '• Print Ready A4'];
      ctx.fillStyle = '#475569';
      ctx.font = '600 7.8px ui-sans-serif, system-ui, sans-serif';
      lines.forEach((ln, i) => ctx.fillText(ln, px + 10, py + 42 + i * 14));
      drawPill(ctx, px + pw / 2, py + ph - 14, 'Page 1 of 1', '#0F172A', 'center', 7, true);

      // Export panel on right
      const ex = px + pw + 18;
      const ew = w - ex - 18;
      drawGlassCard(ctx, ex, 48, ew, 134, 12, 'rgba(251,146,60,0.4)', t);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Aarav_CV.pdf', ex + 14, 72);
      ctx.fillStyle = '#FDBA74';
      ctx.font = '600 9px ui-monospace, monospace';
      ctx.fillText('142 KB • Vector HD', ex + 14, 88);

      const progress = ((t * 0.42) % 1);
      const pct = Math.round(25 + progress * 75);
      const barX = ex + 14;
      const barW = ew - 28;
      fillRound(ctx, barX, 112, barW, 12, 6, 'rgba(255,255,255,0.1)');
      fillRound(ctx, barX, 112, barW * (pct / 100), 12, 6, gradMulti(ctx, barX, 112, barX + barW, 112));

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '700 9.5px ui-monospace, monospace';
      ctx.fillText('Exporting PDF…', barX, 138);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#34D399';
      ctx.fillText(`${pct}%`, barX + barW, 138);

      drawPill(ctx, ex + ew / 2, 162, 'Download Ready', '#34D399', 'center', 8.5, true);
      return true;
    }

    case 'cv-5': {
      drawStudioBackdrop(s, '#22D3EE', '#10B981', {
        topBarTitle: 'Saved CV Drafts',
        topBarBadge: '0 KB CLOUD',
        badgeColor: '#34D399',
      });
      const drafts = [
        { name: 'Software_Dev_CV.pdf', meta: '2m ago • ATS 96%', color: '#38BDF8' },
        { name: 'Campus_Fresher_CV.pdf', meta: 'Yesterday • ATS 91%', color: '#C084FC' },
        { name: 'UI_Designer_CV.pdf', meta: 'Local Shelf • ATS 94%', color: '#34D399' },
      ];
      drafts.forEach((d, i) => {
        const dy = 42 + i * 48;
        drawGlassCard(ctx, 18, dy, w - 36, 40, 9, hexAlpha(d.color, 0.45), t, false);
        fillRound(ctx, 28, dy + 8, 22, 24, 4, hexAlpha(d.color, 0.25));
        ctx.fillStyle = d.color;
        ctx.font = '800 7.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CV', 39, dy + 20);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(d.name, 58, dy + 15);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '500 8.5px ui-monospace, monospace';
        ctx.fillText(d.meta, 58, dy + 28);

        drawPill(ctx, w - 76, dy + 20, 'Edit', '#38BDF8', 'right', 7.5);
        drawPill(ctx, w - 28, dy + 20, 'Copy', '#34D399', 'right', 7.5);
      });
      drawPill(ctx, w / 2, h - 18, 'Stored strictly on device', '#10B981', 'center', 8.5);
      return true;
    }

    /* ================= 2. PUREPDF SCANNER (NO RETAIL INVOICE!) ================= */
    case 'pdf-1': {
      // Dark wooden desk overhead view of angled college notes page + printed application form
      drawStudioBackdrop(s, '#38BDF8', '#34D399', {
        woodDesk: true,
        topBarTitle: 'PurePDF Camera Viewfinder',
        topBarBadge: 'EDGE LOCKED',
        badgeColor: '#34D399',
      });

      // Back printed application form slightly angled
      ctx.save();
      ctx.translate(w * 0.62, h * 0.57);
      ctx.rotate(0.14);
      drawPaperCard(ctx, -78, -62, 148, 126, 4, '#E2E8F0');
      fillRound(ctx, -68, -50, 128, 12, 2, '#1E293B');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 7px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('APPLICATION FORM #A-402', -62, -41.5);
      ctx.fillStyle = '#334155';
      ctx.font = '600 6.8px ui-sans-serif, system-ui, sans-serif';
      ['Applicant: Kavya Sharma', 'Exam Roll: RJ-2026-8841', 'Center: Jaipur North', 'Category: General'].forEach((ln, i) => {
        ctx.fillText(ln, -64, -24 + i * 15);
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(-64, -18 + i * 15, 118, 0.8);
        ctx.fillStyle = '#334155';
      });
      ctx.restore();

      // Foreground college handwritten-style notes page angled on wood desk
      ctx.save();
      ctx.translate(w * 0.43, h * 0.57);
      ctx.rotate(-0.07);
      drawPaperCard(ctx, -84, -68, 168, 134, 4, '#FEFCE8');
      // Ruled notebook margin line + horizontal lines
      ctx.strokeStyle = 'rgba(244,63,94,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-64, -68);
      ctx.lineTo(-64, 66);
      ctx.stroke();
      for (let ry = -46; ry <= 54; ry += 14) {
        ctx.strokeStyle = 'rgba(56,189,248,0.28)';
        ctx.beginPath();
        ctx.moveTo(-80, ry);
        ctx.lineTo(80, ry);
        ctx.stroke();
      }
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Physics Ch. 4: Optics', -58, -50);
      ctx.fillStyle = '#1E3A8A';
      ctx.font = 'italic 600 8px Georgia, serif';
      ctx.fillText('1/f = 1/v − 1/u  (Lens eq.)', -58, -36);
      ctx.fillText('Snell: n₁ sin θ₁ = n₂ sin θ₂', -58, -22);
      ctx.fillText('Focal length = R / 2', -58, -8);
      ctx.fillText('Magnification m = −v / u', -58, 6);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 7.2px ui-monospace, monospace';
      ctx.fillText('Diagram: Convex lens focus', -58, 26);
      ctx.strokeStyle = '#0F766E';
      ctx.beginPath();
      ctx.ellipse(24, 48, 5.5, 11, 0, 0, Math.PI * 2);
      ctx.moveTo(-54, 48);
      ctx.lineTo(66, 48);
      ctx.stroke();
      ctx.restore();

      // Viewfinder rule-of-thirds grid overlay
      const vx = 24;
      const vy = 38;
      const vw = w - 48;
      const vh = h - 52;
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(vx + vw / 3, vy);
      ctx.lineTo(vx + vw / 3, vy + vh);
      ctx.moveTo(vx + (vw * 2) / 3, vy);
      ctx.lineTo(vx + (vw * 2) / 3, vy + vh);
      ctx.moveTo(vx, vy + vh / 3);
      ctx.lineTo(vx + vw, vy + vh / 3);
      ctx.moveTo(vx, vy + (vh * 2) / 3);
      ctx.lineTo(vx + vw, vy + (vh * 2) / 3);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4 glowing corner brackets pulsing gently around document
      const inset = Math.sin(t * 2.2) * 3;
      drawCornerBrackets(ctx, vx + inset, vy + inset, vw - inset * 2, vh - inset * 2, 18, '#34D399', 2.8);

      // Center rotating lens focus ring
      const fx = w * 0.48;
      const fy = h * 0.56;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(t * 0.9);
      ctx.strokeStyle = 'rgba(56,189,248,0.85)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
      ctx.fill();

      drawPill(ctx, vx + vw / 2, vy + vh - 12, '● AUTO-CROP LOCKED • HD', '#34D399', 'center', 8, true);
      return true;
    }

    case 'pdf-2': {
      // Split before/after scanner pass: hand shadow left vs razor-sharp A4 right
      drawStudioBackdrop(s, '#38BDF8', '#0EA5E9', {
        topBarTitle: 'Shadow Removal • Before / After',
        topBarBadge: 'LASER B&W',
        badgeColor: '#38BDF8',
      });
      const px = 22;
      const py = 40;
      const pw = w - 44;
      const ph = h - 54;
      const splitRatio = 0.25 + (Math.sin(t * 0.85) * 0.5 + 0.5) * 0.52;
      const splitX = px + pw * splitRatio;

      // Right half (clean crisp white A4 scanned text)
      ctx.save();
      drawPaperCard(ctx, px, py, pw, ph, 7, '#FFFFFF');
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 11.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('BANK STATEMENT • MARCH 2026', px + 18, py + 24);
      ctx.fillStyle = '#334155';
      ctx.font = '600 9px ui-monospace, monospace';
      ctx.fillText('Account Holder: R. Rajawat  |  IFSC: SBIN000412', px + 18, py + 44);
      ctx.fillText('Opening Balance:              ₹24,500.00', px + 18, py + 66);
      ctx.fillText('Credits Received:             ₹18,240.00', px + 18, py + 84);
      ctx.fillText('Debits Processed:             −₹11,500.00', px + 18, py + 102);
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 10px ui-monospace, monospace';
      ctx.fillText('Closing Balance:              ₹31,240.00', px + 18, py + 124);
      drawPill(ctx, px + pw - 12, py + ph - 18, 'CRISP B&W', '#0EA5E9', 'right', 7.5, true);
      ctx.restore();

      // Left half clipped: warm shadow + phone hand silhouette + paper crease
      ctx.save();
      ctx.beginPath();
      ctx.rect(px, py, splitX - px, ph);
      ctx.clip();
      fillRound(ctx, px, py, pw, ph, 7, '#CBD5E1');
      // Yellowed crease & hand shadow across left side
      const shadow = ctx.createRadialGradient(px + 20, py + ph * 0.65, 10, px + 40, py + ph * 0.65, pw * 0.55);
      shadow.addColorStop(0, 'rgba(30, 24, 18, 0.65)');
      shadow.addColorStop(0.6, 'rgba(71, 62, 50, 0.35)');
      shadow.addColorStop(1, 'rgba(120, 110, 95, 0.1)');
      ctx.fillStyle = shadow;
      ctx.fillRect(px, py, pw, ph);
      // Faint crease line
      ctx.strokeStyle = 'rgba(15,23,42,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py + ph * 0.48);
      ctx.lineTo(px + pw, py + ph * 0.54);
      ctx.stroke();
      ctx.fillStyle = 'rgba(30,41,59,0.58)';
      ctx.font = '800 11.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('BANK STATEMENT • MARCH 2026', px + 18, py + 24);
      ctx.font = '600 9px ui-monospace, monospace';
      ctx.fillText('Account Holder: R. Rajawat  |  IFSC: SBIN000412', px + 18, py + 44);
      ctx.fillText('Opening Balance:              ₹24,500.00', px + 18, py + 66);
      ctx.fillText('Credits Received:             ₹18,240.00', px + 18, py + 84);
      ctx.fillText('Debits Processed:             −₹11,500.00', px + 18, py + 102);
      drawPill(ctx, px + 12, py + ph - 18, 'RAW PHOTO', '#475569', 'left', 7.5, true);
      ctx.restore();

      // Moving cyan laser scanner bar
      const glow = ctx.createLinearGradient(splitX - 18, py, splitX + 12, py);
      glow.addColorStop(0, 'rgba(56,189,248,0)');
      glow.addColorStop(0.7, 'rgba(56,189,248,0.55)');
      glow.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(splitX - 18, py, 30, ph);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.6;
      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(splitX, py - 2);
      ctx.lineTo(splitX, py + ph + 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      return true;
    }

    case 'pdf-3': {
      // Fanned 3D stack of 4 scanned pages merging into a glossy PDF binder
      drawStudioBackdrop(s, '#C084FC', '#EC4899', {
        topBarTitle: 'Multi-Page PDF Merger',
        topBarBadge: '4 PAGES',
        badgeColor: '#C084FC',
      });
      const pages = [
        { label: 'Page 1', sub: 'Aadhaar Front', color: '#38BDF8', angle: -0.22, ox: -72, oy: 12 },
        { label: 'Page 2', sub: 'Aadhaar Back', color: '#C084FC', angle: -0.09, ox: -28, oy: 4 },
        { label: 'Page 3', sub: 'PAN Card', color: '#FB923C', angle: 0.05, ox: 18, oy: 2 },
        { label: 'Page 4', sub: 'Marksheet', color: '#34D399', angle: 0.18, ox: 64, oy: 10 },
      ];
      const fanPulse = 0.85 + Math.sin(t * 1.1) * 0.15;
      pages.forEach((p) => {
        ctx.save();
        ctx.translate(w * 0.44 + p.ox * fanPulse, h * 0.54 + p.oy);
        ctx.rotate(p.angle * fanPulse);
        drawPaperCard(ctx, -40, -56, 80, 112, 6, '#FFFFFF');
        fillRound(ctx, -40, -56, 80, 18, 6, p.color);
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 8.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.label, 0, -44);
        ctx.fillStyle = '#334155';
        ctx.font = '700 8px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(p.sub, 0, -18);
        // Drag handle dots
        ctx.fillStyle = '#94A3B8';
        for (let r = 0; r < 3; r++) {
          ctx.fillRect(-16, 4 + r * 8, 32, 3);
        }
        drawPill(ctx, 0, 42, '⋮⋮ DRAG', '#475569', 'center', 7, false);
        ctx.restore();
      });

      // Glossy merged PDF binder card on right
      const bx = w - 102;
      drawGlassCard(ctx, bx, 64, 86, 108, 10, '#C084FC', t);
      fillRound(ctx, bx + 12, 76, 62, 22, 6, '#C084FC');
      ctx.fillStyle = '#0B0B14';
      ctx.font = '800 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PDF', bx + 43, 90);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Merged_KYC', bx + 43, 116);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 8.5px ui-monospace, monospace';
      ctx.fillText('4 Pages', bx + 43, 132);
      drawPill(ctx, bx + 43, 154, 'READY', '#34D399', 'center', 7.5, true);
      return true;
    }

    case 'pdf-4': {
      // Live compression stage: crisp doc preview + 4.8 MB -> 620 KB size drop meter
      drawStudioBackdrop(s, '#34D399', '#0D9488', {
        topBarTitle: 'Smart PDF Compression',
        topBarBadge: '-87% SIZE',
        badgeColor: '#34D399',
      });
      drawPaperCard(ctx, 20, 46, 98, 132, 6, '#FFFFFF');
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 9px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Project Report', 30, 68);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(30, 82 + i * 11, 74 - (i % 2) * 14, 4);
      }
      drawPill(ctx, 69, 164, '300 DPI SHARP', '#10B981', 'center', 7, true);

      const rx = 136;
      const rw = w - rx - 18;
      drawGlassCard(ctx, rx, 46, rw, 132, 12, 'rgba(52,211,153,0.4)', t);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 8.5px ui-monospace, monospace';
      ctx.fillText('ORIGINAL', rx + 14, 68);
      ctx.fillStyle = '#FDA4AF';
      ctx.font = '800 17px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('4.8 MB', rx + 14, 86);

      ctx.fillStyle = '#34D399';
      ctx.font = '800 16px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('→', rx + 82, 86);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 8.5px ui-monospace, monospace';
      ctx.fillText('COMPRESSED', rx + 106, 68);
      ctx.fillStyle = '#6EE7B7';
      ctx.font = '800 17px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('620 KB', rx + 106, 86);

      const pct = 0.72 + Math.sin(t * 1.1) * 0.14;
      fillRound(ctx, rx + 14, 114, rw - 28, 12, 6, 'rgba(255,255,255,0.1)');
      fillRound(ctx, rx + 14, 114, (rw - 28) * pct, 12, 6, gradMulti(ctx, rx + 14, 114, rx + rw - 14, 114));

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '600 8.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Crisp text preserved • Zero blur', rx + 14, 144);
      drawPill(ctx, rx + 14, 162, 'ON-DEVICE ONLY', '#38BDF8', 'left', 7.5);
      return true;
    }

    case 'pdf-5': {
      // Vault-sealed A4 PDF resting behind brushed-metal 4-digit PIN shield
      drawStudioBackdrop(s, '#FBBF24', '#38BDF8', {
        topBarTitle: 'Brushed-Metal PDF PIN Shield',
        topBarBadge: 'AES LOCAL',
        badgeColor: '#FBBF24',
      });
      // Background A4 sheet
      drawPaperCard(ctx, w / 2 - 96, 40, 192, 134, 6, '#F1F5F9');
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(w / 2 - 78, 56, 110, 6);
      ctx.fillRect(w / 2 - 78, 70, 150, 4);

      // Brushed-metal shield card floating in front
      const sx = w / 2 - 112;
      const sy = 56;
      const metal = ctx.createLinearGradient(sx, sy, sx + 224, sy + 112);
      metal.addColorStop(0, 'rgba(30, 41, 59, 0.94)');
      metal.addColorStop(0.5, 'rgba(71, 85, 105, 0.92)');
      metal.addColorStop(1, 'rgba(15, 23, 42, 0.96)');
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 10;
      fillRound(ctx, sx, sy, 224, 110, 14, metal);
      ctx.restore();
      strokeRound(ctx, sx, sy, 224, 110, 14, 'rgba(251,191,36,0.65)', 1.6);

      // Brushed streaks
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      for (let y = sy + 6; y < sy + 104; y += 5) {
        ctx.beginPath();
        ctx.moveTo(sx + 6, y);
        ctx.lineTo(sx + 218, y);
        ctx.stroke();
      }

      const digits = ['4', '8', '2', '9'];
      digits.forEach((d, i) => {
        const dx = sx + 24 + i * 46;
        const active = Math.floor(t * 1.4) % 5 >= i;
        fillRound(ctx, dx, sy + 24, 36, 40, 8, 'rgba(0,0,0,0.55)');
        strokeRound(ctx, dx, sy + 24, 36, 40, 8, active ? '#FBBF24' : 'rgba(255,255,255,0.2)', 1.4);
        ctx.fillStyle = active ? '#FDE68A' : '#94A3B8';
        ctx.font = '800 18px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(active ? d : '•', dx + 18, sy + 45);
      });

      drawPill(ctx, w / 2, sy + 88, '0 KB Uploaded • On-Device Only', '#34D399', 'center', 8.5, true);
      return true;
    }

    /* ================= 3. CALCULATOR ROYAL VAULT ================= */
    case 'rv-1': {
      drawStudioBackdrop(s, '#F59E0B', '#A855F7', {
        topBarTitle: 'Royal Calculator Disguise',
        topBarBadge: 'STEALTH MODE',
        badgeColor: '#F59E0B',
      });
      const cw = Math.min(w - 36, 300);
      const cx = (w - cw) / 2;
      drawGlassCard(ctx, cx, 36, cw, 170, 12, 'rgba(245,158,11,0.45)', t);

      // Glowing expression display
      fillRound(ctx, cx + 10, 46, cw - 20, 42, 8, '#020617');
      strokeRound(ctx, cx + 10, 46, cw - 20, 42, 8, 'rgba(251,191,36,0.35)', 1);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 9px ui-monospace, monospace';
      ctx.fillText('128 × 12 + √144', cx + cw - 18, 59);
      ctx.fillStyle = '#FDE047';
      ctx.font = '800 18px ui-monospace, monospace';
      ctx.fillText('1,548', cx + cw - 18, 76);

      const keys = [
        ['7', '8', '9', '+', '√'],
        ['4', '5', '6', '×', 'x²'],
        ['1', '2', '3', '−', '÷'],
        ['0', '.', 'C', '%', '='],
      ];
      const gap = 5;
      const kw = (cw - 20 - gap * 4) / 5;
      const kh = 23;
      keys.forEach((row, r) => {
        row.forEach((k, c) => {
          const kx = cx + 10 + c * (kw + gap);
          const ky = 96 + r * (kh + gap);
          const isEq = k === '=';
          fillRound(
            ctx,
            kx,
            ky,
            kw,
            kh,
            6,
            isEq ? gradMulti(ctx, kx, ky, kx + kw, ky + kh) : 'rgba(255,255,255,0.08)',
          );
          ctx.fillStyle = isEq ? '#030712' : '#F1F5F9';
          ctx.font = '700 10.5px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(k, kx + kw / 2, ky + kh / 2 + 0.5);
        });
      });
      return true;
    }

    case 'rv-2': {
      // Rotating brushed-metal vault dial opening on secret PIN entry
      drawStudioBackdrop(s, '#38BDF8', '#C084FC', {
        topBarTitle: 'Secret PIN Vault Dial',
        topBarBadge: 'PIN UNLOCK',
        badgeColor: '#38BDF8',
      });
      const cx = w * 0.36;
      const cy = h * 0.58;
      const r = 56;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.55);
      const metal = ctx.createRadialGradient(0, 0, 12, 0, 0, r);
      metal.addColorStop(0, '#475569');
      metal.addColorStop(0.6, '#1E293B');
      metal.addColorStop(1, '#0F172A');
      ctx.fillStyle = metal;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = gradMulti(ctx, -r, -r, r, r);
      ctx.lineWidth = 3;
      ctx.stroke();

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.strokeStyle = i % 3 === 0 ? '#FDE047' : 'rgba(255,255,255,0.35)';
        ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (r - 12), Math.sin(a) * (r - 12));
        ctx.lineTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
        ctx.stroke();
      }
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawGlassCard(ctx, w * 0.56, 54, w * 0.39, 120, 12, 'rgba(56,189,248,0.4)', t);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '700 8.5px ui-monospace, monospace';
      ctx.fillText('SECRET CODE ENTERED', w * 0.56 + 14, 78);
      ctx.fillStyle = '#FDE047';
      ctx.font = '800 18px ui-monospace, monospace';
      ctx.fillText('#9842=', w * 0.56 + 14, 102);
      drawPill(ctx, w * 0.56 + 14, 134, 'VAULT DOOR OPEN', '#34D399', 'left', 8, true);
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 8.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Steel hinges unlock offline', w * 0.56 + 14, 158);
      return true;
    }

    case 'rv-3': {
      // Blurred-to-unlocked private photo gallery tiles
      drawStudioBackdrop(s, '#C084FC', '#EC4899', {
        topBarTitle: 'Private Photo Vault Grid',
        topBarBadge: 'AES-256',
        badgeColor: '#C084FC',
      });
      const albums = [
        { label: 'ID Cards', color: '#38BDF8' },
        { label: 'Family', color: '#C084FC' },
        { label: 'Receipts', color: '#FB923C' },
        { label: 'Trips', color: '#34D399' },
        { label: 'Docs', color: '#F43F5E' },
        { label: 'Private', color: '#FDE047' },
      ];
      const cols = 3;
      const gw = (w - 48) / cols;
      const gh = 68;
      albums.forEach((a, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const ax = 16 + col * (gw + 8);
        const ay = 44 + row * (gh + 10);
        const unlocked = Math.floor(t * 0.9) % 6 === i || i < 2;
        fillRound(ctx, ax, ay, gw, gh, 9, unlocked ? hexAlpha(a.color, 0.28) : 'rgba(15,23,42,0.9)');
        strokeRound(ctx, ax, ay, gw, gh, 9, unlocked ? a.color : 'rgba(255,255,255,0.14)', 1.2);
        // Tiny mountain/sun graphic inside unlocked photo tile
        if (unlocked) {
          ctx.fillStyle = hexAlpha(a.color, 0.85);
          ctx.beginPath();
          ctx.arc(ax + gw - 16, ay + 18, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = hexAlpha('#020617', 0.45);
          ctx.beginPath();
          ctx.moveTo(ax + 8, ay + gh - 20);
          ctx.lineTo(ax + gw * 0.42, ay + 24);
          ctx.lineTo(ax + gw * 0.72, ay + gh - 20);
          ctx.closePath();
          ctx.fill();
        }
        drawPill(ctx, ax + gw / 2, ay + gh - 12, unlocked ? a.label : 'LOCKED', unlocked ? a.color : '#94A3B8', 'center', 7.5);
      });
      return true;
    }

    case 'rv-4': {
      // Masked password ledger cards with 1-tap reveal state
      drawStudioBackdrop(s, '#34D399', '#059669', {
        topBarTitle: 'Encrypted Password Ledger',
        topBarBadge: 'MASKED',
        badgeColor: '#34D399',
      });
      const rows = [
        { site: 'HDFC NetBank', val: 'K9#r •••• 72', revealed: 'K9#rT4@p72' },
        { site: 'Gmail Recovery', val: 'rr24 •••• 99', revealed: 'rr24!Vault99' },
        { site: 'UPI Locker PIN', val: '•••• ••••', revealed: '4829 • Local' },
      ];
      const activeIdx = Math.floor(t * 0.75) % rows.length;
      rows.forEach((r, i) => {
        const ry = 42 + i * 50;
        const isRev = i === activeIdx;
        drawGlassCard(ctx, 18, ry, w - 36, 42, 9, isRev ? '#34D399' : 'rgba(255,255,255,0.14)', t, false);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(r.site, 32, ry + 15);
        ctx.fillStyle = isRev ? '#6EE7B7' : '#94A3B8';
        ctx.font = '600 9.5px ui-monospace, monospace';
        ctx.fillText(isRev ? r.revealed : r.val, 32, ry + 30);
        drawPill(ctx, w - 30, ry + 21, isRev ? 'HIDE' : 'REVEAL', isRev ? '#F59E0B' : '#34D399', 'right', 7.5, isRev);
      });
      return true;
    }

    case 'rv-5': {
      // Auto-lock shield activating immediately on tab switch
      drawStudioBackdrop(s, '#22D3EE', '#A855F7', {
        topBarTitle: 'Auto-Lock Shield Timer',
        topBarBadge: '0.1s LOCK',
        badgeColor: '#22D3EE',
      });
      const cx = w / 2;
      const cy = h * 0.56;
      const r = 52;
      const cycle = 1 - ((t * 0.35) % 1);
      drawRadialRing(ctx, cx, cy, r, cycle, 'rgba(255,255,255,0.1)', 9);

      // Shield emblem center
      ctx.save();
      ctx.fillStyle = 'rgba(34,211,238,0.18)';
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 26);
      ctx.lineTo(cx + 22, cy - 16);
      ctx.lineTo(cx + 18, cy + 12);
      ctx.lineTo(cx, cy + 28);
      ctx.lineTo(cx - 18, cy + 12);
      ctx.lineTo(cx - 22, cy - 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('0.1s', cx, cy + 1);
      ctx.restore();

      drawPill(ctx, cx, h - 22, 'Locks Instantly on Tab Switch', '#C084FC', 'center', 8.5, false);
      return true;
    }

    default:
      return false;
  }
}
