import React from 'react';
import { AbsoluteFill } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { FadeInText } from '../components/FadeInText';
import { StackedText } from '../components/StackedText';
import { BrandLogos } from '../components/BrandLogos';
import { COLORS, FONTS } from '../constants';

export const IntroSection: React.FC = () => {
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
        {/* "There's only one marketplace" */}
        <FadeInText
          delay={10}
          duration={30}
          style={{
            fontSize: '4rem',
            fontWeight: 800,
            fontFamily: FONTS.display,
            marginBottom: '4rem',
          }}
        >
          There's only one marketplace
        </FadeInText>
        
        {/* "Trusted by over 250 leading solar brands" */}
        <FadeInText
          delay={60}
          duration={25}
          style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            marginBottom: '1rem',
          }}
        >
          Trusted by over 250 leading solar brands
        </FadeInText>
        
        <FadeInText
          delay={90}
          duration={20}
          style={{
            fontSize: '1.5rem',
            fontWeight: 400,
            opacity: 0.9,
            marginBottom: '4rem',
          }}
        >
          Across manufacturing, distribution, and project development
        </FadeInText>
        
        {/* "Including industry leaders" */}
        <FadeInText
          delay={130}
          duration={20}
          style={{
            fontSize: '2rem',
            fontWeight: 600,
            marginBottom: '2rem',
          }}
        >
          Including industry leaders
        </FadeInText>
        
        {/* Brand Logos */}
        <BrandLogos delay={160} />
        
        {/* Main branding */}
        <div style={{ position: 'absolute', bottom: '15%', width: '100%' }}>
          <FadeInText
            delay={300}
            duration={30}
            style={{
              fontSize: '5rem',
              fontWeight: 900,
              fontFamily: FONTS.display,
              marginBottom: '1rem',
            }}
          >
            Sunhub.
          </FadeInText>
          
          <FadeInText
            delay={340}
            duration={25}
            style={{
              fontSize: '2.5rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}
          >
            America's #1 solar marketplace.
          </FadeInText>
          
          <FadeInText
            delay={375}
            duration={25}
            style={{
              fontSize: '1.3rem',
              fontWeight: 400,
              opacity: 0.85,
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            Built on a patented marketplace model designed specifically for the solar industry,
            connecting buyers and sellers through a structured, transparent system.
          </FadeInText>
        </div>
        
        {/* Power statement */}
        <div style={{ position: 'absolute', bottom: '5%', width: '100%' }}>
          <FadeInText
            delay={420}
            duration={25}
            style={{
              fontSize: '2rem',
              fontWeight: 600,
              marginBottom: '0.8rem',
            }}
          >
            Sunhub gives you the power to
          </FadeInText>
          
          <StackedText
            lines={['Buy.', 'Sell.', 'Source.']}
            delay={455}
            staggerDelay={10}
            style={{
              fontSize: '3rem',
              fontWeight: 800,
              fontFamily: FONTS.display,
            }}
          />
          
          <FadeInText
            delay={500}
            duration={20}
            style={{
              fontSize: '1.5rem',
              fontWeight: 400,
              opacity: 0.9,
              marginTop: '1rem',
            }}
          >
            — all on your own terms, conditions, and timelines.
          </FadeInText>
        </div>
        
        {/* Transition question */}
        <div style={{ position: 'absolute', bottom: '2%', width: '100%' }}>
          <FadeInText
            delay={550}
            duration={25}
            style={{
              fontSize: '2.5rem',
              fontWeight: 700,
            }}
          >
            So what makes Sunhub different?
          </FadeInText>
          
          <FadeInText
            delay={585}
            duration={20}
            style={{
              fontSize: '2.5rem',
              fontWeight: 700,
            }}
          >
            Let's break it down.
          </FadeInText>
        </div>
      </div>
    </AbsoluteFill>
  );
};
