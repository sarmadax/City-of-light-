import React from 'react';
import { HIJAB_COLORS } from '../data/texts';
import type { HijabColorId } from '../types/game';

interface HeroineSvgProps {
  hijabColor: HijabColorId;
  mood?: 'normal' | 'happy' | 'thinking';
  className?: string;
}

export const HeroineSvg: React.FC<HeroineSvgProps> = ({
  hijabColor,
  mood = 'normal',
  className = 'w-28 h-36',
}) => {
  const color = HIJAB_COLORS.find((c) => c.id === hijabColor) ?? HIJAB_COLORS[0];

  return (
    <svg viewBox="0 0 120 156" className={className} aria-label="شخصية البطلة">
      <defs>
        <linearGradient id={`hijab-${hijabColor}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color.main} />
          <stop offset="100%" stopColor={color.shade} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="60" cy="146" rx="28" ry="5" fill="#000000" opacity="0.28" />

      {/* Long modest dress / abaya + sleeves */}
      <path
        d="M36 84 L25 112 L35 115 L42 95 L80 95 L85 115 L95 112 L84 84 Z"
        fill="#1E275D"
        stroke="#2E3670"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M38 86 C38 74, 82 74, 82 86 L91 142 C91 145, 29 145, 29 142 Z"
        fill="#1E275D"
        stroke="#2E3670"
        strokeWidth="2"
      />
      {/* Subtle dress trim */}
      <path d="M60 98 L60 142" stroke="#FFC857" strokeWidth="1.5" opacity="0.45" />

      {/* Outer hijab hood covering crown and shoulders */}
      <path
        d="M34 56 C34 31, 45 23, 60 23 C75 23, 86 31, 86 56 L92 94 C78 103, 42 103, 28 94 Z"
        fill={`url(#hijab-${hijabColor})`}
      />

      {/* Inner hijab frame / under-scarf */}
      <ellipse cx="60" cy="54" rx="20.5" ry="21.5" fill={color.shade} />

      {/* Face */}
      <ellipse cx="60" cy="55" rx="17" ry="18" fill="#FCE2C4" />

      {/* Modest front hijab drape covering neck right below chin (y=73) */}
      <path
        d="M38 66 Q60 80 82 66 L88 94 Q60 104 32 94 Z"
        fill={`url(#hijab-${hijabColor})`}
      />
      {/* Subtle hijab fold line */}
      <path
        d="M42 74 Q60 84 78 74"
        fill="none"
        stroke={color.shade}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Simple expressive eyes & eyebrows */}
      {mood === 'happy' ? (
        <>
          <path d="M50 53 Q53 49 56 53" fill="none" stroke="#1E2147" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M64 53 Q67 49 70 53" fill="none" stroke="#1E2147" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="53" cy="53" r="2.4" fill="#1E2147" />
          <circle cx="67" cy="53" r="2.4" fill="#1E2147" />
          <circle cx="53.7" cy="52.2" r="0.75" fill="#FFF8EC" />
          <circle cx="67.7" cy="52.2" r="0.75" fill="#FFF8EC" />
        </>
      )}

      {/* Eyebrows */}
      <path
        d={mood === 'thinking' ? 'M49 47 Q53 45 57 47' : 'M49 47 Q53 46 57 47'}
        fill="none"
        stroke="#4A3628"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d={mood === 'thinking' ? 'M63 46 Q67 43 71 46' : 'M63 47 Q67 46 71 47'}
        fill="none"
        stroke="#4A3628"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Soft blush */}
      <circle cx="48" cy="58" r="2.3" fill="#F29CB8" opacity="0.45" />
      <circle cx="72" cy="58" r="2.3" fill="#F29CB8" opacity="0.45" />

      {/* Mouth */}
      {mood === 'happy' && (
        <path d="M55 62 Q60 67 65 62" fill="none" stroke="#B85B5B" strokeWidth="2" strokeLinecap="round" />
      )}
      {mood === 'normal' && (
        <path d="M56 63 Q60 65.5 64 63" fill="none" stroke="#B85B5B" strokeWidth="1.8" strokeLinecap="round" />
      )}
      {mood === 'thinking' && (
        <path d="M57 63.5 Q60 62.5 63 63.5" fill="none" stroke="#B85B5B" strokeWidth="1.8" strokeLinecap="round" />
      )}

      {/* Hands */}
      {mood === 'thinking' ? (
        <circle cx="70" cy="70" r="3.8" fill="#FCE2C4" />
      ) : (
        <>
          <circle cx="30" cy="114" r="4" fill="#FCE2C4" />
          <circle cx="90" cy="114" r="4" fill="#FCE2C4" />
        </>
      )}
    </svg>
  );
};

interface NoorSvgProps {
  mood?: 'welcome' | 'encourage' | 'hint' | 'celebrate';
  className?: string;
}

export const NoorSvg: React.FC<NoorSvgProps> = ({ mood = 'welcome', className = 'w-20 h-24' }) => {
  return (
    <svg
      viewBox="0 0 96 112"
      className={`${className} animate-float-noor`}
      aria-label="الشخصية المرشدة نور"
    >
      <defs>
        <radialGradient id="noorAura" cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#FFC857" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFC857" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="noorBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE9A3" />
          <stop offset="55%" stopColor="#FFC857" />
          <stop offset="100%" stopColor="#E0A526" />
        </linearGradient>
      </defs>

      {/* Warm aura */}
      <circle cx="48" cy="58" r="44" fill="url(#noorAura)" />

      {/* Celebrate sparkles */}
      {mood === 'celebrate' && (
        <g fill="#FFC857">
          <circle cx="16" cy="24" r="3" />
          <circle cx="80" cy="22" r="2.5" />
          <circle cx="14" cy="74" r="2.2" />
          <circle cx="82" cy="72" r="3" />
        </g>
      )}

      {/* Handle ring */}
      <circle cx="48" cy="16" r="5" fill="none" stroke="#FFC857" strokeWidth="3" />
      {/* Cap */}
      <path d="M32 34 C32 22, 64 22, 64 34 Z" fill="url(#noorBody)" />
      {/* Glowing glass body */}
      <path d="M30 34 L66 34 L70 76 L26 76 Z" fill="#FFF8EC" stroke="#FFC857" strokeWidth="3" />
      <path d="M32 37 L64 37 L67 73 L29 73 Z" fill="#FFC857" opacity="0.3" />

      {/* Eyes */}
      {mood === 'celebrate' ? (
        <>
          <path d="M37 52 Q40 47 43 52" fill="none" stroke="#1E2147" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M53 52 Q56 47 59 52" fill="none" stroke="#1E2147" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : mood === 'hint' ? (
        <>
          <circle cx="40" cy="52" r="3" fill="#1E2147" />
          <path d="M53 52 Q56 49 59 52" fill="none" stroke="#1E2147" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="41" cy="51" r="1" fill="#FFF8EC" />
        </>
      ) : (
        <>
          <circle cx="40" cy="52" r="3.2" fill="#1E2147" />
          <circle cx="56" cy="52" r="3.2" fill="#1E2147" />
          <circle cx="41" cy="50.8" r="1.1" fill="#FFF8EC" />
          <circle cx="57" cy="50.8" r="1.1" fill="#FFF8EC" />
        </>
      )}

      {/* Smile */}
      <path
        d={mood === 'encourage' ? 'M42 62 Q48 67 54 62' : 'M43 61 Q48 65 53 61'}
        fill="none"
        stroke="#1E2147"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Base */}
      <rect x="24" y="76" width="48" height="7" rx="3.5" fill="url(#noorBody)" />
      <rect x="31" y="83" width="34" height="5" rx="2.5" fill="#E0A526" />
    </svg>
  );
};

interface ShadowSvgProps {
  strength?: number; // 0..1 (scales visually)
  className?: string;
}

export const ShadowSvg: React.FC<ShadowSvgProps> = ({ strength = 0.85, className = 'w-24 h-24' }) => {
  const clamped = Math.max(0.25, Math.min(1.2, strength));

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={{
        transform: `scale(${clamped})`,
        transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-label="الظل"
    >
      <defs>
        <radialGradient id="shadowSmoke" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4F2A7E" />
          <stop offset="70%" stopColor="#3A1F5C" />
          <stop offset="100%" stopColor="#24113B" stopOpacity="0.85" />
        </radialGradient>
      </defs>

      {/* Dark purple billowing smoke (playful, not scary) */}
      <path
        d="M28 84 C14 78, 16 54, 30 48 C26 30, 46 20, 60 28 C74 18, 96 30, 90 48 C106 54, 106 78, 90 84 C84 96, 68 96, 60 90 C52 96, 34 96, 28 84 Z"
        fill="url(#shadowSmoke)"
        stroke="#623899"
        strokeWidth="2"
      />
      {/* Wisps */}
      <circle cx="20" cy="40" r="6" fill="#3A1F5C" opacity="0.7" />
      <circle cx="100" cy="36" r="5" fill="#3A1F5C" opacity="0.7" />

      {/* Mischievous slanted eyes */}
      <ellipse cx="47" cy="56" rx="6" ry="4.5" fill="#FFC857" />
      <ellipse cx="73" cy="56" rx="6" ry="4.5" fill="#FFC857" />
      <circle cx="48" cy="56" r="2.2" fill="#1E2147" />
      <circle cx="72" cy="56" r="2.2" fill="#1E2147" />

      {/* Mischievous eyebrows */}
      <path d="M39 48 L53 51" stroke="#1E2147" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M81 48 L67 51" stroke="#1E2147" strokeWidth="2.5" strokeLinecap="round" />

      {/* Playful smirk */}
      <path d="M51 69 Q60 66 69 71" fill="none" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
};
