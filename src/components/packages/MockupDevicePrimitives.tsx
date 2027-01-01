import React, { useEffect, useRef, useState } from 'react';

export const PKG_MOCKUP_ASSETS = {
  walnutDesk: '/src/assets/images/pkg_walnut_desk_studio_1798817965738.jpg',
  showroom: '/src/assets/images/pkg_electronics_showroom_1798817967885.jpg',
  ganCharger: '/src/assets/images/pkg_prod_gan_charger_1798817967593.jpg',
  ancEarbuds: '/src/assets/images/pkg_prod_anc_earbuds_1798817969099.jpg',
  powerBankCable: '/src/assets/images/pkg_prod_powerbank_cable_1798817968462.jpg',
  clinicLobby: '/src/assets/images/pkg_clinic_academy_lobby_1798817969079.jpg',
  execLobby: '/src/assets/images/corp_executive_lobby_1797274639278.jpg',
  aiLab: '/src/assets/images/corp_ai_lab_1797274640836.jpg',
  founderDesk: '/src/assets/images/corp_founder_desk_1797274640746.jpg',
  glassVilla: '/src/assets/images/studio_glass_villa_1797274324764.jpg',
  towerHq: '/src/assets/images/corp_tower_hq_1797274639564.jpg',
} as const;

export const STAGE_W = 1920;
export const STAGE_H = 1080;

const CROP_CACHE = new Map<string, string>();
const UPSCALE_CACHE = new Map<string, string>();

/**
 * 2× supersampled bicubic offscreen <canvas> image upscaler.
 * Preserves the exact original photo while eliminating compression banding & soft micro-edges.
 */
function useBicubicImage(src: string, targetW = 1920, targetH = 1080): string {
  const key = `${src}|${targetW}x${targetH}`;
  const [resolved, setResolved] = useState<string>(() => UPSCALE_CACHE.get(key) ?? src);

  useEffect(() => {
    const cached = UPSCALE_CACHE.get(key);
    if (cached) {
      setResolved(cached);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled) return;
      try {
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        if (!iw || !ih) return;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Cover-fit source into target using high-quality bicubic smoothing
        const scale = Math.max(targetW / iw, targetH / ih);
        const sw = targetW / scale;
        const sh = targetH / scale;
        const sx = (iw - sw) / 2;
        const sy = (ih - sh) / 2;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

        canvas.toBlob(
          (blob) => {
            if (!blob || cancelled) return;
            const url = URL.createObjectURL(blob);
            UPSCALE_CACHE.set(key, url);
            setResolved(url);
          },
          'image/jpeg',
          0.95
        );
      } catch {
        // Fallback to native src cleanly if canvas export is unavailable
      }
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [key, src, targetW, targetH]);

  return resolved;
}

/**
 * Renders a pre-cropped, bicubic-smoothed PNG directly from an existing image
 * so distinct product cards need zero CSS `transform: scale(...)` rounding flicker.
 */
export function BicubicCroppedImg({
  src,
  alt,
  className = '',
  style,
  crop,
  outW = 1024,
  outH = 1024,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  crop?: { sx: number; sy: number; sw: number; sh: number };
  outW?: number;
  outH?: number;
}) {
  const key = crop
    ? `${src}|crop:${crop.sx},${crop.sy},${crop.sw},${crop.sh}|${outW}x${outH}`
    : `${src}|raw`;
  const [resolved, setResolved] = useState<string>(() => CROP_CACHE.get(key) ?? src);

  useEffect(() => {
    if (!crop) {
      setResolved(src);
      return;
    }
    const cached = CROP_CACHE.get(key);
    if (cached) {
      setResolved(cached);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled) return;
      try {
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        if (!iw || !ih) return;
        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(
          img,
          iw * crop.sx,
          ih * crop.sy,
          iw * crop.sw,
          ih * crop.sh,
          0,
          0,
          outW,
          outH
        );
        canvas.toBlob(
          (blob) => {
            if (!blob || cancelled) return;
            const url = URL.createObjectURL(blob);
            CROP_CACHE.set(key, url);
            setResolved(url);
          },
          'image/jpeg',
          0.95
        );
      } catch {
        // Fallback to native src
      }
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [key, src, crop, outW, outH]);

  return (
    <img
      src={resolved}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      style={{
        imageRendering: 'auto',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        ...style,
      }}
    />
  );
}

/** Shared anti-aliasing style helper for tilted CSS 3D device frames (zero zig-zag edges). */
export const ANTI_ALIAS_TILT_STYLE: React.CSSProperties = {
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  transformStyle: 'preserve-3d',
  outline: '1px solid transparent',
  WebkitFontSmoothing: 'antialiased',
  textRendering: 'geometricPrecision',
};

interface ScaledMockupStageProps {
  children: React.ReactNode;
}

/**
 * Renders its children at native Full HD 1920×1080 supersampled vector precision,
 * preserving the exact 1280×720 authored compositions via 1.5× crisp vector zoom,
 * then smoothly fitting any carousel card or Zoom modal with zero zig-zag aliasing.
 */
export function ScaledMockupStage({ children }: ScaledMockupStageProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.24);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      setScale(Math.min(rect.width / STAGE_W, rect.height / STAGE_H));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={outerRef}
      data-testid="mockup-hd-stage"
      data-render-res="1920x1080"
      className="relative w-full h-full overflow-hidden bg-[#060609] select-none"
      style={{
        imageRendering: 'auto',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'geometricPrecision',
      }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: `${STAGE_W}px`,
          height: `${STAGE_H}px`,
          transform: `scale(${scale})`,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <div
          style={{
            width: '1280px',
            height: '720px',
            zoom: 1.5,
            imageRendering: 'auto',
            WebkitFontSmoothing: 'antialiased',
            textRendering: 'geometricPrecision',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

interface StudioPhotoBackdropProps {
  photo?: string;
  blurPx?: number;
  dim?: number;
  accent?: 'blue' | 'emerald' | 'amber' | 'violet';
  children: React.ReactNode;
}

const ACCENT_LIGHT = {
  blue: 'radial-gradient(ellipse 65% 55% at 72% 18%, rgba(56,189,248,0.22), transparent 65%), radial-gradient(ellipse 50% 45% at 18% 12%, rgba(251,191,36,0.14), transparent 70%)',
  emerald: 'radial-gradient(ellipse 62% 52% at 24% 18%, rgba(52,211,153,0.19), transparent 65%), radial-gradient(ellipse 55% 48% at 80% 15%, rgba(56,189,248,0.16), transparent 68%)',
  amber: 'radial-gradient(ellipse 65% 55% at 20% 22%, rgba(251,191,36,0.20), transparent 62%), radial-gradient(ellipse 50% 45% at 84% 18%, rgba(56,189,248,0.14), transparent 68%)',
  violet: 'radial-gradient(ellipse 62% 55% at 76% 18%, rgba(167,139,250,0.20), transparent 66%), radial-gradient(ellipse 55% 48% at 18% 20%, rgba(56,189,248,0.16), transparent 68%)',
} as const;

export function StudioPhotoBackdrop({
  photo = PKG_MOCKUP_ASSETS.walnutDesk,
  blurPx = 0,
  dim = 0.28,
  accent = 'blue',
  children,
}: StudioPhotoBackdropProps) {
  const hdPhoto = useBicubicImage(photo, STAGE_W, STAGE_H);
  // Eliminate filter: blur(...) completely and replace with crisp depth darkening when requested
  const effectiveDim = blurPx > 0 ? Math.min(0.62, dim + 0.16) : dim;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#07070B]">
      <img
        src={hdPhoto}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          imageRendering: 'auto',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(4,5,10,${effectiveDim + 0.2}) 0%, rgba(6,7,12,${effectiveDim * 0.45}) 52%, rgba(0,0,0,${effectiveDim + 0.4}) 100%)`,
        }}
      />
      <div className="absolute inset-0" style={{ background: ACCENT_LIGHT[accent] }} />
      <div
        className="absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 180px rgba(0,0,0,0.6)',
        }}
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}

interface TitaniumPhoneFrameProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  screenBg?: string;
  lightChrome?: boolean;
  hideIsland?: boolean;
}

/**
 * Photorealistic brushed-titanium flagship smartphone frame with bevel glint,
 * smooth anti-aliased border edges, side buttons, dynamic island, and glass sheen.
 */
export function TitaniumPhoneFrame({
  children,
  className = '',
  style,
  screenBg = '#0A0D14',
  lightChrome = false,
  hideIsland = false,
}: TitaniumPhoneFrameProps) {
  return (
    <div
      className={`relative rounded-[46px] p-[9px] ${className}`}
      style={{
        background: lightChrome
          ? 'linear-gradient(145deg, #F1F5F9 0%, #94A3B8 28%, #E2E8F0 52%, #64748B 80%, #CBD5E1 100%)'
          : 'linear-gradient(145deg, #64748B 0%, #2B313C 24%, #4B5563 48%, #181C24 76%, #3F4756 100%)',
        boxShadow:
          '0 0 0 1px rgba(255,255,255,0.14), inset 0 1.5px 1px rgba(255,255,255,0.45), inset 0 -1.5px 2px rgba(0,0,0,0.65), 0 42px 90px -12px rgba(0,0,0,0.92), 0 14px 30px -8px rgba(0,0,0,0.8)',
        outline: '1px solid transparent',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'geometricPrecision',
        ...style,
      }}
    >
      {/* Side titanium buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-[110px] w-[3px] h-[34px] rounded-l-sm bg-gradient-to-b from-slate-300/70 via-slate-500/80 to-slate-700/80"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-[156px] w-[3px] h-[54px] rounded-l-sm bg-gradient-to-b from-slate-300/70 via-slate-500/80 to-slate-700/80"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-[140px] w-[3px] h-[72px] rounded-r-sm bg-gradient-to-b from-slate-300/70 via-slate-500/80 to-slate-700/80"
      />

      {/* Inner black glass bezel */}
      <div
        className="relative w-full h-full rounded-[38px] overflow-hidden border border-black/95"
        style={{
          background: screenBg,
          outline: '1px solid transparent',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {children}

        {/* Status bar + Dynamic Island */}
        {!hideIsland && (
          <div className="pointer-events-none absolute top-0 inset-x-0 z-30 h-[34px] px-7 flex items-center justify-between">
            <span
              className={`text-[12px] font-semibold tracking-tight tabular-nums ${
                lightChrome ? 'text-slate-900' : 'text-white'
              }`}
            >
              9:41
            </span>
            <div className="w-[92px] h-[22px] rounded-full bg-black border border-white/10 shadow-inner flex items-center justify-end pr-2.5">
              <span className="w-[8px] h-[8px] rounded-full bg-[#172033] ring-1 ring-sky-400/35" />
            </div>
            <div className={`flex items-center gap-1.5 ${lightChrome ? 'text-slate-900' : 'text-white'}`}>
              <span className="inline-flex items-end gap-[1.5px] h-[10px]">
                <span className="w-[2.5px] h-[4px] rounded-xs bg-current" />
                <span className="w-[2.5px] h-[6px] rounded-xs bg-current" />
                <span className="w-[2.5px] h-[8px] rounded-xs bg-current" />
                <span className="w-[2.5px] h-[10px] rounded-xs bg-current" />
              </span>
              <span className="w-[18px] h-[9px] rounded-[2.5px] border border-current/80 p-[1px] flex items-center">
                <span className="w-full h-full rounded-[1px] bg-emerald-400" />
              </span>
            </div>
          </div>
        )}

        {/* Crisp studio diagonal glass reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40"
          style={{
            background:
              'linear-gradient(122deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.025) 26%, transparent 32%, transparent 78%, rgba(255,255,255,0.04) 100%)',
          }}
        />
      </div>
    </div>
  );
}

/**
 * Deterministic crisp vector QR code matrix with finder patterns,
 * timing dots, and clean dark modules for print standee & scanning scenes.
 */
export function QrMatrixSvg({
  size = 180,
  fg = '#0B0F19',
  bg = '#FFFFFF',
  seed = 7,
}: {
  size?: number;
  fg?: string;
  bg?: string;
  seed?: number;
}) {
  const n = 21;
  const cells: React.ReactNode[] = [];

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (isFinder(r, c)) continue;
      if ((r === 7 && c < 8) || (c === 7 && r < 8)) continue;
      if ((r === 7 && c >= n - 8) || (c === n - 8 && r < 8)) continue;
      if ((r === n - 8 && c < 8) || (c === 7 && r >= n - 8)) continue;

      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) {
          cells.push(<rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill={fg} />);
        }
        continue;
      }

      const hash = Math.sin((r * 31 + c * 17 + seed * 97) * 1.13) * 43758.5453;
      const frac = hash - Math.floor(hash);
      if (frac > 0.44) {
        cells.push(<rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill={fg} />);
      }
    }
  }

  const drawFinder = (x: number, y: number) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} rx={0.6} fill={fg} />
      <rect x={x + 1} y={y + 1} width={5} height={5} rx={0.4} fill={bg} />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.3} fill={fg} />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1.5 -1.5 ${n + 3} ${n + 3}`}
      shapeRendering="crispEdges"
      className="block"
      aria-label="QR Code"
    >
      <rect x={-1.5} y={-1.5} width={n + 3} height={n + 3} fill={bg} />
      {drawFinder(0, 0)}
      {drawFinder(n - 7, 0)}
      {drawFinder(0, n - 7)}
      {cells}
    </svg>
  );
}
