import { AudioLine } from '../types';

/**
 * Real Browser Audio Engine using Web Speech API (SpeechSynthesis) + Web Audio API chimes.
 * Generates genuine spoken TOEIC Listening audio (multi-speaker conversations, talks,
 * question-responses, photograph options, and vocabulary pronunciation) with accurate
 * progress tracking, pause/resume/stop, and playback speed control.
 */

export interface AudioPlaybackCallbacks {
  onStart?: () => void;
  onLineChange?: (lineIndex: number, totalLines: number, line: AudioLine) => void;
  onProgress?: (percent: number) => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

class ToeicAudioEngine {
  private isPlaying = false;
  private isPaused = false;
  private activeSessionId = 0;
  private progressTimer: number | null = null;
  private audioCtx: AudioContext | null = null;

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        this.audioCtx = new Ctx();
      }
    }
    return this.audioCtx;
  }

  /**
   * Subtle synthesized feedback tones (correct, wrong, level-up, click).
   */
  public playSoundEffect(type: 'correct' | 'wrong' | 'levelup' | 'boss-hit'): void {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const playTone = (freq: number, start: number, duration: number, gainVal: number, oscType: OscillatorType = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(gainVal, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + duration);
      };

      if (type === 'correct') {
        playTone(523.25, 0, 0.11, 0.08);
        playTone(659.25, 0.08, 0.16, 0.08);
      } else if (type === 'wrong') {
        playTone(260, 0, 0.14, 0.08, 'triangle');
        playTone(210, 0.1, 0.18, 0.08, 'triangle');
      } else if (type === 'boss-hit') {
        playTone(340, 0, 0.09, 0.1, 'sawtooth');
        playTone(680, 0.06, 0.14, 0.08, 'triangle');
      } else if (type === 'levelup') {
        playTone(523.25, 0, 0.12, 0.08);
        playTone(659.25, 0.1, 0.12, 0.08);
        playTone(783.99, 0.2, 0.12, 0.08);
        playTone(1046.5, 0.3, 0.28, 0.09);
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
    lines: AudioLine[],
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
        window.setTimeout(() => speakIndex(idx + 1), 260);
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
