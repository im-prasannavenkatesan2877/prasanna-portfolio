import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

const statusStyles = {
  AVAILABLE: {
    pill: 'border-[#4350EA]/25 bg-[#F0ECFF] text-[#4350EA]',
    dot: 'bg-[#B9F326] ring-4 ring-[#B9F326]/25',
    pulse: true,
  },
  'UNDER DEVELOPMENT': {
    pill: 'border-[#8656DB]/25 bg-[#EAE5FA] text-[#8656DB]',
    dot: 'bg-[#8656DB] ring-4 ring-[#8656DB]/20',
    pulse: true,
  },
  PLANNED: {
    pill: 'border-[#77798A]/25 bg-[#F0ECFF]/80 text-[#77798A]',
    dot: 'bg-[#77798A]/65',
    pulse: false,
  },
};

/**
 * Abstract Lavender 3D Futurism geometric motif per project category.
 * Preserves existing motif concept without inventing screenshots or fake UI.
 */
function ProjectDecorativeMotif({ motif }) {
  if (motif === 'wellness') {
    return (
      <svg
        viewBox="0 0 180 140"
        className="h-32 w-40 opacity-85 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="90" cy="70" r="52" stroke="#8656DB" strokeOpacity="0.25" strokeWidth="1.2" />
        <circle cx="90" cy="70" r="36" stroke="#A45BF0" strokeOpacity="0.6" strokeWidth="1.3" strokeDasharray="4 4" />
        <circle cx="90" cy="70" r="18" stroke="#4350EA" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="90" cy="70" r="4.5" fill="#B9F326" stroke="#4350EA" strokeWidth="1.2" />
      </svg>
    );
  }

  if (motif === 'weather') {
    return (
      <svg
        viewBox="0 0 180 140"
        className="h-32 w-40 opacity-85 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 92 C44 92, 52 46, 86 46 C116 46, 122 86, 164 62"
          stroke="#4350EA"
          strokeOpacity="0.8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16 106 C54 106, 68 68, 102 68 C130 68, 136 96, 164 82"
          stroke="#8656DB"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
        <circle cx="86" cy="46" r="4" fill="#8656DB" />
        <circle cx="164" cy="62" r="3.5" fill="#B9F326" stroke="#4350EA" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 140"
      className="h-32 w-40 opacity-85 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      fill="none"
      aria-hidden="true"
    >
      <rect x="42" y="24" width="96" height="92" rx="14" stroke="#8656DB" strokeOpacity="0.32" strokeWidth="1.3" />
      <path d="M42 46h96M90 24v92" stroke="#8656DB" strokeOpacity="0.22" strokeWidth="1.1" />
      <circle cx="90" cy="70" r="22" stroke="#4350EA" strokeOpacity="0.7" strokeWidth="1.5" />
      <path d="M56 38h10M56 102h10M114 38h10M114 102h10" stroke="#A45BF0" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="90" cy="70" r="3.8" fill="#8656DB" />
    </svg>
  );
}

/**
 * Modular horizontal project card in Lavender 3D Futurism.
 * Strictly preserves original card arrangement, orientation, dimensions, and content,
 * while adding gentle 3D tilt, staggered entrance, animated gradient border, and image depth.
 */
export default function ProjectCard({ project, index }) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [enableTilt, setEnableTilt] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 190, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 190, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnableTilt(false);
      return;
    }
    const query = window.matchMedia('(pointer: fine)');
    const updateTiltCapability = () => setEnableTilt(query.matches);
    updateTiltCapability();
    query.addEventListener('change', updateTiltCapability);
    return () => query.removeEventListener('change', updateTiltCapability);
  }, [shouldReduceMotion]);

  const handleMouseMove = (event) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const statusStyle = statusStyles[project.status] || statusStyles.PLANNED;
  const hasFutureLinks = Boolean(project.githubUrl || project.liveUrl);
  const hasTechStack = Array.isArray(project.techStack) && project.techStack.length > 0;
  const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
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
        whileHover={shouldReduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="group relative rounded-2xl p-[1.5px] lavender-border-flow shadow-lavender-card transition-shadow duration-300 hover:shadow-[0_22px_54px_rgba(134,86,219,0.22)]"
      >
        <div className="relative overflow-hidden rounded-[15px] bg-white/88 p-7 sm:p-9 lg:p-10 backdrop-blur-xl">
          {/* Subtle inner lavender ambient highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-[#A45BF0]/10 to-[#4350EA]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#8656DB]">
                  {project.number}
                </span>
                <span className="h-3 w-[1px] bg-[#8656DB]/25" aria-hidden="true" />
                <motion.span
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  transition={{ duration: 0.2 }}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-body text-[11px] font-bold tracking-[0.12em] transition-colors ${statusStyle.pill}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${statusStyle.dot} ${
                      statusStyle.pulse && !shouldReduceMotion ? 'animate-pulse' : ''
                    }`}
                  />
                  {project.status}
                </motion.span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#11111D] transition-colors duration-300 group-hover:text-[#4350EA]">
                {project.name}
              </h3>

              <p className="font-body text-sm sm:text-base leading-relaxed text-[#77798A]">
                {project.description}
              </p>

              {project.detailedDescription && (
                <p className="font-body text-sm leading-relaxed text-[#11111D]/80">
                  {project.detailedDescription}
                </p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#8656DB]">
                  {project.category}
                </span>
              </div>

              {/* Future modular fields: rendered ONLY when supplied in data/projects.js */}
              {hasTechStack && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#8656DB]/20 bg-[#F0ECFF] px-3 py-1 font-body text-xs font-semibold text-[#11111D]"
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#8656DB]/25 bg-[#F0ECFF] px-4 py-2 font-body text-xs font-bold tracking-wide text-[#11111D] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#4350EA] hover:text-[#4350EA]"
                    >
                      Repository <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8656DB] to-[#4350EA] px-4 py-2 font-body text-xs font-bold tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-violet-glow"
                    >
                      Live Demo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Decorative motif OR future screenshots with smooth hover zoom & depth */}
            <div className="hidden sm:flex shrink-0 items-center justify-center lg:pl-6">
              {hasScreenshots ? (
                <div className="overflow-hidden rounded-2xl border border-[#8656DB]/20 bg-[#F0ECFF] shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <img
                    src={project.screenshots[0]}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="h-36 w-56 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                  />
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-[#8656DB]/15 bg-gradient-to-br from-[#F0ECFF] to-[#EAE5FA] p-3 shadow-inner transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <ProjectDecorativeMotif motif={project.motif} />
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
