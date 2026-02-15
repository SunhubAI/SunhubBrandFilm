import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface StatsCounterProps {
  value: number;
  suffix?: string;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({
  value,
  suffix = '',
  delay = 0,
  duration = 45,
  style,
}) => {
  const frame = useCurrentFrame();
  
  const count = interpolate(
    frame,
    [delay, delay + duration],
    [0, value],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  
  const opacity = interpolate(
    frame,
    [delay, delay + 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return Math.round(num).toString();
  };
  
  return (
    <div style={{ opacity, ...style }}>
      {formatNumber(count)}{suffix}
    </div>
  );
};
