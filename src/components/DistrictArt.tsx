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
    case 7: // نبتة وقلب (بر الوالدين)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M12 21V11" />
          <path d="M12 13C12 9 8 7 5 8c0 4 3 6 7 5Z" />
          <path d="M12 11c0-4 4-6 7-5 0 4-3 6-7 5Z" />
          <path d="M7 21h10" />
        </svg>
      );
    case 8: // أيدٍ متعاونة (التعاون والإيثار)
      return (
        <svg {...props} aria-hidden="true">
          <circle cx="8" cy="8" r="3" />
          <circle cx="16" cy="8" r="3" />
          <path d="M3 19c0-3 2.5-5 5-5 1.5 0 3 .7 4 2 1-1.3 2.5-2 4-2 2.5 0 5 2 5 5" />
        </svg>
      );
    case 9: // ساعة رملية (حفظ الوقت)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M6 3h12" />
          <path d="M6 21h12" />
          <path d="M8 3v4l4 5-4 5v4" />
          <path d="M16 3v4l-4 5 4 5v4" />
        </svg>
      );
    case 10: // كتاب مفتوح (العلم والتواضع)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2Z" />
          <path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8Z" />
        </svg>
      );
    case 11: // سلة ثمار / زهرة شكر (الشكر والقناعة)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M5 11h14l-1.5 8h-11Z" />
          <path d="M8 11c0-3 2-5 4-6 2 1 4 3 4 6" />
          <path d="M3 11h18" />
        </svg>
      );
    case 12: // ميزان (العدل والإنصاف)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M12 4v16" />
          <path d="M5 7h14" />
          <path d="M5 7l-2.5 6h5Z" />
          <path d="M19 7l-2.5 6h5Z" />
          <path d="M8 20h8" />
        </svg>
      );
    case 13: // مرصد ونجمة (الإخلاص والمراقبة)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M12 3l2.2 4.8L19 9l-3.5 3.4.8 4.8L12 15l-4.3 2.2.8-4.8L5 9l4.8-1.2Z" />
          <circle cx="12" cy="11" r="1.5" />
        </svg>
      );
    case 14: // بيت مضيء (الإحسان والجوار)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M10 20v-5h4v5" />
        </svg>
      );
    case 15: // درع ولؤلؤة (العفة والحياء)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" />
          <circle cx="12" cy="11.5" r="2.5" />
        </svg>
      );
    case 16: // قمة وشعلة (العزم والمثابرة)
      return (
        <svg {...props} aria-hidden="true">
          <path d="M3 19l6.5-10 4 5 3-4.5L21 19Z" />
          <path d="M12 4v3" />
          <path d="M10 5.5l2-2 2 2" />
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
 * مشاهد الأحياء والمدن الست عشرة بأسلوب مسطح عصري؛ رمادية مطفأة قبل الحل وتضيء نوافذها عند النجاح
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
          <rect x="20" y="48" width="68" height="64" rx="4" fill={baseWall} stroke={wallStroke} strokeWidth="2" />
          <path d="M16 48 L92 48 L88 60 L20 60 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <rect x="30" y="70" width="18" height="22" rx="3" fill={winFill} />
          <rect x="56" y="70" width="22" height="42" rx="3" fill={winGlow} />
          <rect x="148" y="42" width="72" height="70" rx="4" fill={wallAlt} stroke={wallStroke} strokeWidth="2" />
          <path d="M144 42 L224 42 L220 54 L148 54 Z" fill={lit ? '#169C8D' : '#94A3B8'} />
          <rect x="158" y="64" width="20" height="20" rx="3" fill={winFill} />
          <rect x="186" y="64" width="22" height="20" rx="3" fill={winFill} />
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
          {[30, 50, 70, 90].map((y, idx) => (
            <g key={y}>
              <rect x="84" y={y} width="32" height="12" rx="3" fill={idx % 2 === 0 ? winFill : (lit ? '#38BDF8' : '#CBD5E1')} />
              <rect x="124" y={y} width="32" height="12" rx="3" fill={idx % 2 === 1 ? winFill : (lit ? '#7DD3FC' : '#CBD5E1')} />
            </g>
          ))}
          <line x1="88" y1="24" x2="152" y2="104" stroke="#FFFFFF" strokeWidth="2.5" opacity={lit ? 0.65 : 0.25} />
        </g>
      )}

      {id === 3 && (
        /* مصنع الكلمات: آلات وأنابيب وسير متحرك */
        <g>
          <rect x="34" y="44" width="172" height="68" rx="8" fill={baseWall} stroke={lit ? '#8B5CF6' : '#94A3B8'} strokeWidth="2" />
          <path d="M60 44 L60 22 L90 22 L90 44" fill="none" stroke={lit ? '#8B5CF6' : '#94A3B8'} strokeWidth="8" strokeLinecap="round" />
          <path d="M150 44 L150 18 L180 18 L180 44" fill="none" stroke={lit ? '#169C8D' : '#94A3B8'} strokeWidth="8" strokeLinecap="round" />
          <rect x="50" y="58" width="38" height="20" rx="10" fill={winFill} />
          <rect x="102" y="58" width="38" height="20" rx="10" fill={lit ? '#A78BFA' : '#CBD5E1'} />
          <rect x="152" y="58" width="38" height="20" rx="10" fill={winFill} />
          <rect x="44" y="92" width="152" height="12" rx="6" fill={lit ? '#CBE6DF' : '#CBD5E1'} />
          {[56, 86, 116, 146, 176].map((cx) => (
            <circle key={cx} cx={cx} cy="98" r="3" fill={lit ? '#169C8D' : '#64748B'} />
          ))}
        </g>
      )}

      {id === 4 && (
        /* ساحة الاحترام: ساحة مدرسية ومقاعد وأشجار */
        <g>
          <rect x="48" y="34" width="144" height="78" rx="6" fill={baseWall} stroke={lit ? '#EC4899' : '#94A3B8'} strokeWidth="2" />
          <path d="M98 112 L98 68 C98 54, 142 54, 142 68 L142 112 Z" fill={winGlow} />
          <rect x="62" y="50" width="22" height="24" rx="4" fill={winFill} />
          <rect x="156" y="50" width="22" height="24" rx="4" fill={winFill} />
          <rect x="24" y="88" width="6" height="24" fill="#8D6E63" />
          <circle cx="27" cy="76" r="16" fill={lit ? '#10B981' : '#94A3B8'} />
          <rect x="210" y="88" width="6" height="24" fill="#8D6E63" />
          <circle cx="213" cy="76" r="16" fill={lit ? '#10B981' : '#94A3B8'} />
          <rect x="62" y="96" width="32" height="6" rx="2" fill={lit ? '#EC4899' : '#94A3B8'} />
          <rect x="146" y="96" width="32" height="6" rx="2" fill={lit ? '#EC4899' : '#94A3B8'} />
        </g>
      )}

      {id === 5 && (
        /* جسر التسامح: نهر وجسر خشبي بين ضفتين */
        <g>
          <rect x="0" y="94" width="240" height="36" fill={lit ? '#38BDF8' : '#CBD5E1'} />
          <path d="M20 108 Q60 102 100 108 T180 108" fill="none" stroke={lit ? '#E0F2FE' : '#94A3B8'} strokeWidth="2" />
          <path d="M0 78 L58 78 L72 112 L0 112 Z" fill={lit ? '#34D399' : '#94A3B8'} />
          <path d="M240 78 L182 78 L168 112 L240 112 Z" fill={lit ? '#34D399' : '#94A3B8'} />
          <path d="M46 84 Q120 46 194 84" fill="none" stroke={lit ? '#D97706' : '#94A3B8'} strokeWidth="10" strokeLinecap="round" />
          <path d="M52 72 Q120 36 188 72" fill="none" stroke={lit ? '#FBBF24' : '#CBD5E1'} strokeWidth="3" />
          <circle cx="48" cy="64" r="5" fill={winFill} />
          <circle cx="192" cy="64" r="5" fill={winFill} />
        </g>
      )}

      {id === 6 && (
        /* قصر حسن الخلق: قصر بقباب وأقواس */
        <g>
          <path d="M88 46 C88 18, 152 18, 152 46 Z" fill={lit ? '#FBBF24' : '#CBD5E1'} />
          <path d="M40 58 C40 40, 76 40, 76 58 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <path d="M164 58 C164 40, 200 40, 200 58 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <rect x="34" y="58" width="172" height="54" rx="4" fill={baseWall} stroke={lit ? '#F59E0B' : '#94A3B8'} strokeWidth="2" />
          <path d="M98 112 L98 76 C98 62, 142 62, 142 76 L142 112 Z" fill={winFill} />
          <path d="M50 112 L50 82 C50 72, 74 72, 74 82 L74 112 Z" fill={winGlow} />
          <path d="M166 112 L166 82 C166 72, 190 72, 190 82 L190 112 Z" fill={winGlow} />
          <circle cx="120" cy="20" r="4" fill={lit ? '#169C8D' : '#94A3B8'} />
        </g>
      )}

      {id === 7 && (
        /* حديقة بر الوالدين: شجرة مزهرة ومقعد حديقة وفوانيس */
        <g>
          <path d="M36 42 Q120 16 204 42" fill="none" stroke={lit ? '#10B981' : '#94A3B8'} strokeWidth="3" strokeDasharray="5 4" />
          <rect x="113" y="62" width="14" height="50" rx="3" fill="#8D6E63" />
          <circle cx="120" cy="50" r="28" fill={lit ? '#34D399' : '#CBD5E1'} />
          <circle cx="98" cy="58" r="18" fill={lit ? '#10B981' : '#94A3B8'} />
          <circle cx="142" cy="58" r="18" fill={lit ? '#10B981' : '#94A3B8'} />
          <circle cx="106" cy="44" r="4.5" fill={winFill} />
          <circle cx="134" cy="48" r="4.5" fill={winFill} />
          <circle cx="120" cy="36" r="5" fill={lit ? '#FB7185' : '#94A3B8'} />
          <rect x="30" y="92" width="46" height="8" rx="3" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <rect x="36" y="100" width="6" height="12" fill="#8D6E63" />
          <rect x="64" y="100" width="6" height="12" fill="#8D6E63" />
          <rect x="164" y="92" width="46" height="8" rx="3" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <rect x="170" y="100" width="6" height="12" fill="#8D6E63" />
          <rect x="198" y="100" width="6" height="12" fill="#8D6E63" />
        </g>
      )}

      {id === 8 && (
        /* واحة التعاون والإيثار: ناعورة ماء ونخيل وخيمة معرض */
        <g>
          <rect x="0" y="102" width="240" height="28" fill={lit ? '#BAE6FD' : '#CBD5E1'} />
          <path d="M54 112 L54 44 L138 28 L138 112 Z" fill={baseWall} stroke={lit ? '#0EA5E9' : '#94A3B8'} strokeWidth="2" />
          <polygon points="48,46 96,22 144,46" fill={lit ? '#0EA5E9' : '#94A3B8'} />
          <rect x="74" y="64" width="44" height="32" rx="4" fill={winGlow} />
          <circle cx="182" cy="72" r="24" fill="none" stroke={lit ? '#0284C7' : '#94A3B8'} strokeWidth="4" />
          <circle cx="182" cy="72" r="6" fill={winFill} />
          <line x1="158" y1="72" x2="206" y2="72" stroke={lit ? '#38BDF8' : '#94A3B8'} strokeWidth="2.5" />
          <line x1="182" y1="48" x2="182" y2="96" stroke={lit ? '#38BDF8' : '#94A3B8'} strokeWidth="2.5" />
          <circle cx="32" cy="52" r="14" fill={lit ? '#10B981' : '#94A3B8'} />
          <rect x="29" y="64" width="6" height="44" fill="#8D6E63" />
        </g>
      )}

      {id === 9 && (
        /* منارة حفظ الوقت: برج ساعة مضيئة وأشعة */
        <g>
          <path d="M88 112 L98 44 L142 44 L152 112 Z" fill={baseWall} stroke={lit ? '#F59E0B' : '#94A3B8'} strokeWidth="2.5" />
          <rect x="94" y="24" width="52" height="22" rx="4" fill={lit ? '#FBBF24' : '#CBD5E1'} />
          <polygon points="90,24 120,8 150,24" fill={lit ? '#D97706' : '#94A3B8'} />
          <circle cx="120" cy="70" r="18" fill={winGlow} stroke={lit ? '#D97706' : '#94A3B8'} strokeWidth="2.5" />
          <line x1="120" y1="70" x2="120" y2="58" stroke="#15294B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="120" y1="70" x2="130" y2="74" stroke="#15294B" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="94,34 40,22 40,46" fill={winFill} opacity={lit ? 0.55 : 0.15} />
          <polygon points="146,34 200,22 200,46" fill={winFill} opacity={lit ? 0.55 : 0.15} />
        </g>
      )}

      {id === 10 && (
        /* مكتبة العلم والتواضع: قبة مكتبة وأعمدة ورفوف كتب */
        <g>
          <path d="M64 46 C64 16, 176 16, 176 46 Z" fill={lit ? '#818CF8' : '#CBD5E1'} />
          <rect x="44" y="46" width="152" height="66" rx="4" fill={baseWall} stroke={lit ? '#6366F1' : '#94A3B8'} strokeWidth="2" />
          {[58, 84, 146, 172].map((x) => (
            <rect key={x} x={x} y="54" width="10" height="58" rx="2" fill={lit ? '#E0E7FF' : '#CBD5E1'} />
          ))}
          <rect x="100" y="64" width="40" height="48" rx="20" fill={winGlow} />
          <path d="M106 82 h28 M106 92 h28" stroke={lit ? '#4F46E5' : '#94A3B8'} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {id === 11 && (
        /* بستان الشكر والقناعة: أشجار مثمرة وسلال حصاد */
        <g>
          <rect x="52" y="70" width="8" height="42" fill="#8D6E63" />
          <circle cx="56" cy="54" r="24" fill={lit ? '#34D399' : '#CBD5E1'} />
          <rect x="180" y="70" width="8" height="42" fill="#8D6E63" />
          <circle cx="184" cy="54" r="24" fill={lit ? '#34D399' : '#CBD5E1'} />
          <circle cx="48" cy="48" r="4" fill={lit ? '#EC4899' : '#94A3B8'} />
          <circle cx="66" cy="56" r="4" fill={winFill} />
          <circle cx="176" cy="52" r="4" fill={winFill} />
          <circle cx="192" cy="46" r="4" fill={lit ? '#EC4899' : '#94A3B8'} />
          <path d="M96 88 H144 L138 112 H102 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <circle cx="110" cy="84" r="6" fill={lit ? '#F472B6' : '#CBD5E1'} />
          <circle cx="122" cy="82" r="6" fill={winFill} />
          <circle cx="132" cy="85" r="6" fill={lit ? '#34D399' : '#CBD5E1'} />
        </g>
      )}

      {id === 12 && (
        /* مرفأ العدل والإنصاف: قوارب متوازنة وميزان المرفأ */
        <g>
          <rect x="0" y="96" width="240" height="34" fill={lit ? '#99F6E4' : '#CBD5E1'} />
          <rect x="116" y="24" width="8" height="72" rx="3" fill={lit ? '#0F766E' : '#94A3B8'} />
          <rect x="64" y="34" width="112" height="6" rx="3" fill={lit ? '#14B8A6' : '#94A3B8'} />
          <line x1="72" y1="40" x2="72" y2="66" stroke="#64748B" strokeWidth="2" />
          <line x1="168" y1="40" x2="168" y2="66" stroke="#64748B" strokeWidth="2" />
          <path d="M54 66 H90 L84 78 H60 Z" fill={winFill} />
          <path d="M150 66 H186 L180 78 H156 Z" fill={winFill} />
          <path d="M20 96 L46 96 L40 108 L26 108 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <path d="M194 96 L220 96 L214 108 L200 108 Z" fill={lit ? '#F59E0B' : '#94A3B8'} />
        </g>
      )}

      {id === 13 && (
        /* مرصد المراقبة والإخلاص: قبة مرصد ونجوم */
        <g>
          <rect x="64" y="64" width="112" height="48" rx="6" fill={baseWall} stroke={lit ? '#8B5CF6' : '#94A3B8'} strokeWidth="2" />
          <path d="M74 64 C74 22, 166 22, 166 64 Z" fill={lit ? '#DDD6FE' : '#CBD5E1'} stroke={lit ? '#8B5CF6' : '#94A3B8'} strokeWidth="2" />
          <line x1="132" y1="44" x2="178" y2="20" stroke={lit ? '#7C3AED' : '#64748B'} strokeWidth="6" strokeLinecap="round" />
          <circle cx="42" cy="30" r="4" fill={winFill} />
          <circle cx="198" cy="36" r="5" fill={winFill} />
          <circle cx="206" cy="18" r="3" fill={lit ? '#A78BFA' : '#94A3B8'} />
          <rect x="104" y="80" width="32" height="32" rx="16" fill={winGlow} />
        </g>
      )}

      {id === 14 && (
        /* دار الإحسان والجوار: منازل متجاورة مضيئة بينها شجرة */
        <g>
          <polygon points="24,62 56,34 88,62" fill={lit ? '#FB923C' : '#94A3B8'} />
          <rect x="28" y="62" width="56" height="50" rx="3" fill={baseWall} stroke={wallStroke} strokeWidth="2" />
          <rect x="44" y="76" width="24" height="36" rx="4" fill={winFill} />
          <polygon points="152,62 184,34 216,62" fill={lit ? '#F97316' : '#94A3B8'} />
          <rect x="156" y="62" width="56" height="50" rx="3" fill={wallAlt} stroke={wallStroke} strokeWidth="2" />
          <rect x="172" y="76" width="24" height="36" rx="4" fill={winFill} />
          <rect x="117" y="82" width="6" height="30" fill="#8D6E63" />
          <circle cx="120" cy="70" r="18" fill={lit ? '#34D399' : '#CBD5E1'} />
          <path d="M70 50 Q120 34 170 50" fill="none" stroke={winFill} strokeWidth="2.5" strokeDasharray="4 4" />
        </g>
      )}

      {id === 15 && (
        /* قلعة العفة والحياء: قلعة صافية ولؤلؤة محمية */
        <g>
          <rect x="48" y="44" width="26" height="68" rx="3" fill={wallAlt} stroke={lit ? '#06B6D4' : '#94A3B8'} strokeWidth="2" />
          <rect x="166" y="44" width="26" height="68" rx="3" fill={wallAlt} stroke={lit ? '#06B6D4' : '#94A3B8'} strokeWidth="2" />
          <rect x="74" y="54" width="92" height="58" rx="4" fill={baseWall} stroke={lit ? '#06B6D4' : '#94A3B8'} strokeWidth="2" />
          <polygon points="44,44 61,28 78,44" fill={lit ? '#06B6D4' : '#94A3B8'} />
          <polygon points="162,44 179,28 196,44" fill={lit ? '#06B6D4' : '#94A3B8'} />
          <path d="M100 112 L100 78 C100 66, 140 66, 140 78 L140 112 Z" fill={winGlow} />
          <circle cx="120" cy="40" r="11" fill={lit ? '#ECFEFF' : '#E2E8F0'} stroke={lit ? '#06B6D4' : '#94A3B8'} strokeWidth="2" />
          <circle cx="120" cy="40" r="5" fill={winFill} />
        </g>
      )}

      {id === 16 && (
        /* ميدان العزم والمثابرة: قمة جبل وشعلة مضيئة */
        <g>
          <polygon points="16,112 78,46 138,112" fill={lit ? '#A7F3D0' : '#CBD5E1'} />
          <polygon points="94,112 152,32 224,112" fill={lit ? '#34D399' : '#94A3B8'} />
          <polygon points="134,56 152,32 170,56 160,52 152,58 144,52" fill="#FFFFFF" />
          <circle cx="152" cy="20" r="10" fill={winFill} opacity={lit ? 0.9 : 0.4} />
          <circle cx="152" cy="20" r="5" fill={lit ? '#F59E0B' : '#94A3B8'} />
          <path d="M40 112 Q84 82 126 74 T152 36" fill="none" stroke={lit ? '#EAB308' : '#64748B'} strokeWidth="3" strokeDasharray="5 4" />
        </g>
      )}
    </svg>
  );
};
