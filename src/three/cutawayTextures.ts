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

export interface CutawayPbrTriplet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/** 1024×1024 warm-grey architectural poured-concrete floor matching sunlit gallery concrete. */
export function createPouredConcreteCutaway1024(anisotropy: number, rx = 5, ry = 5): CutawayPbrTriplet {
  const S = 1024;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cBmp, ctxB] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const rand = seeded(17);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = '#9b958d';
    ctxC.fillRect(0, 0, S, S);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#d6d6d6';
    ctxR.fillRect(0, 0, S, S);

    // Architectural concrete trowel clouds & subtle tonal variation
    for (let i = 0; i < 84; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 80 + rand() * 230;
      const bright = rand() > 0.48;
      const base = bright ? 176 : 128;
      const g = ctxC.createRadialGradient(x, y, 8, x, y, r);
      g.addColorStop(0, `rgba(${base},${base - 5},${base - 11},0.22)`);
      g.addColorStop(1, `rgba(${base},${base - 5},${base - 11},0)`);
      ctxC.fillStyle = g;
      ctxC.fillRect(0, 0, S, S);

      const bv = bright ? 165 : 94;
      const gb = ctxB.createRadialGradient(x, y, 8, x, y, r);
      gb.addColorStop(0, `rgba(${bv},${bv},${bv},0.24)`);
      gb.addColorStop(1, `rgba(${bv},${bv},${bv},0)`);
      ctxB.fillStyle = gb;
      ctxB.fillRect(0, 0, S, S);

      const rv = 175 + Math.round(rand() * 58);
      const gr = ctxR.createRadialGradient(x, y, 10, x, y, r);
      gr.addColorStop(0, `rgba(${rv},${rv},${rv},0.22)`);
      gr.addColorStop(1, `rgba(${rv},${rv},${rv},0)`);
      ctxR.fillStyle = gr;
      ctxR.fillRect(0, 0, S, S);
    }

    // Fine concrete aggregate & hairline micro-pitting
    for (let i = 0; i < 7200; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const s = 1 + rand() * 2.1;
      const dark = rand() > 0.42;
      ctxC.fillStyle = dark ? 'rgba(68,62,56,0.22)' : 'rgba(218,212,202,0.16)';
      ctxC.fillRect(x, y, s, s);
      ctxB.fillStyle = dark ? 'rgba(54,54,54,0.24)' : 'rgba(196,196,196,0.2)';
      ctxB.fillRect(x, y, s, s);
    }
  }

  return {
    map: finishTex(cCol, anisotropy, true, rx, ry),
    bumpMap: finishTex(cBmp, anisotropy, false, rx, ry),
    roughnessMap: finishTex(cRgh, anisotropy, false, rx, ry),
  };
}

/** 1024×1024 warm speckled terrazzo / cream porcelain showroom tiles with fine hairline grout. */
export function createShowroomTerrazzoTile1024(anisotropy: number, rx = 3, ry = 3): CutawayPbrTriplet {
  const S = 1024;
  const cells = 2;
  const step = S / cells;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cBmp, ctxB] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const rand = seeded(31);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = '#a39d93';
    ctxC.fillRect(0, 0, S, S);
    ctxB.fillStyle = '#848484';
    ctxB.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#8a8a8a';
    ctxR.fillRect(0, 0, S, S);

    for (let gy = 0; gy < cells; gy++) {
      for (let gx = 0; gx < cells; gx++) {
        const x = gx * step;
        const y = gy * step;
        const tint = Math.round((rand() - 0.5) * 10);
        ctxC.fillStyle = `rgb(${216 + tint},${210 + tint},${200 + tint})`;
        ctxC.fillRect(x + 3, y + 3, step - 6, step - 6);

        ctxB.fillStyle = '#dcdcdc';
        ctxB.fillRect(x + 3, y + 3, step - 6, step - 6);
        const rv = 94 + Math.round((rand() - 0.5) * 16);
        ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
        ctxR.fillRect(x + 3, y + 3, step - 6, step - 6);
      }
    }

    // Subtle fine terrazzo stone flecks
    for (let i = 0; i < 3600; i++) {
      const fx = rand() * S;
      const fy = rand() * S;
      const fs = 1.5 + rand() * 3.0;
      const shade = rand() > 0.55 ? 'rgba(135,126,115,0.22)' : 'rgba(244,240,234,0.24)';
      ctxC.fillStyle = shade;
      ctxC.fillRect(fx, fy, fs, fs);
    }

    // Fine hairline tile seams
    ctxC.fillStyle = '#999286';
    ctxB.fillStyle = '#404040';
    ctxR.fillStyle = '#e0e0e0';
    for (let i = 0; i <= cells; i++) {
      const p = i * step;
      ctxC.fillRect(0, p - 2, S, 4);
      ctxC.fillRect(p - 2, 0, 4, S);
      ctxB.fillRect(0, p - 2, S, 4);
      ctxB.fillRect(p - 2, 0, 4, S);
      ctxR.fillRect(0, p - 2, S, 4);
      ctxR.fillRect(p - 2, 0, 4, S);
    }
  }

  return {
    map: finishTex(cCol, anisotropy, true, rx, ry),
    bumpMap: finishTex(cBmp, anisotropy, false, rx, ry),
    roughnessMap: finishTex(cRgh, anisotropy, false, rx, ry),
  };
}

/** 1024×1024 warm Scandinavian light oak wood grain PBR maps for display shelves & tables. */
export function createLightOakCutaway1024(anisotropy: number, rx = 1, ry = 1): CutawayPbrTriplet {
  const S = 1024;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cBmp, ctxB] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const rand = seeded(43);

  if (ctxC && ctxB && ctxR) {
    const baseGrad = ctxC.createLinearGradient(0, 0, S, 0);
    baseGrad.addColorStop(0, '#c8a378');
    baseGrad.addColorStop(0.5, '#d7b58b');
    baseGrad.addColorStop(1, '#c29e74');
    ctxC.fillStyle = baseGrad;
    ctxC.fillRect(0, 0, S, S);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#a0a0a0';
    ctxR.fillRect(0, 0, S, S);

    for (let x = 0; x < S; x += 2) {
      const wave = Math.sin(x * 0.04) * 0.5 + Math.cos(x * 0.13) * 0.5;
      const n = (rand() - 0.5) * 18 + wave * 12;
      const cr = Math.max(0, Math.min(255, Math.round(198 + n)));
      const cg = Math.max(0, Math.min(255, Math.round(163 + n * 0.85)));
      const cb = Math.max(0, Math.min(255, Math.round(120 + n * 0.72)));
      ctxC.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctxC.fillRect(x, 0, 2, S);

      const bv = Math.max(40, Math.min(215, Math.round(128 + n * 2.1)));
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(x, 0, 2, S);

      const rv = Math.max(95, Math.min(210, Math.round(145 - n * 1.4)));
      ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
      ctxR.fillRect(x, 0, 2, S);
    }

    ctxC.strokeStyle = 'rgba(130,96,62,0.2)';
    ctxB.strokeStyle = 'rgba(80,80,80,0.32)';
    for (let i = 0; i < 16; i++) {
      const cx = rand() * S;
      const cy = rand() * S;
      ctxC.lineWidth = 1.5 + rand() * 2;
      ctxB.lineWidth = 2;
      for (let r = 18; r < 105; r += 16) {
        ctxC.beginPath();
        ctxC.ellipse(cx, cy, r * 0.34, r * 2.2, 0, 0, Math.PI * 2);
        ctxC.stroke();
        ctxB.beginPath();
        ctxB.ellipse(cx, cy, r * 0.34, r * 2.2, 0, 0, Math.PI * 2);
        ctxB.stroke();
      }
    }
  }

  return {
    map: finishTex(cCol, anisotropy, true, rx, ry),
    bumpMap: finishTex(cBmp, anisotropy, false, rx, ry),
    roughnessMap: finishTex(cRgh, anisotropy, false, rx, ry),
  };
}

/** 1024×1024 soft warm-taupe woven upholstery fabric PBR maps for lounge armchairs. */
export function createLoungeFabric1024(anisotropy: number, hex = '#b8aea2'): CutawayPbrTriplet {
  const S = 1024;
  const [cCol, ctxC] = makeCanvas(S, S);
  const [cBmp, ctxB] = makeCanvas(S, S);
  const [cRgh, ctxR] = makeCanvas(S, S);
  const col = new THREE.Color(hex);
  const br = Math.round(col.r * 255);
  const bg = Math.round(col.g * 255);
  const bb = Math.round(col.b * 255);

  if (ctxC && ctxB && ctxR) {
    ctxC.fillStyle = `rgb(${br},${bg},${bb})`;
    ctxC.fillRect(0, 0, S, S);
    ctxB.fillStyle = '#7e7e7e';
    ctxB.fillRect(0, 0, S, S);
    ctxR.fillStyle = '#dcdcdc';
    ctxR.fillRect(0, 0, S, S);

    for (let i = 0; i < S; i += 8) {
      const dark = i % 16 === 0;
      ctxC.fillStyle = dark ? 'rgba(0,0,0,0.055)' : 'rgba(255,255,255,0.05)';
      ctxC.fillRect(0, i, S, 4);
      ctxC.fillRect(i, 0, 4, S);
      ctxB.fillStyle = dark ? '#5a5a5a' : '#b2b2b2';
      ctxB.fillRect(0, i, S, 4);
      ctxB.fillStyle = dark ? '#b2b2b2' : '#5a5a5a';
      ctxB.fillRect(i, 0, 4, S);
    }
  }

  return {
    map: finishTex(cCol, anisotropy, true, 3, 3),
    bumpMap: finishTex(cBmp, anisotropy, false, 3, 3),
    roughnessMap: finishTex(cRgh, anisotropy, false, 3, 3),
  };
}

/** 512×320 crisp electronics showroom display UI texture for phones, laptops, POS & wall TVs. */
export function createShowroomScreenTex512(
  anisotropy: number,
  variant: 'phone' | 'laptop' | 'pos' | 'wall-tv'
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 320);
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    if (variant === 'pos') {
      grad.addColorStop(0, '#09111e');
      grad.addColorStop(1, '#10253a');
    } else if (variant === 'wall-tv') {
      grad.addColorStop(0, '#070b14');
      grad.addColorStop(1, '#162032');
    } else if (variant === 'laptop') {
      grad.addColorStop(0, '#0d192b');
      grad.addColorStop(0.55, '#1d4ed8');
      grad.addColorStop(1, '#0284c7');
    } else {
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.5, '#0369a1');
      grad.addColorStop(1, '#1e1b4b');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    // Subtle crisp glass reflection & minimalist geometric UI blocks
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(240, 0);
    ctx.lineTo(90, 320);
    ctx.lineTo(0, 320);
    ctx.closePath();
    ctx.fill();

    if (variant === 'pos') {
      ctx.fillStyle = '#0f293d';
      ctx.fillRect(18, 22, 290, 276);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(326, 22, 168, 170);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(326, 212, 168, 86);
    } else {
      ctx.fillStyle = 'rgba(56,189,248,0.28)';
      ctx.beginPath();
      ctx.arc(256, 152, 84, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(256, 152, 54, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  return finishTex(c, anisotropy, true, 1, 1);
}
