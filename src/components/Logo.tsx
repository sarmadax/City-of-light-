import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'lg', showText = true }) => {
  const dims = size === 'sm' ? 48 : size === 'md' ? 76 : 108;

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: dims,
          height: dims,
          filter: 'drop-shadow(0 0 24px rgba(255, 200, 87, 0.45))',
        }}
      >
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-label="شعار مدينة النور">
          <defs>
            <radialGradient id="logoGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFC857" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#FFC857" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#FFC857" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="lanternGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE18C" />
              <stop offset="55%" stopColor="#FFC857" />
              <stop offset="100%" stopColor="#E0A526" />
            </linearGradient>
          </defs>

          {/* Soft aura */}
          <circle cx="60" cy="60" r="56" fill="url(#logoGlow)" />

          {/* 8-pointed Islamic star */}
          <g fill="none" stroke="#FFC857" strokeWidth="2.5" strokeLinejoin="round">
            <rect x="26" y="26" width="68" height="68" rx="4" fill="#1B2150" fillOpacity="0.85" />
            <rect
              x="26"
              y="26"
              width="68"
              height="68"
              rx="4"
              transform="rotate(45 60 60)"
              fill="#1B2150"
              fillOpacity="0.65"
            />
          </g>

          {/* Golden Lantern inside */}
          <g>
            {/* Ring */}
            <circle cx="60" cy="30" r="4" fill="none" stroke="#FFC857" strokeWidth="2.5" />
            {/* Dome */}
            <path d="M47 45 C47 36, 73 36, 73 45 Z" fill="url(#lanternGold)" />
            {/* Body */}
            <path d="M45 45 L75 45 L78 73 L42 73 Z" fill="#FFF8EC" stroke="#FFC857" strokeWidth="2.5" />
            {/* Lantern ribs */}
            <line x1="60" y1="45" x2="60" y2="73" stroke="#E0A526" strokeWidth="2" />
            <line x1="51" y1="45" x2="49" y2="73" stroke="#E0A526" strokeWidth="1.5" opacity="0.6" />
            <line x1="69" y1="45" x2="71" y2="73" stroke="#E0A526" strokeWidth="1.5" opacity="0.6" />
            {/* Inner flame */}
            <path
              d="M60 51 C64 57, 65 62, 60 67 C55 62, 56 57, 60 51 Z"
              fill="#FFC857"
            />
            {/* Base */}
            <rect x="40" y="73" width="40" height="6" rx="3" fill="url(#lanternGold)" />
            <rect x="46" y="79" width="28" height="4" rx="2" fill="#E0A526" />
          </g>
        </svg>
      </div>

      {showText && (
        <span className="font-cairo text-[32px] leading-tight font-extrabold tracking-tight text-[#FFC857]">
          مدينة النور
        </span>
      )}
    </div>
  );
};
