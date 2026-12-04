import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * Minimal Lavender 3D Futurism preloader with PV monogram and violet-blue progress bar.
 */
export default function Preloader({ isVisible, onComplete }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;
    const duration = shouldReduceMotion ? 220 : 950;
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
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#EAE5FA] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8656DB] via-[#A45BF0] to-[#4350EA] shadow-violet-glow">
              <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                PV
              </span>
            </div>

            <div className="w-48 sm:w-56">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/80 shadow-inner">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA]"
                />
              </div>
              <p className="mt-3 text-center font-heading text-[11px] font-bold tracking-[0.22em] text-[#11111D]/80">
                PRASANNA VENKATESAN
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
