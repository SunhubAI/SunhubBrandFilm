// Brand Colors - UPDATE THESE with your actual brand guidelines
export const COLORS = {
  // Primary Orange Gradient (placeholder - update with your brand colors)
  orangePrimary: '#FF6B35',
  orangeLight: '#FF8C61',
  orangeDark: '#E85A2A',
  
  // Backgrounds
  bgDark: '#0A0A0A',
  bgLight: '#FFFFFF',
  bgGray: '#F5F5F5',
  
  // Text
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textLight: '#FFFFFF',
  
  // Accents
  accentBlue: '#2E86DE',
  accentGreen: '#10AC84',
};

// Typography
export const FONTS = {
  display: '"Montserrat", sans-serif',
  body: '"Inter", sans-serif',
};

// Timing Constants (in frames at 30fps)
export const TIMING = {
  fps: 30,
  
  // Section durations (in seconds -> frames)
  intro: 80,           // 1:20 = 80s = 2400 frames
  value: 140,          // 2:20 = 140s total, so 60s for this section = 1800 frames
  problems: 240,       // 4:00 = 240s total, so 100s for this section = 3000 frames
  products: 125,       // 2:05 = 125s total, so ~45s for this section = 1350 frames
  about: 105,          // 1:45 = 105s total, so ~20s for this section = 600 frames
  closing: 30,         // 0:30 = 30s = 900 frames
  
  // Animation speeds
  fadeIn: 20,          // 0.67s
  textStagger: 8,      // 0.27s between lines
  logoTransition: 15,  // 0.5s
};

// Convert seconds to frames
export const sec = (seconds: number) => seconds * TIMING.fps;

// Total video duration in frames
export const TOTAL_DURATION = sec(
  TIMING.intro + 
  (TIMING.value - TIMING.intro) + 
  (TIMING.problems - TIMING.value) + 
  (TIMING.products - TIMING.problems) + 
  (TIMING.about - TIMING.products) + 
  TIMING.closing
);
