'use client';

import { useState } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { Store, Crown, UtensilsCrossed, Sparkles, ArrowRight } from 'lucide-react';

const leasingPaths = [
  {
    id: 'flagship',
    icon: Store,
    title: 'Flagship Retail',
    subtitle: '2,000 — 20,000+ sq ft',
    description:
      'Premium inline and anchor positions for established brands seeking maximum visibility. High-traffic corridors with proven foot traffic data.',
    benefits: [
      'Prime corridor positioning',
      'Customizable build-out support',
      'Co-marketing opportunities',
      'Dedicated leasing manager',
      'Foot traffic analytics dashboard',
    ],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    stats: { avgSize: '8,500 sq ft', traffic: '110K/day', occupancy: '96%' },
  },
  {
    id: 'luxury',
    icon: Crown,
    title: 'Luxury Collection',
    subtitle: '1,500 — 10,000 sq ft',
    description:
      'Dedicated luxury wing with premium finishes, elevated customer experience, and adjacency to complementary high-end brands.',
    benefits: [
      'Luxury wing exclusivity',
      'Premium interior finishes',
      'VIP customer programs',
      'Concierge service integration',
      'International tourist marketing',
    ],
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80',
    stats: { avgSize: '4,200 sq ft', traffic: '45K/day', occupancy: '98%' },
  },
  {
    id: 'dining',
    icon: UtensilsCrossed,
    title: 'Food & Beverage',
    subtitle: '800 — 8,000 sq ft',
    description:
      'From fast-casual concepts to full-service restaurants. Strategic placement near entertainment anchors drives consistent dining traffic.',
    benefits: [
      'Entertainment-adjacent locations',
      'Shared seating areas',
      'Delivery & pickup infrastructure',
      'Late-night operating hours',
      'Festival & event participation',
    ],
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    stats: { avgSize: '3,200 sq ft', traffic: '85K/day', occupancy: '97%' },
  },
  {
    id: 'popup',
    icon: Sparkles,
    title: 'Pop-Up & Seasonal',
    subtitle: '200 — 2,000 sq ft',
    description:
      'Short-term retail opportunities perfect for testing markets, seasonal concepts, and brand activations. Flexible terms from 1 week to 12 months.',
    benefits: [
      'Flexible lease terms',
      'Turnkey retail spaces',
      'High-visibility locations',
      'Marketing support package',
      'Conversion to permanent option',
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    stats: { avgSize: '800 sq ft', traffic: '95K/day', occupancy: '92%' },
  },
];

export default function LeasingSection() {
  const [activePath, setActivePath] = useState('flagship');
  const activeData = leasingPaths.find((p) => p.id === activePath)!;

  return (
    <section id="leasing" className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 via-midnight-800/50 to-midnight-900" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Leasing Opportunities" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">Find Your</span>
              <br />
              <span className="text-gold-gradient">Perfect Space</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re a global flagship or a pop-up concept, we have the right space,
              the right traffic, and the right support to make your brand thrive.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Path Selector Tabs */}
        <AnimatedSection delay={0.3} className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {leasingPaths.map((path) => (
              <button
                key={path.id}
                onClick={() => setActivePath(path.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3 text-[10px] sm:text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 rounded ${
                  activePath === path.id
                    ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                    : 'text-cream/40 hover:text-cream/60 border border-transparent hover:border-cream/10'
                }`}
              >
                <path.icon className="w-4 h-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">{path.title}</span>
                <span className="sm:hidden">{path.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Active Path Detail */}
        <AnimatedSection delay={0.2} key={activePath}>
          <div className="glass-card rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image Side */}
              <div className="relative h-64 lg:h-auto min-h-[300px]">
                <img
                  src={activeData.image}
                  alt={activeData.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-midnight-900/80 hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/80 to-transparent lg:hidden" />

                {/* Stats overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  {Object.entries(activeData.stats).map(([key, value], i) => (
                    <div key={i} className="glass-card px-3 py-2 rounded flex-1 text-center">
                      <div className="text-sm font-display font-bold text-gold-400">{value}</div>
                      <div className="text-[8px] tracking-wider uppercase text-cream/30">
                        {key === 'avgSize' ? 'Avg Size' : key === 'traffic' ? 'Daily Traffic' : 'Occupancy'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content Side */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex items-center gap-3 mb-2">
                  <activeData.icon className="w-6 h-6 text-gold-500" strokeWidth={1.5} />
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500/60">
                    {activeData.subtitle}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-4">
                  {activeData.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed mb-6">
                  {activeData.description}
                </p>

                <div className="space-y-3 mb-8">
                  {activeData.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-gold-500 text-xs">✦</span>
                      <span className="text-cream/50 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-luxury text-xs px-8 py-3 inline-flex items-center gap-2"
                >
                  Request Space Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
