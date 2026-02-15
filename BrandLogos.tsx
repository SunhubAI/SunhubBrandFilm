import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FadeInText } from './FadeInText';

interface BrandLogosProps {
  delay?: number;
}

const BRAND_GROUPS = [
  ['Canadian Solar', 'SMA', 'Bluetti', 'GoodWe', 'ZNShineSolar'],
  ['Enphase', 'REC Solar', 'Gstar', 'SEG Solar', 'Maxeon'],
];

export const BrandLogos: React.FC<BrandLogosProps> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '3rem',
        alignItems: 'center',
      }}
    >
      {BRAND_GROUPS.map((group, groupIndex) => {
        const groupDelay = delay + groupIndex * 60;
        const opacity = interpolate(
          frame,
          [groupDelay, groupDelay + 20, groupDelay + 40, groupDelay + 60],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        
        return (
          <div
            key={groupIndex}
            style={{
              opacity,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '2rem',
              justifyContent: 'center',
              maxWidth: '900px',
            }}
          >
            {group.map((brand, brandIndex) => (
              <div
                key={brandIndex}
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: 'white',
                  opacity: 0.9,
                  padding: '1rem 2rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};
