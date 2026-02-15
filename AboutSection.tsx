import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FadeInText } from '../components/FadeInText';
import { StackedText } from '../components/StackedText';
import { COLORS, FONTS } from '../constants';

const MissionCard: React.FC<{
  title: string;
  subtitle: string;
  delay: number;
  variant?: 'primary' | 'secondary';
}> = ({ title, subtitle, delay, variant = 'primary' }) => {
  const isPrimary = variant === 'primary';
  
  return (
    <div
      style={{
        padding: '3rem',
        background: isPrimary 
          ? `linear-gradient(135deg, ${COLORS.orangePrimary} 0%, ${COLORS.orangeDark} 100%)`
          : 'white',
        borderRadius: '16px',
        boxShadow: isPrimary 
          ? '0 8px 32px rgba(255,107,53,0.3)'
          : '0 4px 16px rgba(0,0,0,0.08)',
        border: isPrimary ? 'none' : `2px solid ${COLORS.orangePrimary}`,
        flex: 1,
      }}
    >
      <FadeInText
        delay={delay}
        duration={25}
        style={{
          fontSize: '2.5rem',
          fontWeight: 700,
          fontFamily: FONTS.display,
          marginBottom: '1rem',
          color: isPrimary ? 'white' : COLORS.orangePrimary,
        }}
      >
        {title}
      </FadeInText>
      
      <FadeInText
        delay={delay + 30}
        duration={20}
        style={{
          fontSize: '1.6rem',
          fontWeight: 500,
          color: isPrimary ? 'rgba(255,255,255,0.95)' : COLORS.textPrimary,
        }}
      >
        {subtitle}
      </FadeInText>
    </div>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          background: `linear-gradient(180deg, white 0%, #f8f9fa 100%)`,
          position: 'absolute',
          width: '100%',
          height: '100%',
        }}
      />
      
      <div
        style={{
          padding: '6rem',
          fontFamily: FONTS.body,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          height: '100%',
        }}
      >
        {/* People Behind Sunhub */}
        <FadeInText
          delay={10}
          duration={30}
          style={{
            fontSize: '4rem',
            fontWeight: 900,
            fontFamily: FONTS.display,
            marginBottom: '1.5rem',
            color: COLORS.textPrimary,
          }}
        >
          The people behind Sunhub
        </FadeInText>
        
        <FadeInText
          delay={50}
          duration={20}
          style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            marginBottom: '2rem',
            color: COLORS.textSecondary,
          }}
        >
          Founders • CEO • Directors • Team
        </FadeInText>
        
        <StackedText
          lines={[
            'Sunhub is built by a team deeply embedded in the solar industry.',
            'Founders, executives, and operators bring experience across energy, technology, and marketplaces.',
            'Real relationships and real industry experience shape how Sunhub is built.',
          ]}
          delay={85}
          staggerDelay={12}
          style={{
            fontSize: '1.4rem',
            fontWeight: 400,
            lineHeight: 1.8,
            color: COLORS.textPrimary,
            marginBottom: '5rem',
            maxWidth: '1100px',
          }}
        />
        
        {/* Mission, Vision, Values */}
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          <MissionCard
            title="Our mission"
            subtitle="Accelerating clean energy"
            delay={180}
            variant="primary"
          />
          
          <MissionCard
            title="Our vision"
            subtitle="The global standard for solar procurement"
            delay={220}
            variant="secondary"
          />
        </div>
        
        {/* Values */}
        <FadeInText
          delay={280}
          duration={25}
          style={{
            fontSize: '3rem',
            fontWeight: 800,
            fontFamily: FONTS.display,
            marginBottom: '2rem',
            color: COLORS.orangePrimary,
          }}
        >
          Our Values
        </FadeInText>
        
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.5rem',
          }}
        >
          {['Trust', 'Transparency', 'Efficiency', 'Accountability'].map((value, index) => (
            <FadeInText
              key={value}
              delay={320 + index * 20}
              duration={20}
            >
              <div
                style={{
                  padding: '2rem',
                  background: 'white',
                  borderRadius: '12px',
                  border: `2px solid ${COLORS.orangePrimary}`,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: COLORS.orangePrimary,
                  }}
                >
                  {value}
                </div>
              </div>
            </FadeInText>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
