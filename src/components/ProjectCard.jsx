import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { EASE_OUT_EXPO, REVEAL_VIEWPORT } from '../utils/motion';

function ProjectWellnessMotif() {
  return (
    <svg
      viewBox="0 0 180 140"
      className="h-32 w-40 opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="90" cy="70" r="52" stroke="#F36C43" strokeOpacity="0.22" strokeWidth="1.2" />
      <circle
        cx="90"
        cy="70"
        r="36"
        stroke="#EB603D"
        strokeOpacity="0.5"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      <circle cx="90" cy="70" r="18" stroke="#211D1A" strokeOpacity="0.4" strokeWidth="1.4" />
      <circle cx="90" cy="70" r="5" fill="#F36C43" />
    </svg>
  );
}

/**
 * Light glassmorphism Medi Buddy card with subtle desktop 3D tilt and orange spotlight hover.
 * Preserves existing Medi Buddy info without inventing links or features.
 */
export default function ProjectCard({ project, index }) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [enableTilt, setEnableTilt] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 190, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 190, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnableTilt(false);
      return;
    }
    const query = window.matchMedia('(pointer: fine)');
    const updateTilt = () => {
      const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0;
      setEnableTilt(query.matches && !hasTouch);
    };
    updateTilt();
    query.addEventListener('change', updateTilt);
    return () => query.removeEventListener('change', updateTilt);
  }, [shouldReduceMotion]);

  const handleMouseMove = (event) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.65, delay: index * 0.08, ease: EASE_OUT_EXPO }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enableTilt
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="glass-warm-card group relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:p-10 transition-all duration-300"
      >
        {/* Subtle warm peach hover spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#F36C43]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-[#EB603D]">
                {project.number}
              </span>
              <span className="h-3 w-[1px] bg-[#211D1A]/15" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#16A34A]/20 bg-[#E5F7EE] px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-[#15803D]">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                {project.status}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#211D1A] transition-colors duration-300 group-hover:text-[#EB603D]">
              {project.name}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-[#817A73]">
              {project.description}
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center rounded-full bg-[#FBE8E1] px-3.5 py-1 text-xs font-semibold text-[#EB603D]">
                {project.category}
              </span>
            </div>
          </div>

          <div className="hidden sm:flex shrink-0 items-center justify-center lg:pl-6">
            <div className="rounded-2xl border border-[#211D1A]/8 bg-[#FAF8F5] p-4 shadow-inner transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <ProjectWellnessMotif />
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
