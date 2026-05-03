'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';

const diningCategories = [
  {
    name: 'Fine Dining',
    description: 'Award-winning restaurants and celebrity chef concepts',
    venues: ['FireLake Grill House', 'Cantina Laredo', 'Twin City Grill'],
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    count: '20+',
  },
  {
    name: 'Fast Casual',
    description: 'Trending concepts and beloved favorites',
    venues: ['Shake Shack', 'Naf Naf Grill', 'Cava'],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    count: '50+',
  },
  {
    name: 'International Cuisine',
    description: 'Global flavors from every continent',
    venues: ['Kura Revolving Sushi', 'Tiger Sushi', 'Mango Thai'],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    count: '30+',
  },
  {
    name: 'Bars & Lounges',
    description: 'Craft cocktails and social experiences',
    venues: ['Crave', 'Bar Louie', 'Wahlburgers'],
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80',
    count: '15+',
  },
];

export default function DiningSection() {
  return (
    <section id="dining" className="relative py-24 sm:py-32 lg:py-40 bg-midnight-900 noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel label="Dining & Lifestyle" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">A Culinary</span>
              <br />
              <span className="text-gold-gradient">Destination</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Over 100 dining options spanning every cuisine and price point. Food isn&apos;t an
              afterthought here — it&apos;s a primary draw that extends visit duration by 2.5 hours
              on average.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Key Stat */}
        <AnimatedSection delay={0.2} className="text-center mb-16">
          <div className="inline-flex items-center gap-8 sm:gap-12 glass-card px-8 sm:px-12 py-6 rounded-lg">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-bold text-gold-gradient">100+</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mt-1">Restaurants</div>
            </div>
            <div className="w-[1px] h-12 bg-gold-500/20" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-bold text-gold-gradient">2.5hr</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mt-1">Avg. Extended Stay</div>
            </div>
            <div className="w-[1px] h-12 bg-gold-500/20 hidden sm:block" />
            <div className="text-center hidden sm:block">
              <div className="text-3xl sm:text-4xl font-display font-bold text-gold-gradient">$85</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mt-1">Avg. Dining Spend</div>
            </div>
          </div>
        </AnimatedSection>

        {/* Dining Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {diningCategories.map((cat, i) => (
            <AnimatedSection key={i} delay={0.15 * i}>
              <div className="glass-card rounded-lg overflow-hidden group cursor-pointer h-full">
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/40 to-transparent" />
                  <div className="absolute top-4 right-4 glass-card px-3 py-1.5 rounded">
                    <span className="text-sm font-display font-bold text-gold-400">{cat.count}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-cream mb-2 group-hover:text-gold-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-cream/40 text-sm mb-4">{cat.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.venues.map((venue, j) => (
                      <span
                        key={j}
                        className="text-[10px] tracking-wider uppercase px-2 py-1 bg-cream/5 text-cream/30 rounded"
                      >
                        {venue}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
