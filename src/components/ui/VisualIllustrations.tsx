import React, { useEffect, useState } from 'react';

/**
 * Smooth animated counter for XP, Coins, TOEIC Score, and stats.
 */
export const AnimatedNumber: React.FC<{ value: number; durationMs?: number; suffix?: string }> = ({
  value,
  durationMs = 650,
  suffix = '',
}) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return (
    <span>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

/**
 * Rich animated editorial SVG illustration for the Home Dashboard Hero Banner.
 */
export const HeroLearningBannerArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative select-none ${className}`} aria-hidden="true">
    {/* Ambient glowing orbs */}
    <div className="animate-glow-pulse absolute -right-4 -top-4 h-36 w-36 rounded-full bg-indigo-500/30 blur-2xl" />
    <div className="animate-glow-pulse absolute -bottom-6 left-4 h-32 w-32 rounded-full bg-teal-400/25 blur-2xl" />

    <svg viewBox="0 0 320 220" className="relative h-full w-full drop-shadow-xl">
      <defs>
        <linearGradient id="hqCardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="55%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="hqGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="hqGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Orbiting Dashed Ring */}
      <g className="animate-orbit-slow" style={{ transformOrigin: '160px 110px' }}>
        <circle
          cx="160"
          cy="110"
          r="84"
          fill="none"
          stroke="url(#hqCardGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          opacity="0.55"
        />
        <circle cx="244" cy="110" r="5" fill="#2dd4bf" />
        <circle cx="76" cy="110" r="4" fill="#fbbf24" />
      </g>

      {/* Main Floating Isometric Learning Console */}
      <g className="animate-float-slow">
        <rect x="64" y="42" width="192" height="126" rx="20" fill="url(#hqCardGrad)" />
        <rect x="66" y="44" width="188" height="122" rx="18" fill="url(#hqGlass)" stroke="#ffffff" strokeOpacity="0.28" />

        {/* Top Window Dots */}
        <circle cx="84" cy="60" r="3.5" fill="#fb7185" />
        <circle cx="96" cy="60" r="3.5" fill="#fbbf24" />
        <circle cx="108" cy="60" r="3.5" fill="#34d399" />

        {/* TOEIC Score Gauge Pill */}
        <rect x="174" y="53" width="68" height="18" rx="9" fill="#0f172a" fillOpacity="0.45" />
        <text x="208" y="65" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontWeight="700" fontFamily="monospace">
          990 QUEST
        </text>

        {/* Animated Soundwave Equalizer (Listening) */}
        <g transform="translate(82, 82)">
          <rect x="0" y="0" width="72" height="46" rx="12" fill="#0f172a" fillOpacity="0.38" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={10 + i * 8}
              y={10}
              width="4.5"
              height="26"
              rx="2.2"
              fill={i % 2 === 0 ? '#5eead4' : '#a5b4fc'}
              className="animate-wave-bar"
              style={{ animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </g>

        {/* Rising Mastery Chart (Reading & Grammar) */}
        <g transform="translate(164, 82)">
          <rect x="0" y="0" width="76" height="46" rx="12" fill="#0f172a" fillOpacity="0.38" />
          <path
            d="M10 34 L25 26 L40 29 L54 15 L66 10"
            fill="none"
            stroke="#fde047"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="66" cy="10" r="4" fill="#fde047" />
          <circle cx="40" cy="29" r="2.8" fill="#5eead4" />
        </g>

        {/* Bottom XP Bar */}
        <rect x="82" y="140" width="158" height="10" rx="5" fill="#0f172a" fillOpacity="0.45" />
        <rect x="82" y="140" width="118" height="10" rx="5" fill="url(#hqGoldGrad)" />
      </g>

      {/* Floating Trophy Medal (Top Right) */}
      <g className="animate-float-delayed">
        <rect x="234" y="18" width="58" height="58" rx="16" fill="#0f172a" fillOpacity="0.88" stroke="#fbbf24" strokeWidth="1.5" />
        <path
          d="M254 36 H272 V45 C272 51 268 55 263 55 C258 55 254 51 254 45 Z"
          fill="url(#hqGoldGrad)"
        />
        <rect x="260" y="55" width="6" height="6" fill="#f59e0b" />
        <rect x="255" y="60" width="16" height="3.5" rx="1.5" fill="#fde047" />
        <circle cx="282" cy="26" r="4" fill="#34d399" />
      </g>

      {/* Floating Flashcard / Grammar Badge (Bottom Left) */}
      <g className="animate-float-delayed" style={{ animationDelay: '0.8s' }}>
        <rect x="22" y="138" width="76" height="52" rx="14" fill="#0f172a" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="60" y="159" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="800" fontFamily="monospace">
          35 PDF
        </text>
        <text x="60" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">
          214 Drills
        </text>
      </g>

      {/* Sparkle Stars */}
      <path d="M44 58 L47 65 L54 68 L47 71 L44 78 L41 71 L34 68 L41 65 Z" fill="#fde047" opacity="0.9" />
      <path d="M286 154 L288 159 L293 161 L288 163 L286 168 L284 163 L279 161 L284 159 Z" fill="#5eead4" opacity="0.9" />
    </svg>
  </div>
);

/**
 * Rich animated study-universe visual for the Google Sign-In Gate.
 */
export const AuthPortalIllustration: React.FC = () => (
  <div className="relative mx-auto w-full max-w-md select-none" aria-hidden="true">
    <div className="animate-glow-pulse absolute left-6 top-6 h-44 w-44 rounded-full bg-indigo-500/35 blur-3xl" />
    <div className="animate-glow-pulse absolute bottom-6 right-6 h-44 w-44 rounded-full bg-teal-500/30 blur-3xl" />

    <svg viewBox="0 0 380 310" className="relative h-full w-full drop-shadow-2xl">
      <defs>
        <linearGradient id="authBgCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="50%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="authAccent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
        <linearGradient id="authGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>

      {/* Outer Orbit */}
      <g className="animate-orbit-slow" style={{ transformOrigin: '190px 155px' }}>
        <circle cx="190" cy="155" r="126" fill="none" stroke="url(#authAccent)" strokeWidth="1.5" strokeDasharray="8 10" opacity="0.45" />
        <circle cx="316" cy="155" r="6" fill="#2dd4bf" />
        <circle cx="64" cy="155" r="5" fill="#f472b6" />
      </g>

      {/* Center Academy Card */}
      <g className="animate-float-slow">
        <rect x="65" y="54" width="250" height="196" rx="26" fill="url(#authBgCard)" stroke="#818cf8" strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Header Bar */}
        <rect x="85" y="74" width="94" height="22" rx="11" fill="#ffffff" fillOpacity="0.12" />
        <circle cx="97" cy="85" r="4" fill="#34d399" />
        <text x="108" y="88.5" fill="#e2e8f0" fontSize="9.5" fontWeight="700">
          LIVE PROGRESS
        </text>
        <rect x="242" y="74" width="54" height="22" rx="11" fill="url(#authGold)" />
        <text x="269" y="88.5" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800" fontFamily="monospace">
          900+
        </text>

        {/* Visual Skill Bars */}
        <g transform="translate(85, 112)">
          <text x="0" y="10" fill="#cbd5e1" fontSize="10" fontWeight="600">Grammar World · 62 Lessons</text>
          <rect x="0" y="16" width="210" height="9" rx="4.5" fill="#0f172a" fillOpacity="0.5" />
          <rect x="0" y="16" width="176" height="9" rx="4.5" fill="url(#authAccent)" />

          <text x="0" y="42" fill="#cbd5e1" fontSize="10" fontWeight="600">Listening &amp; Reading · Parts 1–7</text>
          <rect x="0" y="48" width="210" height="9" rx="4.5" fill="#0f172a" fillOpacity="0.5" />
          <rect x="0" y="48" width="152" height="9" rx="4.5" fill="#38bdf8" />

          <text x="0" y="74" fill="#cbd5e1" fontSize="10" fontWeight="600">Mini Games &amp; Boss Battles</text>
          <rect x="0" y="80" width="210" height="9" rx="4.5" fill="#0f172a" fillOpacity="0.5" />
          <rect x="0" y="80" width="192" height="9" rx="4.5" fill="url(#authGold)" />
        </g>

        {/* Bottom Stats Strip */}
        <g transform="translate(85, 212)">
          <rect x="0" y="0" width="64" height="24" rx="8" fill="#ffffff" fillOpacity="0.1" />
          <text x="32" y="15.5" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">🔥 Streak</text>
          <rect x="73" y="0" width="64" height="24" rx="8" fill="#ffffff" fillOpacity="0.1" />
          <text x="105" y="15.5" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontWeight="700">⚡ XP Sync</text>
          <rect x="146" y="0" width="64" height="24" rx="8" fill="#ffffff" fillOpacity="0.1" />
          <text x="178" y="15.5" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontWeight="700">🏆 Rank</text>
        </g>
      </g>

      {/* Floating Google Shield Card (Top Left) */}
      <g className="animate-float-delayed">
        <rect x="18" y="26" width="96" height="52" rx="15" fill="#0f172a" fillOpacity="0.92" stroke="#34d399" strokeWidth="1.5" />
        <text x="66" y="48" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="800">
          GOOGLE SYNC
        </text>
        <text x="66" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="9">
          Cloud Verified
        </text>
      </g>

      {/* Floating Mock Test Card (Bottom Right) */}
      <g className="animate-float-delayed" style={{ animationDelay: '0.7s' }}>
        <rect x="262" y="232" width="102" height="54" rx="15" fill="#0f172a" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="313" y="255" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="800">
          200-Q MOCK
        </text>
        <text x="313" y="271" textAnchor="middle" fill="#cbd5e1" fontSize="9">
          Score Estimate
        </text>
      </g>
    </svg>
  </div>
);

/**
 * Rich thematic SVG visual artwork for each of the 10 Grammar World Zones.
 */
const ZONE_PALETTES: Record<number, { from: string; to: string; accent: string; badge: string }> = {
  1: { from: '#4f46e5', to: '#06b6d4', accent: '#a5f3fc', badge: '12 THÌ' },
  2: { from: '#7c3aed', to: '#ec4899', accent: '#fbcfe8', badge: '8 LOẠI TỪ' },
  3: { from: '#0284c7', to: '#14b8a6', accent: '#99f6e4', badge: 'VỊ TRÍ TỪ' },
  4: { from: '#059669', to: '#84cc16', accent: '#d9f99d', badge: 'A/AN/THE' },
  5: { from: '#2563eb', to: '#6366f1', accent: '#c7d2fe', badge: 'CẤU TRÚC' },
  6: { from: '#d97706', to: '#f43f5e', accent: '#fed7aa', badge: 'IF · WISH' },
  7: { from: '#e11d48', to: '#9333ea', accent: '#fecdd3', badge: 'V-ING / TO V' },
  8: { from: '#0891b2', to: '#3b82f6', accent: '#bae6fd', badge: 'SO SÁNH' },
  9: { from: '#c026d3', to: '#6366f1', accent: '#f5d0fe', badge: 'PHRASAL' },
  10: { from: '#9333ea', to: '#f59e0b', accent: '#fde68a', badge: '800–990+' },
};

export const GrammarZoneBannerArt: React.FC<{ zoneNumber: number; className?: string }> = ({
  zoneNumber,
  className = '',
}) => {
  const pal = ZONE_PALETTES[zoneNumber] ?? ZONE_PALETTES[1];
  const gradId = `zoneGrad-${zoneNumber}`;
  return (
    <svg viewBox="0 0 280 86" className={`w-full overflow-hidden rounded-xl ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.from} />
          <stop offset="100%" stopColor={pal.to} />
        </linearGradient>
      </defs>
      <rect width="280" height="86" fill={`url(#${gradId})`} />
      {/* Decorative Geometric Light Shapes */}
      <circle cx="242" cy="18" r="44" fill="#ffffff" fillOpacity="0.14" />
      <circle cx="206" cy="74" r="28" fill="#ffffff" fillOpacity="0.1" />
      <path d="M-10 72 Q 70 36 160 66 T 290 48 L290 92 L-10 92 Z" fill="#0f172a" fillOpacity="0.2" />
      {/* Zone Number Watermark & Pill */}
      <rect x="14" y="14" width="66" height="22" rx="11" fill="#0f172a" fillOpacity="0.34" />
      <text x="47" y="28.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="monospace">
        ZONE {zoneNumber}
      </text>
      <rect x="88" y="14" width="78" height="22" rx="11" fill="#ffffff" fillOpacity="0.22" />
      <text x="127" y="28.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800" fontFamily="monospace">
        {pal.badge}
      </text>
      {/* Stylized Right Motif */}
      <g transform="translate(222, 22)" opacity="0.92">
        <rect x="0" y="0" width="42" height="42" rx="12" fill="#0f172a" fillOpacity="0.28" stroke={pal.accent} strokeWidth="1.5" />
        <text x="21" y="27" textAnchor="middle" fill={pal.accent} fontSize="18" fontWeight="900" fontFamily="monospace">
          {zoneNumber < 10 ? `0${zoneNumber}` : zoneNumber}
        </text>
      </g>
    </svg>
  );
};

/**
 * Illustrated Quick-Launch Module Card Artwork for the Home Dashboard.
 */
export const ModuleVisualArt: React.FC<{
  kind: 'grammar' | 'vocab' | 'listening' | 'audio' | 'reading' | 'mock' | 'games';
}> = ({ kind }) => {
  const styles = {
    grammar: { from: '#4f46e5', to: '#7c3aed', glyph: 'Aa', tag: '62 Lessons' },
    vocab: { from: '#0d9488', to: '#0284c7', glyph: '★', tag: '14 Topics' },
    listening: { from: '#2563eb', to: '#06b6d4', glyph: '♪', tag: 'Parts 1–4' },
    audio: { from: '#ec4899', to: '#6366f1', glyph: '🎧', tag: '30m / Day' },
    reading: { from: '#059669', to: '#14b8a6', glyph: '¶', tag: 'Parts 5–7' },
    mock: { from: '#d97706', to: '#ea580c', glyph: '990', tag: '200 Qs' },
    games: { from: '#db2777', to: '#7c3aed', glyph: '⚔', tag: '8 Modes' },
  }[kind];

  return (
    <svg viewBox="0 0 180 62" className="h-14 w-full rounded-xl" aria-hidden="true">
      <defs>
        <linearGradient id={`mod-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={styles.from} />
          <stop offset="100%" stopColor={styles.to} />
        </linearGradient>
      </defs>
      <rect width="180" height="62" fill={`url(#mod-${kind})`} />
      <circle cx="152" cy="14" r="32" fill="#ffffff" fillOpacity="0.16" />
      <circle cx="18" cy="56" r="22" fill="#0f172a" fillOpacity="0.18" />
      {(kind === 'listening' || kind === 'audio') && (
        <g transform="translate(116, 15)">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={i * 9}
              y={4}
              width="5"
              height="26"
              rx="2.5"
              fill="#ffffff"
              fillOpacity="0.88"
              className="animate-wave-bar"
              style={{ animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </g>
      )}
      {kind !== 'listening' && kind !== 'audio' && (
        <text
          x="145"
          y="42"
          textAnchor="middle"
          fill="#ffffff"
          fillOpacity="0.92"
          fontSize={styles.glyph.length > 2 ? '19' : '24'}
          fontWeight="900"
          fontFamily="monospace"
        >
          {styles.glyph}
        </text>
      )}
      <rect x="10" y="10" width="68" height="19" rx="9.5" fill="#0f172a" fillOpacity="0.34" />
      <text x="44" y="23" textAnchor="middle" fill="#ffffff" fontSize="9.2" fontWeight="700" fontFamily="monospace">
        {styles.tag}
      </text>
    </svg>
  );
};
