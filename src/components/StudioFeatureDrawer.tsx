import { useRef, type ChangeEvent } from 'react';
import {
  BookmarkCheck,
  Camera,
  Check,
  Code2,
  Columns2,
  Compass,
  Eraser,
  Film,
  ImagePlus,
  Layers,
  Mic,
  Palette,
  PenTool,
  Rocket,
  Save,
  Sparkles,
  SplitSquareHorizontal,
  ThermometerSun,
  Trash2,
  Type,
  Wand2,
} from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { STUDIO_MODELS, type StudioModelId } from '../three/models';
import {
  CAMERA_ANGLE_PRESETS,
  MATERIAL_FINISHES,
  type CameraAnglePresetId,
  type MaterialFinishId,
  type SavedStudioLook,
  type StudioDrawerTabId,
} from '../utils/studioFeatures';

interface StudioFeatureDrawerProps {
  lang: LanguageCode;
  activeTab: StudioDrawerTabId;
  onChangeTab: (tab: StudioDrawerTabId) => void;
  // Tab 1: Brand
  brandName: string;
  onChangeBrandName: (val: string) => void;
  logoStickerName: string | null;
  onUploadLogoSticker: (e: ChangeEvent<HTMLInputElement>) => void;
  onClearLogoSticker: () => void;
  savedLook: SavedStudioLook | null;
  saveToast: string | null;
  onSaveLook: () => void;
  onLoadSavedLook: () => void;
  // Tab 2: Look
  finishId: MaterialFinishId;
  onChangeFinish: (id: MaterialFinishId) => void;
  colorTempK: number;
  onChangeColorTempK: (k: number) => void;
  keyLightDeg: number;
  onChangeKeyLightDeg: (deg: number) => void;
  gyroEnabled: boolean;
  gyroStatus: string | null;
  onToggleGyro: () => void;
  explodedPct: number;
  onChangeExplodedPct: (pct: number) => void;
  // Tab 3: Stage
  cameraPreset: CameraAnglePresetId;
  onSelectCameraPreset: (id: CameraAnglePresetId) => void;
  voicePulse: boolean;
  voiceStatus: string | null;
  onToggleVoicePulse: () => void;
  splitCompare: boolean;
  splitRatio: number;
  onToggleSplitCompare: () => void;
  onChangeSplitRatio: (ratio: number) => void;
  dispersed: boolean;
  onToggleDispersed: () => void;
  orbitTrailMode: boolean;
  orbitTrailCount: number;
  onToggleOrbitTrail: () => void;
  onClearOrbitTrail: () => void;
  compareModels: boolean;
  compareModelId: StudioModelId;
  onToggleCompareModels: () => void;
  onChangeCompareModelId: (id: StudioModelId) => void;
  // Tab 4: Export
  onSavePngSnapshot: () => void;
  isRecordingVideo: boolean;
  videoProgress: number;
  videoStatus: string | null;
  onRecordVideo: () => void;
  embedCopied: boolean;
  onCopyEmbedSnippet: () => void;
  onUseLookInProject: () => void;
  activeModelName: string;
}

const DRAWER_TABS: readonly {
  id: StudioDrawerTabId;
  num: string;
  labelEn: string;
  labelHi: string;
}[] = [
  { id: 'brand', num: '1', labelEn: 'Brand', labelHi: 'ब्रांड' },
  { id: 'look', num: '2', labelEn: 'Look', labelHi: 'लुक' },
  { id: 'stage', num: '3', labelEn: 'Stage', labelHi: 'स्टेज' },
  { id: 'export', num: '4', labelEn: 'Export', labelHi: 'एक्सपोर्ट' },
];

export function StudioFeatureDrawer(props: StudioFeatureDrawerProps) {
  const { lang, activeTab, onChangeTab } = props;
  const isHi = lang === 'hi';
  const logoInputRef = useRef<HTMLInputElement>(null);
  const dialSvgRef = useRef<SVGSVGElement>(null);

  const handleDialPointer = (clientX: number, clientY: number) => {
    const svg = dialSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = Math.atan2(clientY - cy, clientX - cx);
    const deg = Math.round(((rad * 180) / Math.PI + 360) % 360);
    props.onChangeKeyLightDeg(deg);
  };

  const dialRad = (props.keyLightDeg * Math.PI) / 180;
  const knobX = 32 + Math.cos(dialRad) * 21;
  const knobY = 32 + Math.sin(dialRad) * 21;

  const cellClass =
    'rounded-xl border border-white/10 bg-black/75 p-3 flex flex-col justify-between gap-2.5 min-w-0';

  return (
    <div
      data-testid="studio-feature-drawer"
      style={{
        backgroundColor: 'rgba(14, 16, 24, 0.78)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '14px',
      }}
      className="mt-3 w-full rounded-2xl shadow-xl"
    >
      {/* Header + 4 Crisp Pill Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
          <span className="font-display text-xs sm:text-sm font-bold rr-gradient-text-soft">
            {isHi ? 'प्रो 3D स्टूडियो डेक' : 'Pro 3D Studio Controls'}
          </span>
        </div>

        <div
          role="tablist"
          aria-label={isHi ? 'स्टूडियो टूल टैब' : 'Studio tool tabs'}
          className="flex flex-wrap items-center gap-1.5"
        >
          {DRAWER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`studio-drawer-tab-${tab.id}`}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-sky-500/25 via-purple-500/25 to-emerald-500/20 text-white border-sky-400/70 shadow-[0_0_12px_rgba(56,189,248,0.25)]'
                    : 'bg-black/60 text-slate-300 border-white/12 hover:border-white/30 hover:text-white'
                }`}
              >
                <span className="font-mono text-[10.5px] opacity-80">{tab.num}.</span>
                <span>{isHi ? tab.labelHi : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Body: Only ONE clean 2-column grid visible at a time */}
      {activeTab === 'brand' && (
        <div
          data-testid="studio-drawer-panel-brand"
          className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {/* #1 Live 3D Name Emboss */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="studio-brand-emboss-input"
                className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft"
              >
                <Type className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'लाइव 3D नाम एम्बॉस' : 'Live 3D Name Emboss'}</span>
              </label>
              {props.brandName.trim() && (
                <button
                  type="button"
                  onClick={() => props.onChangeBrandName('')}
                  className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                >
                  {isHi ? 'हटाएं' : 'Clear'}
                </button>
              )}
            </div>
            <input
              id="studio-brand-emboss-input"
              data-testid="studio-brand-emboss-input"
              type="text"
              maxLength={26}
              value={props.brandName}
              onChange={(e) => props.onChangeBrandName(e.target.value)}
              placeholder={isHi ? 'ब्रांड या अपना नाम लिखें...' : 'Type your brand or name...'}
              className="w-full px-3 py-2 rounded-lg border border-white/15 bg-black/80 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400/70"
            />
            <p className="text-[11px] text-slate-400">
              {isHi
                ? 'मॉडल के नीचे 3D मैटेलिक नेमप्लेट लाइव दिखती है।'
                : 'Renders a live metallic 3D nameplate beneath the active model.'}
            </p>
          </div>

          {/* #2 Custom Logo Sticker Upload */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <ImagePlus className="w-3.5 h-3.5 text-purple-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'कस्टम लोगो स्टिकर' : 'Custom Logo Sticker'}</span>
              </span>
              {props.logoStickerName && (
                <button
                  type="button"
                  data-testid="studio-clear-logo-btn"
                  onClick={props.onClearLogoSticker}
                  className="inline-flex items-center gap-1 text-[11px] text-rose-300 hover:text-rose-200 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                  <span>{isHi ? 'हटाएं' : 'Remove'}</span>
                </button>
              )}
            </div>
            <input
              ref={logoInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={props.onUploadLogoSticker}
              className="sr-only"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="studio-upload-logo-btn"
                onClick={() => logoInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-purple-400/50 bg-purple-500/15 hover:bg-purple-500/25 text-xs font-semibold text-purple-100 cursor-pointer transition-colors"
              >
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'PNG/JPG लोगो चुनें' : 'Upload PNG / JPG Logo'}</span>
              </button>
              <span className="text-[11px] text-slate-400 truncate max-w-[180px]">
                {props.logoStickerName || (isHi ? 'कोई लोगो चुना नहीं गया' : 'No sticker active')}
              </span>
            </div>
          </div>

          {/* #20 Save / Load My 3D Look (spans full 2 cols cleanly) */}
          <div className={`${cellClass} md:col-span-2`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                  <BookmarkCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'मेरा 3D लुक सेव करें' : 'Save My 3D Look'}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {props.saveToast
                    ? props.saveToast
                    : props.savedLook
                      ? isHi
                        ? `सेव किया गया: ${props.savedLook.modelId} • ${props.savedLook.finishId}`
                        : `Saved preset ready: ${props.savedLook.modelId} (${props.savedLook.finishId})`
                      : isHi
                        ? 'अपना मॉडल, रंग और लाइटिंग सेटअप ब्राउज़र में सेव करें।'
                        : 'Store your model, finish, color temp, and camera angle locally.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="studio-save-look-btn"
                  onClick={props.onSaveLook}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-400/60 bg-emerald-500/15 hover:bg-emerald-500/25 text-xs font-semibold text-emerald-100 cursor-pointer transition-colors"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'लुक सेव करें' : 'Save Look'}</span>
                </button>
                <button
                  type="button"
                  data-testid="studio-load-look-btn"
                  disabled={!props.savedLook}
                  onClick={props.onLoadSavedLook}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-slate-100 cursor-pointer transition-colors"
                >
                  <BookmarkCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                  <span>{isHi ? 'सेव लुक लगाएं' : 'Load Saved Look'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'look' && (
        <div
          data-testid="studio-drawer-panel-look"
          className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {/* #3 Instant Material Finish */}
          <div className={`${cellClass} md:col-span-2`}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Palette className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'इंस्टेंट मटेरियल फिनिश' : 'Instant Material Finish'}</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">{props.finishId}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                data-testid="studio-finish-original"
                onClick={() => props.onChangeFinish('original')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  props.finishId === 'original'
                    ? 'border-sky-400 bg-sky-500/20 text-white'
                    : 'border-white/15 bg-black/70 text-slate-300 hover:text-white'
                }`}
              >
                {isHi ? 'ओरिजिनल' : 'Original'}
              </button>
              {MATERIAL_FINISHES.map((fin) => {
                const active = props.finishId === fin.id;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    data-testid={`studio-finish-${fin.id}`}
                    onClick={() => props.onChangeFinish(fin.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      active
                        ? 'border-purple-400 bg-purple-500/20 text-white shadow-[0_0_10px_rgba(192,132,252,0.28)]'
                        : 'border-white/15 bg-black/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: fin.swatchHex }}
                    />
                    <span>{isHi ? fin.labelHi : fin.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* #17 Studio Color Temp */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="studio-color-temp-range"
                className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft"
              >
                <ThermometerSun className="w-3.5 h-3.5 text-orange-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'स्टूडियो कलर टेम्प' : 'Studio Color Temp'}</span>
              </label>
              <span
                data-testid="studio-color-temp-value"
                className="font-mono text-xs font-semibold text-sky-200 tabular-nums"
              >
                {props.colorTempK}K
              </span>
            </div>
            <input
              id="studio-color-temp-range"
              data-testid="studio-color-temp-range"
              type="range"
              min={3200}
              max={9000}
              step={100}
              value={props.colorTempK}
              onChange={(e) => props.onChangeColorTempK(Number(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>3200K Warm</span>
              <span>5800K</span>
              <span>9000K Ice</span>
            </div>
          </div>

          {/* #13 Compact 360° Key Light Dial */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                  <Compass className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'की लाइट डायल' : 'Key Light Dial'}</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">
                  {isHi
                    ? 'मॉडल के चारों ओर स्पॉटलाइट घुमाएं।'
                    : 'Drag dial to orbit studio key light.'}
                </p>
                <span
                  data-testid="studio-key-light-deg"
                  className="mt-1 inline-block font-mono text-xs font-semibold text-amber-300 tabular-nums"
                >
                  {props.keyLightDeg}°
                </span>
              </div>

              <svg
                ref={dialSvgRef}
                data-testid="studio-key-light-dial"
                viewBox="0 0 64 64"
                className="w-16 h-16 shrink-0 cursor-pointer select-none touch-none"
                role="slider"
                aria-label={isHi ? 'की लाइट कोण' : 'Key light angle'}
                aria-valuemin={0}
                aria-valuemax={359}
                aria-valuenow={props.keyLightDeg}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleDialPointer(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (e.buttons === 1) handleDialPointer(e.clientX, e.clientY);
                }}
              >
                <circle
                  cx="32"
                  cy="32"
                  r="22"
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="2"
                />
                <line
                  x1="32"
                  y1="32"
                  x2={knobX}
                  y2={knobY}
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="32" r="3" fill="#CBD5E1" />
                <circle cx={knobX} cy={knobY} r="5" fill="#FBBF24" stroke="#000000" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          {/* #4 Gyroscope Shine + #5 Exploded View */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Wand2 className="w-3.5 h-3.5 text-cyan-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'जायरोस्कोप शाइन' : 'Gyroscope Shine'}</span>
              </span>
              <button
                type="button"
                data-testid="studio-gyro-toggle"
                aria-pressed={props.gyroEnabled}
                onClick={props.onToggleGyro}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                  props.gyroEnabled
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:text-white'
                }`}
              >
                {props.gyroEnabled ? (isHi ? 'चालू' : 'On') : isHi ? 'बंद' : 'Off'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              {props.gyroStatus ||
                (isHi
                  ? 'फोन झुकाने पर 3D लाइट व शाइन बदलती है।'
                  : 'Tilting your device shifts live studio reflections.')}
            </p>
          </div>

          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="studio-explode-range"
                className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft"
              >
                <Layers className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'एक्सप्लोडेड व्यू' : 'Exploded View'}</span>
              </label>
              <span
                data-testid="studio-explode-value"
                className="font-mono text-xs font-semibold text-emerald-300 tabular-nums"
              >
                {props.explodedPct}%
              </span>
            </div>
            <input
              id="studio-explode-range"
              data-testid="studio-explode-range"
              type="range"
              min={0}
              max={100}
              step={2}
              value={props.explodedPct}
              onChange={(e) => props.onChangeExplodedPct(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>
      )}

      {activeTab === 'stage' && (
        <div
          data-testid="studio-drawer-panel-stage"
          className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {/* #6 Camera Angle Presets */}
          <div className={cellClass}>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
              <Camera className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'कैमरा एंगल' : 'Camera Angle'}</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CAMERA_ANGLE_PRESETS.map((preset) => {
                const active = props.cameraPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`studio-camera-${preset.id}`}
                    onClick={() => props.onSelectCameraPreset(preset.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      active
                        ? 'border-sky-400 bg-sky-500/20 text-white'
                        : 'border-white/15 bg-black/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isHi ? preset.labelHi : preset.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* #11 Voice Pulse Mode */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Mic className="w-3.5 h-3.5 text-purple-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'वॉइस पल्स मोड' : 'Voice Pulse Mode'}</span>
              </span>
              <button
                type="button"
                data-testid="studio-voice-pulse-btn"
                aria-pressed={props.voicePulse}
                onClick={props.onToggleVoicePulse}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                  props.voicePulse
                    ? 'border-purple-400 bg-purple-500/25 text-purple-100'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:text-white'
                }`}
              >
                {props.voicePulse ? (isHi ? 'लाइव' : 'Active') : isHi ? 'चालू करें' : 'Enable Mic'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              {props.voiceStatus ||
                (isHi
                  ? 'आवाज़ के साथ 3D मॉडल का पल्स व ग्लो रिएक्ट करता है।'
                  : 'Reacts live to microphone audio without uploading anything.')}
            </p>
          </div>

          {/* #12 Before / After Split Slider */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <SplitSquareHorizontal className="w-3.5 h-3.5 text-orange-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'Before / After स्प्लिट' : 'Before / After Split'}</span>
              </span>
              <button
                type="button"
                data-testid="studio-split-toggle"
                aria-pressed={props.splitCompare}
                onClick={props.onToggleSplitCompare}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                  props.splitCompare
                    ? 'border-orange-400 bg-orange-500/25 text-orange-100'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:text-white'
                }`}
              >
                {props.splitCompare ? (isHi ? 'चालू' : 'On') : isHi ? 'बंद' : 'Off'}
              </button>
            </div>
            <input
              aria-label={isHi ? 'स्प्लिट स्लाइडर' : 'Before and After split position'}
              data-testid="studio-split-range"
              type="range"
              min={15}
              max={85}
              value={props.splitRatio}
              disabled={!props.splitCompare}
              onChange={(e) => props.onChangeSplitRatio(Number(e.target.value))}
              className="w-full accent-orange-400 disabled:opacity-40 cursor-pointer"
            />
          </div>

          {/* #14 Assemble / Disperse Particles */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'पार्टिकल बिखराव' : 'Assemble / Disperse'}</span>
              </span>
              <button
                type="button"
                data-testid="studio-disperse-btn"
                aria-pressed={props.dispersed}
                onClick={props.onToggleDispersed}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                  props.dispersed
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:text-white'
                }`}
              >
                {props.dispersed
                  ? isHi
                    ? 'जोड़ें (Assemble)'
                    : 'Assemble Model'
                  : isHi
                    ? 'बिखेरें (Disperse)'
                    : 'Disperse Particles'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              {isHi
                ? 'मॉडल को चमकीले कणों में तोड़ें और वापस जोड़ें।'
                : 'Explode geometry into luminous particles and snap back.'}
            </p>
          </div>

          {/* #18 Draw Orbit Trail */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <PenTool className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'ऑर्बिट ट्रेल बनाएं' : 'Draw Orbit Trail'}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {props.orbitTrailCount > 0 && (
                  <button
                    type="button"
                    data-testid="studio-clear-trail-btn"
                    onClick={props.onClearOrbitTrail}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] border border-white/15 text-slate-300 hover:text-white cursor-pointer"
                  >
                    <Eraser className="w-3 h-3" aria-hidden="true" />
                    <span>{isHi ? 'साफ' : 'Clear'}</span>
                  </button>
                )}
                <button
                  type="button"
                  data-testid="studio-orbit-trail-toggle"
                  aria-pressed={props.orbitTrailMode}
                  onClick={props.onToggleOrbitTrail}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                    props.orbitTrailMode
                      ? 'border-sky-400 bg-sky-500/20 text-sky-100'
                      : 'border-white/15 bg-black/60 text-slate-300 hover:text-white'
                  }`}
                >
                  {props.orbitTrailMode ? (isHi ? 'ड्रा चालू' : 'Drawing') : isHi ? 'ड्रा करें' : 'Draw'}
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-400">
              {props.orbitTrailMode
                ? isHi
                  ? '3D कैनवास पर उंगली या माउस चलाकर नियॉन रिबन बनाएं।'
                  : 'Drag directly inside the 3D stage to paint a neon ribbon.'
                : isHi
                  ? 'मॉडल के चारों ओर चमकीली 3D लकीर खींचें।'
                  : 'Sketch a glowing neon orbit ribbon around the model.'}
            </p>
          </div>

          {/* #19 Compare 2 Models */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Columns2 className="w-3.5 h-3.5 text-purple-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? '2 मॉडल तुलना' : 'Compare 2 Models'}</span>
              </span>
              <button
                type="button"
                data-testid="studio-compare-models-toggle"
                aria-pressed={props.compareModels}
                onClick={props.onToggleCompareModels}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                  props.compareModels
                    ? 'border-purple-400 bg-purple-500/25 text-purple-100'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:text-white'
                }`}
              >
                {props.compareModels ? (isHi ? 'चालू' : 'Active') : isHi ? 'चालू करें' : 'Side-by-Side'}
              </button>
            </div>
            <select
              aria-label={isHi ? 'तुलना मॉडल चुनें' : 'Select comparison model'}
              data-testid="studio-compare-model-select"
              value={props.compareModelId}
              disabled={!props.compareModels}
              onChange={(e) => props.onChangeCompareModelId(e.target.value as StudioModelId)}
              className="w-full px-2.5 py-1.5 rounded-lg border border-white/15 bg-black/80 text-xs text-white disabled:opacity-45 focus:outline-none focus:ring-2 focus:ring-purple-400/70"
            >
              {STUDIO_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.indexLabel}. {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {activeTab === 'export' && (
        <div
          data-testid="studio-drawer-panel-export"
          className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {/* #8 Save PNG Snapshot */}
          <div className={cellClass}>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Camera className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'PNG स्नैपशॉट सेव करें' : 'Save PNG Snapshot'}</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {isHi
                  ? 'बिना किसी वॉटरमार्क के क्रिस्प 3D PNG फोटो डाउनलोड करें।'
                  : 'Instant zero-watermark PNG capture of your customized 3D look.'}
              </p>
            </div>
            <button
              type="button"
              data-testid="studio-save-png-btn"
              onClick={props.onSavePngSnapshot}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-sky-400/60 bg-sky-500/15 hover:bg-sky-500/25 text-xs font-semibold text-sky-100 cursor-pointer transition-colors"
            >
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isHi ? 'PNG फोटो डाउनलोड करें' : 'Download Clean PNG'}</span>
            </button>
          </div>

          {/* #9 Record 6s 3D Video */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Film className="w-3.5 h-3.5 text-purple-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? '6s 3D वीडियो रिकॉर्ड करें' : 'Record 6s 3D Video'}</span>
              </div>
              {props.isRecordingVideo && (
                <span className="font-mono text-[11px] font-semibold text-purple-200 tabular-nums">
                  {props.videoProgress}%
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              {props.videoStatus ||
                (isHi
                  ? '6 सेकंड का स्मूथ 360° WebM वीडियो लूप सेव करें।'
                  : 'Captures a clean 6-second 3D turntable WebM loop.')}
            </p>
            {props.isRecordingVideo && (
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 via-purple-400 to-emerald-400 transition-all duration-150"
                  style={{ width: `${props.videoProgress}%` }}
                />
              </div>
            )}
            <button
              type="button"
              data-testid="studio-record-video-btn"
              disabled={props.isRecordingVideo}
              onClick={props.onRecordVideo}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-purple-400/60 bg-purple-500/15 hover:bg-purple-500/25 disabled:opacity-55 text-xs font-semibold text-purple-100 cursor-pointer transition-colors"
            >
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {props.isRecordingVideo
                  ? isHi
                    ? `रिकॉर्डिंग... ${props.videoProgress}%`
                    : `Recording... ${props.videoProgress}%`
                  : isHi
                    ? '6s WebM वीडियो बनाएं'
                    : 'Start 6s Video Export'}
              </span>
            </button>
          </div>

          {/* #15 Copy Embed Snippet */}
          <div className={cellClass}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Code2 className="w-3.5 h-3.5 text-orange-300 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'एम्बेड कोड कॉपी करें' : 'Copy Embed Snippet'}</span>
              </span>
              {props.embedCopied && (
                <span
                  data-testid="studio-embed-copied-toast"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300"
                >
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>{isHi ? 'कॉपी हो गया!' : 'Copied!'}</span>
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              {isHi
                ? 'किसी भी वेबसाइट या पोर्टफोलियो के लिए HTML/CSS कार्ड कोड पाएं।'
                : `Generates a standalone HTML/CSS card for "${props.activeModelName}".`}
            </p>
            <button
              type="button"
              data-testid="studio-copy-embed-btn"
              onClick={props.onCopyEmbedSnippet}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-orange-400/55 bg-orange-500/15 hover:bg-orange-500/25 text-xs font-semibold text-orange-100 cursor-pointer transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {props.embedCopied
                  ? isHi
                    ? 'कॉपी हो गया!'
                    : 'Copied!'
                  : isHi
                    ? 'HTML/CSS कार्ड कॉपी करें'
                    : 'Copy HTML/CSS Card'}
              </span>
            </button>
          </div>

          {/* #10 Use This 3D Look in My Project */}
          <div className={cellClass}>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold rr-gradient-text-soft">
                <Rocket className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>
                  {isHi ? 'मेरे प्रोजेक्ट में यह 3D लुक चुनें' : 'Use This 3D Look in My Project'}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {isHi
                  ? 'होम प्रोजेक्ट फॉर्म पर जाएं — आपका चुना 3D स्टाइल पहले से भर जाएगा।'
                  : 'Transfers this 3D model, finish & color temp to Direct Project Inquiry.'}
              </p>
            </div>
            <button
              type="button"
              data-testid="studio-use-look-project-btn"
              onClick={props.onUseLookInProject}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-400/70 bg-gradient-to-r from-sky-500/25 via-purple-500/25 to-emerald-500/25 hover:brightness-110 text-xs font-bold text-white cursor-pointer transition-all"
            >
              <Rocket className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              <span>
                {isHi ? 'प्रोजेक्ट पूछताछ पर भेजें →' : 'Send Look to Project Inquiry →'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
