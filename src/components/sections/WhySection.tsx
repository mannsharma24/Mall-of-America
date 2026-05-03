'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import AnimatedCounter from '../ui/AnimatedCounter';
import { MapPin, Users, TrendingUp, Globe, Car, Plane } from 'lucide-react';

const stats = [
  { icon: Users, value: 40, suffix: 'M+', label: 'Annual Visitors', prefix: '' },
  { icon: MapPin, value: 5.6, suffix: 'M sq ft', label: 'Total Area', prefix: '', decimals: 1 },
  { icon: TrendingUp, value: 2, suffix: 'B+', label: 'Annual Economic Impact', prefix: '$' },
  { icon: Globe, value: 30, suffix: '%', label: 'International Tourists', prefix: '' },
  { icon: Car, value: 20000, suffix: '+', label: 'Parking Spaces', prefix: '' },
  { icon: Plane, value: 12, suffix: 'min', label: 'From MSP Airport', prefix: '' },
];

const highlights = [
  {
    title: 'Strategic Location',
    description:
      'Positioned at the intersection of I-494 and MN-77, with direct light rail access from Minneapolis-Saint Paul International Airport. 27 million people within a day\'s drive.',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
  },
  {
    title: 'Unmatched Demographics',
    description:
      'Average household income of $92,000 within a 15-mile radius. 78% of visitors are between 18-54 — the prime spending demographic for luxury and lifestyle brands.',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
  },
  {
    title: 'Global Recognition',
    description:
      'One of the most visited tourist destinations in the United States, attracting visitors from all 50 states and over 100 countries annually. A brand amplifier, not just a retail space.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
  },
];

export default function WhySection() {
  return (
    <section id="why" className="relative py-24 sm:py-32 lg:py-40 bg-midnight-900 noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel label="The Opportunity" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">Why </span>
              <span className="text-gold-gradient">Mall of America</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              More than a mall. A global destination that generates over $2 billion in annual
              economic impact and puts your brand in front of 40 million visitors every year.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-24">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={0.1 * i} className="text-center">
              <div className="glass-card p-4 sm:p-6 rounded-lg h-full">
                <stat.icon className="w-5 h-5 text-gold-500 mx-auto mb-3" strokeWidth={1.5} />
                <div className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-gold-gradient mb-1">
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <div className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-cream/40">
                  {stat.label}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Highlight Cards */}
        <div className="space-y-16 sm:space-y-24">
          {highlights.map((item, i) => (
            <AnimatedSection
              key={i}
              direction={i % 2 === 0 ? 'left' : 'right'}
              delay={0.2}
            >
              <div
                className={`flex flex-col ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 lg:gap-16 items-center`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="relative overflow-hidden rounded-lg aspect-[16/10]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/60 to-transparent" />
                  </div>
                  {/* Gold corner accents */}
                  <div className="absolute -top-2 -left-2 w-8 h-8 border-t border-l border-gold-500/30" />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b border-r border-gold-500/30" />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500/60 mb-3 block">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-cream mb-4">
                    {item.title}
                  </h3>
                  <p className="text-cream/50 leading-relaxed text-sm sm:text-base">
                    {item.description}
                  </p>
                  <div className="mt-6 w-16 h-[1px] bg-gold-500/30" />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
