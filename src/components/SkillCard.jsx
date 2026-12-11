import { motion, useReducedMotion } from 'framer-motion';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../utils/motion';

/**
 * Clean inline SVG technology marks styled for midnight-navy, white & champagne-gold glassmorphism.
 */
function TechLogo({ logoKey }) {
  switch (logoKey) {
    case 'java':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12.5 23.5c4.5 1.2 9.5.4 10.7-1.4.4-.6-.2-1.2-1.4-1.5"
            stroke="#D6B56D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11.2 19.5c3.4.9 8.8.7 10.1-.6"
            stroke="#8FA8C8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 15.6c2.8.8 7.5.6 8.5-.4"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M16.5 4.5c2 2.2-2.2 3.8-.3 6.2M19.8 6.2c1.4 1.6-1.5 2.9-.1 4.8"
            stroke="#D6B56D"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M22.5 14.5c1.8 0 3 .8 3 2s-1.2 2.1-3.2 2.1"
            stroke="#8FA8C8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M15.8 5c-4.5 0-4.2 2-4.2 2v2.2h4.4v.8H9.8S6.5 9.6 6.5 14.5s2.9 4.7 2.9 4.7h1.7v-2.4s-.1-2.8 2.8-2.8h4.5s2.6 0 2.6-2.5V7.4S21.4 5 15.8 5Z"
            stroke="#8FA8C8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 27c4.5 0 4.2-2 4.2-2v-2.2H16v-.8h6.2s3.3.4 3.3-4.5-2.9-4.7-2.9-4.7h-1.7v2.4s.1 2.8-2.8 2.8h-4.5s-2.6 0-2.6 2.5v4.1S10.6 27 16.2 27Z"
            stroke="#D6B56D"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="13.5" cy="7.6" r="1" fill="#FFFFFF" />
          <circle cx="18.5" cy="24.4" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'dsa':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="16" cy="7.5" r="2.8" stroke="#D6B56D" strokeWidth="1.6" />
          <circle cx="8" cy="22.5" r="2.8" stroke="#8FA8C8" strokeWidth="1.6" />
          <circle cx="24" cy="22.5" r="2.8" stroke="#8FA8C8" strokeWidth="1.6" />
          <path
            d="M14.2 9.8 9.6 19.9M17.8 9.8l4.6 10.1M11 22.5h10"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'oop':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect x="6" y="7" width="11" height="11" rx="2.5" stroke="#D6B56D" strokeWidth="1.6" />
          <rect x="15" y="14" width="11" height="11" rx="2.5" stroke="#8FA8C8" strokeWidth="1.6" />
          <circle cx="11.5" cy="12.5" r="1.4" fill="#FFFFFF" />
          <circle cx="20.5" cy="19.5" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M16 4.5 26 10.2v11.6L16 27.5 6 21.8V10.2L16 4.5Z"
            stroke="#8FA8C8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 21V11l7 10V11"
            stroke="#D6B56D"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect x="9" y="5" width="3" height="9" rx="1" fill="#8FA8C8" />
          <rect x="9" y="17" width="3" height="10" rx="1" fill="#FFFFFF" />
          <rect x="14.5" y="11" width="3" height="4" rx="1" fill="#D6B56D" />
          <rect x="20" y="5" width="3" height="10" rx="1" fill="#FFFFFF" />
          <rect x="20" y="18" width="3" height="9" rx="1" fill="#8FA8C8" />
        </svg>
      );
    case 'matplotlib':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke="#8FA8C8" strokeWidth="1.5" />
          <path
            d="M16 16V5.5A10.5 10.5 0 0 1 25.5 20.5L16 16Z"
            fill="#D6B56D"
            fillOpacity="0.35"
            stroke="#D6B56D"
            strokeWidth="1.4"
          />
          <path
            d="M7 22.5 13 17l3.5 3 6.5-8"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M16 5.5c-5.8 0-10.5 4.7-10.5 10.5 0 4.6 3 8.5 7.2 9.9.5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a9.8 9.8 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5 4.2-1.4 7.2-5.3 7.2-9.9 0-5.8-4.7-10.5-10.5-10.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cursor':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M16 4.5 26 10.2v11.6L16 27.5 6 21.8V10.2L16 4.5Z"
            stroke="#8FA8C8"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="m9.5 10.5 12.5 5-5.5 2-2 5.5-5-12.5Z"
            stroke="#D6B56D"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="#D6B56D"
            fillOpacity="0.2"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="m22 5.5 4.5 2.2v16.6L22 26.5 9.5 14.3 6 17l-1.5-1.2 5-4.3L22 5.5Z"
            stroke="#8FA8C8"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M22 5.5v21L6 15l3.5 2.7"
            stroke="#D6B56D"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

const levelBadgeStyles = {
  Familiar: 'border-[#D6B56D]/45 bg-[#D6B56D]/15 text-[#D6B56D]',
  Learning: 'border-white/20 bg-white/[0.08] text-[#F5F0E6]',
  Beginner: 'border-white/15 bg-white/[0.05] text-[#C4D0DE]',
};

/**
 * Translucent glass skill item preserving exact honest proficiency levels.
 */
export default function SkillCard({ skill, index }) {
  const shouldReduceMotion = useReducedMotion();
  const badgeClass =
    levelBadgeStyles[skill.level] ||
    'border-white/15 bg-white/[0.06] text-[#F5F0E6]';

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={CINEMATIC_VIEWPORT}
      transition={{ duration: 0.5, delay: index * 0.04, ease: CINEMATIC_EASE }}
      className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-white/[0.06] px-3.5 py-3 backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D]/50 hover:bg-white/[0.1] hover:shadow-gold-subtle"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#071426]/65 transition-colors duration-300 group-hover:border-[#D6B56D]/50">
          <TechLogo logoKey={skill.logoKey} />
        </div>
        <h4 className="truncate text-sm font-medium text-white transition-colors group-hover:text-[#FAF0CA]">
          {skill.name}
        </h4>
      </div>

      <span
        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${badgeClass}`}
      >
        {skill.level}
      </span>
    </motion.div>
  );
}
