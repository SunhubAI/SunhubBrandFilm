# Sunhub Brand Film - Remotion Project

A professional brand film created with Remotion showcasing Sunhub's marketplace platform.

## 📹 Video Specs
- **Duration**: 12 minutes (720 seconds)
- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 30fps
- **Total Frames**: 21,600

## 🎬 Sections
1. **Intro** (0:00 - 1:20) - Brand introduction with gradient background
2. **Value** (1:20 - 3:40) - Results and trust messaging
3. **Problems** (3:40 - 7:40) - Six problem statements with solutions
4. **Products** (7:40 - 9:45) - Platform features and scale
5. **About** (9:45 - 11:30) - Team, mission, vision, values
6. **Closing** (11:30 - 12:00) - Final branding

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Update Brand Colors
Edit `src/constants.ts` and replace the placeholder colors with your actual brand guidelines:
```typescript
export const COLORS = {
  orangePrimary: '#YOUR_PRIMARY_COLOR',
  orangeLight: '#YOUR_LIGHT_COLOR',
  orangeDark: '#YOUR_DARK_COLOR',
  // ... etc
};
```

### 3. Start Development Server
```bash
npm start
```
This opens the Remotion Studio at http://localhost:3000 where you can preview and edit your video.

### 4. Render the Video
```bash
npm run build
```
This renders the final MP4 to `out/video.mp4`

## 🎨 Customization

### Colors
Update `src/constants.ts` with your brand colors from the Frontify guidelines.

### Fonts
Default fonts are Montserrat (display) and Inter (body). To change:
1. Update the Google Fonts link in `index.html`
2. Update the font names in `src/constants.ts`

### Timing
Adjust section durations in `src/constants.ts` and `src/Video.tsx`

### Content
Edit the text content in each section file:
- `src/sections/IntroSection.tsx`
- `src/sections/ValueSection.tsx`
- `src/sections/ProblemsSection.tsx`
- `src/sections/ProductsSection.tsx`
- `src/sections/AboutSection.tsx`
- `src/sections/ClosingSection.tsx`

## 📁 Project Structure
```
sunhub-brand-film/
├── src/
│   ├── Root.tsx              # Entry point
│   ├── Video.tsx             # Main composition
│   ├── constants.ts          # Colors, fonts, timing
│   ├── components/           # Reusable components
│   │   ├── FadeInText.tsx
│   │   ├── StackedText.tsx
│   │   ├── GradientBackground.tsx
│   │   ├── BrandLogos.tsx
│   │   └── StatsCounter.tsx
│   └── sections/             # Video sections
│       ├── IntroSection.tsx
│       ├── ValueSection.tsx
│       ├── ProblemsSection.tsx
│       ├── ProductsSection.tsx
│       ├── AboutSection.tsx
│       └── ClosingSection.tsx
├── package.json
├── tsconfig.json
├── remotion.config.ts
└── index.html
```

## 🎥 Rendering Options

### Different Resolutions
```bash
# 4K
remotion render Video out/video-4k.mp4 --width=3840 --height=2160

# HD
remotion render Video out/video-hd.mp4 --width=1280 --height=720
```

### Different Formats
```bash
# WebM
remotion render Video out/video.webm --codec=vp8

# Image Sequence
remotion render Video out/frames --image-format=png
```

### Preview a Section
In the Remotion Studio, you can select specific time ranges to preview individual sections.

## 📝 Notes

- The project uses Google Fonts (Montserrat & Inter) - make sure you have internet connection for fonts to load
- All timings are in frames (30fps), use the `sec()` helper to convert seconds to frames
- Animations use Remotion's `interpolate` for smooth transitions
- Each section is a separate React component for easy editing

## 🛠️ Development Tips

1. **Preview individual sections**: Comment out other `<Sequence>` components in `Video.tsx`
2. **Adjust animation speed**: Modify `duration` props in FadeInText components
3. **Change stagger timing**: Adjust `staggerDelay` in StackedText components
4. **Hot reload**: The dev server auto-reloads on file changes

## 📦 Build for Production

```bash
# Render high-quality video
remotion render Video out/sunhub-brand-film.mp4 --quality=100

# Render with custom name
remotion render Video out/sunhub-final-v1.mp4
```

## 🎯 TODO
- [ ] Replace placeholder brand colors with actual Frontify colors
- [ ] Add actual brand logos (currently using text placeholders)
- [ ] Add team photos in About section
- [ ] Fine-tune timing based on voiceover/music
- [ ] Add background music/sound effects

---

Built with ❤️ using [Remotion](https://remotion.dev)
