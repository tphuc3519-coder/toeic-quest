import React from 'react';
import { PhotoSceneSpec } from '../../types';

interface PhotoSceneIllustrationProps {
  scene: PhotoSceneSpec;
}

/**
 * Clean, architectural vector scene illustrations for TOEIC Listening Part 1 Photographs.
 */
export const PhotoSceneIllustration: React.FC<PhotoSceneIllustrationProps> = ({ scene }) => {
  const renderSceneSvg = () => {
    switch (scene.sceneType) {
      case 'office-meeting':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            <rect x="0" y="185" width="480" height="75" fill="#1e293b" />
            {/* Wall chart display */}
            <rect x="130" y="24" width="220" height="104" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            <rect x="154" y="88" width="24" height="26" rx="2" fill="#6366f1" />
            <rect x="192" y="70" width="24" height="44" rx="2" fill="#14b8a6" />
            <rect x="230" y="54" width="24" height="60" rx="2" fill="#6366f1" />
            <rect x="268" y="42" width="24" height="72" rx="2" fill="#38bdf8" />
            <polyline points="166,76 204,58 242,46 280,36 318,48" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
            {/* Conference Table */}
            <polygon points="85,175 395,175 430,225 50,225" fill="#334155" stroke="#64748b" strokeWidth="2" />
            {/* Laptops & documents on table */}
            <rect x="165" y="182" width="42" height="22" rx="2" fill="#94a3b8" />
            <rect x="270" y="184" width="40" height="20" rx="2" fill="#cbd5e1" />
            {/* 4 Seated Colleagues */}
            {[118, 195, 285, 362].map((cx, i) => (
              <g key={i}>
                <circle cx={cx} cy="138" r="14" fill={i % 2 === 0 ? '#94a3b8' : '#cbd5e1'} />
                <path d={`M${cx - 22},175 C${cx - 20},154 ${cx + 20},154 ${cx + 22},175 Z`} fill={i === 1 ? '#4f46e5' : i === 2 ? '#0d9488' : '#475569'} />
              </g>
            ))}
          </svg>
        );
      case 'airport-terminal':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            <rect x="0" y="190" width="480" height="70" fill="#1e293b" />
            {/* Terminal glass windows */}
            <rect x="20" y="20" width="440" height="115" rx="4" fill="#172554" opacity="0.55" />
            {[110, 200, 290, 380].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="135" stroke="#334155" strokeWidth="2" />
            ))}
            {/* Departures Board */}
            <rect x="135" y="34" width="210" height="68" rx="6" fill="#020617" stroke="#6366f1" strokeWidth="2" />
            <text x="150" y="54" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">DEPARTURES</text>
            <text x="150" y="72" fill="#e2e8f0" fontSize="10" fontFamily="monospace">FL 402  TOKYO    GATE B12</text>
            <text x="150" y="88" fill="#fbbf24" fontSize="10" fontFamily="monospace">FL 718  ZURICH   GATE D14</text>
            {/* Travelers looking up with rolling suitcases */}
            {[175, 245, 315].map((x, idx) => (
              <g key={idx}>
                <circle cx={x} cy="145" r="11" fill="#cbd5e1" />
                <rect x={x - 10} y="158" width="20" height="36" rx="6" fill={idx === 0 ? '#4f46e5' : idx === 1 ? '#0f766e' : '#64748b'} />
                <rect x={x - 9} y="192" width="7" height="28" rx="2" fill="#334155" />
                <rect x={x + 2} y="192" width="7" height="28" rx="2" fill="#334155" />
                {/* Suitcase */}
                <rect x={x + 14} y="176" width="22" height="36" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1={x + 25} y1="164" x2={x + 25} y2="176" stroke="#94a3b8" strokeWidth="2" />
              </g>
            ))}
          </svg>
        );
      case 'desk-laptop':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            {/* Desk surface */}
            <rect x="35" y="165" width="410" height="75" rx="6" fill="#334155" />
            {/* Person typing */}
            <circle cx="240" cy="72" r="22" fill="#cbd5e1" />
            <path d="M192,165 C196,112 284,112 288,165 Z" fill="#4f46e5" />
            {/* Laptop */}
            <rect x="196" y="128" width="88" height="52" rx="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
            <rect x="204" y="135" width="72" height="36" rx="2" fill="#38bdf8" opacity="0.28" />
            <rect x="180" y="180" width="120" height="8" rx="3" fill="#94a3b8" />
            {/* Notebook */}
            <rect x="82" y="180" width="66" height="40" rx="3" fill="#e2e8f0" />
            <line x1="92" y1="192" x2="138" y2="192" stroke="#64748b" strokeWidth="2" />
            <line x1="92" y1="202" x2="132" y2="202" stroke="#64748b" strokeWidth="2" />
            {/* Coffee mug */}
            <rect x="342" y="176" width="28" height="34" rx="5" fill="#14b8a6" />
            <path d="M370,183 C380,183 380,202 370,202" fill="none" stroke="#14b8a6" strokeWidth="3" />
            {/* Desk Lamp */}
            <line x1="406" y1="188" x2="406" y2="112" stroke="#94a3b8" strokeWidth="4" />
            <polygon points="384,112 428,112 418,94 394,94" fill="#f59e0b" />
          </svg>
        );
      case 'warehouse-workers':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            <rect x="0" y="205" width="480" height="55" fill="#1e293b" />
            {/* Tall metal shelving racks */}
            {[40, 290].map((rx, rIdx) => (
              <g key={rIdx}>
                <rect x={rx} y="30" width="150" height="175" fill="none" stroke="#64748b" strokeWidth="4" />
                {[85, 145].map((y) => (
                  <line key={y} x1={rx} y1={y} x2={rx + 150} y2={y} stroke="#64748b" strokeWidth="4" />
                ))}
                {/* Stacked inventory boxes */}
                <rect x={rx + 12} y="48" width="52" height="34" rx="2" fill="#b45309" stroke="#f59e0b" />
                <rect x={rx + 74} y="48" width="60" height="34" rx="2" fill="#92400e" stroke="#f59e0b" />
                <rect x={rx + 16} y="106" width="58" height="36" rx="2" fill="#a16207" stroke="#fbbf24" />
                <rect x={rx + 82} y="106" width="52" height="36" rx="2" fill="#b45309" stroke="#fbbf24" />
                <rect x={rx + 20} y="166" width="110" height="36" rx="2" fill="#78350f" stroke="#f59e0b" />
              </g>
            ))}
            {/* Two workers in safety vests inspecting clipboard */}
            {[214, 260].map((cx, i) => (
              <g key={i}>
                <circle cx={cx} cy="132" r="12" fill="#e2e8f0" />
                <path d={`M${cx - 14},126 Q${cx},112 ${cx + 14},126 Z`} fill="#f59e0b" />
                <rect x={cx - 12} y="146" width="24" height="38" rx="5" fill="#84cc16" />
                <rect x={cx - 12} y="160" width="24" height="5" fill="#e2e8f0" />
                <rect x={cx - 10} y="184" width="8" height="30" fill="#334155" />
                <rect x={cx + 2} y="184" width="8" height="30" fill="#334155" />
              </g>
            ))}
          </svg>
        );
      case 'cafe-dining':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            <rect x="0" y="185" width="480" height="75" fill="#1e293b" />
            {/* Dining table */}
            <rect x="135" y="158" width="210" height="16" rx="4" fill="#f8fafc" />
            <rect x="155" y="174" width="10" height="56" fill="#475569" />
            <rect x="315" y="174" width="10" height="56" fill="#475569" />
            {/* Plates & glassware */}
            <ellipse cx="195" cy="156" rx="22" ry="5" fill="#cbd5e1" />
            <ellipse cx="285" cy="156" rx="22" ry="5" fill="#cbd5e1" />
            <rect x="235" y="138" width="10" height="20" rx="2" fill="#38bdf8" opacity="0.6" />
            {/* Server placing a plate */}
            <circle cx="240" cy="76" r="16" fill="#cbd5e1" />
            <rect x="220" y="96" width="40" height="58" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
            <rect x="226" y="116" width="28" height="38" fill="#f8fafc" />
          </svg>
        );
      case 'hotel-lobby':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            <rect x="0" y="195" width="480" height="65" fill="#1e293b" />
            {/* Lobby Signage */}
            <rect x="165" y="32" width="150" height="32" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="198" y="53" fill="#fbbf24" fontSize="13" fontFamily="sans-serif" fontWeight="bold" letterSpacing="2">RECEPTION</text>
            {/* Receptionist behind marble counter */}
            <circle cx="205" cy="112" r="14" fill="#cbd5e1" />
            <rect x="187" y="128" width="36" height="38" rx="6" fill="#4f46e5" />
            {/* Marble Front Desk */}
            <rect x="95" y="156" width="240" height="54" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
            {/* Guest handing passport */}
            <circle cx="355" cy="112" r="14" fill="#e2e8f0" />
            <rect x="339" y="128" width="32" height="52" rx="6" fill="#0d9488" />
            <rect x="342" y="180" width="10" height="35" fill="#334155" />
            <rect x="357" y="180" width="10" height="35" fill="#334155" />
            {/* Rolling suitcase */}
            <rect x="385" y="168" width="28" height="44" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          </svg>
        );
      case 'train-station':
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            {/* Canopy roof */}
            <polygon points="20,45 460,45 430,66 50,66" fill="#334155" />
            <line x1="90" y1="66" x2="90" y2="195" stroke="#64748b" strokeWidth="6" />
            <line x1="390" y1="66" x2="390" y2="195" stroke="#64748b" strokeWidth="6" />
            {/* Commuter Train */}
            <rect x="45" y="102" width="340" height="82" rx="14" fill="#e2e8f0" />
            <rect x="45" y="148" width="340" height="12" fill="#4f46e5" />
            {[75, 140, 205, 270, 330].map((wx) => (
              <rect key={wx} x={wx} y="114" width="44" height="26" rx="4" fill="#1e293b" />
            ))}
            {/* Platform */}
            <rect x="0" y="188" width="480" height="72" fill="#334155" />
            <rect x="0" y="188" width="480" height="6" fill="#facc15" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 480 260" className="h-full w-full">
            <rect width="480" height="260" fill="#0f172a" />
            {/* Retail clothing shelves */}
            <rect x="65" y="34" width="350" height="190" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            {[96, 158].map((y) => (
              <line key={y} x1="65" y1={y} x2="415" y2={y} stroke="#94a3b8" strokeWidth="4" />
            ))}
            {[95, 175, 255, 335].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="62" width="54" height="30" rx="4" fill={idx % 2 === 0 ? '#6366f1' : '#14b8a6'} />
                <rect x={x} y="124" width="54" height="30" rx="4" fill={idx % 2 === 0 ? '#0ea5e9' : '#f59e0b'} />
                <rect x={x} y="184" width="54" height="30" rx="4" fill="#475569" />
              </g>
            ))}
          </svg>
        );
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-800">
      <div className="aspect-[16/9] w-full max-h-64">{renderSceneSvg()}</div>
      <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900/90 px-4 py-2 text-xs text-slate-300">
        <span className="font-semibold text-slate-100">{scene.title}</span>
        <span className="font-mono text-[11px] text-slate-400">TOEIC Part 1 Scene</span>
      </div>
    </div>
  );
};
