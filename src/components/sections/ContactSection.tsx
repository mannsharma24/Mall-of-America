'use client';

import { useState } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import MannSharmaLogo from '../MannSharmaLogo';
import { Send, MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';

const inquiryTypes = [
  { id: 'leasing', label: 'Retail Leasing' },
  { id: 'luxury', label: 'Luxury Leasing' },
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'events', label: 'Event Booking' },
  { id: 'popup', label: 'Pop-Up Space' },
  { id: 'other', label: 'Other' },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 lg:py-40 bg-midnight-900 noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Get in Touch" />
          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-cream">Let&apos;s Build</span>
              <br />
              <span className="text-gold-gradient">Something Extraordinary</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-cream/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Ready to explore opportunities at North America&apos;s premier destination?
              Our commercial team is ready to discuss how Mall of America can amplify your brand.
            </p>
          </AnimatedSection>
          <GoldDivider width="120px" className="mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              {/* Info Cards */}
              <div className="space-y-4">
                {[
                  { icon: MapPin, label: 'Address', value: '60 E Broadway, Bloomington, MN 55425' },
                  { icon: Phone, label: 'Leasing Office', value: '+1 (952) 883-8800' },
                  { icon: Mail, label: 'Email', value: 'leasing@mallofamerica.com' },
                  { icon: Clock, label: 'Office Hours', value: 'Mon-Fri 9:00 AM - 6:00 PM CT' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                      <item.icon className="w-4 h-4 text-gold-500" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.2em] uppercase text-gold-500/50 mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-sm text-cream/70">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Links */}
              <div className="glass-card p-6 rounded-lg">
                <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold-500/50 mb-4">
                  Quick Actions
                </h4>
                <div className="space-y-3">
                  {[
                    { label: 'Download Leasing Brochure', href: '#' },
                    { label: 'View Available Spaces', href: '#' },
                    { label: 'Schedule a Virtual Tour', href: '#' },
                    { label: 'Request Media Kit', href: '#' },
                  ].map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      className="flex items-center justify-between text-sm text-cream/40 hover:text-gold-400 transition-colors group"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="right" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-cream/5 border border-cream/10 rounded px-4 py-3 text-sm text-cream placeholder-cream/20 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-colors"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-2">
                    Company *
                  </label>
                  <input
                    id="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-cream/5 border border-cream/10 rounded px-4 py-3 text-sm text-cream placeholder-cream/20 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-colors"
                    placeholder="Brand Inc."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="email" className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-cream/5 border border-cream/10 rounded px-4 py-3 text-sm text-cream placeholder-cream/20 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-colors"
                    placeholder="john@brand.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-2">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-cream/5 border border-cream/10 rounded px-4 py-3 text-sm text-cream placeholder-cream/20 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-2">
                  Inquiry Type *
                </label>
                <div className="flex flex-wrap gap-2">
                  {inquiryTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, inquiryType: type.id })}
                      className={`px-3 py-2 text-[10px] tracking-wider uppercase rounded transition-all duration-300 ${
                        formData.inquiryType === type.id
                          ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                          : 'bg-cream/5 text-cream/30 border border-cream/10 hover:border-cream/20'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-cream/5 border border-cream/10 rounded px-4 py-3 text-sm text-cream placeholder-cream/20 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 transition-colors resize-none"
                  placeholder="Tell us about your brand and what you're looking for..."
                />
              </div>

              <button
                type="submit"
                className="btn-luxury w-full py-4 text-xs flex items-center justify-center gap-2"
              >
                {isSubmitted ? (
                  'Thank You — We\'ll Be in Touch'
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          </AnimatedSection>
        </div>

        {/* Footer */}
        <AnimatedSection delay={0.4} className="mt-24 pt-12 border-t border-gold-500/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <MannSharmaLogo size="sm" variant="full" animated={false} />
            <div className="flex items-center gap-6">
              <span className="text-[10px] tracking-[0.2em] uppercase text-cream/20">
                Interactive Sales Deck
              </span>
              <span className="text-cream/10">|</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-cream/20">
                © {new Date().getFullYear()} Mann Sharma
              </span>
            </div>
            <div className="flex items-center gap-4">
              {['LinkedIn', 'GitHub', 'Portfolio'].map((link, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-[10px] tracking-[0.15em] uppercase text-cream/20 hover:text-gold-400 transition-colors luxury-line"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
