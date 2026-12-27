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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-4xl space-y-4 rounded-2xl border p-5"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        {/* Non-print toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.cert.editName}:
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="rounded-lg border px-3 py-1.5 text-sm font-medium focus-visible:outline-2"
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
              className="flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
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
          className="rounded-xl border-2 border-[#b89242] bg-[#fcfaf4] p-8 text-[#1a1d24] sm:p-12"
          dir={uiLang === 'en' || uiLang === 'kmr' ? 'ltr' : 'rtl'}
        >
          <div className="border border-[#d8c494] p-6 text-center sm:p-10">
            <div className="text-xs font-semibold tracking-wider text-[#8c6c2a]">
              {t.cert.subtitle}
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#14171d] sm:text-4xl">
              {t.cert.title}
            </h2>
            <div className="mx-auto my-5 h-[2px] w-24 bg-[#b89242]" />

            <p className="text-sm text-[#575c68]">{t.cert.awardedTo}</p>
            <div className="font-display mt-2 text-3xl font-bold text-[#9c6f19]">
              {recipientName || result.profileName}
            </div>
            <p className="mt-3 text-sm text-[#4a4f5a]">
              {t.cert.hasCompleted} — <strong>{layout.name[uiLang]}</strong>
            </p>

            <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-4 border-y border-[#dfd4ba] py-5">
              <div>
                <div className="text-xs text-[#696f7d]">{t.cert.speed}</div>
                <div className="font-mono-num mt-1 text-3xl font-bold text-[#14171d]">
                  {result.wpm} <span className="text-xs font-normal">WPM</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-[#696f7d]">{t.cert.accuracy}</div>
                <div className="font-mono-num mt-1 text-3xl font-bold text-[#1a7a47]">
                  {result.accuracy}%
                </div>
              </div>
              <div>
                <div className="text-xs text-[#696f7d]">{t.cert.gradeLabel}</div>
                <div className="font-display mt-1 text-3xl font-bold text-[#9c6f19]">
                  {result.grade}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 text-xs text-[#5d6370]">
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
