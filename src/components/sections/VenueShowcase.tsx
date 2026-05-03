'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { ChevronLeft, ChevronRight, Users, Maximize, Wifi, Mic2 } from 'lucide-react';

const venues = [
  {
    id: 'rotunda',
    name: 'The Rotunda',
    type: 'Event Space',
    description:
      'The iconic central atrium — a 4-story open-air event space that serves as the beating heart of Mall of America. Perfect for product launches, fashion shows, and large-scale brand activations with built-in audiences of thousands.',
    capacity: '5,000+',
    sqft: '14,000',
    features: ['360° Visibility', 'Built-in AV', 'Multi-level Viewing', 'LED Displays'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
    priceRange: 'From $15,000/day',
  },
  {
    id: 'north-atrium',
    name: 'North Garden',
    type: 'Exhibition Hall',
    description:
      'A versatile exhibition space ideal for trade shows, art installations, and corporate events. Features floor-to-ceiling natural light, modular configurations, and direct access to premium dining.',
    capacity: '2,000+',
    sqft: '8,500',
    features: ['Natural Light', 'Modular Layout', 'Loading Dock', 'Green Room'],
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
    priceRange: 'From $8,000/day',
  },
  {
    id: 'comedy-club',
    name: 'House of Comedy',
    type: 'Performance Venue',
    description:
      'An intimate 300-seat performance venue with professional lighting, sound, and staging. Hosts comedy shows, live podcasts, corporate presentations, and private events.',
    capacity: '300',
    sqft: '4,200',
    features: ['Pro Sound System', 'Stage Lighting', 'VIP Seating', 'Full Bar'],
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80',
    priceRange: 'From $3,500/event',
  },
  {
    id: 'outdoor-plaza',
    name: 'Outdoor Plaza',
    type: 'Open-Air Venue',
    description:
      'A 20,000 sq ft outdoor event space adjacent to the main entrance. Ideal for seasonal festivals, food truck rallies, car shows, and large-scale community events with overflow capacity.',
    capacity: '10,000+',
    sqft: '20,000',
    features: ['Open Air', 'Power Grid', 'Fencing Options', 'Adjacent Parking'],
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80',
    priceRange: 'From $10,000/day',
  },
];

export default function VenueShowcase() {
  const [activeVenue, setActiveVenue] = useState(0);
  const venue = venues[activeVenue];

  const next = () => setActiveVenue((prev) => (prev + 1) % venues.length);
  const prev = () => setActiveVenue((prev) => (prev - 1 + venues.length) % venues.length);

  return (
    <section className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 via-midnight-800/30 to-midnight-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Venue Showcase — Phase 2 Module" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">World-Class</span>
              <br />
              <span className="text-gold-gradient">Venues</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Purpose-built spaces for every type of event — from intimate performances
              to massive brand activations with built-in audiences.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Venue Carousel */}
        <AnimatedSection delay={0.3}>
          <div className="glass-card rounded-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={venue.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-72 sm:h-80 lg:h-[500px]">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-midnight-900/60 hidden lg:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/80 to-transparent lg:hidden" />

                    {/* Navigation Arrows */}
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <button
                        onClick={prev}
                        className="w-10 h-10 rounded-full bg-midnight-900/60 backdrop-blur-sm border border-cream/10 flex items-center justify-center text-cream/60 hover:text-gold-400 hover:border-gold-500/30 transition-all"
                        aria-label="Previous venue"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={next}
                        className="w-10 h-10 rounded-full bg-midnight-900/60 backdrop-blur-sm border border-cream/10 flex items-center justify-center text-cream/60 hover:text-gold-400 hover:border-gold-500/30 transition-all"
                        aria-label="Next venue"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Counter */}
                    <div className="absolute top-4 right-4 glass-card px-3 py-1.5 rounded">
                      <span className="text-xs font-mono text-gold-400">
                        {String(activeVenue + 1).padStart(2, '0')} / {String(venues.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500/60 px-2 py-1 border border-gold-500/20 rounded">
                        {venue.type}
                      </span>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-cream/30">
                        {venue.priceRange}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-cream mb-4">
                      {venue.name}
                    </h3>

                    <p className="text-cream/50 text-sm leading-relaxed mb-6">
                      {venue.description}
                    </p>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <Users className="w-4 h-4 text-gold-500" strokeWidth={1.5} />
                        <div>
                          <div className="text-sm font-display font-bold text-cream">
                            {venue.capacity}
                          </div>
                          <div className="text-[9px] tracking-wider uppercase text-cream/30">
                            Capacity
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Maximize className="w-4 h-4 text-gold-500" strokeWidth={1.5} />
                        <div>
                          <div className="text-sm font-display font-bold text-cream">
                            {venue.sqft} sq ft
                          </div>
                          <div className="text-[9px] tracking-wider uppercase text-cream/30">
                            Total Area
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {venue.features.map((feature, i) => (
                        <span
                          key={i}
                          className="text-[10px] tracking-wider uppercase px-3 py-1.5 bg-gold-500/10 text-gold-400/70 rounded border border-gold-500/10"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="btn-luxury text-xs px-8 py-3 self-start"
                    >
                      Book This Venue
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Venue Selector Dots */}
            <div className="flex justify-center gap-2 py-4 border-t border-gold-500/10">
              {venues.map((v, i) => (
                <button
                  key={v.id}
                  onClick={() => setActiveVenue(i)}
                  className={`px-3 py-1.5 text-[10px] tracking-wider uppercase transition-all duration-300 rounded ${
                    i === activeVenue
                      ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                      : 'text-cream/25 hover:text-cream/40'
                  }`}
                  aria-label={`View ${v.name}`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
