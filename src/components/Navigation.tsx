'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MannSharmaLogo from './MannSharmaLogo';

const navItems = [
  { id: 'hero', label: 'Home', icon: '◆' },
  { id: 'why', label: 'Why MOA', icon: '◇' },
  { id: 'retail', label: 'Retail', icon: '◇' },
  { id: 'luxury', label: 'Luxury', icon: '◇' },
  { id: 'dining', label: 'Dining', icon: '◇' },
  { id: 'entertainment', label: 'Entertainment', icon: '◇' },
  { id: 'events', label: 'Events', icon: '◇' },
  { id: 'sponsorship', label: 'Sponsorship', icon: '◇' },
  { id: 'leasing', label: 'Leasing', icon: '◇' },
  { id: 'contact', label: 'Contact', icon: '◇' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: 0 };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: Math.abs(rect.top) };
      });

      const closest = sections.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      setActiveSection(closest.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-midnight-900/90 backdrop-blur-xl border-b border-gold-500/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <MannSharmaLogo size="sm" variant="full" />

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3 xl:px-4 py-2 text-[11px] tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-gold-400'
                      : 'text-cream/50 hover:text-cream/80'
                  }`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold-400"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile Menu */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollTo('contact')}
                className="hidden sm:block btn-luxury text-[10px] px-5 py-2.5 rounded-none"
              >
                Get in Touch
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden relative w-10 h-10 flex items-center justify-center"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <div className="flex flex-col gap-1.5">
                  <motion.span
                    animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                    className="block w-6 h-[1.5px] bg-gold-400 origin-center"
                  />
                  <motion.span
                    animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="block w-4 h-[1.5px] bg-gold-400 ml-auto"
                  />
                  <motion.span
                    animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                    className="block w-6 h-[1.5px] bg-gold-400 origin-center"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-midnight-900/98 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-6"
              role="navigation"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  className={`text-lg tracking-[0.3em] uppercase font-display transition-colors ${
                    activeSection === item.id
                      ? 'text-gold-400'
                      : 'text-cream/40 hover:text-cream/70'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6"
              >
                <button
                  onClick={() => scrollTo('contact')}
                  className="btn-luxury text-xs px-8 py-3"
                >
                  Get in Touch
                </button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Dot Navigation (Desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3"
        role="navigation"
        aria-label="Section navigation"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="group relative flex items-center"
            aria-label={`Go to ${item.label}`}
          >
            <span className="absolute right-6 px-2 py-1 text-[10px] tracking-wider uppercase bg-midnight-700/90 text-cream/70 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}
            </span>
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-gold-400 scale-125 shadow-[0_0_10px_rgba(200,169,81,0.5)]'
                  : 'bg-cream/20 hover:bg-cream/40'
              }`}
            />
          </button>
        ))}
      </motion.div>
    </>
  );
}
