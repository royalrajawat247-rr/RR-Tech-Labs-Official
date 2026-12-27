import { useEffect, useRef, useState } from 'react';
import { BedDouble, BusFront, DoorOpen, Rotate3d } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { mountSleeperBusScene, type SleeperBusController } from '../three/sleeperBusScene';
import {
  BUS_BERTHS,
  formatBusFare,
  getBerthById,
  type BusDeck,
  type BusViewMode,
} from '../utils/studioDemos';
import { VISUAL_THEMES, type VisualThemeId } from '../utils/theme';

interface SleeperBusDemoProps {
  visualTheme: VisualThemeId;
  lang: LanguageCode;
}

export function SleeperBusDemo({ visualTheme, lang }: SleeperBusDemoProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SleeperBusController | null>(null);

  const [viewMode, setViewMode] = useState<BusViewMode>('exterior');
  const [selectedBerthId, setSelectedBerthId] = useState<string>('L1');
  const isDark = VISUAL_THEMES[visualTheme].isDark;

  const selectedBerth = getBerthById(selectedBerthId) ?? BUS_BERTHS[0];

  const handleSelectBerth = (id: string) => {
    setSelectedBerthId(id);
    if (viewMode !== 'interior') {
      setViewMode('interior');
      controllerRef.current?.setViewMode('interior');
    }
    controllerRef.current?.setSelectedBerth(id);
  };

  const selectBerthRef = useRef(handleSelectBerth);
  selectBerthRef.current = handleSelectBerth;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const ctrl = mountSleeperBusScene(el, viewMode, selectedBerthId, isDark, (id) => {
      selectBerthRef.current(id);
    });
    controllerRef.current = ctrl;
    return () => {
      ctrl.dispose();
      controllerRef.current = null;
    };
    // Mount WebGL scene once per demo activation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    controllerRef.current?.setThemeDark(isDark);
  }, [isDark]);

  const handleViewSwitch = (nextMode: BusViewMode) => {
    setViewMode(nextMode);
    controllerRef.current?.setViewMode(nextMode);
  };

  const decks: BusDeck[] = ['lower', 'upper'];

  return (
    <div
      data-testid="sleeper-bus-demo"
      data-view={viewMode}
      data-berth={selectedBerthId}
      className="flex flex-col gap-3"
    >
      {/* 3D Viewport */}
      <div className="relative w-full h-[300px] sm:h-[420px] rounded-xl sm:rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[#070511] shadow-2xl">
        <div
          ref={mountRef}
          data-testid="bus-3d-canvas"
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Top Viewport Badges (no backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2">
          <div className="px-2.5 py-1 rounded-lg bg-[#0A0A0F]/90 border border-white/15 text-[11px] font-semibold text-white">
            {lang === 'hi' ? 'आरआर रॉयल स्लीपर 3D' : 'RR Royal Sleeper 3D'} ·{' '}
            <span className="text-purple-300">
              {viewMode === 'exterior'
                ? lang === 'hi'
                  ? 'बाहरी दृश्य'
                  : 'Exterior'
                : lang === 'hi'
                  ? 'केबिन वॉकथ्रू'
                  : 'Cabin Walkthrough'}
            </span>
          </div>
          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0A0A0F]/90 border border-white/15 text-[10.5px] font-medium text-slate-200">
            <Rotate3d className="w-3 h-3 text-purple-300" aria-hidden="true" />
            <span>{lang === 'hi' ? 'खींचकर देखें' : 'Drag to look'}</span>
          </div>
        </div>
      </div>

      {/* View Toggle + Interactive Berth Map Below Canvas */}
      <div className="rounded-xl theme-surface border p-3 sm:p-4 flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-3 border-b border-[var(--border-hairline)]">
          <div
            role="group"
            aria-label={lang === 'hi' ? 'बस व्यू चुनें' : 'Bus View Mode'}
            className="inline-flex items-center gap-1.5"
          >
            <button
              type="button"
              data-testid="bus-view-exterior"
              aria-pressed={viewMode === 'exterior'}
              onClick={() => handleViewSwitch('exterior')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'exterior'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                  : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
              }`}
            >
              <BusFront className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'बाहर से (Exterior)' : 'Exterior'}</span>
            </button>
            <button
              type="button"
              data-testid="bus-view-interior"
              aria-pressed={viewMode === 'interior'}
              onClick={() => handleViewSwitch('interior')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'interior'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                  : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
              }`}
            >
              <DoorOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'अंदर चलें (Walk Inside)' : 'Walk Inside'}</span>
            </button>
          </div>

          {/* Selected Berth Summary */}
          <div
            data-testid="bus-selected-berth-summary"
            className="flex items-center justify-between sm:justify-end gap-3 px-3 py-1.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)]/40 text-xs"
          >
            <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
              <BedDouble className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0" aria-hidden="true" />
              <span>
                {lang === 'hi' ? selectedBerth.labelHi : selectedBerth.labelEn}
              </span>
            </div>
            <span className="font-mono font-bold text-[var(--accent-ink)] tabular-nums shrink-0">
              {formatBusFare(selectedBerth.fareInr)}
            </span>
          </div>
        </div>

        {/* Mini Berth Map Legend + Lower/Upper Grids */}
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[var(--ink-muted)]">
            <span>
              {lang === 'hi'
                ? '3D केबिन में हाईलाइट करने के लिए बर्थ टैप करें'
                : 'Tap any berth to highlight it inside the 3D cabin'}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)] inline-block" />
                {lang === 'hi' ? 'उपलब्ध (Available)' : 'Available'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[var(--accent)] border border-[var(--accent)] inline-block" />
                {lang === 'hi' ? 'चयनित (Selected)' : 'Selected'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {decks.map((deck) => {
              const deckBerths = BUS_BERTHS.filter((b) => b.deck === deck);
              const rows = [0, 1, 2];
              return (
                <div
                  key={deck}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]/60 p-2.5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                    {deck === 'lower'
                      ? lang === 'hi'
                        ? 'लोअर डेक (Lower Deck)'
                        : 'Lower Deck'
                      : lang === 'hi'
                        ? 'अपर डेक (Upper Deck)'
                        : 'Upper Deck'}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {rows.map((r) => {
                      const left = deckBerths.find((b) => b.row === r && b.side === 'left')!;
                      const right = deckBerths.find((b) => b.row === r && b.side === 'right')!;
                      return (
                        <div key={r} className="flex flex-col gap-1.5">
                          {[left, right].map((berth) => {
                            const selected = berth.id === selectedBerthId;
                            return (
                              <button
                                key={berth.id}
                                type="button"
                                data-testid={`bus-berth-${berth.id}`}
                                aria-pressed={selected}
                                aria-label={`${lang === 'hi' ? berth.labelHi : berth.labelEn} ${formatBusFare(berth.fareInr)}`}
                                onClick={() => handleSelectBerth(berth.id)}
                                className={`flex flex-col items-center justify-center py-2 px-1 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm'
                                    : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                                }`}
                              >
                                <span className="font-mono font-bold leading-none">{berth.code}</span>
                                <span
                                  className={`text-[10px] mt-0.5 tabular-nums ${
                                    selected ? 'text-white/90' : 'text-[var(--ink-muted)]'
                                  }`}
                                >
                                  {formatBusFare(berth.fareInr)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
