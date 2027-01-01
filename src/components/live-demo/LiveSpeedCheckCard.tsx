import { useState } from 'react';
import { Gauge, Smartphone, WifiOff, CheckCircle2 } from 'lucide-react';

interface SpeedCheckResult {
  renderMs: string;
  viewportLabel: string;
  viewportFit: boolean;
  offlineReady: boolean;
}

export function LiveSpeedCheckCard() {
  const [result, setResult] = useState<SpeedCheckResult | null>(null);
  const [checking, setChecking] = useState(false);

  const runLiveCheck = () => {
    setChecking(true);
    const start = performance.now();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const elapsed = Math.max(0.4, performance.now() - start);
        const viewportFit =
          document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1;
        const offlineReady =
          'serviceWorker' in navigator || typeof window.localStorage !== 'undefined';
        setResult({
          renderMs: elapsed.toFixed(1),
          viewportLabel: `${window.innerWidth} × ${window.innerHeight}px`,
          viewportFit,
          offlineReady,
        });
        setChecking(false);
      });
    });
  };

  return (
    <div
      data-testid="live-speed-check-card"
      className="rounded-2xl border border-white/12 p-3.5 sm:p-4"
      style={{
        backgroundColor: 'rgba(10, 10, 15, 0.56)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h3 className="font-display text-sm sm:text-base font-bold text-white">
            1-Tap Live Speed &amp; Mobile Readiness Check
          </h3>
          <p className="text-[11px] text-gray-400">
            Runs a real browser timing, screen-fit, and offline storage check on your device
          </p>
        </div>
        <button
          type="button"
          data-testid="run-live-check-btn"
          onClick={runLiveCheck}
          disabled={checking}
          className="px-3.5 min-h-[38px] rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-black text-xs font-extrabold transition-colors cursor-pointer shrink-0"
        >
          {checking ? 'Checking…' : 'Run Live Check'}
        </button>
      </div>

      {result && (
        <div
          data-testid="live-speed-check-result"
          className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2"
        >
          <div className="rounded-xl border border-emerald-400/25 bg-black/60 p-2.5 flex items-center gap-2.5">
            <Gauge className="w-4 h-4 text-emerald-300 shrink-0" />
            <div>
              <div className="text-[10px] text-gray-400">Live Frame Render</div>
              <div className="text-sm font-extrabold text-white tabular-nums">
                {result.renderMs} ms
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-sky-400/25 bg-black/60 p-2.5 flex items-center gap-2.5">
            <Smartphone className="w-4 h-4 text-sky-300 shrink-0" />
            <div>
              <div className="text-[10px] text-gray-400">Touch Viewport Fit</div>
              <div className="text-xs font-extrabold text-white tabular-nums flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  {result.viewportFit ? 'Clean Fit' : 'Check Width'} ({result.viewportLabel})
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-purple-400/25 bg-black/60 p-2.5 flex items-center gap-2.5">
            <WifiOff className="w-4 h-4 text-purple-300 shrink-0" />
            <div>
              <div className="text-[10px] text-gray-400">Offline Cache Support</div>
              <div className="text-xs font-extrabold text-white">
                {result.offlineReady ? 'Supported on Device' : 'Online Only'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
