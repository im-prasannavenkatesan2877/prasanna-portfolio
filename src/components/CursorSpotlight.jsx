import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Subtle violet-lavender radial spotlight for non-touch desktop cursors.
 */
export default function CursorSpotlight() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnabled(false);
      return;
    }

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const updateCapability = () => {
      setEnabled(pointerQuery.matches && !('ontouchstart' in window && navigator.maxTouchPoints > 0));
    };

    updateCapability();
    pointerQuery.addEventListener('change', updateCapability);

    const handleMouseMove = (event) => {
      mouseX.set(event.clientX - 240);
      mouseY.set(event.clientY - 240);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      pointerQuery.removeEventListener('change', updateCapability);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-10 h-[480px] w-[480px] rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
        background:
          'radial-gradient(circle, rgba(134, 86, 219, 0.09) 0%, rgba(67, 80, 234, 0.035) 42%, transparent 70%)',
      }}
    />
  );
}
