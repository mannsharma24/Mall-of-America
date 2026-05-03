'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title?: string;
}

export default function VideoModal({ isOpen, onClose, videoUrl, title }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Video player'}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-midnight-900/95 backdrop-blur-xl" />

          {/* Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl aspect-video rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-midnight-900/80 flex items-center justify-center text-cream/60 hover:text-cream transition-colors"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            {title && (
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-400">
                  {title}
                </span>
              </div>
            )}

            {/* Video */}
            <video
              ref={videoRef}
              autoPlay
              controls
              className="w-full h-full object-cover bg-midnight-900"
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Reusable play button for triggering video modals
export function VideoPlayButton({
  onClick,
  size = 'md',
  className = '',
}: {
  onClick: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <button
      onClick={onClick}
      className={`${sizes[size]} rounded-full bg-gold-500/20 backdrop-blur-sm border border-gold-500/30 flex items-center justify-center group hover:bg-gold-500/40 transition-all duration-300 animate-pulse-glow ${className}`}
      aria-label="Play video"
    >
      <Play
        className={`${iconSizes[size]} text-gold-400 group-hover:text-gold-300 transition-colors ml-0.5`}
        fill="currentColor"
      />
    </button>
  );
}
