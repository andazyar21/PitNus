import { LanguageCode, SwitchSoundType } from '../types';
import { LETTER_INFO_MAP } from '../data/layouts';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playKeySound(
  type: SwitchSoundType,
  volume: number,
  isModifier = false
): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;

  const now = ctx.currentTime;
  const masterGain = Math.min(1, Math.max(0.02, volume)) * 0.25;

  // Short filtered noise burst for keycap thock/click
  const bufferSize = Math.floor(ctx.sampleRate * (type === 'clicky' ? 0.032 : 0.045));
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  if (type === 'clicky') {
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isModifier ? 2600 : 3400 + Math.random() * 300, now);
    filter.Q.setValueAtTime(1.8, now);
  } else if (type === 'tactile') {
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isModifier ? 1100 : 1450 + Math.random() * 180, now);
  } else {
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isModifier ? 680 : 880 + Math.random() * 120, now);
  }

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(masterGain, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);

  // Subtle body resonance oscillator for tactile / mechanical bottom-out
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = type === 'clicky' ? 'triangle' : 'sine';
  const baseFreq = isModifier ? 120 : type === 'clicky' ? 280 : type === 'tactile' ? 180 : 140;
  osc.frequency.setValueAtTime(baseFreq + Math.random() * 22, now);
  osc.frequency.exponentialRampToValueAtTime(62, now + 0.036);

  oscGain.gain.setValueAtTime(masterGain * (type === 'linear' ? 0.55 : 0.7), now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

export function playErrorTone(volume: number): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(145, now + 0.09);

  gain.gain.setValueAtTime(Math.min(1, volume) * 0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

export function playCompleteChime(volume: number): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = now + idx * 0.075;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(Math.min(1, volume) * 0.09, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.26);
  });
}

let activeAudio: HTMLAudioElement | null = null;
let sharedAudioEl: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeStateListener: ((state: 'idle' | 'loading' | 'playing') => void) | null = null;
let activeFallbackRunId = 0;
let activeUtterances = new Set<SpeechSynthesisUtterance>();
let fallbackStartTimer: number | null = null;

const clientSpeechCache = new Map<string, string>();
const MAX_CLIENT_CACHE = 160;

// Clear any stale cooldown key from earlier versions
if (typeof window !== 'undefined') {
  try {
    localStorage.removeItem('pitnus_tts_cooldown_v1');
  } catch {
    // Ignore storage errors
  }
}

// Preload browser voices so female voices are ready for offline fallback
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      window.speechSynthesis.getVoices();
    });
  } catch {
    // Ignore restricted contexts
  }
}

// Silent 44-byte WAV used only to unlock the HTMLAudioElement inside a user click gesture
const SILENT_WAV =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function getSharedAudio(): HTMLAudioElement {
  if (!sharedAudioEl) {
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
  }
  return sharedAudioEl;
}

function unlockAudioElement(): void {
  try {
    const el = getSharedAudio();
    el.src = SILENT_WAV;
    const p = el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  } catch {
    // Ignore autoplay unlock errors
  }
}

const FEMALE_VOICE_HINTS = [
  'female', 'woman', 'girl', 'natural', 'online', 'kore', 'zephyr', 'aoede',
  'aria', 'jenny', 'emma', 'sonia', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'zira',
  'hazel', 'susan', 'libby', 'maya', 'ava', 'allison', 'serena', 'veena', 'clara', 'neerja',
  'hoda', 'salma', 'laila', 'fatima', 'amira', 'noura', 'rana', 'mariam', 'zariyah', 'layla', 'amina',
  'yelda', 'filiz', 'emel', 'seda', 'ayla', 'google uk english female', 'google us english',
];

const MALE_VOICE_HINTS = [
  'male', 'man', 'boy', 'david', 'mark', 'george', 'daniel', 'oliver', 'alex', 'fred', 'james', 'ryan',
  'maged', 'tarik', 'naayf', 'shakir', 'hamed', 'hamdan', 'omar', 'tolga', 'mehmet', 'ahmet',
];

function pickFemaleBrowserVoice(lang: LanguageCode): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const targetPrefixes =
    lang === 'ku' || lang === 'bad'
      ? ['ckb', 'ku', 'ar', 'en']
      : lang === 'kmr'
        ? ['ku', 'tr', 'en']
        : lang === 'ar'
          ? ['ar', 'en']
          : ['en'];

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const vLang = v.lang.toLowerCase();
    const vName = v.name.toLowerCase();
    const langIdx = targetPrefixes.findIndex((p) => vLang.startsWith(p));
    if (langIdx === -1) return -100;
    let score = (targetPrefixes.length - langIdx) * 40;
    if (vName.includes('online') || vName.includes('natural')) score += 14;
    if (FEMALE_VOICE_HINTS.some((h) => vName.includes(h))) score += 24;
    if (MALE_VOICE_HINTS.some((h) => vName.includes(h))) score -= 35;
    if (v.localService) score += 2;
    return score;
  };

  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -1;
  for (const v of voices) {
    const s = scoreVoice(v);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return best;
}

function splitIntoSpeechChunks(text: string, maxLen = 140): string[] {
  if (text.length <= maxLen) return [text];
  const rawParts = text.split(/(?<=[.!?؟،,;:])\s+/);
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
            wordBuf = w;
          }
        }
        current = wordBuf;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks.length ? chunks : [text];
}

function speakWithBrowserFallback(
  text: string,
  spokenKurdishName: string,
  lang: LanguageCode,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  const runId = ++activeFallbackRunId;
  try {
    const needsCancel = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (needsCancel) {
      window.speechSynthesis.cancel();
    }

    const startSpeech = () => {
      if (runId !== activeFallbackRunId) return;
      const info = LETTER_INFO_MAP[text];
      const chosen = pickFemaleBrowserVoice(lang);
      let finalText = text;
      let finalLang = chosen ? chosen.lang : 'en-US';

      if (chosen) {
        const chosenPrefix = chosen.lang.toLowerCase();
        if ((lang === 'ku' || lang === 'bad') && spokenKurdishName !== text) {
          finalText =
            chosenPrefix.startsWith('en') && info
              ? info.name.en.replace(/\s*\(.*?\)\s*/g, '').trim()
              : spokenKurdishName;
        }
      } else if (info && (lang === 'ku' || lang === 'bad')) {
        finalText = info.name.en.replace(/\s*\(.*?\)\s*/g, '').trim() || text;
        finalLang = 'en-US';
      }

      const chunks = splitIntoSpeechChunks(finalText);
      let idx = 0;

      const speakNext = () => {
        if (runId !== activeFallbackRunId) return;
        if (idx >= chunks.length) {
          activeUtterances.clear();
          onEnd?.();
          return;
        }
        const utterance = new SpeechSynthesisUtterance(chunks[idx]);
        activeUtterances.add(utterance); // Retain strong reference to prevent Chrome GC cutoff
        idx += 1;
        utterance.lang = finalLang;
        if (chosen) utterance.voice = chosen;
        utterance.rate = 0.93;
        utterance.pitch = 1.1;
        utterance.onend = () => {
          activeUtterances.delete(utterance);
          if (runId !== activeFallbackRunId) return;
          speakNext();
        };
        utterance.onerror = () => {
          activeUtterances.delete(utterance);
          if (runId !== activeFallbackRunId) return;
          onEnd?.();
        };
        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    };

    if (needsCancel) {
      fallbackStartTimer = window.setTimeout(startSpeech, 45);
    } else {
      startSpeech();
    }
  } catch {
    if (runId === activeFallbackRunId) onEnd?.();
  }
}

export function stopSpeaking(): void {
  activeFallbackRunId += 1;
  activeUtterances.clear();
  if (fallbackStartTimer !== null) {
    window.clearTimeout(fallbackStartTimer);
    fallbackStartTimer = null;
  }
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
    } catch {
      // Ignore pause errors
    }
    activeAudio = null;
  }
  if (activeStateListener) {
    const prev = activeStateListener;
    activeStateListener = null;
    prev('idle');
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speech cancel errors
    }
  }
}

export interface SpeakOptions {
  isLetter?: boolean;
  preferLocal?: boolean;
  onStateChange?: (state: 'idle' | 'loading' | 'playing') => void;
}

export function speakLetterOrText(
  text: string,
  lang: LanguageCode,
  options?: SpeakOptions
): void {
  const cleaned = text.trim();
  if (typeof window === 'undefined' || !cleaned) {
    options?.onStateChange?.('idle');
    return;
  }

  stopSpeaking();
  activeStateListener = options?.onStateChange ?? null;

  const isLetter = options?.isLetter ?? cleaned.length <= 2;
  const info = isLetter ? LETTER_INFO_MAP[cleaned] : undefined;
  const textToRead =
    isLetter && info && (lang === 'ku' || lang === 'bad')
      ? info.name[lang].replace(/\s*\(.*?\)\s*/g, '').trim() || cleaned
      : cleaned;

  const cacheKey = `${lang}:${isLetter ? 'L' : 'T'}:${textToRead}`;

  const notifyDone = () => {
    if (activeStateListener === options?.onStateChange) {
      activeStateListener = null;
    }
    options?.onStateChange?.('idle');
  };

  const playDataUrl = (dataUrl: string) => {
    const audio = getSharedAudio();
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      notifyDone();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      speakWithBrowserFallback(cleaned, textToRead, lang, notifyDone);
    };
    audio.src = dataUrl;
    audio.currentTime = 0;
    options?.onStateChange?.('playing');
    audio.play().catch(() => {
      if (activeAudio === audio) activeAudio = null;
      speakWithBrowserFallback(cleaned, textToRead, lang, notifyDone);
    });
  };

  // Always play instantly from client cache if available
  const cachedUrl = clientSpeechCache.get(cacheKey);
  if (cachedUrl) {
    playDataUrl(cachedUrl);
    return;
  }

  // Unlock shared HTMLAudioElement synchronously inside the user gesture before fetching
  if (!options?.preferLocal) {
    unlockAudioElement();
  }

  // For rapid auto-pronounce keypresses, prefer instant local voice to avoid fetch latency
  if (options?.preferLocal) {
    options?.onStateChange?.('playing');
    speakWithBrowserFallback(cleaned, textToRead, lang, notifyDone);
    return;
  }

  const controller = new AbortController();
  activeAbort = controller;
  options?.onStateChange?.('loading');

  fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: textToRead,
      lang,
      isLetter,
    }),
    signal: controller.signal,
  })
    .then(async (res) => {
      if (!res.ok) {
        return { audio: null as string | null, mimeType: 'audio/mpeg' };
      }
      const data = (await res.json()) as {
        audio?: string | null;
        mimeType?: string;
      };
      return { audio: data.audio ?? null, mimeType: data.mimeType || 'audio/mpeg' };
    })
    .then(({ audio, mimeType }) => {
      if (controller.signal.aborted) return;
      if (activeAbort === controller) activeAbort = null;
      if (!audio) {
        options?.onStateChange?.('playing');
        speakWithBrowserFallback(cleaned, textToRead, lang, notifyDone);
        return;
      }
      const dataUrl = `data:${mimeType};base64,${audio}`;
      if (clientSpeechCache.size >= MAX_CLIENT_CACHE) {
        const oldest = clientSpeechCache.keys().next().value;
        if (oldest !== undefined) clientSpeechCache.delete(oldest);
      }
      clientSpeechCache.set(cacheKey, dataUrl);
      playDataUrl(dataUrl);
    })
    .catch((err) => {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (activeAbort === controller) activeAbort = null;
      options?.onStateChange?.('playing');
      speakWithBrowserFallback(cleaned, textToRead, lang, notifyDone);
    });
}



