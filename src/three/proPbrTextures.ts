import * as THREE from 'three';

function seeded(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D | null] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function finishTex(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  isColor: boolean,
  rx = 1,
  ry = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = Math.max(1, anisotropy);
  tex.needsUpdate = true;
  return tex;
}

/** Convert a height canvas into a tangent-space normal map canvas. */
function heightToNormalCanvas(src: HTMLCanvasElement, strength = 2.4): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const [out, outCtx] = makeCanvas(w, h);
  const srcCtx = src.getContext('2d');
  if (!outCtx || !srcCtx) return out;
  const sData = srcCtx.getImageData(0, 0, w, h).data;
  const img = outCtx.createImageData(w, h);
  const d = img.data;
  const inv255 = strength / 255;
  for (let y = 0; y < h; y++) {
    const ym = (y === 0 ? h - 1 : y - 1) * w;
    const yp = (y === h - 1 ? 0 : y + 1) * w;
    const row = y * w;
    for (let x = 0; x < w; x++) {
      const xm = x === 0 ? w - 1 : x - 1;
      const xp = x === w - 1 ? 0 : x + 1;
      const dx = (sData[(row + xp) << 2] - sData[(row + xm) << 2]) * inv255;
      const dy = (sData[(yp + x) << 2] - sData[(ym + x) << 2]) * inv255;
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const i = (row + x) << 2;
      d[i] = (-dx * inv * 0.5 + 0.5) * 255;
      d[i + 1] = (-dy * inv * 0.5 + 0.5) * 255;
      d[i + 2] = (inv * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  outCtx.putImageData(img, 0, 0);
  return out;
}

export interface FullPbrMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
}

/** 1024×1024 brushed CNC metal PBR map set (albedo, normal, roughness, metalness). */
export function createBrushedPbr1024(
  anisotropy: number,
  baseHex = '#a8b2be',
  rx = 1,
  ry = 1,
  seed = 17
): FullPbrMaps {
  const S = 1024;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cHgt, ctxH] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const [cMet, ctxM] = makeCanvas(S, S);
  const rand = seeded(seed);
  const col = new THREE.Color(baseHex);
  const br = col.r * 255;
  const bg = col.g * 255;
  const bb = col.b * 255;

  if (ctxC && ctxH && ctxR && ctxM) {
    ctxC.fillStyle = `rgb(${Math.round(br)},${Math.round(bg)},${Math.round(bb)})`;
    ctxC.fillRect(0, 0, S, S);
    ctxH.fillStyle = '#808080';
    ctxH.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#404040';
    ctxR.fillRect(0, 0, S, S);
    ctxM.fillStyle = '#f2f2f2';
    ctxM.fillRect(0, 0, S, S);

    for (let y = 0; y < S; y++) {
      const n = (rand() - 0.5) * 28 + Math.sin(y * 0.14) * 6;
      const cr = Math.max(0, Math.min(255, Math.round(br + n)));
      const cg = Math.max(0, Math.min(255, Math.round(bg + n)));
      const cb = Math.max(0, Math.min(255, Math.round(bb + n)));
      ctxC.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctxC.fillRect(0, y, S, 1);

      const hv = Math.max(0, Math.min(255, Math.round(128 + n * 2.2)));
      ctxH.fillStyle = `rgb(${hv},${hv},${hv})`;
      ctxH.fillRect(0, y, S, 1);

      const rv = Math.max(24, Math.min(130, Math.round(62 - n * 0.9)));
      ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
      ctxR.fillRect(0, y, S, 1);

      const mv = Math.max(210, Math.min(255, Math.round(240 + (rand() - 0.5) * 14)));
      ctxM.fillStyle = `rgb(${mv},${mv},${mv})`;
      ctxM.fillRect(0, y, S, 1);
    }
  }
  const normalCanvas = heightToNormalCanvas(cHgt, 1.8);
  return {
    map: finishTex(cCol, anisotropy, true, rx, ry),
    normalMap: finishTex(normalCanvas, anisotropy, false, rx, ry),
    roughnessMap: finishTex(cRgh, anisotropy, false, rx, ry),
    metalnessMap: finishTex(cMet, anisotropy, false, rx, ry),
  };
}

/** 1024×1024 real 2×2 diagonal twill carbon-fiber PBR map set. */
export function createCarbonFiberPbr1024(anisotropy: number, rx = 3, ry = 3): FullPbrMaps {
  const S = 1024;
  const cell = 32;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cHgt, ctxH] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const [cMet, ctxM] = makeCanvas(S, S);

  if (ctxC && ctxH && ctxR && ctxM) {
    ctxC.fillStyle = '#0e1116';
    ctxC.fillRect(0, 0, S, S);
    ctxH.fillStyle = '#505050';
    ctxH.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#585858';
    ctxR.fillRect(0, 0, S, S);
    ctxM.fillStyle = '#484848';
    ctxM.fillRect(0, 0, S, S);

    for (let gy = 0; gy < S / cell; gy++) {
      for (let gx = 0; gx < S / cell; gx++) {
        const isWarp = (gx + gy) % 4 < 2;
        const x = gx * cell;
        const y = gy * cell;
        const g = isWarp
          ? ctxC.createLinearGradient(x, y, x + cell, y)
          : ctxC.createLinearGradient(x, y, x, y + cell);
        g.addColorStop(0, '#0a0d12');
        g.addColorStop(0.5, isWarp ? '#323946' : '#252b35');
        g.addColorStop(1, '#0a0d12');
        ctxC.fillStyle = g;
        ctxC.fillRect(x, y, cell, cell);

        ctxH.fillStyle = isWarp ? '#c6c6c6' : '#707070';
        ctxH.fillRect(x + 1, y + 1, cell - 2, cell - 2);

        ctxR.fillStyle = isWarp ? '#3c3c3c' : '#7a7a7a';
        ctxR.fillRect(x, y, cell, cell);

        ctxM.fillStyle = isWarp ? '#969696' : '#585858';
        ctxM.fillRect(x, y, cell, cell);
      }
    }
  }
  const normalCanvas = heightToNormalCanvas(cHgt, 2.2);
  return {
    map: finishTex(cCol, anisotropy, true, rx, ry),
    normalMap: finishTex(normalCanvas, anisotropy, false, rx, ry),
    roughnessMap: finishTex(cRgh, anisotropy, false, rx, ry),
    metalnessMap: finishTex(cMet, anisotropy, false, rx, ry),
  };
}

/** 1024×1024 perforated stitched leather PBR map set. */
export function createPerforatedLeatherPbr1024(anisotropy: number, baseHex = '#191c22'): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const S = 1024;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cHgt, ctxH] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const rand = seeded(88);
  const col = new THREE.Color(baseHex);
  const br = Math.round(col.r * 255);
  const bg = Math.round(col.g * 255);
  const bb = Math.round(col.b * 255);

  if (ctxC && ctxH && ctxR) {
    ctxC.fillStyle = `rgb(${br},${bg},${bb})`;
    ctxC.fillRect(0, 0, S, S);
    ctxH.fillStyle = '#909090';
    ctxH.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#a8a8a8';
    ctxR.fillRect(0, 0, S, S);

    // Fine pebble grain
    for (let i = 0; i < 12000; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 2 + rand() * 4;
      const v = Math.round((rand() - 0.5) * 18);
      ctxC.fillStyle = `rgba(${Math.max(0, br + v)},${Math.max(0, bg + v)},${Math.max(0, bb + v)},0.65)`;
      ctxC.beginPath();
      ctxC.arc(x, y, r, 0, Math.PI * 2);
      ctxC.fill();
      const hv = Math.round(140 + v * 2);
      ctxH.fillStyle = `rgb(${hv},${hv},${hv})`;
      ctxH.beginPath();
      ctxH.arc(x, y, r, 0, Math.PI * 2);
      ctxH.fill();
    }

    // Perforations grid
    for (let y = 16; y < S; y += 32) {
      for (let x = 16; x < S; x += 32) {
        ctxC.fillStyle = '#07080b';
        ctxC.beginPath();
        ctxC.arc(x, y, 4.5, 0, Math.PI * 2);
        ctxC.fill();
        ctxH.fillStyle = '#181818';
        ctxH.beginPath();
        ctxH.arc(x, y, 5, 0, Math.PI * 2);
        ctxH.fill();
        ctxR.fillStyle = '#d8d8d8';
        ctxR.beginPath();
        ctxR.arc(x, y, 5, 0, Math.PI * 2);
        ctxR.fill();
      }
    }
  }
  return {
    map: finishTex(cCol, anisotropy, true, 2, 2),
    normalMap: finishTex(heightToNormalCanvas(cHgt, 2.8), anisotropy, false, 2, 2),
    roughnessMap: finishTex(cRgh, anisotropy, false, 2, 2),
  };
}

/** 1024×1024 metallic diamond-knurling bump/normal/roughness map set. */
export function createKnurledRingPbr1024(anisotropy: number, rx = 4, ry = 1): {
  bumpMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const S = 1024;
  const [cHgt, ctxH] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);

  if (ctxH && ctxR) {
    ctxH.fillStyle = '#404040';
    ctxH.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#606060';
    ctxR.fillRect(0, 0, S, S);
    const step = 32;
    for (let y = 0; y < S; y += step) {
      for (let x = 0; x < S; x += step) {
        const g = ctxH.createRadialGradient(x + step / 2, y + step / 2, 2, x + step / 2, y + step / 2, step * 0.65);
        g.addColorStop(0, '#f5f5f5');
        g.addColorStop(1, '#202020');
        ctxH.fillStyle = g;
        ctxH.beginPath();
        ctxH.moveTo(x + step / 2, y);
        ctxH.lineTo(x + step, y + step / 2);
        ctxH.lineTo(x + step / 2, y + step);
        ctxH.lineTo(x, y + step / 2);
        ctxH.closePath();
        ctxH.fill();

        ctxR.fillStyle = '#323232';
        ctxR.beginPath();
        ctxR.moveTo(x + step / 2, y + 4);
        ctxR.lineTo(x + step - 4, y + step / 2);
        ctxR.lineTo(x + step / 2, y + step - 4);
        ctxR.lineTo(x + 4, y + step / 2);
        ctxR.closePath();
        ctxR.fill();
      }
    }
  }
  return {
    bumpMap: finishTex(cHgt, anisotropy, false, rx, ry),
    normalMap: finishTex(heightToNormalCanvas(cHgt, 3.0), anisotropy, false, rx, ry),
    roughnessMap: finishTex(cRgh, anisotropy, false, rx, ry),
  };
}

/** 1024×1024 metallic planar headphone acoustic honeycomb grille. */
export function createGrilleMesh1024(anisotropy: number): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const S = 1024;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cHgt, ctxH] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  if (ctxC && ctxH && ctxR) {
    ctxC.fillStyle = '#2a303b';
    ctxC.fillRect(0, 0, S, S);
    ctxH.fillStyle = '#d4d4d4';
    ctxH.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#484848';
    ctxR.fillRect(0, 0, S, S);

    const stepX = 36;
    const stepY = 31;
    for (let row = 0; row < S / stepY + 2; row++) {
      const off = (row % 2) * (stepX / 2);
      for (let col = 0; col < S / stepX + 2; col++) {
        const cx = col * stepX + off;
        const cy = row * stepY;
        ctxC.fillStyle = '#07090e';
        ctxC.beginPath();
        ctxC.arc(cx, cy, 11.5, 0, Math.PI * 2);
        ctxC.fill();

        ctxH.fillStyle = '#141414';
        ctxH.beginPath();
        ctxH.arc(cx, cy, 12.5, 0, Math.PI * 2);
        ctxH.fill();

        ctxR.fillStyle = '#d8d8d8';
        ctxR.beginPath();
        ctxR.arc(cx, cy, 12.5, 0, Math.PI * 2);
        ctxR.fill();
      }
    }
  }
  return {
    map: finishTex(cCol, anisotropy, true, 1, 1),
    normalMap: finishTex(heightToNormalCanvas(cHgt, 2.8), anisotropy, false, 1, 1),
    roughnessMap: finishTex(cRgh, anisotropy, false, 1, 1),
  };
}

/** Razor-sharp 1024×2048 OLED smartphone lockscreen UI. */
export function createSmartphoneLockscreen1024x2048(anisotropy: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(1024, 2048);
  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 1024, 2048);
    bg.addColorStop(0, '#040916');
    bg.addColorStop(0.35, '#0f1f44');
    bg.addColorStop(0.68, '#2d1659');
    bg.addColorStop(1, '#050811');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 2048);

    // Sculpted luminous glass sphere backdrop
    const orb = ctx.createRadialGradient(512, 920, 20, 512, 920, 520);
    orb.addColorStop(0, 'rgba(56,189,248,0.9)');
    orb.addColorStop(0.35, 'rgba(139,92,246,0.52)');
    orb.addColorStop(0.7, 'rgba(14,165,233,0.12)');
    orb.addColorStop(1, 'rgba(5,8,17,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 320, 1024, 1280);

    // Precision orbital glass ring
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(512, 920, 360, 130, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    // Dynamic Island
    ctx.fillStyle = '#010205';
    ctx.beginPath();
    ctx.roundRect(356, 52, 312, 76, 38);
    ctx.fill();
    ctx.fillStyle = '#172554';
    ctx.beginPath();
    ctx.arc(604, 90, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(608, 86, 5, 0, Math.PI * 2);
    ctx.fill();

    // Status bar
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 46px system-ui, -apple-system, sans-serif';
    ctx.fillText('9:41', 84, 106);
    ctx.fillRect(850, 74, 84, 38);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(856, 80, 64, 26);

    // Date & Clock
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(226,232,240,0.92)';
    ctx.font = '600 40px system-ui, -apple-system, sans-serif';
    ctx.fillText('FRIDAY • 1 JANUARY', 512, 286);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 248px system-ui, -apple-system, sans-serif';
    ctx.fillText('09:41', 512, 512);

    ctx.fillStyle = 'rgba(186,230,253,0.9)';
    ctx.font = '700 30px monospace';
    ctx.fillText('RR TECH LABS • TITANIUM OS', 512, 588);

    // Frosted widgets
    ctx.textAlign = 'left';
    const widgets = [
      { x: 72, y: 1290, w: 420, h: 224, tag: 'GPU RENDER', val: '60 FPS', sub: 'ACES Filmic PBR', c: '#38BDF8' },
      { x: 532, y: 1290, w: 420, h: 224, tag: 'STORAGE', val: 'OFFLINE', sub: 'Zero-Cloud Core', c: '#34D399' },
    ];
    for (const w of widgets) {
      ctx.fillStyle = 'rgba(10,16,30,0.68)';
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(w.x, w.y, w.w, w.h, 46);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = w.c;
      ctx.font = '700 30px monospace';
      ctx.fillText(w.tag, w.x + 38, w.y + 68);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 68px system-ui, -apple-system, sans-serif';
      ctx.fillText(w.val, w.x + 38, w.y + 148);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 28px system-ui, -apple-system, sans-serif';
      ctx.fillText(w.sub, w.x + 38, w.y + 194);
    }

    // Glass Dock
    ctx.fillStyle = 'rgba(10,14,24,0.72)';
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(72, 1712, 880, 214, 64);
    ctx.fill();
    ctx.stroke();

    const icons = ['#0EA5E9', '#8B5CF6', '#10B981', '#F59E0B'];
    icons.forEach((hex, idx) => {
      const ix = 136 + idx * 204;
      ctx.fillStyle = hex;
      ctx.beginPath();
      ctx.roundRect(ix, 1756, 132, 132, 34);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.beginPath();
      ctx.roundRect(ix + 24, 1780, 84, 34, 12);
      ctx.fill();
    });

    // Gesture bar
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.roundRect(352, 1990, 320, 14, 7);
    ctx.fill();
  }
  return finishTex(c, anisotropy, true, 1, 1);
}

/** 1024×1024 luxury mechanical chronograph sunburst dial with crisp tachymeter & 3 subdials. */
export function createChronographDial1024(anisotropy: number): THREE.CanvasTexture {
  const S = 1024;
  const cx = S / 2;
  const cy = S / 2;
  const [c, ctx] = makeCanvas(S, S);
  if (ctx) {
    const rad = ctx.createRadialGradient(cx - 80, cy - 80, 24, cx, cy, 505);
    rad.addColorStop(0, '#304364');
    rad.addColorStop(0.5, '#121b2d');
    rad.addColorStop(1, '#04070d');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, S, S);

    // Sunburst brushing rays
    ctx.lineWidth = 2;
    for (let i = 0; i < 240; i++) {
      const a = (i / 240) * Math.PI * 2;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,255,255,0.032)' : 'rgba(0,0,0,0.06)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 498, cy + Math.sin(a) * 498);
      ctx.stroke();
    }

    // Outer tachymeter ring
    ctx.strokeStyle = 'rgba(245,198,84,0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 480, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(226,232,240,0.45)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 430, 0, Math.PI * 2);
    ctx.stroke();

    // Tachymeter numbers
    const tachy = [
      { n: '400', a: -Math.PI / 2 + 0.25 },
      { n: '300', a: -Math.PI / 2 + 0.55 },
      { n: '240', a: -Math.PI / 2 + 0.85 },
      { n: '200', a: -Math.PI / 2 + 1.2 },
      { n: '160', a: -Math.PI / 2 + 1.7 },
      { n: '120', a: -Math.PI / 2 + 2.5 },
      { n: '100', a: -Math.PI / 2 + 3.14 },
      { n: '80', a: -Math.PI / 2 + 4.1 },
      { n: '60', a: -Math.PI / 2 + 5.2 },
    ];
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 22px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const t of tachy) {
      ctx.fillText(t.n, cx + Math.cos(t.a) * 455, cy + Math.sin(t.a) * 455);
    }

    // 60 precision minute ticks + 12 baton hour indices
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const r0 = isHour ? 356 : 400;
      const r1 = 424;
      ctx.strokeStyle = isHour ? '#fde68a' : 'rgba(241,245,249,0.72)';
      ctx.lineWidth = isHour ? 12 : 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // 3 Guilloche recessed chronograph subdials
    const subs = [
      { x: 320, y: 512, label: 'SEC', ticks: 12 },
      { x: 704, y: 512, label: 'MIN', ticks: 12 },
      { x: 512, y: 696, label: 'HRS', ticks: 12 },
    ];
    for (const sb of subs) {
      ctx.fillStyle = '#080c15';
      ctx.beginPath();
      ctx.arc(sb.x, sb.y, 94, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(245,198,84,0.75)';
      ctx.lineWidth = 5;
      ctx.stroke();
      for (let r = 20; r < 86; r += 8) {
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sb.x, sb.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let t = 0; t < sb.ticks; t++) {
        const a = (t / sb.ticks) * Math.PI * 2 - Math.PI / 2;
        ctx.strokeStyle = t % 3 === 0 ? '#fde68a' : 'rgba(241,245,249,0.65)';
        ctx.lineWidth = t % 3 === 0 ? 4 : 2;
        ctx.beginPath();
        ctx.moveTo(sb.x + Math.cos(a) * 68, sb.y + Math.sin(a) * 68);
        ctx.lineTo(sb.x + Math.cos(a) * 86, sb.y + Math.sin(a) * 86);
        ctx.stroke();
      }
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 22px monospace';
      ctx.fillText(sb.label, sb.x, sb.y + 38);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sb.x, sb.y);
      ctx.lineTo(sb.x, sb.y - 56);
      ctx.stroke();
    }

    // Dial engraving
    ctx.fillStyle = '#fde68a';
    ctx.font = '800 50px Georgia, serif';
    ctx.fillText('RR CHRONOS', cx, 314);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px monospace';
    ctx.fillText('AUTOMATIC • CHRONOGRAPH', cx, 362);
  }
  return finishTex(c, anisotropy, true, 1, 1);
}

/** 1024×640 CNC matte obsidian NFC business card engraved texture + normal. */
export function createNfcCard1024(anisotropy: number): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const W = 1024;
  const H = 640;
  const [cCol, ctxC] = makeCanvas(W, H);
  const [cHgt, ctxH] = makeCanvas(W, H);
  const [cRgh, ctxR] = makeCanvas(W, H);
  const rand = seeded(99);

  if (ctxC && ctxH && ctxR) {
    const g = ctxC.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#12151c');
    g.addColorStop(0.5, '#1d222d');
    g.addColorStop(1, '#0b0e14');
    ctxC.fillStyle = g;
    ctxC.fillRect(0, 0, W, H);
    ctxH.fillStyle = '#888888';
    ctxH.fillRect(0, 0, W, H);
    ctxR.fillStyle = '#707070';
    ctxR.fillRect(0, 0, W, H);

    // Fine brushed metal streaks
    for (let y = 0; y < H; y++) {
      const n = (rand() - 0.5) * 14;
      ctxC.fillStyle = `rgba(255,255,255,${n > 0 ? 0.025 : 0})`;
      ctxC.fillRect(0, y, W, 1);
      const hv = Math.round(136 + n * 2.5);
      ctxH.fillStyle = `rgb(${hv},${hv},${hv})`;
      ctxH.fillRect(0, y, W, 1);
    }

    // CNC recessed frame line
    ctxC.strokeStyle = 'rgba(230,197,103,0.72)';
    ctxC.lineWidth = 4;
    ctxC.beginPath();
    ctxC.roundRect(30, 30, W - 60, H - 60, 28);
    ctxC.stroke();
    ctxH.strokeStyle = '#303030';
    ctxH.lineWidth = 6;
    ctxH.beginPath();
    ctxH.roundRect(30, 30, W - 60, H - 60, 28);
    ctxH.stroke();

    // Engraved "RR TECH LABS" lettering
    ctxC.fillStyle = '#F8FAFC';
    ctxC.font = '800 84px system-ui, -apple-system, sans-serif';
    ctxC.fillText('RR TECH LABS', 74, 378);
    ctxH.fillStyle = '#202020';
    ctxH.font = '800 84px system-ui, -apple-system, sans-serif';
    ctxH.fillText('RR TECH LABS', 74, 378);
    ctxR.fillStyle = '#282828';
    ctxR.font = '800 84px system-ui, -apple-system, sans-serif';
    ctxR.fillText('RR TECH LABS', 74, 378);

    ctxC.fillStyle = '#E6C567';
    ctxC.font = '700 26px monospace';
    ctxC.fillText('CNC TITANIUM • DIGITAL NFC EDITION', 78, 434);

    // Contactless wave arcs
    ctxC.strokeStyle = '#E6C567';
    ctxC.lineWidth = 7;
    for (let i = 0; i < 3; i++) {
      ctxC.beginPath();
      ctxC.arc(876, 134, 24 + i * 20, -0.78, 0.78);
      ctxC.stroke();
    }
    ctxC.fillStyle = '#cbd5e1';
    ctxC.font = '600 24px monospace';
    ctxC.fillText('royalrajawat247@gmail.com', 76, 548);
    ctxC.textAlign = 'right';
    ctxC.fillText('INDIA • GLOBAL', 948, 548);
  }
  return {
    map: finishTex(cCol, anisotropy, true, 1, 1),
    normalMap: finishTex(heightToNormalCanvas(cHgt, 2.5), anisotropy, false, 1, 1),
    roughnessMap: finishTex(cRgh, anisotropy, false, 1, 1),
  };
}

/** 1024×512 cinema prime lens barrel laser-etched distance & T-stop scale. */
export function createLensDistanceScale1024x512(anisotropy: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(1024, 512);
  if (ctx) {
    ctx.fillStyle = '#11141a';
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle anodized sheen band
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#0a0d12');
    g.addColorStop(0.5, '#202631');
    g.addColorStop(1, '#0a0d12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);

    // Laser-etched distance ticks (feet amber, meters crisp white)
    const marks = ['∞', '10', '5', '3', '2', '1.5', '1.2', '1', '0.8', '0.6', '0.5', '0.4'];
    ctx.textAlign = 'center';
    marks.forEach((m, i) => {
      const x = 64 + i * 82;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, 128);
      ctx.lineTo(x, 178);
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 32px monospace';
      ctx.fillText(m, x, 104);

      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 26px monospace';
      ctx.fillText(m === '∞' ? '∞' : `${(parseFloat(m) * 3.28).toFixed(0)}'`, x, 218);
    });

    // T-Stop aperture scale along lower barrel
    const tStops = ['T1.4', 'T2', 'T2.8', 'T4', 'T5.6', 'T8', 'T11', 'T16', 'T22'];
    tStops.forEach((t, i) => {
      const x = 86 + i * 106;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, 342);
      ctx.lineTo(x, 386);
      ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      ctx.font = '800 30px monospace';
      ctx.fillText(t, x, 434);
    });

    ctx.fillStyle = '#f97316';
    ctx.font = '800 34px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RR CINE 50mm  •  T1.4  •  FULL FRAME', 512, 294);
  }
  return finishTex(c, anisotropy, true, 1, 1);
}

/** 1024×1024 luxury perfume flacon label & gold-foil embossed rigid box. */
export function createPerfumeFoilTextures1024(anisotropy: number): {
  labelMap: THREE.CanvasTexture;
  boxMap: THREE.CanvasTexture;
} {
  const [cL, ctxL] = makeCanvas(1024, 1024);
  if (ctxL) {
    ctxL.fillStyle = '#f5efe4';
    ctxL.fillRect(0, 0, 1024, 1024);
    ctxL.strokeStyle = '#c59a4a';
    ctxL.lineWidth = 18;
    ctxL.strokeRect(48, 48, 928, 928);
    ctxL.lineWidth = 5;
    ctxL.strokeRect(84, 84, 856, 856);
    ctxL.textAlign = 'center';
    ctxL.fillStyle = '#181410';
    ctxL.font = '800 132px Georgia, serif';
    ctxL.fillText('NO. 01', 512, 420);
    ctxL.fillStyle = '#b4822e';
    ctxL.font = '700 52px system-ui, sans-serif';
    ctxL.fillText('ATELIER AMBER', 512, 540);
    ctxL.fillStyle = '#473d33';
    ctxL.font = '600 38px monospace';
    ctxL.fillText('EAU DE PARFUM • 100ML', 512, 720);
    ctxL.fillText('RR TECH LABS', 512, 810);
  }

  const [cB, ctxB] = makeCanvas(1024, 1024);
  if (ctxB) {
    const bg = ctxB.createLinearGradient(0, 0, 1024, 1024);
    bg.addColorStop(0, '#101015');
    bg.addColorStop(1, '#1a1612');
    ctxB.fillStyle = bg;
    ctxB.fillRect(0, 0, 1024, 1024);
    ctxB.strokeStyle = '#e5bd5a';
    ctxB.lineWidth = 14;
    ctxB.strokeRect(64, 64, 896, 896);
    ctxB.lineWidth = 4;
    ctxB.strokeRect(98, 98, 828, 828);
    ctxB.textAlign = 'center';
    ctxB.fillStyle = '#f2cc6c';
    ctxB.font = '800 180px Georgia, serif';
    ctxB.fillText('RR', 512, 420);
    ctxB.font = '700 54px system-ui, sans-serif';
    ctxB.fillText('SIGNATURE EDITION', 512, 540);
    ctxB.fillStyle = '#cfa03c';
    ctxB.font = '600 36px monospace';
    ctxB.fillText('FOIL EMBOSSED • 100ML', 512, 680);
  }

  return {
    labelMap: finishTex(cL, anisotropy, true, 1, 1),
    boxMap: finishTex(cB, anisotropy, true, 1, 1),
  };
}

/** 1024×1024 cross-drilled carbon-ceramic brake rotor & tire tread PBR maps. */
export function createTireAndRotor1024(anisotropy: number): {
  tireMap: THREE.CanvasTexture;
  tireBump: THREE.CanvasTexture;
  rotorMap: THREE.CanvasTexture;
  rotorBump: THREE.CanvasTexture;
} {
  const [cT, ctxT] = makeCanvas(1024, 512);
  const [bT, ctxTB] = makeCanvas(1024, 512);
  if (ctxT && ctxTB) {
    ctxT.fillStyle = '#15171c';
    ctxT.fillRect(0, 0, 1024, 512);
    ctxTB.fillStyle = '#d0d0d0';
    ctxTB.fillRect(0, 0, 1024, 512);
    for (const gy of [96, 216, 296, 416]) {
      ctxT.fillStyle = '#07080b';
      ctxT.fillRect(0, gy, 1024, 24);
      ctxTB.fillStyle = '#101010';
      ctxTB.fillRect(0, gy, 1024, 24);
    }
    ctxT.strokeStyle = '#07080b';
    ctxT.lineWidth = 14;
    ctxTB.strokeStyle = '#101010';
    ctxTB.lineWidth = 14;
    for (let x = -64; x < 1088; x += 64) {
      ctxT.beginPath();
      ctxT.moveTo(x, 0);
      ctxT.lineTo(x + 44, 236);
      ctxT.moveTo(x + 44, 276);
      ctxT.lineTo(x, 512);
      ctxT.stroke();
      ctxTB.beginPath();
      ctxTB.moveTo(x, 0);
      ctxTB.lineTo(x + 44, 236);
      ctxTB.moveTo(x + 44, 276);
      ctxTB.lineTo(x, 512);
      ctxTB.stroke();
    }
  }

  const [cR, ctxR] = makeCanvas(1024, 1024);
  const [bR, ctxRB] = makeCanvas(1024, 1024);
  if (ctxR && ctxRB) {
    const cx = 512;
    const cy = 512;
    ctxR.fillStyle = '#6c7380';
    ctxR.fillRect(0, 0, 1024, 1024);
    ctxRB.fillStyle = '#929292';
    ctxRB.fillRect(0, 0, 1024, 1024);
    for (let r = 160; r < 496; r += 4) {
      const sh = 95 + Math.round(Math.sin(r * 0.35) * 18);
      ctxR.strokeStyle = `rgb(${sh},${sh + 3},${sh + 8})`;
      ctxR.lineWidth = 3;
      ctxR.beginPath();
      ctxR.arc(cx, cy, r, 0, Math.PI * 2);
      ctxR.stroke();
    }
    for (let arm = 0; arm < 12; arm++) {
      const ba = (arm / 12) * Math.PI * 2;
      for (let h = 0; h < 5; h++) {
        const a = ba + h * 0.065;
        const r = 215 + h * 58;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        ctxR.fillStyle = '#07090e';
        ctxR.beginPath();
        ctxR.arc(x, y, 14, 0, Math.PI * 2);
        ctxR.fill();
        ctxRB.fillStyle = '#080808';
        ctxRB.beginPath();
        ctxRB.arc(x, y, 15, 0, Math.PI * 2);
        ctxRB.fill();
      }
    }
  }

  return {
    tireMap: finishTex(cT, anisotropy, true, 3, 1),
    tireBump: finishTex(bT, anisotropy, false, 3, 1),
    rotorMap: finishTex(cR, anisotropy, true, 1, 1),
    rotorBump: finishTex(bR, anisotropy, false, 1, 1),
  };
}
