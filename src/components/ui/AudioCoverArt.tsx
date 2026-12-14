import React from 'react';
import { AudioHubItem } from '../../types';

const MOTIF_STYLES: Record<
  AudioHubItem['coverMotif'],
  { from: string; via: string; to: string; emoji: string; tag: string; accent: string }
> = {
  comedy: {
    from: '#f59e0b',
    via: '#f97316',
    to: '#ec4899',
    emoji: '😂',
    tag: 'COMEDY',
    accent: '#fef08a',
  },
  horror: {
    from: '#1e1b4b',
    via: '#581c87',
    to: '#9f1239',
    emoji: '👻',
    tag: 'HORROR',
    accent: '#fda4af',
  },
  mystery: {
    from: '#312e81',
    via: '#4c1d95',
    to: '#0f766e',
    emoji: '🕵️',
    tag: 'MYSTERY',
    accent: '#c4b5fd',
  },
  scifi: {
    from: '#0284c7',
    via: '#6366f1',
    to: '#14b8a6',
    emoji: '🚀',
    tag: 'SCI-FI',
    accent: '#99f6e4',
  },
  motivation: {
    from: '#059669',
    via: '#10b981',
    to: '#f59e0b',
    emoji: '✨',
    tag: 'INSPIRE',
    accent: '#fde68a',
  },
  song: {
    from: '#db2777',
    via: '#9333ea',
    to: '#4f46e5',
    emoji: '🎵',
    tag: 'HIT SONG',
    accent: '#fbcfe8',
  },
  podcast: {
    from: '#2563eb',
    via: '#4f46e5',
    to: '#06b6d4',
    emoji: '🎙️',
    tag: 'PODCAST',
    accent: '#a5f3fc',
  },
};

export const AudioCoverArt: React.FC<{
  motif: AudioHubItem['coverMotif'];
  playing?: boolean;
  className?: string;
}> = ({ motif, playing = false, className = '' }) => {
  const s = MOTIF_STYLES[motif];
  const gid = `audioCover-${motif}`;
  return (
    <svg viewBox="0 0 220 112" className={`w-full overflow-hidden rounded-xl ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={s.from} />
          <stop offset="55%" stopColor={s.via} />
          <stop offset="100%" stopColor={s.to} />
        </linearGradient>
      </defs>
      <rect width="220" height="112" fill={`url(#${gid})`} />

      {/* Decorative ambient circles */}
      <circle cx="188" cy="24" r="46" fill="#ffffff" fillOpacity="0.14" />
      <circle cx="28" cy="96" r="34" fill="#0f172a" fillOpacity="0.22" />

      {/* Motif-specific artwork */}
      {motif === 'horror' && (
        <g opacity="0.85">
          <circle cx="176" cy="36" r="18" fill="#fef08a" fillOpacity="0.85" />
          <circle cx="183" cy="33" r="16" fill="#581c87" />
          <path d="M0 92 Q55 72 110 88 T220 78 L220 112 L0 112 Z" fill="#0f172a" fillOpacity="0.45" />
        </g>
      )}
      {motif === 'song' && (
        <g transform="translate(166, 56)">
          <circle r="30" fill="#0f172a" fillOpacity="0.72" stroke={s.accent} strokeWidth="2" className={playing ? 'animate-orbit-slow' : ''} />
          <circle r="18" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle r="8" fill={s.accent} />
        </g>
      )}
      {motif === 'podcast' && (
        <g transform="translate(142, 34)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={i * 10}
              y={8}
              width="5.5"
              height="34"
              rx="2.7"
              fill={s.accent}
              className={playing ? 'animate-wave-bar' : ''}
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </g>
      )}

      {/* Tag Pill */}
      <rect x="12" y="12" width="76" height="22" rx="11" fill="#0f172a" fillOpacity="0.38" />
      <text x="50" y="26.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="monospace">
        {s.tag}
      </text>

      {/* Playful Floating Icon Badge */}
      <g className={playing ? 'animate-float-slow' : ''}>
        <rect x="12" y="50" width="48" height="48" rx="14" fill="#0f172a" fillOpacity="0.35" stroke="#ffffff" strokeOpacity="0.28" />
        <text x="36" y="82" textAnchor="middle" fontSize="24">
          {s.emoji}
        </text>
      </g>

      {/* Animated Equalizer Bars when playing */}
      {playing && motif !== 'podcast' && (
        <g transform="translate(72, 74)">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={i * 8}
              y={0}
              width="4.5"
              height="20"
              rx="2.2"
              fill="#ffffff"
              className="animate-wave-bar"
              style={{ animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </g>
      )}
    </svg>
  );
};
