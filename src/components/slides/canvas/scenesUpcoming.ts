import {
  drawComingSoonBadge,
  drawGlassCard,
  drawPill,
  drawStudioBackdrop,
  fillRound,
  gradMulti,
  hexAlpha,
  strokeRound,
  type SceneCtx,
} from './canvasPrimitives';

/** Draw 15 rich photorealistic dark-studio teaser scenes for the 3 Coming Soon apps. */
export function drawSceneUpcoming(slideId: string, s: SceneCtx): boolean {
  const { ctx, w, h, t } = s;

  switch (slideId) {
    /* ================= ROYAL LUDO: APEX EDITION ================= */
    case 'ld-1': {
      drawStudioBackdrop(s, '#F43F5E', '#F59E0B', {
        topBarTitle: 'Royal Ludo • 3D Apex Board',
        topBarBadge: '60 FPS',
        badgeColor: '#F59E0B',
      });
      const size = 128;
      const bx = (w - size) / 2;
      const by = 44;
      fillRound(ctx, bx, by, size, size, 10, '#111827');
      strokeRound(ctx, bx, by, size, size, 10, gradMulti(ctx, bx, by, bx + size, by + size), 1.8);
      const q = 48;
      // 4 colored yards
      fillRound(ctx, bx + 4, by + 4, q, q, 6, '#EF4444');
      fillRound(ctx, bx + size - q - 4, by + 4, q, q, 6, '#22C55E');
      fillRound(ctx, bx + 4, by + size - q - 4, q, q, 6, '#3B82F6');
      fillRound(ctx, bx + size - q - 4, by + size - q - 4, q, q, 6, '#EAB308');
      // Animated hopping token
      const hop = Math.abs(Math.sin(t * 2.8)) * 10;
      const tx = bx + 28 + ((t * 14) % 72);
      const ty = by + 64 - hop;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(tx, ty, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(tx, ty, 4, 0, Math.PI * 2);
      ctx.fill();
      drawComingSoonBadge(s);
      return true;
    }

    case 'ld-2': {
      drawStudioBackdrop(s, '#38BDF8', '#A855F7', {
        topBarTitle: 'Physics 3D Dice Engine',
        topBarBadge: 'BONUS 6!',
        badgeColor: '#38BDF8',
      });
      const cx = w / 2;
      const cy = h * 0.54;
      ctx.save();
      ctx.translate(cx, cy + Math.sin(t * 3) * 6);
      ctx.rotate(Math.sin(t * 1.8) * 0.28);
      fillRound(ctx, -34, -34, 68, 68, 14, '#FFFFFF');
      strokeRound(ctx, -34, -34, 68, 68, 14, gradMulti(ctx, -34, -34, 34, 34), 2.5);
      ctx.fillStyle = '#0F172A';
      [[-14, -16], [14, -16], [-14, 0], [14, 0], [-14, 16], [14, 16]].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
      drawPill(ctx, cx, h - 22, 'Tumble Roll • Extra Turn', '#38BDF8', 'center', 8);
      drawComingSoonBadge(s);
      return true;
    }

    case 'ld-3':
    case 'ld-4':
    case 'ld-5': {
      drawStudioBackdrop(s, '#C084FC', '#F59E0B', {
        topBarTitle: slideId === 'ld-3' ? 'Smart Offline AI Bots' : slideId === 'ld-4' ? 'AMOLED & Royal Skins' : 'Zero-Clutter Match View',
        topBarBadge: slideId === 'ld-3' ? '2–4P' : slideId === 'ld-4' ? '3 SKINS' : 'OFFLINE',
        badgeColor: '#F59E0B',
      });
      const rows = slideId === 'ld-3'
        ? [{ n: 'You (Apex)', v: '78% Home', c: '#38BDF8' }, { n: 'Bot Alpha', v: '54% Home', c: '#34D399' }, { n: 'Bot Royal', v: '41% Home', c: '#F59E0B' }]
        : slideId === 'ld-4'
          ? [{ n: 'Pure AMOLED Noir', v: 'Active Theme', c: '#38BDF8' }, { n: 'Royal Gold Velvet', v: 'Preview Skin', c: '#FDE047' }, { n: 'Classic Arcade', v: 'Retro Pack', c: '#C084FC' }]
          : [{ n: 'Pass & Play Mode', v: '2–4 Players', c: '#34D399' }, { n: 'Instant Resume', v: 'Auto Save', c: '#38BDF8' }, { n: 'Clean Interface', v: 'Zero Clutter', c: '#C084FC' }];
      rows.forEach((r, i) => {
        const ry = 48 + i * 44;
        drawGlassCard(ctx, 20, ry, w - 40, 36, 9, hexAlpha(r.c, 0.45), t, false);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(r.n, 34, ry + 18);
        drawPill(ctx, w - 32, ry + 18, r.v, r.c, 'right', 7.5);
      });
      drawComingSoonBadge(s);
      return true;
    }

    /* ================= ASTROVANI: DESI TAROT & KUNDLI ================= */
    case 'av-1': {
      // North Indian Diamond Kundli Chart labeled Lagna, Guru, Shani, Surya
      drawStudioBackdrop(s, '#FDE047', '#A855F7', {
        topBarTitle: 'Vedic Diamond Kundli Chart',
        topBarBadge: '12 HOUSES',
        badgeColor: '#FDE047',
      });
      const cx = w / 2;
      const cy = h * 0.56;
      const s2 = 64;
      fillRound(ctx, cx - s2, cy - s2, s2 * 2, s2 * 2, 6, 'rgba(20,12,38,0.85)');
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(cx - s2, cy - s2, s2 * 2, s2 * 2);
      ctx.beginPath();
      ctx.moveTo(cx - s2, cy - s2); ctx.lineTo(cx + s2, cy + s2);
      ctx.moveTo(cx + s2, cy - s2); ctx.lineTo(cx - s2, cy + s2);
      ctx.moveTo(cx, cy - s2); ctx.lineTo(cx + s2, cy);
      ctx.lineTo(cx, cy + s2); ctx.lineTo(cx - s2, cy); ctx.closePath();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FDE047';
      ctx.font = '700 8.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Lagna', cx, cy - 30);
      ctx.fillStyle = '#C084FC';
      ctx.fillText('Guru', cx - 34, cy);
      ctx.fillStyle = '#38BDF8';
      ctx.fillText('Shani', cx + 34, cy);
      ctx.fillStyle = '#FB923C';
      ctx.fillText('Surya', cx, cy + 32);
      drawComingSoonBadge(s);
      return true;
    }

    case 'av-2': {
      // Animated 3-card Tarot flip spread
      drawStudioBackdrop(s, '#EC4899', '#6366F1', {
        topBarTitle: 'Tarot 3-Card Flip Spread',
        topBarBadge: '78 CARDS',
        badgeColor: '#EC4899',
      });
      const cards = [
        { t: 'THE SUN', sub: 'Growth', c: '#FDE047' },
        { t: 'THE STAR', sub: 'Clarity', c: '#38BDF8' },
        { t: 'VICTORY', sub: 'Focus', c: '#C084FC' },
      ];
      cards.forEach((c, i) => {
        const x = w / 2 + (i - 1) * 92;
        const flip = Math.max(0.25, Math.abs(Math.cos(t * 0.8 + i * 0.8)));
        ctx.save();
        ctx.translate(x, h * 0.54);
        ctx.scale(flip, 1);
        fillRound(ctx, -36, -54, 72, 108, 9, '#1E1B4B');
        strokeRound(ctx, -36, -54, 72, 108, 9, c.c, 2);
        ctx.fillStyle = c.c;
        ctx.font = '800 9px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('✦', 0, -24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 8.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(c.t, 0, 8);
        ctx.fillStyle = c.c;
        ctx.font = '600 8px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(c.sub, 0, 26);
        ctx.restore();
      });
      drawComingSoonBadge(s);
      return true;
    }

    case 'av-3':
    case 'av-4':
    case 'av-5': {
      drawStudioBackdrop(s, '#38BDF8', '#C084FC', {
        topBarTitle: slideId === 'av-3' ? 'Dasha & Graha Table' : slideId === 'av-4' ? 'Hindi & English Insights' : 'Private On-Device Kundli',
        topBarBadge: slideId === 'av-3' ? '9 GRAHA' : slideId === 'av-4' ? 'EN / हिंदी' : 'LOCAL',
        badgeColor: '#C084FC',
      });
      const lines = slideId === 'av-3'
        ? [{ k: 'Surya (Sun)', v: '14°22′ Aries', c: '#FB923C' }, { k: 'Guru (Jupiter)', v: '08°41′ Pisces', c: '#FDE047' }, { k: 'Shani (Saturn)', v: '21°05′ Aqua', c: '#38BDF8' }]
        : slideId === 'av-4'
          ? [{ k: 'Today Guidance', v: 'Strong Focus', c: '#34D399' }, { k: 'आज का संदेश', v: 'शुभ प्रगति योग', c: '#FDE047' }, { k: 'Lucky Color', v: 'Cosmic Indigo', c: '#C084FC' }]
          : [{ k: 'Birth Date & Time', v: 'Encrypted', c: '#34D399' }, { k: 'City Ephemeris', v: 'Offline Engine', c: '#38BDF8' }, { k: 'Cloud Sync', v: '0 KB Uploaded', c: '#FDE047' }];
      lines.forEach((l, i) => {
        const ly = 48 + i * 44;
        drawGlassCard(ctx, 20, ly, w - 40, 36, 9, hexAlpha(l.c, 0.4), t, false);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 9.8px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(l.k, 34, ly + 18);
        drawPill(ctx, w - 30, ly + 18, l.v, l.c, 'right', 7.5);
      });
      drawComingSoonBadge(s);
      return true;
    }

    /* ================= RR QUICKTOOLS HUB ================= */
    case 'qt-1': {
      drawStudioBackdrop(s, '#38BDF8', '#34D399', {
        topBarTitle: '20+ Micro-Tools Grid',
        topBarBadge: 'ALL-IN-ONE',
        badgeColor: '#38BDF8',
      });
      const tools = ['QR Code', 'EMI Calc', 'Units', 'GST %', 'JSON', 'Words'];
      const cw = (w - 52) / 3;
      tools.forEach((tl, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const tx = 18 + col * (cw + 8);
        const ty = 48 + row * 68;
        drawGlassCard(ctx, tx, ty, cw, 58, 10, i % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(52,211,153,0.45)', t, false);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(tl, tx + cw / 2, ty + 29);
      });
      drawComingSoonBadge(s);
      return true;
    }

    case 'qt-2': {
      // Live QR Code Studio matrix
      drawStudioBackdrop(s, '#C084FC', '#38BDF8', {
        topBarTitle: 'Live QR Code Studio',
        topBarBadge: 'PNG / SVG',
        badgeColor: '#C084FC',
      });
      const qrSize = 112;
      const qx = w / 2 - qrSize / 2;
      const qy = 46;
      fillRound(ctx, qx - 8, qy - 8, qrSize + 16, qrSize + 16, 10, '#FFFFFF');
      const cell = qrSize / 9;
      const pat = [1,1,1,0,1,0,1,1,1, 1,0,1,0,0,0,1,0,1, 1,1,1,0,1,0,1,1,1, 0,0,0,1,0,1,0,0,0, 1,0,1,1,1,0,1,0,1, 0,1,0,0,1,1,0,1,0, 1,1,1,0,1,0,0,1,1, 1,0,1,1,0,1,1,0,1, 1,1,1,0,1,1,0,1,0];
      pat.forEach((v, i) => {
        if (!v) return;
        const r = Math.floor(i / 9);
        const c = i % 9;
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(qx + c * cell, qy + r * cell, cell - 0.8, cell - 0.8);
      });
      const scanY = qy + ((t * 48) % qrSize);
      ctx.fillStyle = 'rgba(56,189,248,0.85)';
      ctx.fillRect(qx - 4, scanY, qrSize + 8, 2.5);
      drawComingSoonBadge(s);
      return true;
    }

    case 'qt-3':
    case 'qt-4':
    case 'qt-5': {
      drawStudioBackdrop(s, '#FB923C', '#34D399', {
        topBarTitle: slideId === 'qt-3' ? 'Unit Converter & EMI Bar' : slideId === 'qt-4' ? 'Text & JSON Formatter' : 'Lightweight Offline Hub',
        topBarBadge: slideId === 'qt-3' ? '15 CATS' : slideId === 'qt-4' ? 'FAST' : '<1s LOAD',
        badgeColor: '#FB923C',
      });
      drawGlassCard(ctx, 20, 48, w - 40, 126, 12, 'rgba(251,146,60,0.4)', t);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      if (slideId === 'qt-3') {
        ctx.fillStyle = '#FFFFFF'; ctx.font = '800 13px ui-monospace, monospace'; ctx.fillText('10 km  =  6.2137 mi', 36, 78);
        ctx.fillStyle = '#FDE047'; ctx.font = '800 13px ui-monospace, monospace'; ctx.fillText('EMI: ₹10,624 / mo', 36, 108);
        fillRound(ctx, 36, 134, w - 72, 12, 6, 'rgba(255,255,255,0.1)');
        fillRound(ctx, 36, 134, (w - 72) * 0.68, 12, 6, gradMulti(ctx, 36, 134, w - 36, 134));
      } else if (slideId === 'qt-4') {
        ctx.fillStyle = '#38BDF8'; ctx.font = '700 10px ui-monospace, monospace'; ctx.fillText('{ "status": "valid",', 36, 76);
        ctx.fillStyle = '#34D399'; ctx.fillText('  "words": 148, "chars": 912,', 36, 98);
        ctx.fillStyle = '#C084FC'; ctx.fillText('  "formatted": true }', 36, 120);
        drawPill(ctx, 36, 148, 'Tidy JSON ✓', '#34D399', 'left', 8, true);
      } else {
        ctx.fillStyle = '#34D399'; ctx.font = '800 26px ui-monospace, monospace'; ctx.fillText('< 0.8s', 36, 86);
        ctx.fillStyle = '#E2E8F0'; ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif'; ctx.fillText('Cold launch offline • Tiny PWA', 36, 120);
        drawPill(ctx, 36, 148, 'ZERO BLOAT', '#38BDF8', 'left', 8, true);
      }
      drawComingSoonBadge(s);
      return true;
    }

    default:
      return false;
  }
}
