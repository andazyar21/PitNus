import { useState } from 'react';
import { Printer, X } from 'lucide-react';
import { TranslationDict } from '../data/i18n';
import { KeyboardLayoutDef, LanguageCode, TestResult } from '../types';

interface CertificateModalProps {
  t: TranslationDict;
  uiLang: LanguageCode;
  result: TestResult;
  layout: KeyboardLayoutDef;
  onClose: () => void;
}

export function CertificateModal({
  t,
  uiLang,
  result,
  layout,
  onClose,
}: CertificateModalProps) {
  const [recipientName, setRecipientName] = useState<string>(result.profileName);

  const formattedDate = new Date(result.timestamp).toLocaleDateString(
    uiLang === 'en' ? 'en-US' : uiLang === 'kmr' ? 'ku' : uiLang === 'ar' ? 'ar-IQ' : 'ku-IQ',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-2.5 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-4xl space-y-4 rounded-2xl border p-3.5 sm:p-5"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        {/* Non-print toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:flex-none">
            <label className="text-xs whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              {t.cert.editName}:
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="min-w-0 flex-1 rounded-lg border px-3 py-1.5 text-sm font-medium focus-visible:outline-2 sm:w-52 sm:flex-none"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
                outlineColor: 'var(--accent)',
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold sm:px-4"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.cert.printNow}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex cursor-pointer items-center justify-center rounded-lg border p-2"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
              aria-label={t.close}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Framed Certificate */}
        <div
          id="printable-certificate"
          className="rounded-xl border-2 border-[#b89242] bg-[#fcfaf4] p-4 text-[#1a1d24] sm:p-8 lg:p-12"
          dir={uiLang === 'en' || uiLang === 'kmr' ? 'ltr' : 'rtl'}
        >
          <div className="border border-[#d8c494] p-4 text-center sm:p-6 lg:p-10">
            <div className="text-[11px] font-semibold tracking-wider text-[#8c6c2a] sm:text-xs">
              {t.cert.subtitle}
            </div>
            <h2 className="font-display mt-3 text-xl font-bold text-[#14171d] sm:text-3xl lg:text-4xl">
              {t.cert.title}
            </h2>
            <div className="mx-auto my-4 h-[2px] w-20 bg-[#b89242] sm:my-5 sm:w-24" />

            <p className="text-xs text-[#575c68] sm:text-sm">{t.cert.awardedTo}</p>
            <div className="font-display mt-2 break-words text-xl font-bold text-[#9c6f19] sm:text-3xl">
              {recipientName || result.profileName}
            </div>
            <p className="mt-3 text-xs text-[#4a4f5a] sm:text-sm">
              {t.cert.hasCompleted} — <strong>{layout.name[uiLang]}</strong>
            </p>

            <div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-3 border-y border-[#dfd4ba] py-4 sm:mt-8 sm:grid-cols-3 sm:gap-4 sm:py-5">
              <div>
                <div className="text-xs text-[#696f7d]">{t.cert.speed}</div>
                <div className="font-mono-num mt-1 text-2xl font-bold text-[#14171d] sm:text-3xl">
                  {result.wpm} <span className="text-xs font-normal">WPM</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-[#696f7d]">{t.cert.accuracy}</div>
                <div className="font-mono-num mt-1 text-2xl font-bold text-[#1a7a47] sm:text-3xl">
                  {result.accuracy}%
                </div>
              </div>
              <div>
                <div className="text-xs text-[#696f7d]">{t.cert.gradeLabel}</div>
                <div className="font-display mt-1 text-2xl font-bold text-[#9c6f19] sm:text-3xl">
                  {result.grade}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 text-xs text-[#5d6370] sm:mt-8">
              <div className="text-start">
                <div>{t.cert.dateLabel}: {formattedDate}</div>
                <div className="font-mono-num mt-1">
                  {t.cert.verificationCode}: {result.verificationCode}
                </div>
              </div>
              <div className="border-t border-[#b89242] px-6 pt-2 font-semibold text-[#1a1d24]">
                {t.cert.signature}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
