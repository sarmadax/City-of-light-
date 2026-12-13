import React from 'react';
import type { DistrictId } from '../types/game';

interface DistrictIconProps {
  id: DistrictId;
  color?: string;
  className?: string;
}

/**
 * أيقونات خطية بسماكة 2px ونهايات مستديرة لكل حي
 */
export const DistrictIcon: React.FC<DistrictIconProps> = ({
  id,
  color = 'currentColor',
  className = 'w-6 h-6',
}) => {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
  };

  switch (id) {
    case 1: // مفتاح
      return (
        <svg {...props} aria-hidden="true">
          <circle cx="8" cy="15" r="4" />
          <path d="M11 12 L20 3" />
          <path d="M17 6 L20 9" />
          <path d="M14.5 8.5 L17 11" />
        </svg>
      );
    case 2: // مرآة
      return (
        <svg {...props} aria-hidden="true">
          <ellipse cx="12" cy="9.5" rx="5.5" ry="7" />
          <path d="M12 16.5 L12 21" />
          <path d="M8.5 21 L15.5 21" />
          <path d="M9.5 7 L11.5 5" />
        </svg>
      );
    case 3: // فقاعة كلام
      return (
        <svg {...props} aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 4: // كفّان
      return (
        <svg {...props} aria-hidden="true">
          <path d="M11 14v-3a1 1 0 0 0-2 0v3" />
          <path d="M9 11V7a1 1 0 0 0-2 0v6" />
          <path d="M7 11V8a1 1 0 0 0-2 0v7a6 6 0 0 0 6 6h1a5 5 0 0 0 5-5v-4a1 1 0 0 0-2 0v2" />
          <path d="M16 4l2 2 3-3" />
        </svg>
      );
    case 5: // غصن
      return (
        <svg {...props} aria-hidden="true">
          <path d="M4 20 C9 15, 14 9, 20 4" />
          <path d="M11 13 C7 12, 6 8, 9 6 C12 7, 13 10, 11 13 Z" />
          <path d="M15 9 C18 9, 20 12, 18 15 C15 15, 14 12, 15 9 Z" />
        </svg>
      );
    case 6: // تاج
      return (
        <svg {...props} aria-hidden="true">
          <path d="M3 18 L5 8 L10 13 L12 6 L14 13 L19 8 L21 18 Z" />
          <path d="M4 20 L20 20" />
        </svg>
      );
  }
};

interface DistrictSceneSvgProps {
  id: DistrictId;
  lit: boolean;
  justLit?: boolean;
  className?: string;
}

/**
 * مشاهد الأحياء الستة بأسلوب مسطح عصري؛ رمادية مطفأة قبل الحل وتضيء نوافذها عند النجاح
 */
export const DistrictSceneSvg: React.FC<DistrictSceneSvgProps> = ({
  id,
  lit,
  justLit = false,
  className = 'w-full h-36',
}) => {
  const winFill = lit ? '#FFC857' : '#CBD5E1';
  const winGlow = lit ? '#FFE9A3' : '#E2E8F0';
  const baseWall = lit ? '#FFFFFF' : '#E2E8F0';
  const wallAlt = lit ? '#F1FAF7' : '#CBD5E1';
  const wallStroke = lit ? '#99D5C9' : '#94A3B8';
  const animClass = justLit ? 'animate-district-light' : '';

  return (
    <svg
      viewBox="0 0 240 130"
      className={`${className} ${animClass}`}
      style={{
        filter: lit
          ? 'drop-shadow(0 6px 14px rgba(22, 156, 141, 0.18))'
          : 'grayscale(70%) opacity(0.85)',
        transition: 'filter 800ms ease',
      }}
      aria-hidden="true"
    >
      {/* Horizon ground */}
      <rect x="0" y="112" width="240" height="18" rx="4" fill={lit ? '#CBE6DF' : '#CBD5E1'} />

      {id === 1 && (
        /* سوق الأمانة: دكاكين بمظلات وصندوق مفقودات */
        <g>
          {/* Left shop */}
          <rect x="20" y="48" width="68" height="64" rx="4" fill={baseWall} stroke={wallStroke} strokeWidth="2" />
          <path d="M16 48 L92 48 L88 60 L20 60 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <rect x="30" y="70" width="18" height="22" rx="3" fill={winFill} />
          <rect x="56" y="70" width="22" height="42" rx="3" fill={winGlow} />
          {/* Right shop */}
          <rect x="148" y="42" width="72" height="70" rx="4" fill={wallAlt} stroke={wallStroke} strokeWidth="2" />
          <path d="M144 42 L224 42 L220 54 L148 54 Z" fill={lit ? '#169C8D' : '#94A3B8'} />
          <rect x="158" y="64" width="20" height="20" rx="3" fill={winFill} />
          <rect x="186" y="64" width="22" height="20" rx="3" fill={winFill} />
          {/* Lost & Found Chest in center */}
          <rect x="96" y="78" width="46" height="34" rx="6" fill={lit ? '#E09600' : '#94A3B8'} />
          <path d="M96 86 Q119 72 142 86" fill={lit ? '#FFC857' : '#CBD5E1'} />
          <circle cx="119" cy="94" r="4" fill="#15294B" />
        </g>
      )}

      {id === 2 && (
        /* برج الصدق: برج زجاجي من طوابق */
        <g>
          <rect x="74" y="18" width="92" height="94" rx="8" fill={baseWall} stroke={lit ? '#38BDF8' : '#94A3B8'} strokeWidth="2.5" />
          <path d="M96 18 L120 6 L144 18 Z" fill={lit ? '#38BDF8' : '#94A3B8'} />
          {/* Glass floors */}
          {[30, 50, 70, 90].map((y, idx) => (
            <g key={y}>
              <rect x="84" y={y} width="32" height="12" rx="3" fill={idx % 2 === 0 ? winFill : (lit ? '#38BDF8' : '#CBD5E1')} />
              <rect x="124" y={y} width="32" height="12" rx="3" fill={idx % 2 === 1 ? winFill : (lit ? '#7DD3FC' : '#CBD5E1')} />
            </g>
          ))}
          {/* Shine streak */}
          <line x1="88" y1="24" x2="152" y2="104" stroke="#FFFFFF" strokeWidth="2.5" opacity={lit ? 0.65 : 0.25} />
        </g>
      )}

      {id === 3 && (
        /* مصنع الكلمات: آلات وأنابيب وسير متحرك */
        <g>
          {/* Main hall */}
          <rect x="34" y="44" width="172" height="68" rx="8" fill={baseWall} stroke={lit ? '#8B5CF6' : '#94A3B8'} strokeWidth="2" />
          {/* Pipes */}
          <path d="M60 44 L60 22 L90 22 L90 44" fill="none" stroke={lit ? '#8B5CF6' : '#94A3B8'} strokeWidth="8" strokeLinecap="round" />
          <path d="M150 44 L150 18 L180 18 L180 44" fill="none" stroke={lit ? '#169C8D' : '#94A3B8'} strokeWidth="8" strokeLinecap="round" />
          {/* Glowing word windows */}
          <rect x="50" y="58" width="38" height="20" rx="10" fill={winFill} />
          <rect x="102" y="58" width="38" height="20" rx="10" fill={lit ? '#A78BFA' : '#CBD5E1'} />
          <rect x="152" y="58" width="38" height="20" rx="10" fill={winFill} />
          {/* Conveyor belt */}
          <rect x="44" y="92" width="152" height="12" rx="6" fill={lit ? '#CBE6DF' : '#CBD5E1'} />
          {[56, 86, 116, 146, 176].map((cx) => (
            <circle key={cx} cx={cx} cy="98" r="3" fill={lit ? '#169C8D' : '#64748B'} />
          ))}
        </g>
      )}

      {id === 4 && (
        /* ساحة الاحترام: ساحة مدرسية ومقاعد وأشجار */
        <g>
          {/* School arch building */}
          <rect x="48" y="34" width="144" height="78" rx="6" fill={baseWall} stroke={lit ? '#EC4899' : '#94A3B8'} strokeWidth="2" />
          <path d="M98 112 L98 68 C98 54, 142 54, 142 68 L142 112 Z" fill={winGlow} />
          <rect x="62" y="50" width="22" height="24" rx="4" fill={winFill} />
          <rect x="156" y="50" width="22" height="24" rx="4" fill={winFill} />
          {/* Trees */}
          <rect x="24" y="88" width="6" height="24" fill="#8D6E63" />
          <circle cx="27" cy="76" r="16" fill={lit ? '#10B981' : '#94A3B8'} />
          <rect x="210" y="88" width="6" height="24" fill="#8D6E63" />
          <circle cx="213" cy="76" r="16" fill={lit ? '#10B981' : '#94A3B8'} />
          {/* Bench */}
          <rect x="62" y="96" width="32" height="6" rx="2" fill={lit ? '#EC4899' : '#94A3B8'} />
          <rect x="146" y="96" width="32" height="6" rx="2" fill={lit ? '#EC4899' : '#94A3B8'} />
        </g>
      )}

      {id === 5 && (
        /* جسر التسامح: نهر وجسر خشبي بين ضفتين */
        <g>
          {/* River */}
          <rect x="0" y="94" width="240" height="36" fill={lit ? '#38BDF8' : '#CBD5E1'} />
          <path d="M20 108 Q60 102 100 108 T180 108" fill="none" stroke={lit ? '#E0F2FE' : '#94A3B8'} strokeWidth="2" />
          {/* Banks */}
          <path d="M0 78 L58 78 L72 112 L0 112 Z" fill={lit ? '#34D399' : '#94A3B8'} />
          <path d="M240 78 L182 78 L168 112 L240 112 Z" fill={lit ? '#34D399' : '#94A3B8'} />
          {/* Wooden Arched Bridge */}
          <path
            d="M46 84 Q120 46 194 84"
            fill="none"
            stroke={lit ? '#D97706' : '#94A3B8'}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M52 72 Q120 36 188 72"
            fill="none"
            stroke={lit ? '#FBBF24' : '#CBD5E1'}
            strokeWidth="3"
          />
          {/* Glowing lanterns at bridge ends */}
          <circle cx="48" cy="64" r="5" fill={winFill} />
          <circle cx="192" cy="64" r="5" fill={winFill} />
        </g>
      )}

      {id === 6 && (
        /* قصر حسن الخلق: قصر بقباب وأقواس */
        <g>
          {/* Main domes */}
          <path d="M88 46 C88 18, 152 18, 152 46 Z" fill={lit ? '#FBBF24' : '#CBD5E1'} />
          <path d="M40 58 C40 40, 76 40, 76 58 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <path d="M164 58 C164 40, 200 40, 200 58 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          {/* Palace walls */}
          <rect x="34" y="58" width="172" height="54" rx="4" fill={baseWall} stroke={lit ? '#F59E0B' : '#94A3B8'} strokeWidth="2" />
          {/* Pointed arches */}
          <path d="M98 112 L98 76 C98 62, 142 62, 142 76 L142 112 Z" fill={winFill} />
          <path d="M50 112 L50 82 C50 72, 74 72, 74 82 L74 112 Z" fill={winGlow} />
          <path d="M166 112 L166 82 C166 72, 190 72, 190 82 L190 112 Z" fill={winGlow} />
          {/* Crown spire */}
          <circle cx="120" cy="20" r="4" fill={lit ? '#169C8D' : '#94A3B8'} />
        </g>
      )}
    </svg>
  );
};
