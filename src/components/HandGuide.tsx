import { FINGER_ZONE_COLORS } from '../data/layouts';
import { FingerId, LanguageCode } from '../types';

interface HandGuideProps {
  activeFinger: FingerId | null;
  secondaryFinger?: FingerId | null;
  uiLang: LanguageCode;
}

export function HandGuide({ activeFinger, secondaryFinger = null, uiLang }: HandGuideProps) {
  const isLit = (id: FingerId) => activeFinger === id || secondaryFinger === id;
  const fillFor = (id: FingerId) => {
    if (activeFinger === id) return FINGER_ZONE_COLORS[id].border;
    if (secondaryFinger === id) return 'var(--hint)';
    return 'var(--surface-2)';
  };
  const opacityFor = (id: FingerId) => (isLit(id) ? 1 : 0.72);

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-3 px-2 py-2 sm:gap-6 sm:px-4"
      dir="ltr"
      aria-label={activeFinger !== null ? FINGER_ZONE_COLORS[activeFinger].name[uiLang] : 'Hand guide'}
    >
      {/* Left Hand */}
      <svg className="h-auto w-[78px] shrink-0 sm:w-[106px] lg:w-[118px]" viewBox="0 0 118 72" fill="none" aria-hidden="true">
        {/* Palm */}
        <path
          d="M22 46 C22 36, 78 36, 82 46 L82 64 C82 68, 76 70, 52 70 C28 70, 22 68, 22 64 Z"
          fill="var(--surface-2)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        {/* 0: Left Pinky */}
        <rect
          x="18"
          y="21"
          width="12"
          height="28"
          rx="6"
          fill={fillFor(0)}
          opacity={opacityFor(0)}
          stroke={isLit(0) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 1: Left Ring */}
        <rect
          x="33"
          y="10"
          width="13"
          height="36"
          rx="6.5"
          fill={fillFor(1)}
          opacity={opacityFor(1)}
          stroke={isLit(1) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 2: Left Middle */}
        <rect
          x="49"
          y="4"
          width="13"
          height="40"
          rx="6.5"
          fill={fillFor(2)}
          opacity={opacityFor(2)}
          stroke={isLit(2) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 3: Left Index */}
        <rect
          x="65"
          y="11"
          width="13"
          height="35"
          rx="6.5"
          fill={fillFor(3)}
          opacity={opacityFor(3)}
          stroke={isLit(3) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 4: Left Thumb */}
        <rect
          x="84"
          y="34"
          width="24"
          height="13"
          rx="6.5"
          transform="rotate(24 84 34)"
          fill={fillFor(4)}
          opacity={opacityFor(4)}
          stroke={isLit(4) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
      </svg>

      {/* Active Finger Caption */}
      <div className="min-w-0 max-w-[140px] flex-1 text-center sm:min-w-[140px] sm:max-w-none sm:flex-none" dir={uiLang === 'en' || uiLang === 'kmr' ? 'ltr' : 'rtl'}>
        <div
          className="text-xs font-semibold transition-colors"
          style={{
            color: activeFinger !== null ? FINGER_ZONE_COLORS[activeFinger].border : 'var(--text-muted)',
          }}
        >
          {activeFinger !== null
            ? FINGER_ZONE_COLORS[activeFinger].name[uiLang]
            : uiLang === 'ku'
              ? 'پەنجەکانت لە ڕیزی سەرەکی دابنێ'
              : uiLang === 'bad'
                ? 'تلییێن خۆ لسەر ڕێزا سەرەکی دانە'
                : uiLang === 'kmr'
                  ? 'Tiliyên xwe li ser rêza navîn dayne'
                  : uiLang === 'ar'
                    ? 'ضع أصابعك على صف الارتكاز'
                    : 'Rest fingers on home row'}
        </div>
        {secondaryFinger !== null && secondaryFinger !== activeFinger && (
          <div className="mt-0.5 text-[11px]" style={{ color: 'var(--hint)' }}>
            + {FINGER_ZONE_COLORS[secondaryFinger].name[uiLang]}
          </div>
        )}
      </div>

      {/* Right Hand */}
      <svg className="h-auto w-[78px] shrink-0 sm:w-[106px] lg:w-[118px]" viewBox="0 0 118 72" fill="none" aria-hidden="true">
        {/* Palm */}
        <path
          d="M36 46 C36 36, 92 36, 96 46 L96 64 C96 68, 90 70, 66 70 C42 70, 36 68, 36 64 Z"
          fill="var(--surface-2)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        {/* 4: Right Thumb */}
        <rect
          x="10"
          y="44"
          width="24"
          height="13"
          rx="6.5"
          transform="rotate(-24 10 44)"
          fill={fillFor(4)}
          opacity={opacityFor(4)}
          stroke={isLit(4) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 5: Right Index */}
        <rect
          x="40"
          y="11"
          width="13"
          height="35"
          rx="6.5"
          fill={fillFor(5)}
          opacity={opacityFor(5)}
          stroke={isLit(5) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 6: Right Middle */}
        <rect
          x="56"
          y="4"
          width="13"
          height="40"
          rx="6.5"
          fill={fillFor(6)}
          opacity={opacityFor(6)}
          stroke={isLit(6) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 7: Right Ring */}
        <rect
          x="72"
          y="10"
          width="13"
          height="36"
          rx="6.5"
          fill={fillFor(7)}
          opacity={opacityFor(7)}
          stroke={isLit(7) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
        {/* 8: Right Pinky */}
        <rect
          x="88"
          y="21"
          width="12"
          height="28"
          rx="6"
          fill={fillFor(8)}
          opacity={opacityFor(8)}
          stroke={isLit(8) ? 'var(--text)' : 'var(--border)'}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
