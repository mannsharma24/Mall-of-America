'use client';

import { motion } from 'framer-motion';

interface MannSharmaLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'wordmark';
  className?: string;
  animated?: boolean;
}

export default function MannSharmaLogo({
  size = 'md',
  variant = 'full',
  className = '',
  animated = true,
}: MannSharmaLogoProps) {
  const sizes = {
    sm: { icon: 28, text: 'text-xs', spacing: 'gap-1.5' },
    md: { icon: 36, text: 'text-sm', spacing: 'gap-2' },
    lg: { icon: 48, text: 'text-base', spacing: 'gap-3' },
    xl: { icon: 64, text: 'text-xl', spacing: 'gap-4' },
  };

  const s = sizes[size];

  const LogoIcon = () => (
    <svg
      width={s.icon}
      height={s.icon}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD966" />
          <stop offset="50%" stopColor="#C8A951" />
          <stop offset="100%" stopColor="#8A6F17" />
        </linearGradient>
        <linearGradient id="goldGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFD966" />
          <stop offset="100%" stopColor="#B8941F" />
        </linearGradient>
      </defs>
      {/* Outer diamond frame */}
      <path
        d="M32 2L60 32L32 62L4 32L32 2Z"
        stroke="url(#goldGrad)"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Inner diamond */}
      <path
        d="M32 10L54 32L32 54L10 32L32 10Z"
        stroke="url(#goldGrad2)"
        strokeWidth="0.75"
        fill="none"
        opacity="0.5"
      />
      {/* M letterform — stylized */}
      <path
        d="M20 42V22L27 34L32 24L37 34L44 22V42"
        stroke="url(#goldGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* S letterform — subtle underline */}
      <path
        d="M25 46C25 46 28 44 32 44C36 44 39 46 39 46"
        stroke="url(#goldGrad2)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );

  const Wordmark = () => (
    <div className="flex flex-col">
      <span
        className={`font-display font-semibold tracking-[0.3em] uppercase text-gold-gradient ${s.text}`}
      >
        Mann Sharma
      </span>
      {size !== 'sm' && (
        <span className="text-[9px] tracking-[0.5em] uppercase text-gold-500/50 font-body mt-0.5">
          Digital Experiences
        </span>
      )}
    </div>
  );

  const Wrapper = animated ? motion.div : 'div';
  const wrapperProps = animated
    ? {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
      }
    : {};

  return (
    <Wrapper
      className={`flex items-center ${s.spacing} ${className}`}
      {...(wrapperProps as any)}
    >
      {variant !== 'wordmark' && <LogoIcon />}
      {variant !== 'icon' && <Wordmark />}
    </Wrapper>
  );
}
