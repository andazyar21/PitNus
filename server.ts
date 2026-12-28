import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type LanguageCode = 'ku' | 'bad' | 'kmr' | 'ar' | 'en';

const VALID_LANGS = new Set<LanguageCode>(['ku', 'bad', 'kmr', 'ar', 'en']);
const MAX_CACHE_ENTRIES = 250;
const ttsCache = new Map<string, string>();
let rateLimitedUntil = 0;

function parseRetryAfterMs(message: string): number {
  const match = message.match(/retry in\s+(?:(\d+)h)?\s*(?:(\d+)m)?\s*(?:(\d+(?:\.\d+)?)s)?/i);
  if (match && (match[1] || match[2] || match[3])) {
    const hours = Number(match[1] || 0);
    const mins = Number(match[2] || 0);
    const secs = Number(match[3] || 0);
    const totalMs = Math.ceil((hours * 3600 + mins * 60 + secs) * 1000);
    if (totalMs > 0) {
      return Math.min(24 * 60 * 60 * 1000, Math.max(60 * 1000, totalMs));
    }
  }
  return 15 * 60 * 1000;
}

function isRateLimitError(error: unknown, message: string): boolean {
  const status = (error as { status?: number; statusCode?: number } | null)?.status
    ?? (error as { status?: number; statusCode?: number } | null)?.statusCode;
  return status === 429 || /\b429\b|rate limit|resource_exhausted|quota/i.test(message);
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

function getVoiceConfig(lang: LanguageCode, isLetter: boolean): {
  style: string;
  bcp47?: string;
} {
  const clarityNote = isLetter
    ? 'clearly and distinctly'
    : 'clearly, smoothly, and at a comfortable pace';
  if (lang === 'ku') {
    return {
      style: `Warm, gentle, natural young woman voice reading Central Kurdish (Sorani) ${clarityNote}.`,
    };
  }
  if (lang === 'bad') {
    return {
      style: `Warm, gentle, natural young woman voice reading Kurdish Badini ${clarityNote}.`,
    };
  }
  if (lang === 'kmr') {
    return {
      style: `Warm, gentle, natural young woman voice reading Kurdish Kurmanji ${clarityNote}.`,
    };
  }
  if (lang === 'ar') {
    return {
      bcp47: 'ar-SA',
      style: `Warm, gentle, natural young woman voice reading Modern Standard Arabic ${clarityNote}.`,
    };
  }
  return {
    bcp47: 'en-US',
    style: `Warm, gentle, natural young woman voice reading English ${clarityNote}.`,
  };
}

function normalizeForFallbackTts(text: string, lang: LanguageCode): {
  tl: string;
  normalized: string;
} {
  if (lang === 'en') {
    return { tl: 'en', normalized: text };
  }
  if (lang === 'ar') {
    return { tl: 'ar', normalized: text };
  }
  if (lang === 'kmr') {
    const mapped = text
      .replace(/î/g, 'i')
      .replace(/Î/g, 'İ')
      .replace(/û/g, 'u')
      .replace(/Û/g, 'U')
      .replace(/ê/g, 'e')
      .replace(/Ê/g, 'E')
      .replace(/w/g, 'v')
      .replace(/W/g, 'V')
      .replace(/q/g, 'k')
      .replace(/Q/g, 'K')
      .replace(/x/g, 'h')
      .replace(/X/g, 'H');
    return { tl: 'tr', normalized: mapped };
  }
  // Sorani (ku) & Badini (bad) mapped cleanly for standard Arabic TTS voice
  const mapped = text
    .replace(/\u200c|\u200d/g, ' ')
    .replace(/ک/g, 'ك')
    .replace(/ی/g, 'ي')
    .replace(/ێ/g, 'ي')
    .replace(/ۆ/g, 'و')
    .replace(/ڵ/g, 'ل')
    .replace(/ڕ/g, 'رّ')
    .replace(/ڤ/g, 'ف')
    .replace(/پ/g, 'ب')
    .replace(/چ/g, 'تش')
    .replace(/ژ/g, 'ج')
    .replace(/گ/g, 'ج')
    .replace(/ئ/g, 'ا')
    .replace(/ە(?=$|[\s،,.;:!?؟])/g, 'ه')
    .replace(/ە/g, 'َ')
    .replace(/،/g, ', ')
    .replace(/؟/g, '? ')
    .replace(/\s+/g, ' ')
    .trim();
  return { tl: 'ar', normalized: mapped || text };
}

function splitTextForTts(text: string, maxLen = 150): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (cleaned.length <= maxLen) return cleaned ? [cleaned] : [];
  const rawParts = cleaned.split(/(?<=[.!?؟،,;:])\s+/);
  const chunks: string[] = [];
  let current = '';
  for (const part of rawParts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if ((current + ' ' + trimmed).trim().length <= maxLen) {
      current = (current + ' ' + trimmed).trim();
    } else {
      if (current) chunks.push(current);
      if (trimmed.length <= maxLen) {
        current = trimmed;
      } else {
        const words = trimmed.split(/\s+/);
        let wordBuf = '';
        for (const w of words) {
          if ((wordBuf + ' ' + w).trim().length <= maxLen) {
            wordBuf = (wordBuf + ' ' + w).trim();
          } else {
            if (wordBuf) chunks.push(wordBuf);
            wordBuf = w.slice(0, maxLen);
          }
        }
        current = wordBuf;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function fetchFallbackMp3(text: string, lang: LanguageCode): Promise<string | null> {
  const { tl, normalized } = normalizeForFallbackTts(text, lang);
  const chunks = splitTextForTts(normalized, 150);
  if (!chunks.length) return null;

  const buffers: Buffer[] = [];
  for (const chunk of chunks) {
    const url = new URL('https://translate.google.com/translate_tts');
    url.searchParams.set('ie', 'UTF-8');
    url.searchParams.set('client', 'tw-ob');
    url.searchParams.set('tl', tl);
    url.searchParams.set('q', chunk);

    const resp = await fetch(url.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'audio/mpeg,*/*',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) {
      return null;
    }
    const arr = await resp.arrayBuffer();
    if (!arr.byteLength) return null;
    buffers.push(Buffer.from(arr));
  }
  return Buffer.concat(buffers).toString('base64');
}

function setCacheEntry(key: string, value: string, mimeType: string): void {
  const packed = `${mimeType}||${value}`;
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  }
  ttsCache.set(key, packed);
  if (ttsCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsCache.delete(oldestKey);
    }
  }
}

function unpackCacheEntry(packed: string): { mimeType: string; audio: string } {
  const idx = packed.indexOf('||');
  if (idx === -1) return { mimeType: 'audio/wav', audio: packed };
  return { mimeType: packed.slice(0, idx), audio: packed.slice(idx + 2) };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const rawLang = typeof req.body?.lang === 'string' ? req.body.lang : '';
      const isLetter = Boolean(req.body?.isLetter);

      if (!rawText) {
        res.status(400).json({ error: 'Text is required.' });
        return;
      }

      if (rawText.length > 2000) {
        res.status(400).json({ error: 'Text is too long to read at once (max 2000 characters).' });
        return;
      }

      if (!VALID_LANGS.has(rawLang as LanguageCode)) {
        res.status(400).json({ error: 'Unsupported language code.' });
        return;
      }

      const lang = rawLang as LanguageCode;
      const cacheKey = `${lang}:${isLetter ? 'L' : 'T'}:${rawText}`;
      const cachedPacked = ttsCache.get(cacheKey);
      if (cachedPacked) {
        const cached = unpackCacheEntry(cachedPacked);
        res.json({ audio: cached.audio, mimeType: cached.mimeType, cached: true });
        return;
      }

      // If Gemini API key is configured and not in quota cooldown, try Gemini neural voice first
      if (process.env.GEMINI_API_KEY && Date.now() >= rateLimitedUntil) {
        try {
          const { style, bcp47 } = getVoiceConfig(lang, isLetter);
          const speechTarget = bcp47
            ? [{ voice: 'Kore', language: bcp47 }]
            : [{ voice: 'Kore' }];

          const interactionPromise = audioAi.interactions.create({
            model: 'gemini-3.8-flash-lite-tts',
            input: [
              {
                type: 'text',
                text: rawText,
                annotations: [
                  {
                    type: 'speech_metadata',
                    style,
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: speechTarget,
            },
            store: false,
          });

          // Prevent SDK internal 429 retry backoff from hanging the HTTP response
          let timeoutId: ReturnType<typeof setTimeout> | null = null;
          const timeoutPromise = new Promise<null>((resolve) => {
            timeoutId = setTimeout(() => resolve(null), 6000);
          });

          // Ensure late rejections after timeout still update cooldown cleanly without unhandled errors
          interactionPromise.catch((err) => {
            const msg = err instanceof Error ? err.message : '';
            if (isRateLimitError(err, msg)) {
              rateLimitedUntil = Math.max(rateLimitedUntil, Date.now() + parseRetryAfterMs(msg));
            }
          });

          const interaction = await Promise.race([interactionPromise, timeoutPromise]);
          if (timeoutId) clearTimeout(timeoutId);

          if (interaction === null) {
            rateLimitedUntil = Math.max(rateLimitedUntil, Date.now() + 5 * 60 * 1000);
          } else {
            const audioData = interaction.output_audio?.data;
            const mimeType = interaction.output_audio?.mime_type ?? 'audio/wav';
            if (audioData) {
              setCacheEntry(cacheKey, audioData, mimeType);
              res.json({ audio: audioData, mimeType });
              return;
            }
          }
        } catch (error) {
          const message =
            error instanceof Error ? error.message : 'Unable to generate speech right now.';
          if (isRateLimitError(error, message)) {
            rateLimitedUntil = Date.now() + parseRetryAfterMs(message);
          }
          // Fall through seamlessly to unlimited female MP3 voice below
        }
      }

      // Unlimited real female MP3 voice fallback (works across all 5 languages)
      const fallbackMp3 = await fetchFallbackMp3(rawText, lang);
      if (fallbackMp3) {
        setCacheEntry(cacheKey, fallbackMp3, 'audio/mpeg');
        res.json({ audio: fallbackMp3, mimeType: 'audio/mpeg', fallback: true });
        return;
      }

      res.json({
        audio: null,
        rateLimited: Date.now() < rateLimitedUntil,
        retryAfterMs: Math.max(0, rateLimitedUntil - Date.now()),
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to generate speech right now.';
      console.error('TTS error:', message);
      res.status(500).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        if (!fs.existsSync(indexPath)) {
          next();
          return;
        }
        const template = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
