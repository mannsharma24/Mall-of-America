'use client';

import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import AnimatedCounter from '../ui/AnimatedCounter';
import { Calendar, Mic2, Building2, Star, Users, Zap } from 'lucide-react';

const eventTypes = [
  {
    icon: Mic2,
    title: 'Concerts & Live Performances',
    description:
      'State-of-the-art sound systems and staging for intimate acoustic sets to full-scale concerts. Past performers include major recording artists and emerging talent.',
    capacity: '5,000+',
    image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&q=80',
  },
  {
    icon: Zap,
    title: 'Brand Activations',
    description:
      'High-traffic activation zones with built-in power, AV infrastructure, and foot traffic that brands dream about. Perfect for product launches and experiential marketing.',
    capacity: 'Custom',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description:
      'Flexible conference and meeting spaces with full AV support, catering partnerships, and the unique backdrop of North America\'s largest entertainment destination.',
    capacity: '2,000+',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
  },
  {
    icon: Star,
    title: 'Celebrity Appearances',
    description:
      'A proven platform for celebrity meet-and-greets, book signings, and promotional appearances that generate massive social media engagement and foot traffic.',
    capacity: '10,000+',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80',
  },
];

const pastEvents = [
  'Product Launches',
  'Fashion Shows',
  'Holiday Spectaculars',
  'Charity Galas',
  'Sports Watch Parties',
  'Cultural Festivals',
  'Art Exhibitions',
  'Food & Wine Events',
];

export default function EventsSection() {
  return (
    <section id="events" className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80"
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
          <SectionLabel label="Events & Platform" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">A Global</span>
              <br />
              <span className="text-gold-gradient">Stage</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Mall of America hosts over 400 events annually, from intimate brand activations
              to massive concerts and cultural celebrations. This isn&apos;t just a venue — it&apos;s
              a platform that amplifies every event with built-in audiences.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        {/* Event Stats */}
        <AnimatedSection delay={0.2} className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: Calendar, value: 400, suffix: '+', label: 'Annual Events' },
              { icon: Users, value: 8, suffix: 'M+', label: 'Event Attendees' },
              { icon: Mic2, value: 50, suffix: '+', label: 'Concert Series' },
              { icon: Zap, value: 100, suffix: '+', label: 'Brand Activations' },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-6 rounded-lg text-center">
                <stat.icon className="w-5 h-5 text-gold-500 mx-auto mb-3" strokeWidth={1.5} />
                <div className="text-2xl sm:text-3xl font-display font-bold text-gold-gradient mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] tracking-[0.15em] uppercase text-cream/40">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Event Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {eventTypes.map((event, i) => (
            <AnimatedSection key={i} delay={0.15 * i}>
              <div className="glass-card rounded-lg overflow-hidden group cursor-pointer h-full">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <event.icon className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[9px] tracking-[0.2em] uppercase text-gold-400/60">
                        Capacity
                      </div>
                      <div className="text-sm font-display font-bold text-cream">
                        {event.capacity}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-cream mb-3 group-hover:text-gold-400 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-cream/40 text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Past Event Types Marquee */}
        <AnimatedSection delay={0.3}>
          <div className="border-t border-b border-gold-500/10 py-6">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {pastEvents.map((event, i) => (
                <span
                  key={i}
                  className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-cream/25 hover:text-gold-400 transition-colors cursor-default"
                >
                  {event}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={0.4} className="text-center mt-12">
          <button
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="btn-luxury text-xs px-10 py-4"
          >
            Book Your Event
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
}
