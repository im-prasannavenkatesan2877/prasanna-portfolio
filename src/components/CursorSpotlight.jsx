import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Soft orange/coral cursor-follow spotlight for desktop pointer devices.
 * Preserves the normal system pointer and never interferes with clicks or text selection.
 */
export default function CursorSpotlight() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24, mass: 0.45 });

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
      mouseX.set(event.clientX - 200);
      mouseY.set(event.clientY - 200);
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
      className="pointer-events-none fixed top-0 left-0 z-10 h-[400px] w-[400px] rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
        background:
          'radial-gradient(circle, rgba(243, 108, 67, 0.11) 0%, rgba(251, 232, 225, 0.22) 34%, transparent 70%)',
      }}
    />
  );
}
