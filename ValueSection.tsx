import React from 'react';
import { AbsoluteFill } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { FadeInText } from '../components/FadeInText';
import { StackedText } from '../components/StackedText';
import { COLORS, FONTS } from '../constants';

const ValueBlock: React.FC<{
  title: string;
  subtitle: string;
  description: string[];
  delay: number;
}> = ({ title, subtitle, description, delay }) => {
  return (
    <div
      style={{
        marginBottom: '6rem',
      }}
    >
      <FadeInText
        delay={delay}
        duration={25}
        style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          fontFamily: FONTS.display,
          marginBottom: '1rem',
          color: COLORS.orangePrimary,
        }}
      >
        {title}
      </FadeInText>
      
      <FadeInText
        delay={delay + 30}
        duration={20}
        style={{
          fontSize: '1.8rem',
          fontWeight: 600,
          marginBottom: '2rem',
          color: COLORS.textSecondary,
        }}
      >
        {subtitle}
      </FadeInText>
      
      <StackedText
        lines={description}
        delay={delay + 60}
        staggerDelay={12}
        style={{
          fontSize: '1.4rem',
          fontWeight: 400,
          lineHeight: 1.8,
          color: COLORS.textPrimary,
          maxWidth: '1200px',
        }}
      />
    </div>
  );
};

export const ValueSection: React.FC = () => {
  return (
    <AbsoluteFill>
      <GradientBackground variant="light" />
      
      <div
        style={{
          padding: '8rem 6rem',
          fontFamily: FONTS.body,
          overflowY: 'auto',
        }}
      >
        {/* Results You Can Measure */}
        <ValueBlock
          title="Results you can measure"
          subtitle="Time saved • Costs reduced • More projects closed"
          description={[
            'Solar professionals use Sunhub to simplify procurement and move faster at every stage of a project.',
            'By centralizing sourcing, negotiation, and transactions into one marketplace, teams remove friction from the supply chain.',
            'Manual processes, scattered communications, and delayed responses are replaced with clarity and structure.',
            'Buyers spend less time chasing inventory, quotes, and confirmations.',
            'More time is spent executing projects, meeting deadlines, and scaling operations.',
            'The outcome is faster decision-making, smoother workflows, and more projects delivered on time.',
          ]}
          delay={20}
        />
        
        {/* Built on Trust */}
        <ValueBlock
          title="Built on trust"
          subtitle="Verified sellers • Verified brands • Accountable transactions"
          description={[
            "Trust is built into every layer of Sunhub's Marketplace.",
            'All sellers and brands are verified before they are allowed to transact on the platform.',
            'Listings are tied to real suppliers, real inventory, and clear accountability.',
            'Buyers know exactly who they are dealing with before any deal is made.',
            'Every transaction operates within a structured, transparent system designed for reliability and long-term confidence.',
          ]}
          delay={450}
        />
      </div>
    </AbsoluteFill>
  );
};
