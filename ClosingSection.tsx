import React from 'react';
import { AbsoluteFill } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { FadeInText } from '../components/FadeInText';
import { COLORS, FONTS } from '../constants';

export const ClosingSection: React.FC = () => {
  return (
    <AbsoluteFill>
      <GradientBackground variant="orange" animated />
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          padding: '4rem',
          textAlign: 'center',
          color: 'white',
          fontFamily: FONTS.body,
        }}
      >
        <FadeInText
          delay={10}
          duration={30}
          style={{
            fontSize: '3rem',
            fontWeight: 600,
            marginBottom: '2rem',
            opacity: 0.95,
          }}
        >
          This is Sunhub.
        </FadeInText>
        
        <FadeInText
          delay={50}
          duration={35}
          style={{
            fontSize: '6rem',
            fontWeight: 900,
            fontFamily: FONTS.display,
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}
        >
          America's #1
        </FadeInText>
        
        <FadeInText
          delay={95}
          duration={35}
          style={{
            fontSize: '6rem',
            fontWeight: 900,
            fontFamily: FONTS.display,
            letterSpacing: '-0.02em',
          }}
        >
          solar marketplace.
        </FadeInText>
        
        {/* Optional tagline/CTA */}
        <FadeInText
          delay={150}
          duration={25}
          style={{
            fontSize: '1.8rem',
            fontWeight: 400,
            marginTop: '4rem',
            opacity: 0.9,
          }}
        >
          Built for the future of clean energy.
        </FadeInText>
      </div>
    </AbsoluteFill>
  );
};
