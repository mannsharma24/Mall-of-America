'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { Crown, Diamond, Star, Gem } from 'lucide-react';

const tiers = [
  {
    icon: Crown,
    name: 'Platinum Partner',
    price: 'Custom',
    color: 'from-gold-300 to-gold-600',
    features: [
      'Exclusive naming rights for major events',
      'Premium digital signage across all zones',
      'VIP hospitality suite access year-round',
      'Co-branded marketing campaigns',
      'First right of refusal on new activations',
      'Dedicated account management team',
      'Quarterly performance analytics',
    ],
    highlight: true,
  },
  {
    icon: Diamond,
    name: 'Gold Partner',
    price: 'From $500K',
    color: 'from-gold-400 to-gold-700',
    features: [
      'Branded activation zones (4 per year)',
      'Digital signage in high-traffic areas',
      'Event sponsorship opportunities',
      'Social media co-promotion',
      'Monthly foot traffic reports',
      'Priority booking for event spaces',
    ],
    highlight: false,
  },
  {
    icon: Star,
    name: 'Silver Partner',
    price: 'From $150K',
    color: 'from-cream/60 to-cream/30',
    features: [
      'Seasonal activation opportunities',
      'Directory and wayfinding placement',
      'Event co-sponsorship options',
      'Quarterly newsletter features',
      'Access to visitor demographics data',
    ],
    highlight: false,
  },
  {
    icon: Gem,
    name: 'Pop-Up Partner',
    price: 'From $25K',
    color: 'from-cream/40 to-cream/20',
    features: [
      'Short-term activation space (1-4 weeks)',
      'High-traffic location placement',
      'Basic AV and power infrastructure',
      'Social media mention package',
    ],
    highlight: false,
  },
];

const audienceData = [
  { label: 'Ages 18-34', value: 38, color: 'bg-gold-400' },
  { label: 'Ages 35-54', value: 32, color: 'bg-gold-500' },
  { label: 'Ages 55+', value: 18, color: 'bg-gold-600' },
  { label: 'Under 18', value: 12, color: 'bg-gold-700' },
];

export default function SponsorshipSection() {
  return (
    <section
      id="sponsorship"
      className="relative py-24 sm:py-32 lg:py-40 bg-midnight-900 noise-overlay"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel label="Sponsorship & Partnerships" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">Partner With</span>
              <br />
              <span className="text-gold-gradient">America&apos;s Stage</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Align your brand with 40 million annual visitors. Our partnership tiers offer
              scalable opportunities from pop-up activations to exclusive naming rights.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Audience Data */}
        <AnimatedSection delay={0.2} className="mb-20">
          <div className="glass-card p-6 sm:p-8 rounded-lg max-w-3xl mx-auto">
            <h3 className="font-display text-lg font-semibold text-cream mb-6 text-center">
              Visitor Demographics
            </h3>
            <div className="space-y-4">
              {audienceData.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-xs text-cream/50 w-24 text-right">{item.label}</span>
                  <div className="flex-1 h-2 bg-cream/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-sm font-display font-bold text-gold-400 w-12">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gold-500/10 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-display font-bold text-gold-gradient">$92K</div>
                <div className="text-[9px] tracking-wider uppercase text-cream/30">Avg HH Income</div>
              </div>
              <div>
                <div className="text-lg font-display font-bold text-gold-gradient">3.2hr</div>
                <div className="text-[9px] tracking-wider uppercase text-cream/30">Avg Visit Duration</div>
              </div>
              <div>
                <div className="text-lg font-display font-bold text-gold-gradient">4.2x</div>
                <div className="text-[9px] tracking-wider uppercase text-cream/30">Return Visit Rate</div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Partnership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {tiers.map((tier, i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <div
                className={`glass-card rounded-lg p-6 h-full flex flex-col ${
                  tier.highlight
                    ? 'border-gold-500/30 ring-1 ring-gold-500/20'
                    : ''
                }`}
              >
                {tier.highlight && (
                  <div className="text-[9px] tracking-[0.3em] uppercase text-gold-400 font-medium mb-4 text-center">
                    Most Popular
                  </div>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                    <tier.icon className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-cream">
                      {tier.name}
                    </h3>
                    <span className="text-xs text-gold-500">{tier.price}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 flex-1">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-gold-500 text-xs mt-0.5">✦</span>
                      <span className="text-cream/40 text-xs leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className={`mt-6 w-full py-3 text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                    tier.highlight
                      ? 'btn-luxury'
                      : 'btn-outline'
                  }`}
                >
                  Inquire Now
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
