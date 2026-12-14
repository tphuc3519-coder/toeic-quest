import { AudioLine } from '../types';

/**
 * Real Browser Audio Engine using Web Speech API (SpeechSynthesis) + Web Audio API.
 * Powers TOEIC Listening audio, Audio Hub (Stories, Songs, Podcasts), and playful,
 * vibrant synthesized UI/game sound effects with persistent mute control.
 */

export interface PlayableScriptLine {
  speaker: string;
  text: string;
  voiceRole?: AudioLine['voiceRole'];
}

export interface AudioPlaybackCallbacks {
  onStart?: () => void;
  onLineChange?: (
    lineIndex: number,
    totalLines: number,
    line: PlayableScriptLine
  ) => void;
  onProgress?: (percent: number) => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

export type SoundEffectType =
  | 'correct'
  | 'wrong'
  | 'levelup'
  | 'boss-hit'
  | 'click'
  | 'coin'
  | 'combo'
  | 'spooky'
  | 'celebrate'
  | 'music-chord';

const SFX_STORAGE_KEY = 'toeic-quest-sfx-enabled';

class ToeicAudioEngine {
  private isPlaying = false;
  private isPaused = false;
  private activeSessionId = 0;
  private progressTimer: number | null = null;
  private audioCtx: AudioContext | null = null;
  private sfxEnabled: boolean = (() => {
    try {
      const saved = localStorage.getItem(SFX_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  })();

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    try {
      localStorage.setItem(SFX_STORAGE_KEY, String(enabled));
    } catch {
      // ignore
    }
    if (enabled) {
      this.playSoundEffect('click');
    }
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        this.audioCtx = new Ctx();
      }
    }
    return this.audioCtx;
  }

  /**
   * Playful, crisp synthesized Web Audio sound effects.
   */
  public playSoundEffect(type: SoundEffectType, comboStep = 0): void {
    if (!this.sfxEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;

      const playTone = (
        freq: number,
        start: number,
        duration: number,
        gainVal: number,
        oscType: OscillatorType = 'sine',
        endFreq?: number
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, now + start);
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + start + duration);
        }
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.linearRampToValueAtTime(gainVal, now + start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + duration + 0.02);
      };

      switch (type) {
        case 'click':
          // Crisp bubbly pop
          playTone(520, 0, 0.06, 0.045, 'sine', 740);
          break;
        case 'coin':
          // Classic bright 2-note coin clink (B5 -> E6)
          playTone(987.77, 0, 0.08, 0.07, 'triangle');
          playTone(1318.51, 0.065, 0.22, 0.075, 'triangle');
          break;
        case 'correct':
          // Cheerful bright marimba triad (C5 -> E5 -> G5)
          playTone(523.25, 0, 0.1, 0.075, 'triangle');
          playTone(659.25, 0.07, 0.11, 0.08, 'triangle');
          playTone(783.99, 0.14, 0.18, 0.08, 'sine');
          break;
        case 'combo': {
          // Escalating musical pentatonic chime
          const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
          const base = scale[Math.min(comboStep, scale.length - 1)];
          playTone(base, 0, 0.11, 0.08, 'triangle');
          playTone(base * 1.25, 0.07, 0.18, 0.08, 'sine');
          break;
        }
        case 'wrong':
          // Playful soft cartoon "boing-womp"
          playTone(310, 0, 0.14, 0.07, 'triangle', 220);
          playTone(215, 0.11, 0.2, 0.07, 'sawtooth', 155);
          break;
        case 'boss-hit':
          playTone(380, 0, 0.09, 0.095, 'sawtooth', 180);
          playTone(740, 0.05, 0.15, 0.08, 'triangle', 920);
          break;
        case 'spooky':
          // Fun playful eerie mystery shimmer for Horror/Mystery stories
          playTone(466.16, 0, 0.35, 0.055, 'sine', 440);
          playTone(311.13, 0.12, 0.45, 0.055, 'triangle', 293.66);
          playTone(622.25, 0.24, 0.4, 0.04, 'sine', 587.33);
          break;
        case 'music-chord':
          // Warm acoustic-synth chord arpeggio for Song Lounge
          playTone(261.63, 0, 0.35, 0.055, 'triangle');
          playTone(329.63, 0.08, 0.35, 0.055, 'triangle');
          playTone(392.0, 0.16, 0.38, 0.06, 'sine');
          playTone(523.25, 0.24, 0.45, 0.06, 'sine');
          break;
        case 'celebrate':
        case 'levelup':
          // Joyful 5-note victory fanfare!
          playTone(523.25, 0, 0.11, 0.08, 'triangle');
          playTone(659.25, 0.09, 0.11, 0.08, 'triangle');
          playTone(783.99, 0.18, 0.11, 0.085, 'triangle');
          playTone(1046.5, 0.27, 0.14, 0.09, 'sine');
          playTone(1318.51, 0.39, 0.32, 0.09, 'sine');
          break;
      }
    } catch {
      // Ignore audio context autoplay errors
    }
  }

  private pickVoice(role: AudioLine['voiceRole']): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    if (enVoices.length === 0) return voices[0] ?? null;

    if (role === 'female') {
      return (
        enVoices.find((v) => /zira|samantha|aria|jenny|female|google us english/i.test(v.name)) ??
        enVoices[0]
      );
    }
    if (role === 'male') {
      return (
        enVoices.find((v) => /david|mark|guy|daniel|alex|male|george/i.test(v.name)) ??
        enVoices[Math.min(1, enVoices.length - 1)]
      );
    }
    return enVoices.find((v) => /us|gb/i.test(v.lang)) ?? enVoices[0];
  }

  public speakWord(word: string, rate = 0.95): void {
    if (!this.isSupported()) return;
    this.stop();
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = 'en-US';
    utter.rate = rate;
    const voice = this.pickVoice('narrator');
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  }

  public playScript(
    lines: PlayableScriptLine[],
    rate = 1.0,
    callbacks: AudioPlaybackCallbacks = {}
  ): void {
    if (!this.isSupported()) {
      callbacks.onError?.('Speech synthesis is unavailable in this browser. View the transcript below.');
      return;
    }

    this.stop();
    const sessionId = ++this.activeSessionId;
    this.isPlaying = true;
    this.isPaused = false;
    callbacks.onStart?.();

    const totalChars = Math.max(1, lines.reduce((sum, l) => sum + l.text.length, 0));
    let completedChars = 0;

    const speakIndex = (idx: number) => {
      if (sessionId !== this.activeSessionId) return;
      if (idx >= lines.length) {
        this.isPlaying = false;
        this.isPaused = false;
        this.clearProgressTimer();
        callbacks.onProgress?.(100);
        callbacks.onEnd?.();
        return;
      }

      const line = lines[idx];
      callbacks.onLineChange?.(idx, lines.length, line);

      const utter = new SpeechSynthesisUtterance(line.text);
      utter.lang = 'en-US';
      utter.rate = rate;
      utter.pitch = line.voiceRole === 'female' ? 1.12 : line.voiceRole === 'male' ? 0.9 : 1.0;

      const voice = this.pickVoice(line.voiceRole);
      if (voice) utter.voice = voice;

      const estimatedMs = Math.max(800, (line.text.length / (14 * rate)) * 1000);
      const lineStart = Date.now();
      this.clearProgressTimer();
      this.progressTimer = window.setInterval(() => {
        if (sessionId !== this.activeSessionId || this.isPaused) return;
        const elapsedFraction = Math.min(0.95, (Date.now() - lineStart) / estimatedMs);
        const currentChars = completedChars + line.text.length * elapsedFraction;
        callbacks.onProgress?.(Math.min(99, Math.round((currentChars / totalChars) * 100)));
      }, 120);

      utter.onend = () => {
        if (sessionId !== this.activeSessionId) return;
        this.clearProgressTimer();
        completedChars += line.text.length;
        callbacks.onProgress?.(Math.min(100, Math.round((completedChars / totalChars) * 100)));
        window.setTimeout(() => speakIndex(idx + 1), 240);
      };

      utter.onerror = (ev) => {
        if (sessionId !== this.activeSessionId) return;
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        this.clearProgressTimer();
        this.isPlaying = false;
        callbacks.onError?.(`Audio playback error (${ev.error}). You can retry or read the transcript.`);
      };

      window.speechSynthesis.speak(utter);
    };

    speakIndex(0);
  }

  public pause(): void {
    if (!this.isSupported() || !this.isPlaying || this.isPaused) return;
    window.speechSynthesis.pause();
    this.isPaused = true;
  }

  public resume(): void {
    if (!this.isSupported() || !this.isPlaying || !this.isPaused) return;
    window.speechSynthesis.resume();
    this.isPaused = false;
  }

  public stop(): void {
    this.activeSessionId += 1;
    this.isPlaying = false;
    this.isPaused = false;
    this.clearProgressTimer();
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  private clearProgressTimer(): void {
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }
}

export const audioEngine = new ToeicAudioEngine();
