import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top scroll progress indicator in violet-to-electric-blue gradient.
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
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
