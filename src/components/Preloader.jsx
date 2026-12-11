import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CINEMATIC_EASE } from '../utils/motion';

/**
 * Cinematic letterbox opening:
 * Starts with dark cinema bars framing the viewport, then smoothly parts them
 * away from the centre using weighted deceleration to reveal the Hero section
 * without unnecessary loading delays.
 */
export default function Preloader({ isVisible, onComplete }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;
    const duration = shouldReduceMotion ? 160 : 820;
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
          aria-label="Opening portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Top cinematic letterbox shutter */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: '-100%' }}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.78,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: CINEMATIC_EASE,
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#030812] border-b border-[#D6B56D]/35"
          />

          {/* Bottom cinematic letterbox shutter */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: '100%' }}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.78,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: CINEMATIC_EASE,
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#030812] border-t border-[#D6B56D]/35"
          />

          {/* Subtle champagne-gold center horizon glint that fades as bars part */}
          {!shouldReduceMotion && (
            <motion.div
              initial={{ opacity: 0.9, scaleX: 0.25 }}
              animate={{ opacity: 0, scaleX: 1.05 }}
              transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#D6B56D] to-transparent"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
