import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profileData } from '../data/profile';

/**
 * Minimal, fast loading screen featuring the Krishna logo and a thin champagne-gold progress line.
 */
export default function Preloader({ isVisible, onComplete }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;
    const duration = shouldReduceMotion ? 250 : 1050;
    const timer = setTimeout(() => {
      onComplete();
    }, duration);
    return () => clearTimeout(timer);
  }, [isVisible, onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071426] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-40 sm:w-48 overflow-hidden rounded-lg border border-[#283B53]/70 bg-[#050e1d] p-1 shadow-gold-subtle">
              <img
                src={profileData.brand.logoPath}
                alt={profileData.brand.logoAlt}
                className="w-full h-auto object-contain block"
              />
            </div>

            <div className="w-48 sm:w-56">
              <div className="h-[1.5px] w-full overflow-hidden rounded-full bg-[#283B53]/70">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#D6B56D]/75 via-[#D6B56D] to-[#F5F0E6]"
                />
              </div>
              <p className="mt-3 text-center font-display text-[10px] tracking-[0.32em] text-[#C4D0DE]/80">
                PRASANNA VENKATESAN
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
