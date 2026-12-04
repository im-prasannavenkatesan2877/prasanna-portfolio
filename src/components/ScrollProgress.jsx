import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Subtle top scroll progress bar in champagne gold.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#D6B56D]/70 via-[#D6B56D] to-[#F5F0E6]/80 pointer-events-none"
      style={{ scaleX }}
    />
  );
}
