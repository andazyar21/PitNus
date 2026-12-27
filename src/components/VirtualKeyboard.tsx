import {
  ARABIC_101_LAYOUT,
  ENGLISH_QWERTY_LAYOUT,
  FINGER_ZONE_COLORS,
  KEYBOARD_ROWS,
  KURDISH_WINDOWS_LAYOUT,
} from '../data/layouts';
import { KeyboardLayoutDef, LayerMode, PerKeyTelemetry } from '../types';

interface VirtualKeyboardProps {
  layout: KeyboardLayoutDef;
  activeLayer: LayerMode;
  pressedCodes: Set<string>;
  targetCode?: string | null;
  targetModifier?: 'shift' | 'altGr' | null;
  errorCode?: string | null;
  selectedCode?: string | null;
  showFingerZones?: boolean;
  showTrilingualLegends?: boolean;
  heatmapStats?: Record<string, PerKeyTelemetry>;
  onKeyClick?: (code: string) => void;
  compact?: boolean;
}

function getHeatmapColor(stat?: PerKeyTelemetry): string | null {
  if (!stat) return null;
  const total = stat.hits + stat.misses;
  if (total === 0) return null;
  const errRate = stat.misses / total;
  if (errRate === 0) return 'rgba(47, 191, 113, 0.24)';
  if (errRate < 0.08) return 'rgba(132, 204, 22, 0.24)';
  if (errRate < 0.18) return 'rgba(229, 160, 62, 0.28)';
  if (errRate < 0.3) return 'rgba(249, 115, 22, 0.34)';
  return 'rgba(232, 93, 93, 0.42)';
}

export function VirtualKeyboard({
  layout,
  activeLayer,
  pressedCodes,
  targetCode = null,
  targetModifier = null,
  errorCode = null,
  selectedCode = null,
  showFingerZones = true,
  showTrilingualLegends = true,
  heatmapStats,
  onKeyClick,
  compact = false,
}: VirtualKeyboardProps) {
  const rowGap = compact ? 'gap-1' : 'gap-1.5';
  const keyHeight = compact ? 'h-9 sm:h-10' : 'h-11 sm:h-[52px]';

  return (
    <div
      dir="ltr"
      className="mx-auto w-full overflow-x-auto pb-1"
      aria-label="Interactive mechanical keyboard"
    >
      <div
        className={`mx-auto min-w-[680px] max-w-[980px] rounded-2xl border ${compact ? 'p-2.5 sm:p-3' : 'p-3 sm:p-4'}`}
        style={{
          backgroundColor: 'var(--chassis)',
          borderColor: 'var(--chassis-border)',
        }}
      >
        <div className={`flex flex-col ${rowGap}`}>
          {KEYBOARD_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className={`flex w-full ${rowGap}`}>
              {row.map((keyDef) => {
                const mapping = layout.keys[keyDef.code];
                const isPressed = pressedCodes.has(keyDef.code);
                const isTarget = targetCode === keyDef.code;
                const isShiftTarget =
                  targetModifier === 'shift' &&
                  (keyDef.code === 'ShiftLeft' || keyDef.code === 'ShiftRight');
                const isAltTarget =
                  targetModifier === 'altGr' && keyDef.code === 'AltRight';
                const isError = errorCode === keyDef.code;
                const isSelected = selectedCode === keyDef.code;

                // Resolve primary & secondary legends
                const primaryChar = mapping
                  ? activeLayer === 'altGr'
                    ? mapping.altGr || ''
                    : activeLayer === 'shift'
                      ? mapping.shift || ''
                      : mapping.base
                  : keyDef.defaultLabel || '';

                const shiftPreview =
                  mapping && activeLayer === 'base' && mapping.shift && mapping.shift !== mapping.base
                    ? mapping.shift
                    : '';

                const kuLegend =
                  layout.language !== 'ku' && layout.language !== 'bad' && showTrilingualLegends && !keyDef.isModifier
                    ? KURDISH_WINDOWS_LAYOUT.keys[keyDef.code]?.base
                    : '';
                const arLegend =
                  layout.language !== 'ar' && showTrilingualLegends && !keyDef.isModifier
                    ? ARABIC_101_LAYOUT.keys[keyDef.code]?.base
                    : '';
                const enLegendBase = ENGLISH_QWERTY_LAYOUT.keys[keyDef.code]?.base;
                const enLegend =
                  layout.language !== 'en' &&
                  showTrilingualLegends &&
                  !keyDef.isModifier &&
                  (layout.language !== 'kmr' ||
                    mapping?.base?.toLowerCase() !== enLegendBase?.toLowerCase())
                    ? enLegendBase?.toUpperCase()
                    : '';

                const fingerColor = FINGER_ZONE_COLORS[keyDef.finger].border;
                const heatColor = heatmapStats ? getHeatmapColor(heatmapStats[keyDef.code]) : null;
                const stat = heatmapStats?.[keyDef.code];
                const totalHits = stat ? stat.hits + stat.misses : 0;
                const accPct = totalHits > 0 ? Math.round(((stat?.hits ?? 0) / totalHits) * 100) : null;

                // Determine key surface styling
                let bgStyle: string | undefined;
                let borderStyle: string | undefined;
                let textStyle: string | undefined;

                if (isError) {
                  bgStyle = 'var(--error)';
                  borderStyle = 'var(--error)';
                  textStyle = '#ffffff';
                } else if (isTarget) {
                  bgStyle = 'var(--accent)';
                  borderStyle = 'var(--accent)';
                  textStyle = 'var(--accent-text)';
                } else if (isShiftTarget || isAltTarget) {
                  bgStyle = 'var(--hint)';
                  borderStyle = 'var(--hint)';
                  textStyle = '#ffffff';
                } else if (isPressed) {
                  bgStyle = 'var(--accent-soft)';
                  borderStyle = 'var(--accent)';
                } else if (heatColor) {
                  bgStyle = heatColor;
                } else if (isSelected) {
                  borderStyle = 'var(--accent)';
                  bgStyle = 'var(--accent-soft)';
                }

                const isHomeBump = keyDef.code === 'KeyF' || keyDef.code === 'KeyJ';

                return (
                  <button
                    key={keyDef.code}
                    type="button"
                    onClick={() => onKeyClick?.(keyDef.code)}
                    style={{
                      flex: `${keyDef.width ?? 1} 1 0%`,
                      backgroundColor: bgStyle,
                      borderColor: borderStyle,
                      color: textStyle,
                    }}
                    className={[
                      'keycap relative flex select-none flex-col items-center justify-center rounded-lg px-1 font-medium focus-visible:outline-2',
                      keyHeight,
                      keyDef.isModifier ? 'keycap-mod text-[11px] font-semibold' : '',
                      isPressed ? 'keycap-pressed' : '',
                      isError ? 'animate-error-shake' : '',
                      onKeyClick ? 'cursor-pointer' : 'cursor-default',
                    ].join(' ')}
                    title={
                      stat
                        ? `${keyDef.code}: ${stat.hits} hits / ${stat.misses} misses`
                        : keyDef.code
                    }
                  >
                    {/* Finger zone thin bottom hairline */}
                    {showFingerZones && !keyDef.isModifier && !isTarget && !isError && !heatColor && (
                      <span
                        className="pointer-events-none absolute inset-x-1.5 bottom-[3px] h-[2px] rounded-full opacity-55"
                        style={{ backgroundColor: fingerColor }}
                        aria-hidden="true"
                      />
                    )}

                    {/* Top-left secondary corner: English or Shift preview */}
                    {!keyDef.isModifier && keyDef.code !== 'Space' && (
                      <span
                        className="pointer-events-none absolute left-1.5 top-1 text-[9px] leading-none opacity-65"
                        style={{
                          color: isTarget || isError || isShiftTarget ? 'inherit' : 'var(--keycap-sub)',
                        }}
                      >
                        {showTrilingualLegends && enLegend ? enLegend : shiftPreview}
                      </span>
                    )}

                    {/* Top-right secondary corner: Shift / Kurdish / Arabic */}
                    {!keyDef.isModifier && keyDef.code !== 'Space' && (
                      <span
                        className="font-script pointer-events-none absolute right-1.5 top-1 text-[10px] leading-none opacity-70"
                        style={{
                          color: isTarget || isError || isShiftTarget ? 'inherit' : 'var(--keycap-sub)',
                        }}
                      >
                        {activeLayer === 'base' && mapping?.shift && mapping.shift !== mapping.base
                          ? mapping.shift
                          : ''}
                      </span>
                    )}

                    {/* Primary character legend */}
                    <span
                      className={`leading-none ${
                        keyDef.isModifier
                          ? 'text-[11px] tracking-wide'
                          : keyDef.code === 'Space'
                            ? 'text-[11px] tracking-wider opacity-60'
                            : layout.language === 'en' || layout.language === 'kmr'
                              ? 'font-display font-semibold'
                              : 'font-script font-semibold'
                      }`}
                      style={
                        !keyDef.isModifier && keyDef.code !== 'Space'
                          ? { fontSize: `calc(${compact ? 14 : 17}px * var(--legend-scale))` }
                          : undefined
                      }
                    >
                      {keyDef.code === 'Space'
                        ? layout.name[layout.language].split(' ')[0]
                        : primaryChar || (activeLayer !== 'base' ? '·' : '')}
                    </span>

                    {/* Bottom-right trilingual corner (KU or AR when secondary) */}
                    {showTrilingualLegends && !keyDef.isModifier && keyDef.code !== 'Space' && !heatmapStats && (
                      <span
                        className="font-script pointer-events-none absolute bottom-1 right-1.5 text-[9px] leading-none opacity-55"
                        style={{
                          color: isTarget || isError || isShiftTarget ? 'inherit' : 'var(--keycap-sub)',
                        }}
                      >
                        {layout.language === 'ku' || layout.language === 'bad'
                          ? arLegend !== mapping?.base ? arLegend : ''
                          : layout.language === 'ar'
                            ? kuLegend !== mapping?.base ? kuLegend : ''
                            : kuLegend}
                      </span>
                    )}

                    {/* Heatmap accuracy % readout */}
                    {heatmapStats && accPct !== null && !keyDef.isModifier && (
                      <span className="font-mono-num pointer-events-none absolute bottom-0.5 right-1 text-[8px] font-semibold opacity-80">
                        {accPct}%
                      </span>
                    )}

                    {/* Tactile homing bar for F & J */}
                    {isHomeBump && (
                      <span
                        className="pointer-events-none absolute bottom-[5px] h-[2px] w-3 rounded-full opacity-75"
                        style={{ backgroundColor: isTarget ? 'var(--accent-text)' : 'var(--accent)' }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
