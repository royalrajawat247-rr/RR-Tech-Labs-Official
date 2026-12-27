import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Gauge,
  Lightbulb,
  LightbulbOff,
  Link2,
  Palette,
  Rotate3d,
  Sparkles,
} from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { trackGAEvent } from '../utils/analytics';
import { mountCarConfiguratorScene, type CarSceneController } from '../three/carScene';
import {
  CAR_CAMERA_PRESETS,
  CAR_LIGHT_WELL_MODES,
  CAR_PAINTS,
  CAR_SPECS,
  getCarPaint,
  type CarCameraPresetId,
  type CarLightWellMode,
  type CarPaintId,
} from '../utils/studioDemos';

interface CarConfiguratorDemoProps {
  lang: LanguageCode;
}

export function CarConfiguratorDemo({ lang }: CarConfiguratorDemoProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<CarSceneController | null>(null);

  const [paintId, setPaintId] = useState<CarPaintId>('neon-purple');
  const [lightWellMode, setLightWellMode] = useState<CarLightWellMode>('match-paint');
  const [cameraPreset, setCameraPreset] = useState<CarCameraPresetId>('three-quarter');
  const [headlightsOn, setHeadlightsOn] = useState<boolean>(true);
  const [glbUrlInput, setGlbUrlInput] = useState<string>('');
  const [glbStatus, setGlbStatus] = useState<{ state: 'idle' | 'loading' | 'loaded' | 'error'; msg?: string }>({
    state: 'idle',
  });
  const [showGlbDrawer, setShowGlbDrawer] = useState<boolean>(false);

  const activePaint = getCarPaint(paintId);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const ctrl = mountCarConfiguratorScene(el, paintId, lightWellMode, headlightsOn);
    controllerRef.current = ctrl;
    return () => {
      ctrl.dispose();
      controllerRef.current = null;
    };
    // Mount WebGL scene once per tab activation so control updates never recreate the renderer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    controllerRef.current?.setPaint(paintId);
  }, [paintId]);

  useEffect(() => {
    controllerRef.current?.setLightWellMode(lightWellMode);
  }, [lightWellMode]);

  useEffect(() => {
    controllerRef.current?.setHeadlights(headlightsOn);
  }, [headlightsOn]);

  const handlePresetClick = (presetId: CarCameraPresetId) => {
    setCameraPreset(presetId);
    controllerRef.current?.setCameraPreset(presetId);
    trackGAEvent('showroom_preset_select', { presetId });
  };

  const handleLoadGlb = async () => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    setGlbStatus({
      state: 'loading',
      msg: lang === 'hi' ? 'मॉडल लोड हो रहा है...' : 'Loading .glb model...',
    });
    const res = await ctrl.loadGlbUrl(glbUrlInput);
    if (res.ok) {
      setGlbStatus({
        state: 'loaded',
        msg: lang === 'hi' ? 'कस्टम .GLB लोड हो गया' : 'Custom .GLB model active',
      });
    } else {
      setGlbStatus({
        state: 'error',
        msg: res.error || (lang === 'hi' ? 'लोड विफल — डिफ़ॉल्ट कूप सक्रिय' : 'Load failed — showing built-in coupe'),
      });
    }
  };

  const handleClearGlb = () => {
    controllerRef.current?.clearCustomGlb();
    setGlbUrlInput('');
    setGlbStatus({ state: 'idle' });
  };

  return (
    <div
      data-testid="car-configurator-demo"
      data-paint={paintId}
      data-lightwell={lightWellMode}
      data-headlights={headlightsOn ? 'on' : 'off'}
      data-camera={cameraPreset}
      className="flex flex-col gap-3"
    >
      {/* Luxury Reflective Showroom 3D Viewport */}
      <div className="relative w-full h-[310px] sm:h-[440px] rounded-xl sm:rounded-2xl overflow-hidden border border-purple-500/35 bg-[#05030b] shadow-2xl">
        <div
          ref={mountRef}
          data-testid="car-3d-canvas"
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Minimal Solid Top Badges (no backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2">
          <div className="px-2.5 py-1 rounded-lg bg-[#0A0A0F]/92 border border-white/15 text-[11px] font-semibold text-white">
            <span className="font-mono tracking-wider text-purple-300">RR GT 911</span>
            <span className="mx-1.5 opacity-40">·</span>
            <span>{lang === 'hi' ? activePaint.labelHi : activePaint.labelEn}</span>
          </div>
          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0A0A0F]/92 border border-white/15 text-[10.5px] font-medium text-slate-200">
            <Rotate3d className="w-3 h-3 text-purple-300" aria-hidden="true" />
            <span>{lang === 'hi' ? 'खींचकर घुमाएं' : 'Drag to rotate'}</span>
          </div>
        </div>
      </div>

      {/* Live Specs Strip */}
      <div
        data-testid="car-specs-strip"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        {CAR_SPECS.map((spec) => (
          <div
            key={spec.id}
            className="rounded-xl theme-surface border px-3 py-2 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] truncate">
                {lang === 'hi' ? spec.labelHi : spec.labelEn}
              </p>
              <p className="text-sm sm:text-base font-bold font-mono tabular-nums text-[var(--ink-primary)] mt-0.5">
                {spec.value}
              </p>
            </div>
            <Gauge className="w-4 h-4 text-[var(--accent-ink)] shrink-0 opacity-80" aria-hidden="true" />
          </div>
        ))}
      </div>

      {/* Configurator Controls Panel */}
      <div className="rounded-xl theme-surface border p-3 sm:p-4 flex flex-col gap-3">
        {/* Camera Preset Flight Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-3 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label={lang === 'hi' ? 'कैमरा प्रीसेट' : 'Camera Presets'}>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] mr-1">
              <Camera className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
              {lang === 'hi' ? 'कैमरा:' : 'Camera:'}
            </span>
            {CAR_CAMERA_PRESETS.map((preset) => {
              const active = cameraPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`car-camera-${preset.id}`}
                  aria-pressed={active}
                  onClick={() => handlePresetClick(preset.id)}
                  className={`px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                  }`}
                >
                  {lang === 'hi' ? preset.labelHi : preset.labelEn}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-testid="car-headlight-toggle"
            aria-pressed={headlightsOn}
            onClick={() => setHeadlightsOn((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              headlightsOn
                ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)] border-[var(--accent)]/60'
                : 'bg-[var(--bg-surface-muted)] text-[var(--ink-muted)] border-[var(--border-hairline)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {headlightsOn ? (
              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <LightbulbOff className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {lang === 'hi'
                ? headlightsOn
                  ? 'हेडलाइट: चालू'
                  : 'हेडलाइट: बंद'
                : headlightsOn
                  ? 'Headlights: ON'
                  : 'Headlights: OFF'}
            </span>
          </button>
        </div>

        {/* Paint Swatches */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pb-3 border-b border-[var(--border-hairline)]">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] shrink-0">
            <Palette className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
            {lang === 'hi' ? 'पेंट:' : 'Paint:'}
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={lang === 'hi' ? 'पेंट कलर' : 'Paint Color'}>
            {CAR_PAINTS.map((paint) => {
              const active = paintId === paint.id;
              return (
                <button
                  key={paint.id}
                  type="button"
                  data-testid={`car-paint-${paint.id}`}
                  aria-pressed={active}
                  onClick={() => setPaintId(paint.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-ink)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent)]/70'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/25 dark:border-white/30 shrink-0"
                    style={{ backgroundColor: paint.swatchHex }}
                  />
                  <span>{lang === 'hi' ? paint.labelHi : paint.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Light-Well / DRL Toggle + Optional .GLB URL Loader */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label={lang === 'hi' ? 'लाइट-वेल / DRL' : 'Light-Well / DRL'}>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] mr-1">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
              {lang === 'hi' ? 'लाइट-वेल / DRL:' : 'Light-Well / DRL:'}
            </span>
            {CAR_LIGHT_WELL_MODES.map((mode) => {
              const active = lightWellMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  data-testid={`car-lightwell-${mode.id}`}
                  aria-pressed={active}
                  onClick={() => setLightWellMode(mode.id)}
                  className={`px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                  }`}
                >
                  {lang === 'hi' ? mode.labelHi : mode.labelEn}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-expanded={showGlbDrawer}
            onClick={() => setShowGlbDrawer((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'कस्टम .GLB URL' : 'Optional .GLB URL'}</span>
          </button>
        </div>

        {showGlbDrawer && (
          <div className="pt-2.5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={glbUrlInput}
              onChange={(e) => setGlbUrlInput(e.target.value)}
              placeholder="https://example.com/model.glb"
              aria-label={lang === 'hi' ? '.glb मॉडल URL' : '.glb Model URL'}
              className="flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--ink-primary)] outline-none focus:border-[var(--accent)]"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLoadGlb}
                disabled={glbStatus.state === 'loading'}
                className="px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {lang === 'hi' ? 'लोड करें' : 'Load URL'}
              </button>
              {glbStatus.state === 'loaded' && (
                <button
                  type="button"
                  onClick={handleClearGlb}
                  className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  {lang === 'hi' ? 'रीसेट' : 'Reset'}
                </button>
              )}
            </div>
          </div>
        )}
        {glbStatus.state !== 'idle' && glbStatus.msg && (
          <p
            role="status"
            className={`text-[11px] font-medium ${
              glbStatus.state === 'error'
                ? 'text-amber-500'
                : glbStatus.state === 'loaded'
                  ? 'text-emerald-500'
                  : 'text-[var(--ink-muted)]'
            }`}
          >
            {glbStatus.msg}
          </p>
        )}
      </div>
    </div>
  );
}
