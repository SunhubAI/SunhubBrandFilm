import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../constants';

interface GradientBackgroundProps {
  variant?: 'orange' | 'dark' | 'light';
  animated?: boolean;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  variant = 'orange',
  animated = false,
}) => {
  const frame = useCurrentFrame();
  
  const rotation = animated
    ? interpolate(frame, [0, 300], [0, 15], { extrapolateRight: 'clamp' })
    : 0;
  
  const gradients = {
    orange: `linear-gradient(${135 + rotation}deg, 
      ${COLORS.orangeDark} 0%, 
      ${COLORS.orangePrimary} 35%,
      ${COLORS.orangeLight} 70%,
      ${COLORS.orangePrimary} 100%)`,
    dark: `linear-gradient(${135 + rotation}deg, 
      ${COLORS.bgDark} 0%, 
      #1a1a1a 100%)`,
    light: COLORS.bgLight,
  };
  
  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: gradients[variant],
      }}
    />
  );
};
