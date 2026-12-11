import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../utils/motion';

const statusStyles = {
  AVAILABLE: {
    pill: 'border-[#D6B56D]/55 bg-[#D6B56D]/12 text-[#D6B56D]',
    dot: 'bg-[#D6B56D]',
  },
  'UNDER DEVELOPMENT': {
    pill: 'border-[#8FA8C8]/50 bg-[#8FA8C8]/12 text-[#C4D0DE]',
    dot: 'bg-[#8FA8C8]',
  },
  PLANNED: {
    pill: 'border-[#283B53] bg-[#10243D] text-[#8FA8C8]',
    dot: 'bg-[#8FA8C8]/60',
  },
};

/**
 * Restrained, abstract luxury geometric motif per project category.
 * Preserved from original e97091d design without inventing screenshots or fake UI.
 */
function ProjectDecorativeMotif({ motif }) {
  if (motif === 'wellness') {
    return (
      <svg
        viewBox="0 0 180 140"
        className="h-32 w-40 opacity-55 transition-opacity duration-500 group-hover:opacity-90"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="90" cy="70" r="52" stroke="#283B53" strokeWidth="1" />
        <circle cx="90" cy="70" r="36" stroke="#D6B56D" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="90" cy="70" r="18" stroke="#8FA8C8" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="90" cy="70" r="3.5" fill="#D6B56D" />
      </svg>
    );
  }

  if (motif === 'weather') {
    return (
      <svg
        viewBox="0 0 180 140"
        className="h-32 w-40 opacity-55 transition-opacity duration-500 group-hover:opacity-90"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 92 C44 92, 52 46, 86 46 C116 46, 122 86, 164 62"
          stroke="#D6B56D"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <path
          d="M16 106 C54 106, 68 68, 102 68 C130 68, 136 96, 164 82"
          stroke="#8FA8C8"
          strokeOpacity="0.45"
          strokeWidth="1.1"
          strokeDasharray="3 4"
        />
        <circle cx="86" cy="46" r="3.5" fill="#D6B56D" />
        <circle cx="164" cy="62" r="2.5" fill="#F5F0E6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 140"
      className="h-32 w-40 opacity-55 transition-opacity duration-500 group-hover:opacity-90"
      fill="none"
      aria-hidden="true"
    >
      <rect x="42" y="24" width="96" height="92" rx="12" stroke="#283B53" strokeWidth="1" />
      <path d="M42 46h96M90 24v92" stroke="#283B53" strokeOpacity="0.7" strokeWidth="1" />
      <circle cx="90" cy="70" r="22" stroke="#D6B56D" strokeOpacity="0.65" strokeWidth="1.2" />
      <path d="M56 38h10M56 102h10M114 38h10M114 102h10" stroke="#8FA8C8" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="90" cy="70" r="3" fill="#D6B56D" />
    </svg>
  );
}

/**
 * Modular horizontal project card.
 * Preserves exact original e97091d layout, content, statuses, and optional field behavior,
 * with subtle global animation refinements.
 */
export default function ProjectCard({ project, index }) {
  const shouldReduceMotion = useReducedMotion();
  const statusStyle = statusStyles[project.status] || statusStyles.PLANNED;
  const hasFutureLinks = Boolean(project.githubUrl || project.liveUrl);
  const hasTechStack = Array.isArray(project.techStack) && project.techStack.length > 0;
  const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={CINEMATIC_VIEWPORT}
      transition={{ duration: 0.65, delay: index * 0.1, ease: CINEMATIC_EASE }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-[#283B53] bg-[#13243A]/75 p-7 sm:p-9 lg:p-10 backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D]/65 hover:shadow-gold-glow"
    >
      {/* Subtle top-edge champagne-gold shimmer line on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6B56D]/0 to-transparent transition-all duration-500 group-hover:via-[#D6B56D]/80"
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-[11px] tracking-[0.26em] text-[#D6B56D]">
              {project.number}
            </span>
            <span className="h-3 w-[1px] bg-[#283B53]" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.14em] ${statusStyle.pill}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
              {project.status}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl tracking-[0.12em] text-[#F5F0E6] transition-colors duration-300 group-hover:text-[#D6B56D]">
            {project.name}
          </h3>

          <p className="text-sm sm:text-base leading-relaxed text-[#C4D0DE]">
            {project.description}
          </p>

          {project.detailedDescription && (
            <p className="text-sm leading-relaxed text-[#8FA8C8]">
              {project.detailedDescription}
            </p>
          )}

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#8FA8C8]">
              {project.category}
            </span>
          </div>

          {/* Future modular fields: rendered ONLY when supplied in data/projects.js */}
          {hasTechStack && (
            <div className="flex flex-wrap gap-2 pt-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#283B53] bg-[#071426]/65 px-2.5 py-1 text-xs text-[#C4D0DE]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {hasFutureLinks && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#283B53] bg-[#071426]/80 px-4 py-2 text-xs font-medium tracking-wider text-[#F5F0E6] transition-colors hover:border-[#D6B56D] hover:text-[#D6B56D]"
                >
                  Repository <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6B56D]/50 bg-[#D6B56D]/10 px-4 py-2 text-xs font-medium tracking-wider text-[#D6B56D] transition-colors hover:bg-[#D6B56D]/20"
                >
                  Live Demo <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Decorative motif OR future screenshots when supplied */}
        <div className="hidden sm:flex shrink-0 items-center justify-center lg:pl-6">
          {hasScreenshots ? (
            <img
              src={project.screenshots[0]}
              alt={`${project.name} preview`}
              loading="lazy"
              className="h-36 w-56 rounded-xl border border-[#283B53] object-cover"
            />
          ) : (
            <div className="rounded-xl border border-[#283B53]/70 bg-[#071426]/45 p-3 transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
              <ProjectDecorativeMotif motif={project.motif} />
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
