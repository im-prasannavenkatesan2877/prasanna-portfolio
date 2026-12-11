import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle magnetic interaction wrapper for primary CTA buttons on desktop pointers.
 * Disables automatically on touch devices and prefers-reduced-motion.
 */
export default function MagneticButton({ children, className = '', strength = 0.2 }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnabled(false);
      return;
    }
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const update = () => {
      const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0;
      setEnabled(pointerQuery.matches && !hasTouch);
    };
    update();
    pointerQuery.addEventListener('change', update);
    return () => pointerQuery.removeEventListener('change', update);
  }, [shouldReduceMotion]);

  const handleMouseMove = (event) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-7, Math.min(7, dx)));
    y.set(Math.max(-7, Math.min(7, dy)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x: springX, y: springY } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
