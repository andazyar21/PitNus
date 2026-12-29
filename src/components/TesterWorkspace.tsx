import { useEffect, useState } from 'react';
import { Copy, Trash2, Save, Volume2, RotateCcw } from 'lucide-react';
import { DESKTOP_SHORTCUTS, TranslationDict } from '../data/i18n';
import { getKeyOutput, LETTER_INFO_MAP } from '../data/layouts';
import { AppPreferences, KeyboardLayoutDef, LayerMode } from '../types';
import { playKeySound, speakLetterOrText } from '../utils/audio';
import { VirtualKeyboard } from './VirtualKeyboard';

interface TesterWorkspaceProps {
  t: TranslationDict;
  preferences: AppPreferences;
  layout: KeyboardLayoutDef;
  onCreateCustomLayout: (name: string, baseLayout: KeyboardLayoutDef) => void;
  onUpdateCustomLayout: (layout: KeyboardLayoutDef) => void;
  onDeleteCustomLayout: (id: string) => void;
}

type TesterTab = 'live' | 'remap' | 'shortcuts';

interface KeyEventLog {
  code: string;
  key: string;
  output: string;
  time: number;
}

export function TesterWorkspace({
  t,
  preferences,
  layout,
  onCreateCustomLayout,
  onUpdateCustomLayout,
  onDeleteCustomLayout,
}: TesterWorkspaceProps) {
  const [subTab, setSubTab] = useState<TesterTab>('live');
  const [pressedCodes, setPressedCodes] = useState<Set<string>>(new Set());
  const [everPressed, setEverPressed] = useState<Set<string>>(new Set());
  const [activeLayer, setActiveLayer] = useState<LayerMode>('base');
  const [lastEvent, setLastEvent] = useState<KeyEventLog | null>(null);
  const [totalPresses, setTotalPresses] = useState<number>(0);
  const [peakNkro, setPeakNkro] = useState<number>(0);
  const [recentLog, setRecentLog] = useState<KeyEventLog[]>([]);

  // Remapper state
  const [selectedCode, setSelectedCode] = useState<string>('KeyQ');
  const [newLayoutName, setNewLayoutName] = useState<string>('');
  const [editBase, setEditBase] = useState<string>('');
  const [editShift, setEditShift] = useState<string>('');
  const [editAltGr, setEditAltGr] = useState<string>('');
  const [remapSavedMsg, setRemapSavedMsg] = useState<boolean>(false);

  // Sync remapper editor fields when selection or layout changes
  useEffect(() => {
    const map = layout.keys[selectedCode];
    setEditBase(map?.base ?? '');
    setEditShift(map?.shift ?? '');
    setEditAltGr(map?.altGr ?? '');
  }, [selectedCode, layout]);

  // Global physical keyboard capture inside Tester mode
  useEffect(() => {
    if (subTab !== 'live') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      e.preventDefault();
      const isAltGr =
        (typeof e.getModifierState === 'function' && e.getModifierState('AltGraph')) ||
        (e.ctrlKey && e.altKey);
      const output =
        preferences.inputMode === 'automap'
          ? getKeyOutput(layout, e.code, e.shiftKey, isAltGr) ?? e.key
          : e.key;

      if (preferences.soundEnabled && !e.repeat) {
        playKeySound(preferences.switchType, preferences.soundVolume, e.key.length > 1);
      }

      setPressedCodes((prev) => {
        const next = new Set(prev);
        next.add(e.code);
        setPeakNkro((p) => Math.max(p, next.size));
        return next;
      });
      setEverPressed((prev) => {
        const next = new Set(prev);
        next.add(e.code);
        return next;
      });

      if (!e.repeat) {
        const entry: KeyEventLog = {
          code: e.code,
          key: e.key,
          output,
          time: Date.now(),
        };
        setLastEvent(entry);
        setTotalPresses((c) => c + 1);
        setRecentLog((prev) => [entry, ...prev.slice(0, 17)]);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setPressedCodes((prev) => {
        const next = new Set(prev);
        next.delete(e.code);
        return next;
      });
    };

    const handleBlur = () => setPressedCodes(new Set());

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [subTab, layout, preferences.inputMode, preferences.soundEnabled, preferences.switchType, preferences.soundVolume]);

  const handleSaveKeyEdit = () => {
    if (!layout.isCustom) return;
    const updated: KeyboardLayoutDef = {
      ...layout,
      keys: {
        ...layout.keys,
        [selectedCode]: {
          base: editBase,
          shift: editShift || undefined,
          altGr: editAltGr || undefined,
        },
      },
    };
    onUpdateCustomLayout(updated);
    setRemapSavedMsg(true);
    window.setTimeout(() => setRemapSavedMsg(false), 1600);
  };

  const selectedInfo = editBase ? LETTER_INFO_MAP[editBase] : undefined;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-xl font-bold sm:text-2xl" style={{ color: 'var(--text)' }}>
          {t.tester.heading}
        </h1>

        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl p-1" style={{ backgroundColor: 'var(--surface)' }}>
          {(['live', 'remap', 'shortcuts'] as TesterTab[]).map((tab) => {
            const active = subTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSubTab(tab)}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent-text)' : 'var(--text-muted)',
                }}
              >
                {t.tester.tabs[tab]}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: LIVE KEY TESTER ================= */}
      {subTab === 'live' && (
        <div className="space-y-4">
          {/* Telemetry Readout Row */}
          <div
            className="grid grid-cols-2 gap-3 rounded-2xl border p-4 sm:grid-cols-3 sm:gap-4 sm:p-5 lg:grid-cols-5"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.tester.lastKey}</div>
              <div className="font-script mt-1 text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                {lastEvent ? (lastEvent.output === ' ' ? 'Space' : lastEvent.output) : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.tester.keyCode}</div>
              <div className="font-mono-num mt-2 text-sm font-medium" style={{ color: 'var(--text)' }}>
                {lastEvent?.code ?? '—'}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.tester.activeKeys}</div>
              <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: 'var(--text)' }}>
                {pressedCodes.size}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.tester.peakNkro}</div>
              <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: 'var(--correct)' }}>
                {peakNkro}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.tester.totalPresses}</div>
              <div className="font-mono-num mt-1 text-2xl font-semibold" style={{ color: 'var(--text)' }}>
                {totalPresses}
              </div>
            </div>
          </div>

          {/* Layer Explorer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span style={{ color: 'var(--text-muted)' }}>{t.tester.layer}:</span>
              <div className="flex items-center gap-0.5 rounded-lg p-0.5" style={{ backgroundColor: 'var(--surface)' }}>
                {(['base', 'shift', 'altGr'] as LayerMode[]).map((layer) => (
                  <button
                    key={layer}
                    type="button"
                    onClick={() => setActiveLayer(layer)}
                    className="cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: activeLayer === layer ? 'var(--surface-2)' : 'transparent',
                      color: activeLayer === layer ? 'var(--text)' : 'var(--text-muted)',
                    }}
                  >
                    {t.tester[layer]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span style={{ color: 'var(--text-muted)' }}>
                {everPressed.size} keys tested
              </span>
              <button
                type="button"
                onClick={() => {
                  setEverPressed(new Set());
                  setRecentLog([]);
                  setTotalPresses(0);
                  setPeakNkro(0);
                  setLastEvent(null);
                }}
                className="flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{t.tester.clearLog}</span>
              </button>
            </div>
          </div>

          {/* Virtual Keyboard showing pressed & tested keys */}
          <VirtualKeyboard
            layout={layout}
            activeLayer={activeLayer}
            pressedCodes={pressedCodes}
            selectedCode={lastEvent?.code ?? null}
            showFingerZones={preferences.showFingerZones}
            showTrilingualLegends={preferences.showTrilingualLegends}
            onKeyClick={(code) => {
              const out = getKeyOutput(layout, code, activeLayer === 'shift', activeLayer === 'altGr') ?? code;
              setLastEvent({ code, key: code, output: out, time: Date.now() });
              if (out && out.length === 1) speakLetterOrText(out, layout.language);
            }}
          />

          {/* Recent Press Tape */}
          <div
            className="rounded-xl border px-4 py-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            {recentLog.length === 0 ? (
              <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                {t.tester.pressAnyKey}
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-2" dir="ltr">
                {recentLog.map((ev, i) => (
                  <span
                    key={`${ev.time}-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <span className="font-script font-semibold" style={{ color: 'var(--accent)' }}>
                      {ev.output === ' ' ? '␣' : ev.output}
                    </span>
                    <span className="font-mono-num text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {ev.code.replace('Key', '').replace('Digit', '')}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 2: CUSTOM KEY REMAPPER ================= */}
      {subTab === 'remap' && (
        <div className="space-y-4">
          <div
            className="grid gap-5 rounded-2xl border p-5 lg:grid-cols-12"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="space-y-3 lg:col-span-5">
              <h2 className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
                {t.tester.remapTitle}
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t.tester.remapDesc}
              </p>

              {/* Duplicate current layout as editable custom layout */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <input
                  type="text"
                  value={newLayoutName}
                  onChange={(e) => setNewLayoutName(e.target.value)}
                  placeholder={t.tester.newLayoutName}
                  className="min-w-[160px] flex-1 rounded-lg border px-3 py-1.5 text-xs focus-visible:outline-2"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                    outlineColor: 'var(--accent)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const name = newLayoutName.trim() || `${layout.name.en} Custom`;
                    onCreateCustomLayout(name, layout);
                    setNewLayoutName('');
                  }}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }}
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.tester.createCopy}</span>
                </button>
              </div>

              {layout.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteCustomLayout(layout.id)}
                  className="flex cursor-pointer items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80"
                  style={{ color: 'var(--error)' }}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.tester.deleteLayout}</span>
                </button>
              )}
            </div>

            {/* Selected Key Editor */}
            <div className="space-y-3 lg:col-span-7 lg:border-s lg:ps-5" style={{ borderColor: 'var(--border)' }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                  {t.tester.keyCode}:{' '}
                  <span className="font-mono-num" style={{ color: 'var(--accent)' }}>
                    {selectedCode}
                  </span>
                </div>
                {selectedInfo && (
                  <button
                    type="button"
                    onClick={() => speakLetterOrText(selectedInfo.char, layout.language)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {selectedInfo.name[preferences.uiLang]} ({selectedInfo.phonetic})
                    </span>
                  </button>
                )}
              </div>

              {!layout.isCustom ? (
                <p className="py-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {t.tester.builtinNote}
                </p>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    <label className="space-y-1 text-xs">
                      <span style={{ color: 'var(--text-muted)' }}>{t.tester.baseChar}</span>
                      <input
                        type="text"
                        maxLength={4}
                        value={editBase}
                        onChange={(e) => setEditBase(e.target.value)}
                        className="font-script w-full rounded-lg border px-3 py-2 text-center text-base font-semibold"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                        }}
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span style={{ color: 'var(--text-muted)' }}>{t.tester.shiftChar}</span>
                      <input
                        type="text"
                        maxLength={4}
                        value={editShift}
                        onChange={(e) => setEditShift(e.target.value)}
                        className="font-script w-full rounded-lg border px-3 py-2 text-center text-base font-semibold"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                        }}
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span style={{ color: 'var(--text-muted)' }}>{t.tester.altGrChar}</span>
                      <input
                        type="text"
                        maxLength={4}
                        value={editAltGr}
                        onChange={(e) => setEditAltGr(e.target.value)}
                        className="font-script w-full rounded-lg border px-3 py-2 text-center text-base font-semibold"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                        }}
                      />
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveKeyEdit}
                      className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.save}</span>
                    </button>
                    {remapSavedMsg && (
                      <span className="text-xs font-medium" style={{ color: 'var(--correct)' }}>
                        {t.tester.savedLayout}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          <VirtualKeyboard
            layout={layout}
            activeLayer={activeLayer}
            pressedCodes={new Set()}
            selectedCode={selectedCode}
            showFingerZones={preferences.showFingerZones}
            showTrilingualLegends={preferences.showTrilingualLegends}
            onKeyClick={(code) => setSelectedCode(code)}
          />
          <div className="flex justify-center gap-1">
            {(['base', 'shift', 'altGr'] as LayerMode[]).map((layer) => (
              <button
                key={layer}
                type="button"
                onClick={() => setActiveLayer(layer)}
                className="cursor-pointer rounded-md border px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: activeLayer === layer ? 'var(--surface-2)' : 'var(--surface)',
                  borderColor: activeLayer === layer ? 'var(--accent)' : 'var(--border)',
                  color: activeLayer === layer ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                {t.tester[layer]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 3: SHORTCUTS & RTL/LTR GUIDE ================= */}
      {subTab === 'shortcuts' && (
        <div className="space-y-5">
          <div
            className="overflow-x-auto rounded-2xl border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="border-b px-5 py-4" style={{ borderColor: 'var(--border)' }}>
              <h2 className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
                {t.tester.shortcutsTitle}
              </h2>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                {t.tester.shortcutsDesc}
              </p>
            </div>
            <table className="w-full min-w-[600px] border-collapse text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                  <th className="px-5 py-3 text-start font-semibold">{t.tester.shortcutCol}</th>
                  <th className="px-5 py-3 text-start font-semibold">{t.tester.actionCol}</th>
                  <th className="px-5 py-3 text-start font-semibold">{t.tester.notesCol}</th>
                </tr>
              </thead>
              <tbody>
                {DESKTOP_SHORTCUTS.map((sc) => (
                  <tr key={sc.keys} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                    <td className="px-5 py-3">
                      <kbd
                        className="font-mono-num inline-block rounded-md border px-2 py-1 text-[11px] font-semibold"
                        dir="ltr"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                          color: 'var(--accent)',
                        }}
                      >
                        {sc.keys}
                      </kbd>
                    </td>
                    <td className="px-5 py-3 font-medium" style={{ color: 'var(--text)' }}>
                      {sc.action[preferences.uiLang]}
                    </td>
                    <td className="px-5 py-3" style={{ color: 'var(--text-muted)' }}>
                      {sc.note[preferences.uiLang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* RTL vs LTR Visual Side-by-Side Guide */}
          <div className="grid gap-4 md:grid-cols-2">
            <div
              dir="rtl"
              className="rounded-2xl border p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                RTL · ڕاست بۆ چەپ (کوردی و عەرەبی)
              </div>
              <p className="font-script mt-2 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                بۆ نووسینی کوردی و عەرەبی پێویستە ئاراستەی پەرەگراف RTL بێت تاکو خاڵ (.) و فاریزە (،) و نیشانەی پرسیار (؟) لە کۆتایی ڕستەدا بە ڕێکی دابنرێن.
              </p>
            </div>
            <div
              dir="ltr"
              className="rounded-2xl border p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="text-xs font-semibold" style={{ color: 'var(--hint)' }}>
                LTR · Left-to-Right (English & Code)
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                Use LTR paragraph direction for English text, numbers, URLs, and code so punctuation marks align naturally at the right end of every sentence.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
