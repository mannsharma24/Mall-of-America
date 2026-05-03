'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface GoldDividerProps {
  width?: string;
  className?: string;
}

export default function GoldDivider({ width = '80px', className = '' }: GoldDividerProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ width: 0, opacity: 0 }}
      animate={inView ? { width, opacity: 1 } : { width: 0, opacity: 0 }}
      transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
      className={`h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto ${className}`}
    />
  );
}
