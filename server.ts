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

function setCacheEntry(key: string, value: string): void {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  }
  ttsCache.set(key, value);
  if (ttsCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsCache.delete(oldestKey);
    }
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.json({
          audio: null,
          rateLimited: false,
          unavailable: true,
        });
        return;
      }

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
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        res.json({ audio: cached, mimeType: 'audio/wav', cached: true });
        return;
      }

      if (Date.now() < rateLimitedUntil) {
        res.json({
          audio: null,
          rateLimited: true,
          retryAfterMs: rateLimitedUntil - Date.now(),
        });
        return;
      }

      const { style, bcp47 } = getVoiceConfig(lang, isLetter);
      const speechTarget = bcp47
        ? [{ voice: 'Kore', language: bcp47 }]
        : [{ voice: 'Kore' }];

      const interaction = await audioAi.interactions.create({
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

      const audioData = interaction.output_audio?.data;
      const mimeType = interaction.output_audio?.mime_type ?? 'audio/wav';

      if (!audioData) {
        res.json({ audio: null, unavailable: true });
        return;
      }

      setCacheEntry(cacheKey, audioData);
      res.json({ audio: audioData, mimeType });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to generate speech right now.';
      if (isRateLimitError(error, message)) {
        const retryAfterMs = parseRetryAfterMs(message);
        rateLimitedUntil = Date.now() + retryAfterMs;
        res.json({
          audio: null,
          rateLimited: true,
          retryAfterMs,
        });
        return;
      }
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
