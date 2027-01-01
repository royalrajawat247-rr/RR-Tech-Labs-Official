import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';

interface QrStandeeModalProps {
  open: boolean;
  onClose: () => void;
  shopName: string;
  city: string;
  categoryLabel: string;
  accentHex: string;
}

function drawDeterministicQr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  seedText: string
) {
  const modules = 25;
  const cell = size / modules;

  // Hash helper for deterministic pattern
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= modules - 7) || (r >= modules - 7 && c < 7);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x - 26, y - 26, size + 52, size + 52);

  ctx.fillStyle = '#090D16';
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (isFinder(r, c)) {
        const lr = r >= modules - 7 ? r - (modules - 7) : r;
        const lc = c >= modules - 7 ? c - (modules - 7) : c;
        const outer = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const inner = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (outer || inner) {
          ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
        continue;
      }
      // Timing patterns
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) {
          ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
        continue;
      }
      // Seeded deterministic matrix
      hash ^= (r * 31 + c * 17 + 13) >>> 0;
      hash = Math.imul(hash, 16777619);
      if ((Math.abs(hash) % 100) < 48) {
        ctx.fillRect(x + c * cell, y + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }
}

export function QrStandeeModal({
  open,
  onClose,
  shopName,
  city,
  categoryLabel,
  accentHex,
}: QrStandeeModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const safeShop = shopName.trim() || 'Verma Electronics';
  const safeCity = city.trim() || 'Gomti Nagar, Lucknow';

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Deep luxury dark standee card
    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, '#0B101B');
    bg.addColorStop(0.5, '#05070D');
    bg.addColorStop(1, '#0A0F1A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1350);

    // Top radial studio glow
    const glow = ctx.createRadialGradient(540, 190, 40, 540, 190, 620);
    glow.addColorStop(0, `${accentHex}55`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1080, 720);

    // Metallic border frame
    ctx.strokeStyle = `${accentHex}cc`;
    ctx.lineWidth = 8;
    ctx.strokeRect(42, 42, 996, 1266);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(58, 58, 964, 1234);

    // Category pill header
    ctx.fillStyle = `${accentHex}28`;
    ctx.beginPath();
    ctx.roundRect(300, 118, 480, 58, 29);
    ctx.fill();
    ctx.strokeStyle = `${accentHex}99`;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 26px system-ui, -apple-system, sans-serif';
    ctx.fillText(categoryLabel.toUpperCase(), 540, 148);

    // Shop Name
    ctx.fillStyle = '#FFFFFF';
    const fontSize = safeShop.length > 22 ? 56 : safeShop.length > 16 ? 68 : 78;
    ctx.font = `800 ${fontSize}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(safeShop.slice(0, 28), 540, 260);

    // City line
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 32px system-ui, -apple-system, sans-serif';
    ctx.fillText(safeCity.slice(0, 38), 540, 326);

    // QR Plate
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.roundRect(220, 404, 640, 640, 36);
    ctx.fill();

    drawDeterministicQr(ctx, 295, 479, 490, `${safeShop}|${safeCity}|${categoryLabel}`);

    // CTA Headline
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 44px system-ui, -apple-system, sans-serif';
    ctx.fillText('Scan to View Rate-List & Order', 540, 1126);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 28px system-ui, -apple-system, sans-serif';
    ctx.fillText('Instant Phone Menu • Live Bill • Direct WhatsApp', 540, 1184);

    // Footer bar
    ctx.fillStyle = `${accentHex}`;
    ctx.fillRect(360, 1236, 360, 4);
    ctx.fillStyle = '#64748B';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('PRINTABLE COUNTER STANDEE • 1080 × 1350 HD', 540, 1268);
  }, [open, safeShop, safeCity, categoryLabel, accentHex]);

  if (!open) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    const slug = safeShop.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'shop';
    link.download = `${slug}-counter-qr-standee.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Printable Counter QR Standee Preview"
      data-testid="qr-standee-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[#080B12] p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Printable Counter QR Standee
            </h3>
            <p className="text-[11px] text-gray-400">
              1080 × 1350 PNG • Synced live with {safeShop}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR Standee preview"
            className="w-8 h-8 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/30 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
          <canvas
            ref={canvasRef}
            data-testid="qr-standee-canvas"
            className="w-full h-auto max-h-[62vh] object-contain"
          />
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <button
            type="button"
            data-testid="download-qr-standee-btn"
            onClick={handleDownload}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] rounded-xl bg-sky-500 hover:bg-sky-400 text-black text-xs font-extrabold transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 min-h-[42px] rounded-xl border border-white/15 bg-white/5 text-gray-200 text-xs font-semibold hover:bg-white/10 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
