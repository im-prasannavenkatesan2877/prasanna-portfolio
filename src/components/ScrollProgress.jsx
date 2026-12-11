import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top scroll progress bar in warm coral orange.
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
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#F36C43] via-[#EB603D] to-[#FBE8E1]"
      style={{ scaleX }}
    />
  );
}
