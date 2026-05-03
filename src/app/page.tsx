'use client';

import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import ScrollProgress from '@/components/ui/ScrollProgress';

const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), {
  ssr: false,
});

// Dynamic imports for code splitting and performance
const HeroSection = dynamic(() => import('@/components/sections/HeroSection'), {
  ssr: false,
});
const WhySection = dynamic(() => import('@/components/sections/WhySection'), {
  loading: () => <SectionSkeleton />,
});
const GlobalReachSection = dynamic(() => import('@/components/sections/GlobalReachSection'), {
  ssr: false,
  loading: () => <SectionSkeleton />,
});
const RetailSection = dynamic(() => import('@/components/sections/RetailSection'), {
  loading: () => <SectionSkeleton />,
});
const LuxurySection = dynamic(() => import('@/components/sections/LuxurySection'), {
  loading: () => <SectionSkeleton />,
});
const DiningSection = dynamic(() => import('@/components/sections/DiningSection'), {
  loading: () => <SectionSkeleton />,
});
const EntertainmentSection = dynamic(
  () => import('@/components/sections/EntertainmentSection'),
  { loading: () => <SectionSkeleton /> }
);
const EventsSection = dynamic(() => import('@/components/sections/EventsSection'), {
  loading: () => <SectionSkeleton />,
});
const VenueShowcase = dynamic(() => import('@/components/sections/VenueShowcase'), {
  loading: () => <SectionSkeleton />,
});
const SponsorshipSection = dynamic(
  () => import('@/components/sections/SponsorshipSection'),
  { loading: () => <SectionSkeleton /> }
);
const LeasingSection = dynamic(() => import('@/components/sections/LeasingSection'), {
  loading: () => <SectionSkeleton />,
});
const TestimonialsSection = dynamic(
  () => import('@/components/sections/TestimonialsSection'),
  { loading: () => <SectionSkeleton /> }
);
const ContactSection = dynamic(() => import('@/components/sections/ContactSection'), {
  loading: () => <SectionSkeleton />,
});

function SectionSkeleton() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-midnight-900">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-cream/20">Loading</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative">
      <CustomCursor />
      <ScrollProgress />
      <Navigation />
      <HeroSection />
      <WhySection />
      <GlobalReachSection />
      <RetailSection />
      <LuxurySection />
      <DiningSection />
      <EntertainmentSection />
      <EventsSection />
      <VenueShowcase />
      <SponsorshipSection />
      <LeasingSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
