import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FadeInText } from '../components/FadeInText';
import { StackedText } from '../components/StackedText';
import { StatsCounter } from '../components/StatsCounter';
import { COLORS, FONTS } from '../constants';

const ProductCard: React.FC<{
  title: string;
  subtitle?: string;
  description: string | string[];
  delay: number;
  icon?: string;
}> = ({ title, subtitle, description, delay, icon }) => {
  const descLines = Array.isArray(description) ? description : [description];
  
  return (
    <div
      style={{
        padding: '2.5rem',
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        border: `2px solid ${COLORS.orangePrimary}`,
        minHeight: '280px',
      }}
    >
      {icon && (
        <FadeInText
          delay={delay}
          duration={15}
          style={{
            fontSize: '3rem',
            marginBottom: '1rem',
          }}
        >
          {icon}
        </FadeInText>
      )}
      
      <FadeInText
        delay={delay + 10}
        duration={20}
        style={{
          fontSize: '2.2rem',
          fontWeight: 700,
          fontFamily: FONTS.display,
          marginBottom: '0.5rem',
          color: COLORS.orangePrimary,
        }}
      >
        {title}
      </FadeInText>
      
      {subtitle && (
        <FadeInText
          delay={delay + 25}
          duration={15}
          style={{
            fontSize: '1.2rem',
            fontWeight: 600,
            marginBottom: '1.5rem',
            color: COLORS.textSecondary,
          }}
        >
          {subtitle}
        </FadeInText>
      )}
      
      <StackedText
        lines={descLines}
        delay={delay + 40}
        staggerDelay={8}
        style={{
          fontSize: '1.15rem',
          fontWeight: 400,
          lineHeight: 1.6,
          color: COLORS.textPrimary,
        }}
      />
    </div>
  );
};

export const ProductsSection: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          background: `linear-gradient(180deg, #f8f9fa 0%, white 100%)`,
          position: 'absolute',
          width: '100%',
          height: '100%',
        }}
      />
      
      <div
        style={{
          padding: '5rem 6rem',
          fontFamily: FONTS.body,
          overflowY: 'auto',
        }}
      >
        {/* Section Header */}
        <FadeInText
          delay={10}
          duration={30}
          style={{
            fontSize: '4rem',
            fontWeight: 900,
            fontFamily: FONTS.display,
            marginBottom: '3rem',
            textAlign: 'center',
            color: COLORS.textPrimary,
          }}
        >
          Products, Platform & Scale
        </FadeInText>
        
        {/* Products Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2.5rem',
            marginBottom: '4rem',
          }}
        >
          <ProductCard
            title="Products"
            subtitle="Panels • Inverters • Batteries • EV Charging"
            description={[
              'Sunhub supports a full range of solar equipment required across residential, commercial, and utility-scale projects.',
              'From core components to balance-of-system products, everything is discoverable in one marketplace.',
            ]}
            delay={50}
            icon="☀️"
          />
          
          <ProductCard
            title="Supplier Program"
            subtitle="Connecting buyers and sellers"
            description="The Supplier Program connects manufacturers and suppliers directly with active, verified buyers. This creates stronger relationships, faster deal flow, and long-term marketplace growth."
            delay={90}
            icon="🤝"
          />
          
          <ProductCard
            title="Sales Portal"
            subtitle="Private negotiation environment"
            description="The Sunhub Sales Portal enables secure, controlled negotiations and full deal visibility, all managed inside one system built for scale."
            delay={130}
            icon="💼"
          />
          
          <div
            style={{
              padding: '2.5rem',
              background: `linear-gradient(135deg, ${COLORS.orangePrimary} 0%, ${COLORS.orangeDark} 100%)`,
              borderRadius: '12px',
              boxShadow: '0 6px 24px rgba(255,107,53,0.25)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <FadeInText
              delay={170}
              duration={25}
              style={{
                fontSize: '2.5rem',
                fontWeight: 700,
                fontFamily: FONTS.display,
                marginBottom: '2rem',
                color: 'white',
              }}
            >
              Scale
            </FadeInText>
            
            <div style={{ color: 'white' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <StatsCounter
                  value={1000000}
                  suffix="+"
                  delay={210}
                  style={{
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    marginBottom: '0.3rem',
                  }}
                />
                <FadeInText
                  delay={240}
                  duration={15}
                  style={{ fontSize: '1.2rem', opacity: 0.95 }}
                >
                  email reach across the solar industry
                </FadeInText>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <StatsCounter
                  value={1200000}
                  suffix="+"
                  delay={270}
                  style={{
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    marginBottom: '0.3rem',
                  }}
                />
                <FadeInText
                  delay={300}
                  duration={15}
                  style={{ fontSize: '1.2rem', opacity: 0.95 }}
                >
                  product reach across active listings
                </FadeInText>
              </div>
              
              <div>
                <StatsCounter
                  value={350000}
                  suffix="+"
                  delay={330}
                  style={{
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    marginBottom: '0.3rem',
                  }}
                />
                <FadeInText
                  delay={360}
                  duration={15}
                  style={{ fontSize: '1.2rem', opacity: 0.95 }}
                >
                  shoppers engaging with solar suppliers
                </FadeInText>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
