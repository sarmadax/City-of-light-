import React from 'react';

interface GeometricBgProps {
  daylight?: boolean;
  litCount?: number; // 0..6
}

const STARS = [
  { x: 8, y: 12, r: 1.5, delay: '0s' },
  { x: 18, y: 26, r: 1.1, delay: '1.1s' },
  { x: 27, y: 9, r: 1.8, delay: '0.5s' },
  { x: 39, y: 19, r: 1.2, delay: '2.1s' },
  { x: 48, y: 8, r: 1.6, delay: '0.8s' },
  { x: 61, y: 15, r: 1.3, delay: '1.7s' },
  { x: 72, y: 10, r: 1.9, delay: '0.3s' },
  { x: 84, y: 22, r: 1.2, delay: '2.5s' },
  { x: 92, y: 11, r: 1.6, delay: '1.4s' },
  { x: 14, y: 44, r: 1.2, delay: '2.8s' },
  { x: 55, y: 36, r: 1.1, delay: '1.9s' },
  { x: 79, y: 42, r: 1.4, delay: '0.9s' },
  { x: 94, y: 48, r: 1.2, delay: '2.3s' },
  { x: 33, y: 52, r: 1.3, delay: '1.5s' },
];

export const GeometricBg: React.FC<GeometricBgProps> = ({ daylight = false, litCount = 0 }) => {
  const warmth = Math.min(1, litCount / 6);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-1000"
      style={{
        background: daylight
          ? 'linear-gradient(180deg, #1E3A6E 0%, #3E6B9C 38%, #F2B863 78%, #FFF0CC 100%)'
          : `radial-gradient(circle at 50% 15%, rgba(255, 200, 87, ${0.06 + warmth * 0.12}) 0%, rgba(11, 16, 48, 0) 60%), linear-gradient(180deg, #0B1030 0%, #111842 100%)`,
      }}
      aria-hidden="true"
    >
      {/* Twinkling stars (faded in daylight finale) */}
      {!daylight && (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {STARS.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r * 0.25}
              fill="#FFF8EC"
              className="animate-twinkle"
              style={{ animationDelay: s.delay }}
            />
          ))}
        </svg>
      )}
    </div>
  );
};
