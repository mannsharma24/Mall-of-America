'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

const MallScene = dynamic(() => import('../three/MallScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-midnight-900" />,
});

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setIsLoaded(true), 500);
    const timer2 = setTimeout(() => setShowContent(true), 1200);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-midnight-900"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-midnight-900" />}>
          <MallScene className="opacity-40" />
        </Suspense>
      </div>

      {/* Video Background Layer */}
      <div className="absolute inset-0 z-[1]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%230A0C14' width='1920' height='1080'/%3E%3C/svg%3E"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-aerial-view-of-a-city-at-night-2559/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-900/60 via-midnight-900/40 to-midnight-900" />
      </div>

      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 z-[2] bg-gradient-radial from-transparent via-midnight-900/50 to-midnight-900" />

      {/* Gold Accent Lines */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-gold-500/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-gold-500/10 to-transparent" />
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/5 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 text-center">
        <AnimatePresence>
          {showContent && (
            <>
              {/* Pre-title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0 }}
                className="mb-6"
              >
                <span className="text-[10px] sm:text-[11px] tracking-[0.5em] uppercase text-gold-500/80 font-medium">
                  North America&apos;s Premier Destination
                </span>
              </motion.div>

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="font-display font-bold leading-[0.9] mb-6"
              >
                <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-cream">
                  Mall of
                </span>
                <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] text-gold-gradient mt-1">
                  America
                </span>
              </motion.h1>

              {/* Divider */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '120px' }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mb-6"
              />

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-sm sm:text-base md:text-lg text-cream/60 font-light max-w-2xl leading-relaxed mb-10"
              >
                5.6 million square feet of retail, entertainment, and experiences.
                <br className="hidden sm:block" />
                <span className="text-cream/80">
                  Where brands become destinations and moments become memories.
                </span>
              </motion.p>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-wrap justify-center gap-8 sm:gap-12 md:gap-16 mb-12"
              >
                {[
                  { value: '40M+', label: 'Annual Visitors' },
                  { value: '520+', label: 'Retail Stores' },
                  { value: '$2B+', label: 'Annual Revenue' },
                  { value: '#1', label: 'In North America' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gold-gradient">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-cream/40 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={() =>
                    document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-luxury text-xs px-10 py-4"
                >
                  Explore the Opportunity
                </button>
                <button
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-outline text-xs px-10 py-4"
                >
                  Schedule a Tour
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-cream/30">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-8 bg-gradient-to-b from-gold-500/50 to-transparent"
          />
        </motion.div>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-50 bg-midnight-900 flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border border-gold-500/30 border-t-gold-500"
              style={{ borderRadius: '50%' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
