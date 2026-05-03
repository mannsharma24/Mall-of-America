# 🏛️ Mall of America — Interactive Sales Deck

> A cinematic, luxury-grade interactive sales experience for Mall of America — North America's largest entertainment and shopping destination.

**Built by [Mann Sharma](https://github.com/mannsharma)**

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-r167-black?logo=three.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)

---

## 🎯 What This Is

A fully interactive, browser-based sales deck designed to replace fragmented pitch processes for mega-mall properties. This tool tells the story of Mall of America through:

- **Cinematic 3D visuals** powered by Three.js and React Three Fiber
- **Video-first storytelling** with autoplay and scroll-triggered media
- **Non-linear navigation** — viewers control their own journey
- **Luxury UI** inspired by Apple, Hermès, and Tesla design language
- **Data-driven sections** with animated counters and real demographics
- **Actionable CTAs** driving leasing, sponsorship, and event bookings

### Primary Audiences
- Prospective retail tenants (luxury, mid-tier, flagship, pop-up)
- Corporate sponsors and brand partners
- Event promoters and producers

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router, static export |
| **TypeScript** | Type safety across the entire codebase |
| **Three.js / R3F** | 3D scene with gold diamond, floating buildings, particle fields |
| **Framer Motion** | Scroll-triggered animations, page transitions, layout animations |
| **Tailwind CSS** | Utility-first styling with custom luxury design tokens |
| **Lucide React** | Consistent, lightweight icon system |
| **React Intersection Observer** | Performant scroll-based triggers |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/mannsharma/mall-of-america-deck.git
cd mall-of-america-deck

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

Static files are exported to the `out/` directory, ready for deployment.

### Deploy

The project is configured for static export and can be deployed to:
- **Vercel** (recommended): `vercel --prod`
- **Netlify**: Drag and drop the `out/` folder
- **GitHub Pages**: Push the `out/` folder to `gh-pages` branch

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, luxury design system
│   ├── layout.tsx           # Root layout with fonts and metadata
│   └── page.tsx             # Main page with dynamic section imports
├── components/
│   ├── MannSharmaLogo.tsx   # Brand logo (SVG + wordmark)
│   ├── Navigation.tsx       # Top bar + side dots + mobile menu
│   ├── sections/
│   │   ├── HeroSection.tsx        # Cinematic hero with 3D + video
│   │   ├── WhySection.tsx         # Data-driven property overview
│   │   ├── RetailSection.tsx      # 520+ store ecosystem
│   │   ├── LuxurySection.tsx      # Premium brand positioning
│   │   ├── DiningSection.tsx      # 100+ dining options
│   │   ├── EntertainmentSection.tsx # Attractions & entertainment
│   │   ├── EventsSection.tsx      # Event hosting capabilities
│   │   ├── SponsorshipSection.tsx # Partnership tiers & audience data
│   │   ├── LeasingSection.tsx     # Interactive leasing paths
│   │   └── ContactSection.tsx     # Contact form & footer
│   ├── three/
│   │   └── MallScene.tsx    # 3D scene (diamond, rings, particles)
│   └── ui/
│       ├── AnimatedCounter.tsx    # Scroll-triggered number animation
│       ├── AnimatedSection.tsx    # Directional reveal animations
│       ├── GoldDivider.tsx        # Animated gold line divider
│       ├── ParallaxImage.tsx      # Scroll-based parallax images
│       └── SectionLabel.tsx       # Consistent section pre-titles
```

---

## 🎨 Design Decisions

### Visual Language
- **Color palette**: Midnight blacks (#0A0C14) with gold accents (#C8A951) — luxury without being gaudy
- **Typography**: Playfair Display for headlines (editorial elegance), Inter for body (clean readability)
- **Glass morphism**: Frosted glass cards with subtle gold borders
- **Micro-interactions**: Every element responds to hover and scroll

### Architecture
- **Modular sections**: Each section is a self-contained component, easily reorderable
- **Dynamic imports**: Code-split by section for fast initial load
- **Static export**: No server required — deploy anywhere
- **Expandable**: Adding new sub-modules (venue details, case studies) requires only a new component

### Performance
- Lazy-loaded images and sections
- Dynamic imports for heavy components (Three.js)
- Optimized 3D scene with controlled particle counts
- Tailwind CSS purging for minimal CSS bundle

---

## 🤖 AI Tools Used

| Tool | Usage |
|---|---|
| **Claude (Anthropic)** | Architecture planning, component design, code generation |
| **Kiro IDE** | AI-powered development environment for rapid iteration |

---

## 📈 What I'd Improve With More Time

1. **Real video assets** — Replace stock footage with official Mall of America promotional videos
2. **Interactive 3D floor plan** — Navigable mall layout with clickable zones
3. **CMS integration** — Headless CMS for dynamic content updates
4. **Analytics dashboard** — Track which sections prospects engage with most
5. **PDF export** — Generate branded leave-behind documents
6. **Multi-language support** — For international tenant prospects
7. **A/B testing** — Optimize CTA placement and messaging
8. **WebGL map** — 3D interactive map of the property

---

## 📄 License

This project is built for demonstration and portfolio purposes.

---

<p align="center">
  <strong>Built with precision by Mann Sharma</strong><br/>
  <em>Digital Experiences</em>
</p>
# Mall-of-America
