import { LanguageCode, SwitchSoundType } from '../types';
import { LETTER_INFO_MAP } from '../data/layouts';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      try {
        audioCtx = new AudioCtx();
      } catch {
        return null;
      }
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

export function speakLetterOrText(text: string, lang: LanguageCode): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) return;
  try {
    window.speechSynthesis.cancel();
    const info = LETTER_INFO_MAP[text];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'en' ? 'en-US' : lang === 'ar' ? 'ar-SA' : lang === 'kmr' ? 'ku' : 'ckb';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    // Fallback gracefully if no Kurdish voice exists on OS
    const voices = window.speechSynthesis.getVoices();
    const targetPrefix = lang === 'ku' || lang === 'bad' ? 'ckb' : lang === 'kmr' ? 'ku' : lang;
    const hasExact = voices.some((v) => v.lang.toLowerCase().startsWith(targetPrefix));
    if (!hasExact && (lang === 'ku' || lang === 'bad')) {
      const arVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
      if (arVoice) {
        utterance.voice = arVoice;
        utterance.lang = arVoice.lang;
      } else if (info) {
        utterance.text = info.name.en;
        utterance.lang = 'en-US';
      }
    } else if (!hasExact && lang === 'kmr') {
      const trVoice = voices.find((v) => v.lang.toLowerCase().startsWith('tr'));
      if (trVoice) {
        utterance.voice = trVoice;
        utterance.lang = trVoice.lang;
      } else {
        utterance.lang = 'en-US';
      }
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore speech errors in headless or restricted contexts
  }
}



