'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';

const luxuryBrands = [
  { name: 'Nordstrom', tier: 'Anchor' },
  { name: 'Coach', tier: 'Premium' },
  { name: 'Michael Kors', tier: 'Premium' },
  { name: 'Kate Spade', tier: 'Premium' },
  { name: 'Tiffany & Co.', tier: 'Luxury' },
  { name: 'Burberry', tier: 'Luxury' },
  { name: 'Hugo Boss', tier: 'Premium' },
  { name: 'Ted Baker', tier: 'Premium' },
];

const luxuryFeatures = [
  {
    title: 'Curated Environment',
    description:
      'Dedicated luxury corridors with premium finishes, private shopping suites, and concierge services that rival the world\'s finest retail destinations.',
  },
  {
    title: 'VIP Experiences',
    description:
      'Personal shopping appointments, exclusive previews, and invitation-only events create an elevated experience that drives loyalty and spend.',
  },
  {
    title: 'High-Net-Worth Traffic',
    description:
      'Strategic positioning captures affluent local residents and international tourists seeking premium brands in an unmatched setting.',
  },
];

export default function LuxurySection() {
  return (
    <section id="luxury" className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-8"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 via-midnight-900/97 to-midnight-900" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel label="Luxury Collection" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">Elevated</span>
              <br />
              <span className="text-gold-gradient">Beyond Expectation</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              A dedicated luxury wing that positions premium brands alongside world-class
              amenities, creating an experience that rivals Rodeo Drive and Fifth Avenue.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left: Image with overlay */}
          <AnimatedSection direction="left">
            <div className="relative group">
              <div className="relative overflow-hidden rounded-lg aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                  alt="Luxury retail environment"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/80 via-transparent to-midnight-900/20" />

                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-2">
                    Premium Positioning
                  </div>
                  <div className="text-3xl sm:text-4xl font-display font-bold text-cream mb-2">
                    $450+
                  </div>
                  <div className="text-xs text-cream/50">
                    Average spend per luxury visitor
                  </div>
                </div>
              </div>

              {/* Gold frame */}
              <div className="absolute -inset-3 border border-gold-500/10 rounded-lg pointer-events-none" />
            </div>
          </AnimatedSection>

          {/* Right: Features */}
          <div className="flex flex-col justify-center">
            {luxuryFeatures.map((feature, i) => (
              <AnimatedSection key={i} delay={0.2 + i * 0.15} direction="right">
                <div className="mb-8 last:mb-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-[1px] bg-gold-500/50" />
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500/60">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-cream mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-cream/40 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Brand Marquee */}
        <AnimatedSection delay={0.3}>
          <div className="border-t border-b border-gold-500/10 py-8">
            <div className="text-center mb-6">
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold-500/40">
                Featured Luxury Partners
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
              {luxuryBrands.map((brand, i) => (
                <div
                  key={i}
                  className="text-center group cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-display text-cream/30 group-hover:text-gold-400 transition-colors duration-300 tracking-wider">
                    {brand.name}
                  </span>
                  <div className="text-[8px] tracking-[0.2em] uppercase text-cream/15 mt-1">
                    {brand.tier}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
