'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { Ticket, Music, Gamepad2, Waves, Clapperboard, Rocket } from 'lucide-react';

const attractions = [
  {
    icon: Rocket,
    name: 'Nickelodeon Universe',
    description:
      'The nation\'s largest indoor theme park with 27 rides and attractions spanning 7 acres. Over 8 million visitors annually.',
    stat: '7 Acres',
    image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=600&q=80',
  },
  {
    icon: Waves,
    name: 'SEA LIFE Aquarium',
    description:
      'A 1.2 million gallon underwater adventure featuring sharks, sea turtles, jellyfish, and an immersive ocean tunnel experience.',
    stat: '1.2M Gallons',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
  },
  {
    icon: Clapperboard,
    name: 'FlyOver America',
    description:
      'A state-of-the-art flight ride experience that takes guests on a breathtaking aerial journey across America\'s most iconic landscapes.',
    stat: 'Immersive',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80',
  },
  {
    icon: Gamepad2,
    name: 'Crayola Experience',
    description:
      'A 60,000 sq ft interactive attraction with 25+ hands-on activities. A family destination that drives multi-generational traffic.',
    stat: '60K sq ft',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80',
  },
  {
    icon: Music,
    name: 'Hard Rock Cafe',
    description:
      'An iconic entertainment dining venue that combines live music, memorabilia, and world-class dining in a high-energy atmosphere.',
    stat: 'Live Music',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
  },
  {
    icon: Ticket,
    name: 'CMX Cinemas',
    description:
      'A luxury dine-in cinema experience with reclining seats, gourmet food service, and the latest in projection and sound technology.',
    stat: 'Luxury Cinema',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&q=80',
  },
];

export default function EntertainmentSection() {
  return (
    <section
      id="entertainment"
      className="relative py-24 sm:py-32 lg:py-40 bg-midnight-900 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel label="Attractions & Entertainment" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">More Than</span>
              <br />
              <span className="text-gold-gradient">Shopping</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Mall of America isn&apos;t just a retail destination — it&apos;s a world-class
              entertainment complex. These attractions are the reason visitors stay longer,
              spend more, and come back again.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction, i) => (
            <AnimatedSection key={i} delay={0.1 * i}>
              <div className="glass-card rounded-lg overflow-hidden group cursor-pointer h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/30 to-transparent" />

                  {/* Stat Badge */}
                  <div className="absolute top-4 right-4 glass-card px-3 py-1.5 rounded">
                    <span className="text-[10px] tracking-wider uppercase text-gold-400 font-medium">
                      {attraction.stat}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="absolute bottom-4 left-4">
                    <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <attraction.icon className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-cream mb-3 group-hover:text-gold-400 transition-colors">
                    {attraction.name}
                  </h3>
                  <p className="text-cream/40 text-sm leading-relaxed flex-1">
                    {attraction.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.5} className="text-center mt-16">
          <div className="glass-card inline-block px-8 sm:px-12 py-6 rounded-lg">
            <p className="text-cream/60 text-sm mb-4">
              These attractions generate <span className="text-gold-400 font-semibold">8M+ additional visits</span> annually
            </p>
            <button
              onClick={() =>
                document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="btn-outline text-xs px-8 py-3"
            >
              See Event Capabilities →
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
