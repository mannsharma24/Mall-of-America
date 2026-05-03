'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { Store, TrendingUp, Award, Sparkles } from 'lucide-react';

const categories = [
  {
    name: 'Fashion & Apparel',
    count: '200+',
    brands: ['Nordstrom', 'Zara', 'H&M', 'Uniqlo', 'Macy\'s'],
    icon: '👗',
  },
  {
    name: 'Electronics & Tech',
    count: '40+',
    brands: ['Apple', 'Microsoft', 'Samsung', 'Best Buy'],
    icon: '💻',
  },
  {
    name: 'Health & Beauty',
    count: '60+',
    brands: ['Sephora', 'MAC', 'Bath & Body Works', 'Lush'],
    icon: '✨',
  },
  {
    name: 'Home & Lifestyle',
    count: '50+',
    brands: ['Crate & Barrel', 'Pottery Barn', 'West Elm'],
    icon: '🏠',
  },
  {
    name: 'Sports & Outdoor',
    count: '30+',
    brands: ['Nike', 'Adidas', 'Lululemon', 'The North Face'],
    icon: '⚡',
  },
  {
    name: 'Specialty & Unique',
    count: '80+',
    brands: ['LEGO', 'Build-A-Bear', 'Peloton', 'Tesla'],
    icon: '💎',
  },
];

const retailStats = [
  { icon: Store, value: '520+', label: 'Retail Stores' },
  { icon: TrendingUp, value: '96%', label: 'Occupancy Rate' },
  { icon: Award, value: '#1', label: 'Visited Mall in US' },
  { icon: Sparkles, value: '50+', label: 'Exclusive to MOA' },
];

export default function RetailSection() {
  return (
    <section id="retail" className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 via-midnight-900/95 to-midnight-900" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel label="Retail Ecosystem" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">520+ Stores.</span>
              <br />
              <span className="text-gold-gradient">One Destination.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              From global flagships to exclusive pop-ups, Mall of America offers the most
              diverse retail ecosystem in North America. Every category. Every price point.
              Every audience.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Retail Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {retailStats.map((stat, i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <div className="glass-card p-6 sm:p-8 rounded-lg text-center">
                <stat.icon className="w-6 h-6 text-gold-500 mx-auto mb-4" strokeWidth={1.5} />
                <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gold-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-cream/40">
                  {stat.label}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <div className="glass-card p-6 sm:p-8 rounded-lg group cursor-pointer h-full">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="text-2xl font-display font-bold text-gold-gradient">
                    {cat.count}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-cream mb-3 group-hover:text-gold-400 transition-colors">
                  {cat.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.brands.map((brand, j) => (
                    <span
                      key={j}
                      className="text-[10px] tracking-wider uppercase px-2 py-1 bg-cream/5 text-cream/40 rounded"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.4} className="text-center mt-16">
          <button
            onClick={() =>
              document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="btn-luxury text-xs px-10 py-4"
          >
            Explore Leasing Opportunities
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
