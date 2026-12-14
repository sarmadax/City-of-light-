import React from 'react';

interface GeometricBgProps {
  daylight?: boolean;
  litCount?: number; // 0..16
}

const LIGHT_ORBS = [
  { x: 10, y: 14, r: 9, color: '#2EC4B6', opacity: 0.14, delay: '0s' },
  { x: 86, y: 12, r: 12, color: '#FFC857', opacity: 0.18, delay: '1.2s' },
  { x: 22, y: 78, r: 14, color: '#FFC857', opacity: 0.12, delay: '0.7s' },
  { x: 88, y: 74, r: 11, color: '#4EA8DE', opacity: 0.13, delay: '1.9s' },
  { x: 52, y: 8, r: 8, color: '#5CD68D', opacity: 0.12, delay: '2.4s' },
];

export const GeometricBg: React.FC<GeometricBgProps> = ({ daylight = false, litCount = 0 }) => {
  const warmth = Math.min(1, litCount / 16);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-1000"
      style={{
        background: daylight
          ? 'linear-gradient(160deg, #E2F6F1 0%, #FFF7DF 52%, #FFFFFF 100%)'
          : `radial-gradient(circle at 50% 0%, rgba(255, 214, 102, ${0.14 + warmth * 0.16}) 0%, rgba(255, 214, 102, 0) 58%), linear-gradient(165deg, #E6F7F2 0%, #F5FBF9 52%, #FFF9EE 100%)`,
      }}
      aria-hidden="true"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {LIGHT_ORBS.map((orb, idx) => (
          <circle
            key={idx}
            cx={orb.x}
            cy={orb.y}
            r={orb.r}
            fill={orb.color}
            opacity={orb.opacity}
            className="animate-twinkle"
            style={{ animationDelay: orb.delay }}
          />
        ))}
      </svg>
    </div>
  );
};
