'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import AnimatedCounter from '../ui/AnimatedCounter';

const GlobeVisualization = dynamic(() => import('../three/GlobeVisualization'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-transparent" />,
});

const reachStats = [
  { value: 40, suffix: 'M+', label: 'Annual Visitors', description: 'More than the Grand Canyon, Yellowstone, and Yosemite combined' },
  { value: 100, suffix: '+', label: 'Countries Represented', description: 'International tourists from every continent' },
  { value: 27, suffix: 'M', label: 'Within Day\'s Drive', description: 'Population within a single day\'s drive radius' },
  { value: 50, suffix: ' States', label: 'All 50 States', description: 'Visitors from every US state, every year' },
];

const topMarkets = [
  { region: 'Minnesota & Upper Midwest', percentage: 42 },
  { region: 'Greater United States', percentage: 28 },
  { region: 'Canada', percentage: 12 },
  { region: 'Europe & UK', percentage: 8 },
  { region: 'Asia Pacific', percentage: 6 },
  { region: 'Rest of World', percentage: 4 },
];

export default function GlobalReachSection() {
  return (
    <section className="relative py-24 sm:py-32 lg:py-40 bg-midnight-900 overflow-hidden noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <SectionLabel label="Global Reach" />
            <AnimatedSection delay={0.2}>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                <span className="text-cream">The World</span>
                <br />
                <span className="text-gold-gradient">Comes Here</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <p className="text-cream/50 text-sm sm:text-base leading-relaxed mb-8">
                Mall of America draws more annual visitors than Walt Disney World&apos;s Magic Kingdom.
                It&apos;s not just a regional destination — it&apos;s a global brand amplifier that puts
                your products in front of an international audience.
              </p>
            </AnimatedSection>

            {/* Top Markets */}
            <AnimatedSection delay={0.4}>
              <div className="space-y-3 mb-8">
                <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold-500/50 mb-4">
                  Visitor Origin Markets
                </h4>
                {topMarkets.map((market, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="text-xs text-cream/40 w-40 sm:w-48 text-right truncate">
                      {market.region}
                    </span>
                    <div className="flex-1 h-1.5 bg-cream/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full transition-all duration-1000"
                        style={{ width: `${market.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-gold-400 w-10 text-right">
                      {market.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <GoldDivider width="60px" className="!mx-0 mb-8" />

            {/* Key Stats */}
            <AnimatedSection delay={0.5}>
              <div className="grid grid-cols-2 gap-4">
                {reachStats.slice(0, 2).map((stat, i) => (
                  <div key={i} className="glass-card p-4 rounded-lg">
                    <div className="text-2xl font-display font-bold text-gold-gradient mb-1">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[10px] tracking-[0.15em] uppercase text-cream/40 mb-1">
                      {stat.label}
                    </div>
                    <div className="text-[9px] text-cream/20 leading-relaxed">
                      {stat.description}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: 3D Globe */}
          <AnimatedSection direction="right" delay={0.3}>
            <div className="relative h-[400px] sm:h-[500px] lg:h-[600px]">
              <Suspense fallback={<div className="w-full h-full" />}>
                <GlobeVisualization />
              </Suspense>

              {/* Floating stat cards around globe */}
              <div className="absolute top-8 right-4 glass-card px-3 py-2 rounded animate-float">
                <div className="text-sm font-display font-bold text-gold-400">100+</div>
                <div className="text-[8px] tracking-wider uppercase text-cream/30">Countries</div>
              </div>
              <div className="absolute bottom-12 left-4 glass-card px-3 py-2 rounded animate-float" style={{ animationDelay: '2s' }}>
                <div className="text-sm font-display font-bold text-gold-400">27M</div>
                <div className="text-[8px] tracking-wider uppercase text-cream/30">Day&apos;s Drive</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
