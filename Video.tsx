import { Composition } from 'remotion';
import { IntroSection } from './sections/IntroSection';
import { ValueSection } from './sections/ValueSection';
import { ProblemsSection } from './sections/ProblemsSection';
import { ProductsSection } from './sections/ProductsSection';
import { AboutSection } from './sections/AboutSection';
import { ClosingSection } from './sections/ClosingSection';
import { AbsoluteFill, Sequence } from 'remotion';
import { sec } from './constants';

const BrandFilm: React.FC = () => {
  // Section timings in frames (30fps)
  const timings = {
    intro: sec(80),      // 0:00 - 1:20
    value: sec(60),      // 1:20 - 3:40 (2:20 total)
    problems: sec(100),  // 3:40 - 7:40 (4:00)
    products: sec(45),   // 7:40 - 9:45 (2:05)
    about: sec(20),      // 9:45 - 11:30 (1:45)
    closing: sec(30),    // 11:30 - 12:00 (0:30)
  };
  
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* Section 1: Intro (0:00 - 1:20) */}
      <Sequence from={0} durationInFrames={timings.intro}>
        <IntroSection />
      </Sequence>
      
      {/* Section 2: Value & Trust (1:20 - 3:40) */}
      <Sequence from={timings.intro} durationInFrames={timings.value}>
        <ValueSection />
      </Sequence>
      
      {/* Section 3: Problems We Solve (3:40 - 7:40) */}
      <Sequence from={timings.intro + timings.value} durationInFrames={timings.problems}>
        <ProblemsSection />
      </Sequence>
      
      {/* Section 4: Products, Platform & Scale (7:40 - 9:45) */}
      <Sequence
        from={timings.intro + timings.value + timings.problems}
        durationInFrames={timings.products}
      >
        <ProductsSection />
      </Sequence>
      
      {/* Section 5: About Us (9:45 - 11:30) */}
      <Sequence
        from={timings.intro + timings.value + timings.problems + timings.products}
        durationInFrames={timings.about}
      >
        <AboutSection />
      </Sequence>
      
      {/* Section 6: Closing (11:30 - 12:00) */}
      <Sequence
        from={timings.intro + timings.value + timings.problems + timings.products + timings.about}
        durationInFrames={timings.closing}
      >
        <ClosingSection />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  // Calculate total duration
  const totalDuration = sec(80 + 60 + 100 + 45 + 20 + 30); // 335 seconds = 10,050 frames
  
  return (
    <>
      <Composition
        id="BrandFilm"
        component={BrandFilm}
        durationInFrames={totalDuration}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
