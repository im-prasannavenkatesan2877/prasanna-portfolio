import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Soft champagne-gold radial cursor spotlight.
 * Automatically disabled on touch devices and when reduced motion is preferred.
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
          'radial-gradient(circle, rgba(214, 181, 109, 0.065) 0%, rgba(214, 181, 109, 0.022) 38%, transparent 70%)',
      }}
    />
  );
}
