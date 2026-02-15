import React from 'react';
import { FadeInText } from './FadeInText';

interface StackedTextProps {
  lines: string[];
  delay?: number;
  staggerDelay?: number;
  style?: React.CSSProperties;
  lineStyle?: React.CSSProperties;
}

export const StackedText: React.FC<StackedTextProps> = ({
  lines,
  delay = 0,
  staggerDelay = 8,
  style,
  lineStyle,
}) => {
  return (
    <div style={style}>
      {lines.map((line, index) => (
        <FadeInText
          key={index}
          delay={delay + index * staggerDelay}
          duration={15}
          style={{
            marginBottom: '0.5rem',
            ...lineStyle,
          }}
        >
          {line}
        </FadeInText>
      ))}
    </div>
  );
};
