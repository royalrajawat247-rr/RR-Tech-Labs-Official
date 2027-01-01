import { useEffect, useState } from 'react';
import { PKG_MOCKUP_ASSETS } from './MockupDevicePrimitives';

export type SupersampledSceneVariant =
  | 'catalog-mobile-storefront'
  | 'digital-card-call-whatsapp';

const SCENE_CACHE = new Map<SupersampledSceneVariant, string>();

const OUT_W = 1920;
const OUT_H = 1080;
const SUPERSAMPLE_SCALE = 2;
const WORK_W = OUT_W * SUPERSAMPLE_SCALE; // 3840
const WORK_H = OUT_H * SUPERSAMPLE_SCALE; // 2160
const STAGE_TO_WORK = WORK_W / 1280; // 3.0

interface RectCrop {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  crop?: RectCrop
) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const cx = (crop ? crop.sx : 0) * iw;
  const cy = (crop ? crop.sy : 0) * ih;
  const cw = (crop ? crop.sw : 1) * iw;
  const ch = (crop ? crop.sh : 1) * ih;

  const scale = Math.max(dw / cw, dh / ch);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = cx + (cw - sw) / 2;
  const sy = cy + (ch - sh) / 2;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.restore();
}

/**
 * Projects a flat phone canvas onto the 3840x2160 supersampled buffer using exact
 * 3D Euler rotation (rotateY -> rotateX -> rotateZ) + perspective projection and
 * subdivided affine triangle warps so tilted edges and micro-text are optical-print sharp.
 */
function renderPerspectivePhone(
  destCtx: CanvasRenderingContext2D,
  srcCanvas: HTMLCanvasElement,
  opts: {
    centerX: number; // in 1280 stage space
    centerY: number; // in 720 stage space
    w: number; // in 1280 stage space
    h: number; // in 720 stage space
    pad: number; // transparent margin around srcCanvas in src-local stage units
    rxDeg: number;
    ryDeg: number;
    rzDeg: number;
    perspective: number;
    lightChrome?: boolean;
  }
) {
  const { centerX, centerY, w, h, pad, rxDeg, ryDeg, rzDeg, perspective, lightChrome } = opts;
  const rx = (rxDeg * Math.PI) / 180;
  const ry = (ryDeg * Math.PI) / 180;
  const rz = (rzDeg * Math.PI) / 180;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);

  const fullW = w + pad * 2;
  const fullH = h + pad * 2;

  // CSS order rotateY(...) rotateX(...) rotateZ(...): apply Rz -> Rx -> Ry
  const projectPoint = (lx: number, ly: number, zOffset = 0) => {
    const x1 = lx * cosZ - ly * sinZ;
    const y1 = lx * sinZ + ly * cosZ;
    const z1 = zOffset;

    const x2 = x1;
    const y2 = y1 * cosX - z1 * sinX;
    const z2 = y1 * sinX + z1 * cosX;

    const x3 = x2 * cosY + z2 * sinY;
    const y3 = y2;
    const z3 = -x2 * sinY + z2 * cosY;

    const pScale = perspective / Math.max(120, perspective - z3);
    return {
      x: (centerX + x3 * pScale) * STAGE_TO_WORK,
      y: (centerY + y3 * pScale) * STAGE_TO_WORK,
    };
  };

  // 1. Soft studio drop shadow cast on walnut desk under phone
  destCtx.save();
  const shadowC = projectPoint(0, 14, -22);
  destCtx.translate(shadowC.x, shadowC.y + 18 * STAGE_TO_WORK);
  destCtx.rotate((rzDeg * 0.4) * (Math.PI / 180));
  const sw = w * 0.56 * STAGE_TO_WORK;
  const sh = h * 0.54 * STAGE_TO_WORK;
  const sg = destCtx.createRadialGradient(0, 0, sw * 0.2, 0, 0, Math.max(sw, sh) * 1.15);
  sg.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  sg.addColorStop(0.55, 'rgba(0, 0, 0, 0.36)');
  sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  destCtx.fillStyle = sg;
  destCtx.beginPath();
  destCtx.ellipse(0, 0, sw * 1.18, sh * 1.08, 0, 0, Math.PI * 2);
  destCtx.fill();
  destCtx.restore();

  // 2. Subtle metallic extruded rear chassis rim for realistic 3D phone thickness
  const depthPasses = [-8, -5, -2.5];
  for (const dz of depthPasses) {
    destCtx.save();
    const tl = projectPoint(-w / 2, -h / 2, dz);
    const tr = projectPoint(w / 2, -h / 2, dz);
    const br = projectPoint(w / 2, h / 2, dz);
    const bl = projectPoint(-w / 2, h / 2, dz);
    destCtx.beginPath();
    destCtx.moveTo(tl.x, tl.y);
    destCtx.lineTo(tr.x, tr.y);
    destCtx.lineTo(br.x, br.y);
    destCtx.lineTo(bl.x, bl.y);
    destCtx.closePath();
    destCtx.lineJoin = 'round';
    destCtx.lineWidth = 44 * STAGE_TO_WORK * 0.35;
    destCtx.strokeStyle = lightChrome ? '#475569' : '#1E2430';
    destCtx.stroke();
    destCtx.restore();
  }

  // 3. Projective mesh warp (26 x 40 subdivided triangle pairs)
  const cols = 26;
  const rows = 40;
  const swPx = srcCanvas.width;
  const shPx = srcCanvas.height;

  const drawTexturedTriangle = (
    sx0: number,
    sy0: number,
    sx1: number,
    sy1: number,
    sx2: number,
    sy2: number,
    dx0: number,
    dy0: number,
    dx1: number,
    dy1: number,
    dx2: number,
    dy2: number
  ) => {
    const denom = sx0 * (sy1 - sy2) + sx1 * (sy2 - sy0) + sx2 * (sy0 - sy1);
    if (Math.abs(denom) < 1e-6) return;

    const a = (dx0 * (sy1 - sy2) + dx1 * (sy2 - sy0) + dx2 * (sy0 - sy1)) / denom;
    const b = (dy0 * (sy1 - sy2) + dy1 * (sy2 - sy0) + dy2 * (sy0 - sy1)) / denom;
    const c = (dx0 * (sx2 - sx1) + dx1 * (sx0 - sx2) + dx2 * (sx1 - sx0)) / denom;
    const d = (dy0 * (sx2 - sx1) + dy1 * (sx0 - sx2) + dy2 * (sx1 - sx0)) / denom;
    const e =
      (dx0 * (sx1 * sy2 - sx2 * sy1) +
        dx1 * (sx2 * sy0 - sx0 * sy2) +
        dx2 * (sx0 * sy1 - sx1 * sy0)) /
      denom;
    const f =
      (dy0 * (sx1 * sy2 - sx2 * sy1) +
        dy1 * (sx2 * sy0 - sx0 * sy2) +
        dy2 * (sx0 * sy1 - sx1 * sy0)) /
      denom;

    // Tiny centroid expansion ONLY on clip path eliminates seam cracks between triangles
    const cx = (dx0 + dx1 + dx2) / 3;
    const cy = (dy0 + dy1 + dy2) / 3;
    const expand = (px: number, py: number): [number, number] => {
      const vx = px - cx;
      const vy = py - cy;
      const len = Math.hypot(vx, vy) || 1;
      return [px + (vx / len) * 0.72, py + (vy / len) * 0.72];
    };
    const [cx0, cy0] = expand(dx0, dy0);
    const [cx1, cy1] = expand(dx1, dy1);
    const [cx2, cy2] = expand(dx2, dy2);

    destCtx.save();
    destCtx.beginPath();
    destCtx.moveTo(cx0, cy0);
    destCtx.lineTo(cx1, cy1);
    destCtx.lineTo(cx2, cy2);
    destCtx.closePath();
    destCtx.clip();

    destCtx.setTransform(a, b, c, d, e, f);
    destCtx.imageSmoothingEnabled = true;
    destCtx.imageSmoothingQuality = 'high';
    destCtx.drawImage(srcCanvas, 0, 0);
    destCtx.restore();
  };

  for (let r = 0; r < rows; r++) {
    const v0 = r / rows;
    const v1 = (r + 1) / rows;
    const ly0 = -fullH / 2 + v0 * fullH;
    const ly1 = -fullH / 2 + v1 * fullH;
    const sy0 = v0 * shPx;
    const sy1 = v1 * shPx;

    for (let c = 0; c < cols; c++) {
      const u0 = c / cols;
      const u1 = (c + 1) / cols;
      const lx0 = -fullW / 2 + u0 * fullW;
      const lx1 = -fullW / 2 + u1 * fullW;
      const sx0 = u0 * swPx;
      const sx1 = u1 * swPx;

      const p00 = projectPoint(lx0, ly0, 0);
      const p10 = projectPoint(lx1, ly0, 0);
      const p11 = projectPoint(lx1, ly1, 0);
      const p01 = projectPoint(lx0, ly1, 0);

      drawTexturedTriangle(sx0, sy0, sx1, sy0, sx1, sy1, p00.x, p00.y, p10.x, p10.y, p11.x, p11.y);
      drawTexturedTriangle(sx0, sy0, sx1, sy1, sx0, sy1, p00.x, p00.y, p11.x, p11.y, p01.x, p01.y);
    }
  }
}

function drawTitaniumShell(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pad: number,
  scale: number,
  screenBg: string,
  hideIsland = false
): { sx: number; sy: number; sw: number; sh: number } {
  const ox = pad * scale;
  const oy = pad * scale;
  const fw = w * scale;
  const fh = h * scale;
  const bezelPad = 9 * scale;

  ctx.save();
  // Outer Titanium metallic rim
  drawRoundedRectPath(ctx, ox, oy, fw, fh, 46 * scale);
  const frameGrad = ctx.createLinearGradient(ox, oy, ox + fw, oy + fh);
  frameGrad.addColorStop(0, '#64748B');
  frameGrad.addColorStop(0.24, '#2B313C');
  frameGrad.addColorStop(0.48, '#4B5563');
  frameGrad.addColorStop(0.76, '#181C24');
  frameGrad.addColorStop(1, '#3F4756');
  ctx.fillStyle = frameGrad;
  ctx.fill();
  ctx.lineWidth = 1.5 * scale;
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.stroke();

  // Side titanium hardware buttons
  ctx.fillStyle = '#475569';
  drawRoundedRectPath(ctx, ox - 3 * scale, oy + 110 * scale, 3 * scale, 34 * scale, 2 * scale);
  ctx.fill();
  drawRoundedRectPath(ctx, ox - 3 * scale, oy + 156 * scale, 3 * scale, 54 * scale, 2 * scale);
  ctx.fill();
  drawRoundedRectPath(ctx, ox + fw, oy + 140 * scale, 3 * scale, 72 * scale, 2 * scale);
  ctx.fill();

  // Inner black glass screen
  const sx = ox + bezelPad;
  const sy = oy + bezelPad;
  const sw = fw - bezelPad * 2;
  const sh = fh - bezelPad * 2;

  drawRoundedRectPath(ctx, sx, sy, sw, sh, 38 * scale);
  ctx.fillStyle = screenBg;
  ctx.fill();
  ctx.clip();

  // Callers draw screen contents inside clip; status bar overlays on top via finishTitaniumScreen
  ctx.restore();
  void hideIsland;
  return { sx, sy, sw, sh };
}

function finishTitaniumScreen(
  ctx: CanvasRenderingContext2D,
  box: { sx: number; sy: number; sw: number; sh: number },
  scale: number,
  hideIsland = false
) {
  const { sx, sy, sw, sh } = box;
  ctx.save();
  drawRoundedRectPath(ctx, sx, sy, sw, sh, 38 * scale);
  ctx.clip();

  if (!hideIsland) {
    // 9:41 + Dynamic Island + Signal/Battery
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `600 ${12 * scale}px "Plus Jakarta Sans", Inter, system-ui, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText('9:41', sx + 26 * scale, sy + 18 * scale);

    const pillW = 90 * scale;
    const pillH = 21 * scale;
    const px = sx + (sw - pillW) / 2;
    const py = sy + 7 * scale;
    drawRoundedRectPath(ctx, px, py, pillW, pillH, pillH / 2);
    ctx.fillStyle = '#000000';
    ctx.fill();
    ctx.lineWidth = 1 * scale;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.stroke();

    // Camera lens glint inside Dynamic Island
    ctx.beginPath();
    ctx.arc(px + pillW - 14 * scale, py + pillH / 2, 3.8 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 1 * scale;
    ctx.strokeStyle = 'rgba(56,189,248,0.45)';
    ctx.stroke();

    // Signal bars
    const bx = sx + sw - 54 * scale;
    const by = sy + 22 * scale;
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 4; i++) {
      const bh = (4 + i * 2) * scale;
      ctx.fillRect(bx + i * 4 * scale, by - bh, 2.5 * scale, bh);
    }

    // Battery
    const batX = sx + sw - 34 * scale;
    const batY = sy + 13 * scale;
    drawRoundedRectPath(ctx, batX, batY, 17 * scale, 9 * scale, 2.5 * scale);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1 * scale;
    ctx.stroke();
    ctx.fillStyle = '#34D399';
    ctx.fillRect(batX + 2 * scale, batY + 2 * scale, 13 * scale, 5 * scale);
  }

  // Crisp studio diagonal glass reflection sheen
  const sheen = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
  sheen.addColorStop(0, 'rgba(255,255,255,0.11)');
  sheen.addColorStop(0.28, 'rgba(255,255,255,0.02)');
  sheen.addColorStop(0.34, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.8, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(255,255,255,0.04)');
  ctx.fillStyle = sheen;
  ctx.fillRect(sx, sy, sw, sh);

  // Subtle crisp inner glass edge
  drawRoundedRectPath(ctx, sx, sy, sw, sh, 38 * scale);
  ctx.lineWidth = 1 * scale;
  ctx.strokeStyle = 'rgba(0,0,0,0.95)';
  ctx.stroke();
  ctx.restore();
}

function drawVectorBagIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8 * s;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  drawRoundedRectPath(ctx, cx - 6 * s, cy - 3 * s, 12 * s, 10 * s, 2 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy - 3 * s, 3.5 * s, Math.PI, 0);
  ctx.stroke();
  ctx.restore();
}

function drawVectorPhoneIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, -8);
  ctx.lineTo(-3, -8);
  ctx.lineTo(-1, -3);
  ctx.lineTo(-4, 0);
  ctx.quadraticCurveTo(-1, 5, 4, 4);
  ctx.lineTo(7, 1);
  ctx.lineTo(10, 4);
  ctx.lineTo(10, 8);
  ctx.quadraticCurveTo(0, 10, -7, -2);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawVectorBubbleIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.arc(0, -1, 9.5, Math.PI * 0.78, Math.PI * 2.55);
  ctx.lineTo(-9, 9);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawVerifiedBadgeIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.strokeStyle = '#080B12';
  ctx.lineWidth = r * 0.28;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.42, cy + r * 0.04);
  ctx.lineTo(cx - r * 0.1, cy + r * 0.36);
  ctx.lineTo(cx + r * 0.45, cy - r * 0.28);
  ctx.stroke();
  ctx.restore();
}

async function renderCatalogMobileStorefront(): Promise<string | null> {
  const [ganImg, ancImg, pbankImg] = await Promise.all([
    loadImg(PKG_MOCKUP_ASSETS.ganCharger),
    loadImg(PKG_MOCKUP_ASSETS.ancEarbuds),
    loadImg(PKG_MOCKUP_ASSETS.powerBankCable),
  ]);

  const work = document.createElement('canvas');
  work.width = WORK_W;
  work.height = WORK_H;
  const wCtx = work.getContext('2d');
  if (!wCtx) return null;

  const uiScale = 4; // 4× crisp pixel draw inside each flat phone surface
  const phoneW = 318;
  const phoneH = 616;
  const pad = 10;

  const products = [
    {
      name: '65W GaN Charger',
      price: '₹1,299',
      stock: 'In Stock',
      stockColor: '#6EE7B7',
      img: ganImg,
      crop: undefined as RectCrop | undefined,
    },
    {
      name: 'ANC Earbuds',
      price: '₹1,899',
      stock: 'In Stock',
      stockColor: '#6EE7B7',
      img: ancImg,
      crop: undefined as RectCrop | undefined,
    },
    {
      name: '20K Power Bank',
      price: '₹1,499',
      stock: '4 Left',
      stockColor: '#FCD34D',
      img: pbankImg,
      crop: { sx: 0.0, sy: 0.08, sw: 0.54, sh: 0.84 },
    },
    {
      name: '100W Cable',
      price: '₹349',
      stock: 'In Stock',
      stockColor: '#6EE7B7',
      img: pbankImg,
      crop: { sx: 0.48, sy: 0.14, sw: 0.52, sh: 0.78 },
    },
  ];

  // --- LEFT PHONE FLAT UI ---
  const leftCanvas = document.createElement('canvas');
  leftCanvas.width = Math.round((phoneW + pad * 2) * uiScale);
  leftCanvas.height = Math.round((phoneH + pad * 2) * uiScale);
  const lCtx = leftCanvas.getContext('2d');
  if (!lCtx) return null;

  const lBox = drawTitaniumShell(lCtx, phoneW, phoneH, pad, uiScale, '#090D14');
  lCtx.save();
  drawRoundedRectPath(lCtx, lBox.sx, lBox.sy, lBox.sw, lBox.sh, 38 * uiScale);
  lCtx.clip();

  const lx = lBox.sx;
  const ly = lBox.sy;
  const lw = lBox.sw;
  const lh = lBox.sh;

  // Header
  lCtx.textAlign = 'left';
  lCtx.textBaseline = 'top';
  lCtx.fillStyle = '#6EE7B7';
  lCtx.font = `700 ${11 * uiScale}px "JetBrains Mono", ui-monospace, monospace`;
  lCtx.fillText('MOBILE STOREFRONT', lx + 16 * uiScale, ly + 44 * uiScale);

  lCtx.fillStyle = '#FFFFFF';
  lCtx.font = `700 ${19 * uiScale}px "Plus Jakarta Sans", Inter, system-ui, sans-serif`;
  lCtx.fillText('Sharma Tech Hub', lx + 16 * uiScale, ly + 60 * uiScale);

  // Shopping bag badge
  const bagCx = lx + lw - 34 * uiScale;
  const bagCy = ly + 66 * uiScale;
  lCtx.beginPath();
  lCtx.arc(bagCx, bagCy, 18 * uiScale, 0, Math.PI * 2);
  lCtx.fillStyle = 'rgba(255,255,255,0.08)';
  lCtx.fill();
  lCtx.lineWidth = 1 * uiScale;
  lCtx.strokeStyle = 'rgba(255,255,255,0.16)';
  lCtx.stroke();
  drawVectorBagIcon(lCtx, bagCx, bagCy + 1 * uiScale, uiScale, '#6EE7B7');

  lCtx.beginPath();
  lCtx.arc(bagCx + 13 * uiScale, bagCy - 13 * uiScale, 8 * uiScale, 0, Math.PI * 2);
  lCtx.fillStyle = '#34D399';
  lCtx.fill();
  lCtx.fillStyle = '#03150D';
  lCtx.font = `800 ${10 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  lCtx.textAlign = 'center';
  lCtx.textBaseline = 'middle';
  lCtx.fillText('2', bagCx + 13 * uiScale, bagCy - 12.5 * uiScale);

  // Category Tabs
  const tabs = ['All', 'Chargers', 'Audio', 'Cables'];
  let tabX = lx + 16 * uiScale;
  const tabY = ly + 98 * uiScale;
  lCtx.font = `600 ${11 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
  tabs.forEach((tab, idx) => {
    const tw = (lCtx.measureText(tab).width / uiScale + 22) * uiScale;
    const th = 26 * uiScale;
    drawRoundedRectPath(lCtx, tabX, tabY, tw, th, 13 * uiScale);
    lCtx.fillStyle = idx === 0 ? '#34D399' : 'rgba(255,255,255,0.08)';
    lCtx.fill();
    lCtx.fillStyle = idx === 0 ? '#03150D' : '#E2E8F0';
    lCtx.textAlign = 'center';
    lCtx.textBaseline = 'middle';
    lCtx.fillText(tab, tabX + tw / 2, tabY + th / 2 + 0.5 * uiScale);
    tabX += tw + 7 * uiScale;
  });

  // 2x2 Product Grid
  const gridX = lx + 16 * uiScale;
  const gridY = ly + 136 * uiScale;
  const gap = 10 * uiScale;
  const cardW = (lw - 32 * uiScale - gap) / 2;
  const cardH = 186 * uiScale;

  products.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = gridX + col * (cardW + gap);
    const cy = gridY + row * (cardH + gap);

    lCtx.save();
    drawRoundedRectPath(lCtx, cx, cy, cardW, cardH, 16 * uiScale);
    lCtx.fillStyle = 'rgba(255,255,255,0.055)';
    lCtx.fill();
    lCtx.lineWidth = 1 * uiScale;
    lCtx.strokeStyle = 'rgba(255,255,255,0.12)';
    lCtx.stroke();
    lCtx.clip();

    drawCoverImage(lCtx, p.img, cx, cy, cardW, 114 * uiScale, p.crop);

    lCtx.textAlign = 'left';
    lCtx.textBaseline = 'top';
    lCtx.fillStyle = '#FFFFFF';
    lCtx.font = `700 ${11.5 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
    lCtx.fillText(p.name, cx + 10 * uiScale, cy + 124 * uiScale);

    lCtx.fillStyle = '#6EE7B7';
    lCtx.font = `700 ${13 * uiScale}px "JetBrains Mono", ui-monospace, monospace`;
    lCtx.fillText(p.price, cx + 10 * uiScale, cy + 150 * uiScale);

    // + pill button
    drawRoundedRectPath(lCtx, cx + cardW - 32 * uiScale, cy + 148 * uiScale, 22 * uiScale, 22 * uiScale, 6 * uiScale);
    lCtx.fillStyle = 'rgba(16,185,129,0.22)';
    lCtx.fill();
    lCtx.fillStyle = '#6EE7B7';
    lCtx.font = `700 ${14 * uiScale}px "Plus Jakarta Sans", sans-serif`;
    lCtx.textAlign = 'center';
    lCtx.textBaseline = 'middle';
    lCtx.fillText('+', cx + cardW - 21 * uiScale, cy + 159 * uiScale);
    lCtx.restore();
  });

  // Sticky Bottom Nav Bar inside Left Phone
  const navH = 58 * uiScale;
  const navY = ly + lh - navH;
  lCtx.fillStyle = 'rgba(14,19,29,0.96)';
  lCtx.fillRect(lx, navY, lw, navH);
  lCtx.fillStyle = 'rgba(255,255,255,0.12)';
  lCtx.fillRect(lx, navY, lw, 1 * uiScale);

  const navItems = [
    { label: 'Home', color: '#6EE7B7' },
    { label: 'Catalog', color: '#94A3B8' },
    { label: 'Cart (2)', color: '#94A3B8' },
    { label: 'Order', color: '#34D399' },
  ];
  navItems.forEach((n, idx) => {
    const nx = lx + (lw / 4) * (idx + 0.5);
    lCtx.fillStyle = n.color;
    lCtx.beginPath();
    lCtx.arc(nx, navY + 20 * uiScale, 5.5 * uiScale, 0, Math.PI * 2);
    lCtx.fill();
    lCtx.font = `700 ${10 * uiScale}px "Plus Jakarta Sans", sans-serif`;
    lCtx.textAlign = 'center';
    lCtx.textBaseline = 'middle';
    lCtx.fillText(n.label, nx, navY + 40 * uiScale);
  });

  lCtx.restore();
  finishTitaniumScreen(lCtx, lBox, uiScale, false);

  // --- RIGHT PHONE FLAT UI ---
  const rightCanvas = document.createElement('canvas');
  rightCanvas.width = Math.round((phoneW + pad * 2) * uiScale);
  rightCanvas.height = Math.round((phoneH + pad * 2) * uiScale);
  const rCtx = rightCanvas.getContext('2d');
  if (!rCtx) return null;

  const rBox = drawTitaniumShell(rCtx, phoneW, phoneH, pad, uiScale, '#090D14');
  rCtx.save();
  drawRoundedRectPath(rCtx, rBox.sx, rBox.sy, rBox.sw, rBox.sh, 38 * uiScale);
  rCtx.clip();

  const rx = rBox.sx;
  const ry = rBox.sy;
  const rw = rBox.sw;
  const rh = rBox.sh;

  // Featured Promo Banner
  const bx = rx + 16 * uiScale;
  const by = ry + 46 * uiScale;
  const bw = rw - 32 * uiScale;
  const bh = 154 * uiScale;
  rCtx.save();
  drawRoundedRectPath(rCtx, bx, by, bw, bh, 16 * uiScale);
  rCtx.clip();
  drawCoverImage(rCtx, ancImg, bx, by, bw, bh);
  const bGrad = rCtx.createLinearGradient(bx, by, bx + bw, by);
  bGrad.addColorStop(0, 'rgba(0,0,0,0.88)');
  bGrad.addColorStop(0.6, 'rgba(0,0,0,0.45)');
  bGrad.addColorStop(1, 'rgba(0,0,0,0.12)');
  rCtx.fillStyle = bGrad;
  rCtx.fillRect(bx, by, bw, bh);
  rCtx.textAlign = 'left';
  rCtx.textBaseline = 'top';
  rCtx.fillStyle = '#6EE7B7';
  rCtx.font = `700 ${10 * uiScale}px "JetBrains Mono", monospace`;
  rCtx.fillText('TRENDING AUDIO', bx + 16 * uiScale, by + 76 * uiScale);
  rCtx.fillStyle = '#FFFFFF';
  rCtx.font = `700 ${19 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  rCtx.fillText('ANC Earbuds', bx + 16 * uiScale, by + 93 * uiScale);
  rCtx.fillStyle = '#6EE7B7';
  rCtx.font = `700 ${13 * uiScale}px "JetBrains Mono", monospace`;
  rCtx.fillText('₹1,899 • Ready Stock', bx + 16 * uiScale, by + 120 * uiScale);
  rCtx.restore();

  drawRoundedRectPath(rCtx, bx, by, bw, bh, 16 * uiScale);
  rCtx.lineWidth = 1.2 * uiScale;
  rCtx.strokeStyle = 'rgba(52,211,153,0.42)';
  rCtx.stroke();

  // Fast-Moving Rate List Header
  rCtx.textAlign = 'left';
  rCtx.textBaseline = 'top';
  rCtx.fillStyle = '#CBD5E1';
  rCtx.font = `700 ${11.5 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  rCtx.fillText('FAST-MOVING RATE LIST', bx, by + bh + 18 * uiScale);

  // 3 Rows
  products.slice(0, 3).forEach((p, idx) => {
    const rowY = by + bh + 44 * uiScale + idx * 82 * uiScale;
    const rowH = 72 * uiScale;
    drawRoundedRectPath(rCtx, bx, rowY, bw, rowH, 16 * uiScale);
    rCtx.fillStyle = 'rgba(255,255,255,0.055)';
    rCtx.fill();
    rCtx.lineWidth = 1 * uiScale;
    rCtx.strokeStyle = 'rgba(255,255,255,0.11)';
    rCtx.stroke();

    const thumbS = 54 * uiScale;
    rCtx.save();
    drawRoundedRectPath(rCtx, bx + 9 * uiScale, rowY + 9 * uiScale, thumbS, thumbS, 12 * uiScale);
    rCtx.clip();
    drawCoverImage(rCtx, p.img, bx + 9 * uiScale, rowY + 9 * uiScale, thumbS, thumbS, p.crop);
    rCtx.restore();

    rCtx.textAlign = 'left';
    rCtx.textBaseline = 'top';
    rCtx.fillStyle = '#FFFFFF';
    rCtx.font = `700 ${13 * uiScale}px "Plus Jakarta Sans", sans-serif`;
    rCtx.fillText(p.name, bx + 74 * uiScale, rowY + 17 * uiScale);

    rCtx.fillStyle = p.stockColor;
    rCtx.font = `600 ${11 * uiScale}px "Plus Jakarta Sans", sans-serif`;
    rCtx.fillText(p.stock, bx + 74 * uiScale, rowY + 38 * uiScale);

    rCtx.textAlign = 'right';
    rCtx.textBaseline = 'middle';
    rCtx.fillStyle = '#FFFFFF';
    rCtx.font = `700 ${14 * uiScale}px "JetBrains Mono", monospace`;
    rCtx.fillText(p.price, bx + bw - 14 * uiScale, rowY + rowH / 2);
  });

  // Emerald Checkout Strip
  const chkH = 44 * uiScale;
  const chkY = ry + rh - chkH - 14 * uiScale;
  drawRoundedRectPath(rCtx, bx, chkY, bw, chkH, 15 * uiScale);
  rCtx.fillStyle = '#10B981';
  rCtx.fill();
  rCtx.fillStyle = '#03150D';
  rCtx.font = `800 ${12.5 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  rCtx.textAlign = 'left';
  rCtx.textBaseline = 'middle';
  rCtx.fillText('2 Items • ₹3,198', bx + 16 * uiScale, chkY + chkH / 2);
  rCtx.textAlign = 'right';
  rCtx.fillText('Checkout →', bx + bw - 16 * uiScale, chkY + chkH / 2);

  rCtx.restore();
  finishTitaniumScreen(rCtx, rBox, uiScale, false);

  // Perspective-warp both phones into the 3840x2160 supersampled canvas
  renderPerspectivePhone(wCtx, leftCanvas, {
    centerX: 225 + phoneW / 2,
    centerY: 50 + phoneH / 2,
    w: phoneW,
    h: phoneH,
    pad,
    ryDeg: 15,
    rxDeg: 5,
    rzDeg: -2,
    perspective: 1500,
  });

  renderPerspectivePhone(wCtx, rightCanvas, {
    centerX: 1280 - 225 - phoneW / 2,
    centerY: 58 + phoneH / 2,
    w: phoneW,
    h: phoneH,
    pad,
    ryDeg: -15,
    rxDeg: 5,
    rzDeg: 2,
    perspective: 1500,
  });

  // Downsample 2x cleanly -> native 1920x1080 optical-print PNG
  const out = document.createElement('canvas');
  out.width = OUT_W;
  out.height = OUT_H;
  const oCtx = out.getContext('2d');
  if (!oCtx) return null;
  oCtx.imageSmoothingEnabled = true;
  oCtx.imageSmoothingQuality = 'high';
  oCtx.drawImage(work, 0, 0, WORK_W, WORK_H, 0, 0, OUT_W, OUT_H);

  return new Promise((resolve) => {
    out.toBlob((blob) => {
      if (!blob) resolve(null);
      else resolve(URL.createObjectURL(blob));
    }, 'image/png');
  });
}

async function renderDigitalCardCallWhatsapp(): Promise<string | null> {
  const work = document.createElement('canvas');
  work.width = WORK_W;
  work.height = WORK_H;
  const wCtx = work.getContext('2d');
  if (!wCtx) return null;

  const uiScale = 3.5; // 1960x1890+ crisp flat UI canvas before 2x warp
  const phoneW = 560;
  const phoneH = 540;
  const pad = 12;

  const flat = document.createElement('canvas');
  flat.width = Math.round((phoneW + pad * 2) * uiScale);
  flat.height = Math.round((phoneH + pad * 2) * uiScale);
  const fCtx = flat.getContext('2d');
  if (!fCtx) return null;

  const box = drawTitaniumShell(fCtx, phoneW, phoneH, pad, uiScale, '#080B12', true);
  fCtx.save();
  drawRoundedRectPath(fCtx, box.sx, box.sy, box.sw, box.sh, 38 * uiScale);
  fCtx.clip();

  const sx = box.sx;
  const sy = box.sy;
  const sw = box.sw;
  const sh = box.sh;
  const inX = sx + 40 * uiScale;
  const inW = sw - 80 * uiScale;

  // Profile Mini Header
  const badgeS = 64 * uiScale;
  const badgeY = sy + 42 * uiScale;
  drawRoundedRectPath(fCtx, inX, badgeY, badgeS, badgeS, 16 * uiScale);
  const veGrad = fCtx.createLinearGradient(inX, badgeY, inX + badgeS, badgeY + badgeS);
  veGrad.addColorStop(0, '#FCD34D');
  veGrad.addColorStop(1, '#EA580C');
  fCtx.fillStyle = veGrad;
  fCtx.fill();

  drawRoundedRectPath(fCtx, inX + 2.5 * uiScale, badgeY + 2.5 * uiScale, badgeS - 5 * uiScale, badgeS - 5 * uiScale, 14 * uiScale);
  fCtx.fillStyle = '#0B0F17';
  fCtx.fill();

  fCtx.fillStyle = '#FCD34D';
  fCtx.font = `700 ${24 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  fCtx.textAlign = 'center';
  fCtx.textBaseline = 'middle';
  fCtx.fillText('VE', inX + badgeS / 2, badgeY + badgeS / 2 + 1 * uiScale);

  const textX = inX + badgeS + 16 * uiScale;
  fCtx.textAlign = 'left';
  fCtx.textBaseline = 'top';
  fCtx.fillStyle = '#FFFFFF';
  fCtx.font = `700 ${26 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
  fCtx.fillText('Verma Electronics', textX, badgeY + 4 * uiScale);
  const nameW = fCtx.measureText('Verma Electronics').width;
  drawVerifiedBadgeIcon(fCtx, textX + nameW + 18 * uiScale, badgeY + 18 * uiScale, 10.5 * uiScale);

  fCtx.fillStyle = '#CBD5E1';
  fCtx.font = `500 ${15 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
  fCtx.fillText('Tap below for instant response', textX, badgeY + 38 * uiScale);

  // Primary Action 1: Call Now
  const btn1Y = sy + 148 * uiScale;
  const btnH = 92 * uiScale;
  drawRoundedRectPath(fCtx, inX, btn1Y, inW, btnH, 26 * uiScale);
  const callGrad = fCtx.createLinearGradient(inX, btn1Y, inX + inW, btn1Y + btnH);
  callGrad.addColorStop(0, '#0EA5E9');
  callGrad.addColorStop(1, '#2563EB');
  fCtx.fillStyle = callGrad;
  fCtx.fill();
  fCtx.lineWidth = 1.4 * uiScale;
  fCtx.strokeStyle = 'rgba(125,211,252,0.68)';
  fCtx.stroke();

  // Icon box
  drawRoundedRectPath(fCtx, inX + 24 * uiScale, btn1Y + 18 * uiScale, 56 * uiScale, 56 * uiScale, 16 * uiScale);
  fCtx.fillStyle = 'rgba(255,255,255,0.22)';
  fCtx.fill();
  drawVectorPhoneIcon(fCtx, inX + 52 * uiScale, btn1Y + 46 * uiScale, uiScale * 1.15, '#FFFFFF');

  fCtx.fillStyle = '#FFFFFF';
  fCtx.font = `700 ${28 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
  fCtx.textAlign = 'left';
  fCtx.textBaseline = 'top';
  fCtx.fillText('Call Now', inX + 98 * uiScale, btn1Y + 20 * uiScale);

  fCtx.fillStyle = '#E0F2FE';
  fCtx.font = `500 ${14 * uiScale}px "JetBrains Mono", ui-monospace, monospace`;
  fCtx.fillText('1-Tap Direct • +91 98XXX 42108', inX + 98 * uiScale, btn1Y + 55 * uiScale);

  drawRoundedRectPath(fCtx, inX + inW - 94 * uiScale, btn1Y + 30 * uiScale, 72 * uiScale, 32 * uiScale, 16 * uiScale);
  fCtx.fillStyle = 'rgba(255,255,255,0.22)';
  fCtx.fill();
  fCtx.fillStyle = '#FFFFFF';
  fCtx.font = `700 ${13 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  fCtx.textAlign = 'center';
  fCtx.textBaseline = 'middle';
  fCtx.fillText('Instant', inX + inW - 58 * uiScale, btn1Y + 46 * uiScale);

  // Primary Action 2: Chat on WhatsApp
  const btn2Y = btn1Y + btnH + 20 * uiScale;
  drawRoundedRectPath(fCtx, inX, btn2Y, inW, btnH, 26 * uiScale);
  const waGrad = fCtx.createLinearGradient(inX, btn2Y, inX + inW, btn2Y + btnH);
  waGrad.addColorStop(0, '#25D366');
  waGrad.addColorStop(1, '#128C7E');
  fCtx.fillStyle = waGrad;
  fCtx.fill();
  fCtx.lineWidth = 1.4 * uiScale;
  fCtx.strokeStyle = 'rgba(167,243,208,0.75)';
  fCtx.stroke();

  drawRoundedRectPath(fCtx, inX + 24 * uiScale, btn2Y + 18 * uiScale, 56 * uiScale, 56 * uiScale, 16 * uiScale);
  fCtx.fillStyle = 'rgba(255,255,255,0.24)';
  fCtx.fill();
  drawVectorBubbleIcon(fCtx, inX + 52 * uiScale, btn2Y + 46 * uiScale, uiScale * 1.15, '#FFFFFF');

  fCtx.fillStyle = '#FFFFFF';
  fCtx.font = `700 ${28 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
  fCtx.textAlign = 'left';
  fCtx.textBaseline = 'top';
  fCtx.fillText('Chat on WhatsApp', inX + 98 * uiScale, btn2Y + 20 * uiScale);

  fCtx.fillStyle = '#ECFDF5';
  fCtx.font = `500 ${14 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  fCtx.fillText('Pre-filled inquiry & quick quote', inX + 98 * uiScale, btn2Y + 55 * uiScale);

  drawRoundedRectPath(fCtx, inX + inW - 84 * uiScale, btn2Y + 30 * uiScale, 62 * uiScale, 32 * uiScale, 16 * uiScale);
  fCtx.fillStyle = 'rgba(0,0,0,0.24)';
  fCtx.fill();
  fCtx.fillStyle = '#FFFFFF';
  fCtx.font = `700 ${13 * uiScale}px "Plus Jakarta Sans", sans-serif`;
  fCtx.textAlign = 'center';
  fCtx.textBaseline = 'middle';
  fCtx.fillText('Live', inX + inW - 53 * uiScale, btn2Y + 46 * uiScale);

  // Secondary Thumb Row: Save Contact & Directions
  const secY = sy + sh - 98 * uiScale;
  const secH = 58 * uiScale;
  const secGap = 16 * uiScale;
  const secW = (inW - secGap) / 2;

  [
    { label: 'Save Contact', accent: '#FCD34D', x: inX },
    { label: 'Directions', accent: '#7DD3FC', x: inX + secW + secGap },
  ].forEach((b) => {
    drawRoundedRectPath(fCtx, b.x, secY, secW, secH, 16 * uiScale);
    fCtx.fillStyle = 'rgba(255,255,255,0.065)';
    fCtx.fill();
    fCtx.lineWidth = 1.2 * uiScale;
    fCtx.strokeStyle = 'rgba(255,255,255,0.16)';
    fCtx.stroke();

    fCtx.beginPath();
    fCtx.arc(b.x + 42 * uiScale, secY + secH / 2, 5.5 * uiScale, 0, Math.PI * 2);
    fCtx.fillStyle = b.accent;
    fCtx.fill();

    fCtx.fillStyle = '#F1F5F9';
    fCtx.font = `600 ${16 * uiScale}px "Plus Jakarta Sans", Inter, sans-serif`;
    fCtx.textAlign = 'center';
    fCtx.textBaseline = 'middle';
    fCtx.fillText(b.label, b.x + secW / 2 + 8 * uiScale, secY + secH / 2 + 0.5 * uiScale);
  });

  fCtx.restore();
  finishTitaniumScreen(fCtx, box, uiScale, true);

  renderPerspectivePhone(wCtx, flat, {
    centerX: 640,
    centerY: 360,
    w: phoneW,
    h: phoneH,
    pad,
    rxDeg: 14,
    ryDeg: -8,
    rzDeg: -2,
    perspective: 1300,
  });

  const out = document.createElement('canvas');
  out.width = OUT_W;
  out.height = OUT_H;
  const oCtx = out.getContext('2d');
  if (!oCtx) return null;
  oCtx.imageSmoothingEnabled = true;
  oCtx.imageSmoothingQuality = 'high';
  oCtx.drawImage(work, 0, 0, WORK_W, WORK_H, 0, 0, OUT_W, OUT_H);

  return new Promise((resolve) => {
    out.toBlob((blob) => {
      if (!blob) resolve(null);
      else resolve(URL.createObjectURL(blob));
    }, 'image/png');
  });
}

export function SupersampledTiltedMockupLayer({
  variant,
  alt,
  fallback,
}: {
  variant: SupersampledSceneVariant;
  alt: string;
  fallback?: React.ReactNode;
}) {
  const [src, setSrc] = useState<string | null>(() => SCENE_CACHE.get(variant) ?? null);

  useEffect(() => {
    const cached = SCENE_CACHE.get(variant);
    if (cached) {
      setSrc(cached);
      return;
    }
    let cancelled = false;
    const job =
      variant === 'catalog-mobile-storefront'
        ? renderCatalogMobileStorefront()
        : renderDigitalCardCallWhatsapp();

    job.then((url) => {
      if (cancelled || !url) return;
      SCENE_CACHE.set(variant, url);
      setSrc(url);
    });

    return () => {
      cancelled = true;
    };
  }, [variant]);

  if (!src) {
    return <>{fallback ?? null}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      data-testid={`supersampled-${variant}`}
      className="w-full h-full object-contain block"
      style={{
        imageRendering: 'auto',
      }}
    />
  );
}
