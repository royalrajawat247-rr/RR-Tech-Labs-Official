import * as THREE from 'three';

/** Deterministic pseudo-random helper so procedural textures look rich and consistent. */
function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D | null] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.max(1, anisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function createBrushedMetalMaps(
  anisotropy: number,
  baseHex = '#8d96a3',
  repeatX = 2,
  repeatY = 2
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const [cRough, ctxR] = makeCanvas(512, 512);
  const rand = seededRandom(42);
  const base = new THREE.Color(baseHex);
  const br = Math.round(base.r * 255);
  const bg = Math.round(base.g * 255);
  const bb = Math.round(base.b * 255);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = `rgb(${br},${bg},${bb})`;
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, 512, 512);
    ctxR.fillStyle = '#484848';
    ctxR.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y++) {
      const wave = (rand() - 0.5) * 26 + Math.sin(y * 0.25) * 7;
      const cr = Math.max(0, Math.min(255, Math.round(br + wave)));
      const cg = Math.max(0, Math.min(255, Math.round(bg + wave)));
      const cb = Math.max(0, Math.min(255, Math.round(bb + wave)));
      ctxC.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctxC.fillRect(0, y, 512, 1);

      const bv = Math.max(0, Math.min(255, Math.round(128 + wave * 2.1)));
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(0, y, 512, 1);

      const rv = Math.max(30, Math.min(180, Math.round(68 - wave * 1.1)));
      ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
      ctxR.fillRect(0, y, 512, 1);
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, repeatX, repeatY),
    bumpMap: finalizeTexture(cBump, anisotropy, false, repeatX, repeatY),
    roughnessMap: finalizeTexture(cRough, anisotropy, false, repeatX, repeatY),
  };
}

export function createConcreteMaps(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const [cRough, ctxR] = makeCanvas(512, 512);
  const rand = seededRandom(101);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = '#c8cdd4';
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, 512, 512);
    ctxR.fillStyle = '#d4d4d4';
    ctxR.fillRect(0, 0, 512, 512);

    // Subtle soft trowel clouds
    for (let i = 0; i < 65; i++) {
      const x = rand() * 512;
      const y = rand() * 512;
      const r = 35 + rand() * 90;
      const shade = Math.round(188 + rand() * 26);
      const grad = ctxC.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, `rgba(${shade},${shade + 2},${shade + 5},0.16)`);
      grad.addColorStop(1, 'rgba(200,205,212,0)');
      ctxC.fillStyle = grad;
      ctxC.fillRect(x - r, y - r, r * 2, r * 2);

      const rg = Math.round(190 + rand() * 45);
      const rGrad = ctxR.createRadialGradient(x, y, 0, x, y, r);
      rGrad.addColorStop(0, `rgba(${rg},${rg},${rg},0.22)`);
      rGrad.addColorStop(1, 'rgba(212,212,212,0)');
      ctxR.fillStyle = rGrad;
      ctxR.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // Fine mineral speckle
    for (let i = 0; i < 4200; i++) {
      const x = Math.floor(rand() * 512);
      const y = Math.floor(rand() * 512);
      const v = Math.round(165 + rand() * 58);
      ctxC.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
      ctxC.fillRect(x, y, 2, 2);

      const bv = Math.round(105 + rand() * 50);
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(x, y, 2, 2);
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 3, 3),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 3, 3),
    roughnessMap: finalizeTexture(cRough, anisotropy, false, 3, 3),
  };
}

export function createSlateTileMaps(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const [cRough, ctxR] = makeCanvas(512, 512);
  const rand = seededRandom(202);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = '#141820';
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#828282';
    ctxB.fillRect(0, 0, 512, 512);
    ctxR.fillStyle = '#525252';
    ctxR.fillRect(0, 0, 512, 512);

    const tileW = 256;
    const tileH = 128;
    for (let row = 0; row < 4; row++) {
      const offset = row % 2 === 0 ? 0 : 128;
      for (let col = -1; col < 3; col++) {
        const x = col * tileW + offset;
        const y = row * tileH;
        const shade = Math.round(20 + rand() * 16);
        ctxC.fillStyle = `rgb(${shade},${shade + 3},${shade + 8})`;
        ctxC.fillRect(x + 3, y + 3, tileW - 6, tileH - 6);

        // Brushed mineral streaks per tile
        for (let s = 0; s < 32; s++) {
          const sy = y + 4 + rand() * (tileH - 8);
          const sv = Math.round(shade + (rand() - 0.5) * 14);
          ctxC.fillStyle = `rgba(${sv},${sv + 4},${sv + 10},0.45)`;
          ctxC.fillRect(x + 4, sy, tileW - 8, 2);
        }

        // Subtle wet specular sheen patches in roughness map (darker = glossier)
        const wetGrad = ctxR.createRadialGradient(
          x + rand() * tileW,
          y + rand() * tileH,
          8,
          x + tileW * 0.5,
          y + tileH * 0.5,
          120
        );
        const wetVal = Math.round(28 + rand() * 55);
        wetGrad.addColorStop(0, `rgb(${wetVal},${wetVal},${wetVal})`);
        wetGrad.addColorStop(1, 'rgb(112,112,112)');
        ctxR.fillStyle = wetGrad;
        ctxR.fillRect(x + 3, y + 3, tileW - 6, tileH - 6);

        // Recessed grout line
        ctxB.strokeStyle = '#222222';
        ctxB.lineWidth = 4;
        ctxB.strokeRect(x + 1, y + 1, tileW - 2, tileH - 2);
        ctxR.strokeStyle = '#e5e5e5';
        ctxR.lineWidth = 4;
        ctxR.strokeRect(x + 1, y + 1, tileW - 2, tileH - 2);
      }
    }
  }

  return {
    map: finalizeTexture(cColor, anisotropy, true, 3, 3),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 3, 3),
    roughnessMap: finalizeTexture(cRough, anisotropy, false, 3, 3),
  };
}

export function createWalnutWoodMaps(anisotropy: number, repeatX = 2.5, repeatY = 2.5): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const [cRough, ctxR] = makeCanvas(512, 512);
  const rand = seededRandom(303);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = '#5c3c24';
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, 512, 512);
    ctxR.fillStyle = '#909090';
    ctxR.fillRect(0, 0, 512, 512);

    const planks = 6;
    const ph = 512 / planks;
    for (let p = 0; p < planks; p++) {
      const y0 = Math.round(p * ph);
      const toneShift = (rand() - 0.5) * 28;
      const baseR = Math.round(92 + toneShift);
      const baseG = Math.round(58 + toneShift * 0.65);
      const baseB = Math.round(36 + toneShift * 0.45);
      ctxC.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
      ctxC.fillRect(0, y0, 512, ph);

      for (let g = 0; g < 90; g++) {
        const gy = y0 + (g / 90) * ph;
        const dark = Math.sin(gy * 0.35 + p * 1.7) * 18 + (rand() - 0.5) * 14;
        ctxC.fillStyle = `rgba(${Math.max(20, Math.round(baseR + dark))},${Math.max(12, Math.round(baseG + dark * 0.7))},${Math.max(8, Math.round(baseB + dark * 0.5))},0.75)`;
        ctxC.fillRect(0, gy, 512, 1.8);

        const bv = Math.max(40, Math.min(220, Math.round(128 + dark * 1.4)));
        ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
        ctxB.fillRect(0, gy, 512, 1.5);

        const rv = Math.max(70, Math.min(185, Math.round(120 - dark * 0.9)));
        ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
        ctxR.fillRect(0, gy, 512, 1.8);
      }

      // Plank seams
      ctxC.fillStyle = '#24140a';
      ctxC.fillRect(0, y0, 512, 2.5);
      ctxB.fillStyle = '#181818';
      ctxB.fillRect(0, y0, 512, 3);
      ctxR.fillStyle = '#dadada';
      ctxR.fillRect(0, y0, 512, 3);
    }
  }

  return {
    map: finalizeTexture(cColor, anisotropy, true, repeatX, repeatY),
    bumpMap: finalizeTexture(cBump, anisotropy, false, repeatX, repeatY),
    roughnessMap: finalizeTexture(cRough, anisotropy, false, repeatX, repeatY),
  };
}

export function createTravertineMaps(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const rand = seededRandom(404);

  if (ctxC && ctxB) {
    ctxC.fillStyle = '#cbb89d';
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y += 2) {
      const wave = Math.sin(y * 0.08) * 12 + (rand() - 0.5) * 16;
      const r = Math.round(200 + wave);
      const g = Math.round(180 + wave * 0.85);
      const b = Math.round(150 + wave * 0.72);
      ctxC.fillStyle = `rgb(${r},${g},${b})`;
      ctxC.fillRect(0, y, 512, 2);

      const bv = Math.round(128 + wave * 1.6);
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(0, y, 512, 2);
    }

    // Subtle stone pores
    for (let i = 0; i < 360; i++) {
      const x = rand() * 512;
      const y = rand() * 512;
      const w = 6 + rand() * 24;
      ctxC.fillStyle = 'rgba(130,108,82,0.22)';
      ctxC.fillRect(x, y, w, 2);
      ctxB.fillStyle = 'rgba(70,70,70,0.45)';
      ctxB.fillRect(x, y, w, 2);
    }

    // Architectural stone block lines
    ctxC.strokeStyle = 'rgba(110,88,66,0.35)';
    ctxC.lineWidth = 2;
    for (let y = 0; y <= 512; y += 128) {
      ctxC.beginPath();
      ctxC.moveTo(0, y);
      ctxC.lineTo(512, y);
      ctxC.stroke();
    }
    for (let x = 0; x <= 512; x += 256) {
      ctxC.beginPath();
      ctxC.moveTo(x, 0);
      ctxC.lineTo(x, 512);
      ctxC.stroke();
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 2, 1),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 2, 1),
  };
}

export function createAnodizedGridMaps(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const [cRough, ctxR] = makeCanvas(512, 512);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = '#192a44';
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#888888';
    ctxB.fillRect(0, 0, 512, 512);
    ctxR.fillStyle = '#606060';
    ctxR.fillRect(0, 0, 512, 512);

    // Sub-grid etched lines
    ctxC.strokeStyle = 'rgba(96,165,250,0.22)';
    ctxC.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctxC.beginPath();
      ctxC.moveTo(i, 0);
      ctxC.lineTo(i, 512);
      ctxC.moveTo(0, i);
      ctxC.lineTo(512, i);
      ctxC.stroke();
    }

    // Major anodized aluminum panel seams
    ctxC.strokeStyle = '#38bdf8';
    ctxC.lineWidth = 2;
    ctxB.strokeStyle = '#252525';
    ctxB.lineWidth = 4;
    ctxR.strokeStyle = '#c8c8c8';
    ctxR.lineWidth = 4;
    for (let i = 0; i <= 512; i += 128) {
      ctxC.globalAlpha = 0.35;
      ctxC.beginPath();
      ctxC.moveTo(i, 0);
      ctxC.lineTo(i, 512);
      ctxC.moveTo(0, i);
      ctxC.lineTo(512, i);
      ctxC.stroke();
      ctxC.globalAlpha = 1;

      ctxB.beginPath();
      ctxB.moveTo(i, 0);
      ctxB.lineTo(i, 512);
      ctxB.moveTo(0, i);
      ctxB.lineTo(512, i);
      ctxB.stroke();

      ctxR.beginPath();
      ctxR.moveTo(i, 0);
      ctxR.lineTo(i, 512);
      ctxR.moveTo(0, i);
      ctxR.lineTo(512, i);
      ctxR.stroke();
    }

    // Corner precision ticks
    ctxC.fillStyle = 'rgba(147,197,253,0.45)';
    for (let y = 0; y < 512; y += 128) {
      for (let x = 0; x < 512; x += 128) {
        ctxC.fillRect(x + 8, y + 8, 6, 2);
        ctxC.fillRect(x + 8, y + 8, 2, 6);
      }
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 3, 3),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 3, 3),
    roughnessMap: finalizeTexture(cRough, anisotropy, false, 3, 3),
  };
}

export function createSmartphoneScreenTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 1024);
  if (ctx) {
    // Deep flagship OLED wallpaper
    const bg = ctx.createLinearGradient(0, 0, 512, 1024);
    bg.addColorStop(0, '#071127');
    bg.addColorStop(0.45, '#172554');
    bg.addColorStop(0.75, '#4c1d95');
    bg.addColorStop(1, '#0f172a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 1024);

    // Sculpted glowing glass orb wallpaper highlight
    const orb = ctx.createRadialGradient(256, 460, 12, 256, 460, 260);
    orb.addColorStop(0, 'rgba(103,232,249,0.85)');
    orb.addColorStop(0.4, 'rgba(167,139,250,0.45)');
    orb.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 140, 512, 640);

    // Dynamic island pill
    ctx.fillStyle = '#02040a';
    ctx.beginPath();
    ctx.roundRect(184, 28, 144, 38, 19);
    ctx.fill();
    ctx.fillStyle = '#0e7490';
    ctx.beginPath();
    ctx.arc(294, 47, 7, 0, Math.PI * 2);
    ctx.fill();

    // Status icons
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('9:41', 42, 55);
    ctx.fillRect(422, 39, 40, 18);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(425, 42, 30, 12);

    // Lock screen large clock
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '600 22px sans-serif';
    ctx.fillStyle = 'rgba(226,232,240,0.9)';
    ctx.fillText('RR TECH LABS • PRO OS', 256, 138);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 116px sans-serif';
    ctx.fillText('09:41', 256, 258);

    // Frosted widget cards
    ctx.textAlign = 'left';
    const widgets = [
      { x: 36, y: 650, w: 210, h: 112, title: '3D ENGINE', val: '60 FPS', accent: '#38bdf8' },
      { x: 266, y: 650, w: 210, h: 112, title: 'PRIVACY', val: 'OFFLINE', accent: '#34d399' },
    ];
    for (const wd of widgets) {
      ctx.fillStyle = 'rgba(15,23,42,0.58)';
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(wd.x, wd.y, wd.w, wd.h, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = wd.accent;
      ctx.font = 'bold 18px monospace';
      ctx.fillText(wd.title, wd.x + 20, wd.y + 42);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(wd.val, wd.x + 20, wd.y + 84);
    }

    // App dock icons
    ctx.fillStyle = 'rgba(15,23,42,0.62)';
    ctx.beginPath();
    ctx.roundRect(36, 864, 440, 108, 32);
    ctx.fill();
    const dockColors = ['#38bdf8', '#a78bfa', '#34d399', '#fb923c'];
    dockColors.forEach((col, i) => {
      const ix = 70 + i * 102;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(ix, 888, 64, 64, 16);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.roundRect(ix + 12, 900, 40, 16, 6);
      ctx.fill();
    });

    // Home indicator bar
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.roundRect(176, 996, 160, 7, 4);
    ctx.fill();
  }
  return finalizeTexture(canvas, anisotropy, true, 1, 1);
}

export function createWatchDialTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  if (ctx) {
    const cx = 256;
    const cy = 256;
    // Sunray metallic slate-blue dial
    const rad = ctx.createRadialGradient(cx - 40, cy - 40, 18, cx, cy, 250);
    rad.addColorStop(0, '#2a3a58');
    rad.addColorStop(0.55, '#111827');
    rad.addColorStop(1, '#05080f');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle radial sunray lines
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 250, cy + Math.sin(a) * 250);
      ctx.stroke();
    }

    // Outer tachymeter/minute track
    ctx.strokeStyle = 'rgba(251,191,36,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 232, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const r0 = isHour ? 194 : 216;
      const r1 = 228;
      ctx.strokeStyle = isHour ? '#fde68a' : 'rgba(226,232,240,0.65)';
      ctx.lineWidth = isHour ? 6 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // 3 Chronograph subdials
    const subs = [
      { x: 168, y: 256, label: '60' },
      { x: 344, y: 256, label: '24' },
      { x: 256, y: 346, label: '12' },
    ];
    for (const sb of subs) {
      ctx.fillStyle = '#090d16';
      ctx.strokeStyle = 'rgba(251,191,36,0.55)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(sb.x, sb.y, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let t = 0; t < 12; t++) {
        const a = (t / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.strokeStyle = 'rgba(248,250,252,0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sb.x + Math.cos(a) * 32, sb.y + Math.sin(a) * 32);
        ctx.lineTo(sb.x + Math.cos(a) * 40, sb.y + Math.sin(a) * 40);
        ctx.stroke();
      }
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(sb.label, sb.x, sb.y + 18);
    }

    // Brand mark
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 26px serif';
    ctx.fillText('RR CHRONOS', cx, 162);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 13px monospace';
    ctx.fillText('AUTOMATIC • 100M', cx, 184);
  }
  return finalizeTexture(canvas, anisotropy, true, 1, 1);
}

export function createKnitFabricMaps(anisotropy: number, baseHex = '#d9466a'): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(256, 256);
  const [cBump, ctxB] = makeCanvas(256, 256);
  const col = new THREE.Color(baseHex);
  const br = Math.round(col.r * 255);
  const bg = Math.round(col.g * 255);
  const bb = Math.round(col.b * 255);

  if (ctxC && ctxB) {
    ctxC.fillStyle = `rgb(${br},${bg},${bb})`;
    ctxC.fillRect(0, 0, 256, 256);
    ctxB.fillStyle = '#646464';
    ctxB.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 8) {
      for (let x = 0; x < 256; x += 8) {
        const shift = (y / 8) % 2 === 0 ? 0 : 4;
        ctxC.fillStyle = `rgba(255,255,255,0.16)`;
        ctxC.beginPath();
        ctxC.ellipse(x + shift, y, 3, 1.8, 0.5, 0, Math.PI * 2);
        ctxC.fill();

        ctxC.fillStyle = 'rgba(0,0,0,0.22)';
        ctxC.beginPath();
        ctxC.ellipse(x + shift, y + 4, 3, 1.6, -0.5, 0, Math.PI * 2);
        ctxC.fill();

        ctxB.fillStyle = '#e0e0e0';
        ctxB.beginPath();
        ctxB.ellipse(x + shift, y, 3, 1.8, 0.5, 0, Math.PI * 2);
        ctxB.fill();
      }
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 3, 3),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 3, 3),
  };
}

export function createVelvetMaps(anisotropy: number, baseHex = '#18142c'): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(256, 256);
  const [cBump, ctxB] = makeCanvas(256, 256);
  const rand = seededRandom(505);
  const col = new THREE.Color(baseHex);
  const br = Math.round(col.r * 255);
  const bg = Math.round(col.g * 255);
  const bb = Math.round(col.b * 255);

  if (ctxC && ctxB) {
    ctxC.fillStyle = `rgb(${br},${bg},${bb})`;
    ctxC.fillRect(0, 0, 256, 256);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6500; i++) {
      const x = Math.floor(rand() * 256);
      const y = Math.floor(rand() * 256);
      const d = Math.round((rand() - 0.5) * 26);
      ctxC.fillStyle = `rgb(${Math.max(0, br + d)},${Math.max(0, bg + d)},${Math.max(0, bb + d)})`;
      ctxC.fillRect(x, y, 2, 2);
      const bv = Math.round(90 + rand() * 80);
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(x, y, 1, 1);
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 2, 2),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 2, 2),
  };
}

export function createPerfumeLabelTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  if (ctx) {
    ctx.fillStyle = '#f5f0e6';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#c59d5f';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 464, 464);
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 428, 428);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1f1b18';
    ctx.font = '700 68px serif';
    ctx.fillText('RR NO. 01', 256, 198);

    ctx.fillStyle = '#b4873e';
    ctx.font = '600 28px sans-serif';
    ctx.fillText('ATELIER AMBER', 256, 260);

    ctx.strokeStyle = '#c59d5f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(130, 300);
    ctx.lineTo(382, 300);
    ctx.stroke();

    ctx.fillStyle = '#474038';
    ctx.font = '500 22px monospace';
    ctx.fillText('EAU DE PARFUM • 100ML', 256, 355);
    ctx.fillText('RR TECH LABS STUDIO', 256, 400);
  }
  return finalizeTexture(canvas, anisotropy, true, 1, 1);
}

export function createGiftBoxTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  if (ctx) {
    ctx.fillStyle = '#15151a';
    ctx.fillRect(0, 0, 512, 512);
    // Foil stamped gold border
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 440, 440);
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, 408, 408);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e6c567';
    ctx.font = '700 72px serif';
    ctx.fillText('RR', 256, 210);
    ctx.font = '600 26px sans-serif';
    ctx.fillText('SIGNATURE EDITION', 256, 270);
    ctx.fillStyle = '#b89738';
    ctx.font = '500 20px monospace';
    ctx.fillText('ATELIER COLLECTION', 256, 340);
  }
  return finalizeTexture(canvas, anisotropy, true, 1, 1);
}

export function createNfcCardTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 600);
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1024, 600);
    grad.addColorStop(0, '#1e2430');
    grad.addColorStop(0.5, '#2b3342');
    grad.addColorStop(1, '#141922');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 600);

    // Subtle diagonal machined sheen bands
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 600; y += 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Engraved double border
    ctx.strokeStyle = 'rgba(226,232,240,0.42)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(26, 26, 972, 548, 30);
    ctx.stroke();

    // NFC wave icon (right top)
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(890, 118, 22 + i * 18, -0.75, 0.75);
      ctx.stroke();
    }
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('NFC • TAP', 845, 198);

    // Engraved Main Brand Heading
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 84px sans-serif';
    ctx.fillText('RR Tech Labs', 72, 340);

    ctx.fillStyle = '#e6c567';
    ctx.font = '600 28px monospace';
    ctx.fillText('CUSTOM WEB • APPS • 3D STUDIO', 74, 392);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 24px monospace';
    ctx.fillText('royalrajawat247@gmail.com', 74, 514);
    ctx.textAlign = 'right';
    ctx.fillText('INDIA • GLOBAL OPS', 946, 514);
  }
  return finalizeTexture(canvas, anisotropy, true, 1, 1);
}

export function createBrakeRotorTexture(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 512);
  const [cBump, ctxB] = makeCanvas(512, 512);
  const cx = 256;
  const cy = 256;

  if (ctxC && ctxB) {
    ctxC.fillStyle = '#9ca3af';
    ctxC.fillRect(0, 0, 512, 512);
    ctxB.fillStyle = '#909090';
    ctxB.fillRect(0, 0, 512, 512);

    // Radial machined grooves
    for (let r = 82; r < 246; r += 2) {
      const shade = 148 + Math.round(Math.sin(r * 0.7) * 20);
      ctxC.strokeStyle = `rgb(${shade},${shade + 2},${shade + 6})`;
      ctxC.lineWidth = 1.6;
      ctxC.beginPath();
      ctxC.arc(cx, cy, r, 0, Math.PI * 2);
      ctxC.stroke();
    }

    // Cross-drilled ventilation holes
    for (let arm = 0; arm < 10; arm++) {
      const baseA = (arm / 10) * Math.PI * 2;
      for (let h = 0; h < 4; h++) {
        const a = baseA + h * 0.085;
        const r = 118 + h * 34;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        ctxC.fillStyle = '#0c0f15';
        ctxC.beginPath();
        ctxC.arc(x, y, 7.5, 0, Math.PI * 2);
        ctxC.fill();
        ctxB.fillStyle = '#080808';
        ctxB.beginPath();
        ctxB.arc(x, y, 8.5, 0, Math.PI * 2);
        ctxB.fill();
      }
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 1, 1),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 1, 1),
  };
}

export function createTireTreadMaps(anisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const [cColor, ctxC] = makeCanvas(512, 256);
  const [cBump, ctxB] = makeCanvas(512, 256);
  if (ctxC && ctxB) {
    ctxC.fillStyle = '#18191e';
    ctxC.fillRect(0, 0, 512, 256);
    ctxB.fillStyle = '#c8c8c8';
    ctxB.fillRect(0, 0, 512, 256);

    // Circumferential rain grooves
    const grooves = [48, 108, 148, 208];
    for (const gy of grooves) {
      ctxC.fillStyle = '#09090c';
      ctxC.fillRect(0, gy, 512, 12);
      ctxB.fillStyle = '#181818';
      ctxB.fillRect(0, gy, 512, 12);
    }

    // Angled shoulder blocks
    ctxC.strokeStyle = '#09090c';
    ctxC.lineWidth = 7;
    ctxB.strokeStyle = '#181818';
    ctxB.lineWidth = 7;
    for (let x = -32; x < 544; x += 32) {
      ctxC.beginPath();
      ctxC.moveTo(x, 0);
      ctxC.lineTo(x + 22, 118);
      ctxC.moveTo(x + 22, 138);
      ctxC.lineTo(x, 256);
      ctxC.stroke();

      ctxB.beginPath();
      ctxB.moveTo(x, 0);
      ctxB.lineTo(x + 22, 118);
      ctxB.moveTo(x + 22, 138);
      ctxB.lineTo(x, 256);
      ctxB.stroke();
    }
  }
  return {
    map: finalizeTexture(cColor, anisotropy, true, 3, 1),
    bumpMap: finalizeTexture(cBump, anisotropy, false, 3, 1),
  };
}

export function createEspressoCremaTexture(anisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  if (ctx) {
    const cx = 256;
    const cy = 256;
    const rad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 256);
    rad.addColorStop(0, '#4a2611');
    rad.addColorStop(0.55, '#6e3819');
    rad.addColorStop(0.84, '#a66837');
    rad.addColorStop(1, '#c88c56');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle rosette latte-art foam heart
    ctx.fillStyle = 'rgba(248,236,216,0.78)';
    for (let i = 0; i < 6; i++) {
      const y = 175 + i * 30;
      const w = 85 - Math.abs(i - 2) * 14;
      ctx.beginPath();
      ctx.ellipse(cx - w * 0.45, y, w * 0.55, 16, -0.35, 0, Math.PI * 2);
      ctx.ellipse(cx + w * 0.45, y, w * 0.55, 16, 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,248,236,0.85)';
    ctx.beginPath();
    ctx.ellipse(cx, 150, 42, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(canvas, anisotropy, true, 1, 1);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0,0,0,0.82)');
    grad.addColorStop(0.42, 'rgba(0,0,0,0.45)');
    grad.addColorStop(0.75, 'rgba(0,0,0,0.14)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
