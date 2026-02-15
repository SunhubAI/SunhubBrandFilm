import React from 'react';
import { AbsoluteFill } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { FadeInText } from '../components/FadeInText';
import { StackedText } from '../components/StackedText';
import { COLORS, FONTS } from '../constants';

const ProblemBlock: React.FC<{
  question: string;
  description: string[];
  delay: number;
  backgroundColor?: string;
}> = ({ question, description, delay, backgroundColor = COLORS.bgLight }) => {
  return (
    <div
      style={{
        marginBottom: '5rem',
        padding: '3rem',
        backgroundColor,
        borderRadius: '16px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
      }}
    >
      <FadeInText
        delay={delay}
        duration={25}
        style={{
          fontSize: '2.8rem',
          fontWeight: 700,
          fontFamily: FONTS.display,
          marginBottom: '2.5rem',
          color: COLORS.orangePrimary,
        }}
      >
        {question}
      </FadeInText>
      
      <StackedText
        lines={description}
        delay={delay + 40}
        staggerDelay={10}
        style={{
          fontSize: '1.35rem',
          fontWeight: 400,
          lineHeight: 1.8,
          color: COLORS.textPrimary,
        }}
      />
    </div>
  );
};

export const ProblemsSection: React.FC = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          background: `linear-gradient(180deg, ${COLORS.bgGray} 0%, ${COLORS.bgLight} 100%)`,
          position: 'absolute',
          width: '100%',
          height: '100%',
        }}
      />
      
      <div
        style={{
          padding: '6rem',
          fontFamily: FONTS.body,
          overflowY: 'auto',
          maxWidth: '1400px',
          margin: '0 auto',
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
            marginBottom: '4rem',
            textAlign: 'center',
            color: COLORS.textPrimary,
          }}
        >
          The problems we solve
        </FadeInText>
        
        {/* Problem 1 */}
        <ProblemBlock
          question="Is procurement slowing your projects down?"
          description={[
            'Managing multiple suppliers, inboxes, and spreadsheets creates unnecessary delays.',
            'Procurement becomes fragmented and difficult to track.',
            'Sunhub centralizes the entire process into one marketplace.',
            'Buyers can discover, compare, and transact without switching systems.',
            'Less back-and-forth leads to faster execution and clearer workflows.',
          ]}
          delay={60}
        />
        
        {/* Problem 2 */}
        <ProblemBlock
          question="Do smaller buyers struggle to access the same inventory?"
          description={[
            'Access to inventory is often limited by company size or purchasing power.',
            'Smaller buyers are frequently excluded from the same opportunities.',
            'Sunhub removes these barriers by leveling access for every buyer.',
            'All users see the same verified inventory pool.',
            'Opportunity is no longer restricted by scale.',
          ]}
          delay={280}
          backgroundColor="#FFF8F5"
        />
        
        {/* Problem 3 */}
        <ProblemBlock
          question="Can't find the equipment you need, when you need it?"
          description={[
            'Critical components can be difficult to locate when supply is fragmented.',
            'Local supplier limits delay projects and increase risk.',
            'Sunhub connects buyers to a broad, verified seller network.',
            'Intelligent search and matching surface hard-to-find equipment.',
            'Availability expands beyond traditional sourcing channels.',
          ]}
          delay={480}
        />
        
        {/* Problem 4 */}
        <ProblemBlock
          question="Is excess inventory tying up your cash flow?"
          description={[
            'Unsold inventory often sits idle in warehouses.',
            'Capital remains locked instead of being reinvested.',
            'Sunhub turns excess inventory into active working capital.',
            'Sellers reach a wider buyer base and move stock faster.',
            'Inventory flows to where it is needed most.',
          ]}
          delay={680}
          backgroundColor="#FFF8F5"
        />
        
        {/* Problem 5 */}
        <ProblemBlock
          question="Is pricing unclear or inconsistent across the market?"
          description={[
            'Inconsistent pricing creates uncertainty and slows decision-making.',
            'Buyers are forced to rely on guesswork rather than data.',
            'Sunhub introduces transparent, market-driven pricing.',
            'Listings reflect real supply and demand conditions.',
            'Transactions become confident, informed, and efficient.',
          ]}
          delay={860}
        />
        
        {/* Meta Problem */}
        <div
          style={{
            marginTop: '6rem',
            padding: '4rem',
            background: `linear-gradient(135deg, ${COLORS.orangePrimary} 0%, ${COLORS.orangeDark} 100%)`,
            borderRadius: '20px',
            boxShadow: '0 8px 32px rgba(255,107,53,0.3)',
          }}
        >
          <FadeInText
            delay={1060}
            duration={30}
            style={{
              fontSize: '3.2rem',
              fontWeight: 800,
              fontFamily: FONTS.display,
              marginBottom: '2.5rem',
              color: 'white',
            }}
          >
            Why hasn't solar had true marketplace infrastructure?
          </FadeInText>
          
          <StackedText
            lines={[
              'For years, the solar industry relied on fragmented and outdated systems.',
              'There was no unified marketplace built specifically for solar procurement.',
              'Sunhub delivers infrastructure designed to support scale and growth.',
              'One system. One marketplace. Built for the future of clean energy.',
            ]}
            delay={1100}
            staggerDelay={12}
            style={{
              fontSize: '1.5rem',
              fontWeight: 400,
              lineHeight: 1.9,
              color: 'white',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
