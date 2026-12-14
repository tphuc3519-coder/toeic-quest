import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, FileText, AlertCircle } from 'lucide-react';
import { AudioLine } from '../../types';
import { audioEngine } from '../../utils/audioEngine';

interface AudioPlayerProps {
  script: AudioLine[];
  allowTranscript?: boolean;
  autoStopKey?: string;
  compact?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  script,
  allowTranscript = false,
  autoStopKey,
  compact = false,
}) => {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused' | 'ended'>('idle');
  const [progress, setProgress] = useState(0);
  const [rate, setRate] = useState<number>(1.0);
  const [activeSpeaker, setActiveSpeaker] = useState<string>('');
  const [showTranscript, setShowTranscript] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const supported = audioEngine.isSupported();

  useEffect(() => {
    audioEngine.stop();
    setStatus('idle');
    setProgress(0);
    setActiveSpeaker('');
    setShowTranscript(false);
    setErrorMsg(null);
    return () => {
      audioEngine.stop();
    };
  }, [autoStopKey]);

  const startPlayback = (playbackRate = rate) => {
    setErrorMsg(null);
    audioEngine.playScript(script, playbackRate, {
      onStart: () => {
        setStatus('playing');
        setProgress(2);
      },
      onLineChange: (_idx, _total, line) => {
        setActiveSpeaker(line.speaker);
      },
      onProgress: (pct) => setProgress(pct),
      onEnd: () => {
        setStatus('ended');
        setProgress(100);
        setActiveSpeaker('');
      },
      onError: (reason) => {
        setStatus('idle');
        setErrorMsg(reason);
      },
    });
  };

  const handleTogglePlay = () => {
    if (status === 'playing') {
      audioEngine.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      audioEngine.resume();
      setStatus('playing');
    } else {
      startPlayback(rate);
    }
  };

  const handleReplay = () => {
    startPlayback(rate);
  };

  const handleRateChange = (nextRate: number) => {
    setRate(nextRate);
    if (status === 'playing' || status === 'paused') {
      startPlayback(nextRate);
    }
  };

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          disabled={!supported}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label={status === 'playing' ? 'Pause audio' : 'Play audio'}
        >
          {status === 'playing' ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={handleReplay}
          disabled={!supported}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          title="Replay from start"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <div className="min-w-[160px] flex-1">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <Volume2 className="h-3.5 w-3.5 text-indigo-500" />
              {status === 'playing'
                ? `Speaking: ${activeSpeaker || 'Audio Track'}`
                : status === 'paused'
                  ? 'Paused'
                  : status === 'ended'
                    ? 'Audio completed — Replay anytime'
                    : 'Press Play to listen'}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {progress}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
          {[0.85, 1.0, 1.15].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleRateChange(r)}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition ${
                rate === r
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {r}x
            </button>
          ))}
        </div>

        {(allowTranscript || !supported || errorMsg) && (
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FileText className="h-3.5 w-3.5" />
            {showTranscript ? 'Hide Script' : 'Transcript'}
          </button>
        )}
      </div>

      {(!supported || errorMsg) && (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            {errorMsg ??
              'Web Speech audio is not supported in this browser environment. Use the Transcript button above.'}
          </span>
        </div>
      )}

      {showTranscript && (
        <div className="mt-3 space-y-1.5 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
          {script.map((line, i) => (
            <p key={i}>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {line.speaker}:{' '}
              </span>
              {line.text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
