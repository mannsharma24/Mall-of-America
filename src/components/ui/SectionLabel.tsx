'use client';

import AnimatedSection from './AnimatedSection';

interface SectionLabelProps {
  label: string;
  className?: string;
}

export default function SectionLabel({ label, className = '' }: SectionLabelProps) {
  return (
    <AnimatedSection delay={0.1}>
      <span
        className={`inline-block text-[10px] sm:text-[11px] tracking-[0.4em] uppercase font-medium text-gold-500 mb-4 ${className}`}
      >
        {label}
      </span>
    </AnimatedSection>
  );
}
