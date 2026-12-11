import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top scroll progress indicator in subtle champagne-gold metallic gradient.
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
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#D6B56D]/50 via-[#FAF0CA] to-[#D6B56D]"
      style={{ scaleX }}
    />
  );
}
