'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Mall of America isn\'t just a retail location — it\'s a brand amplifier. Our flagship store here outperforms every other location in the Midwest by 3x.',
    author: 'VP of Retail Expansion',
    company: 'Major Fashion Brand',
    metric: '3x Revenue vs. Regional Average',
  },
  {
    quote:
      'The foot traffic alone justifies the investment. But what really sets MOA apart is the quality of that traffic — engaged, high-intent shoppers who are there to experience, not just browse.',
    author: 'Director of Real Estate',
    company: 'Global Luxury Group',
    metric: '40M Annual Visitors',
  },
  {
    quote:
      'Our product launch at Mall of America generated more social media impressions in one weekend than our entire Q3 digital campaign. The built-in audience is unmatched.',
    author: 'CMO',
    company: 'Consumer Electronics Brand',
    metric: '12M Social Impressions in 48hrs',
  },
  {
    quote:
      'We started as a pop-up to test the market. Within 6 months, we signed a permanent lease. The conversion from visitor to customer here is unlike anything we\'ve seen.',
    author: 'Founder & CEO',
    company: 'DTC Lifestyle Brand',
    metric: 'Pop-Up to Permanent in 6 Months',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const testimonial = testimonials[active];

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 via-midnight-800/20 to-midnight-900" />

      {/* Large decorative quote mark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <Quote className="w-64 h-64 text-gold-500/[0.03]" strokeWidth={0.5} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold-500/50 mb-8 block">
            What Partners Say
          </span>
        </AnimatedSection>

        <div className="min-h-[280px] sm:min-h-[240px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="text-center"
            >
              {/* Quote */}
              <p className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl text-cream/80 leading-relaxed mb-8 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Metric Badge */}
              <div className="inline-block glass-card px-4 py-2 rounded mb-6">
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold-400 font-medium">
                  {testimonial.metric}
                </span>
              </div>

              {/* Author */}
              <div>
                <div className="text-sm text-cream/60 font-medium">{testimonial.author}</div>
                <div className="text-xs text-cream/30">{testimonial.company}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? 'bg-gold-400 w-6'
                  : 'bg-cream/15 hover:bg-cream/25'
              }`}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
