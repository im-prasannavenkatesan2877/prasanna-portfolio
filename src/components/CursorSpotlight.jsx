import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle champagne-gold cursor-follow spotlight for desktop pointer devices.
 * Preserves the normal system pointer, disables automatically on touch devices,
 * and respects prefers-reduced-motion.
 */
export default function CursorSpotlight() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  // Slight spring lag for polished cinematic feel
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.45 });

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnabled(false);
      return;
    }

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const hoverQuery = window.matchMedia('(hover: hover)');

    const updateCapability = () => {
      const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0;
      setEnabled(pointerQuery.matches && hoverQuery.matches && !hasTouch);
    };

    updateCapability();
    pointerQuery.addEventListener('change', updateCapability);
    hoverQuery.addEventListener('change', updateCapability);

    const handleMouseMove = (event) => {
      mouseX.set(event.clientX - 210);
      mouseY.set(event.clientY - 210);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      pointerQuery.removeEventListener('change', updateCapability);
      hoverQuery.removeEventListener('change', updateCapability);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-10 h-[420px] w-[420px] rounded-full mix-blend-screen"
      style={{
        x: smoothX,
        y: smoothY,
        background:
          'radial-gradient(circle, rgba(250, 240, 202, 0.065) 0%, rgba(214, 181, 109, 0.085) 26%, rgba(214, 181, 109, 0.025) 52%, transparent 72%)',
      }}
    />
  );
}
