import { motion, useReducedMotion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { projectsData, projectsSectionData } from '../data/projects';

const AMBIENT_PARTICLES = [
  { id: 'p1', top: '14%', left: '8%', size: 'h-2.5 w-2.5', color: 'bg-[#8656DB]/25', dur: 11, dy: -16 },
  { id: 'p2', top: '28%', right: '10%', size: 'h-3 w-3', color: 'bg-[#4350EA]/20', dur: 13, dy: 14 },
  { id: 'p3', top: '54%', left: '5%', size: 'h-2 w-2', color: 'bg-[#B9F326]/55', dur: 9, dy: -12 },
  { id: 'p4', top: '72%', right: '7%', size: 'h-2.5 w-2.5', color: 'bg-[#A45BF0]/25', dur: 12, dy: 16 },
  { id: 'p5', top: '86%', left: '16%', size: 'h-2 w-2', color: 'bg-[#8656DB]/20', dur: 10, dy: -10 },
];

/**
 * Subtle floating particles & soft moving light gradients for Projects ambient backdrop.
 */
function ProjectsAmbientBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle square grid matching portfolio design system */}
      <div className="absolute inset-0 bg-lavender-grid opacity-55" />

      {/* Soft moving light gradients */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 32, 0], y: [0, -20, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-20 h-96 w-96 rounded-full bg-[#A45BF0]/15 blur-3xl"
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -28, 0], y: [0, 24, 0] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#4350EA]/12 blur-3xl"
      />

      {/* Minimal floating particles */}
      {!shouldReduceMotion &&
        AMBIENT_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ top: p.top, left: p.left, right: p.right }}
            animate={{ y: [0, p.dy, 0], opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute rounded-full ${p.size} ${p.color}`}
          />
        ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-[#8656DB]/15 bg-gradient-to-b from-[#EAE5FA] via-[#F0ECFF] to-[#EAE5FA] py-24 lg:py-28 overflow-hidden"
    >
      <ProjectsAmbientBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
            Selected Work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#11111D]">
            {projectsSectionData.heading}
          </h2>
          <div
            className="h-1 w-24 rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA]"
            aria-hidden="true"
          />
        </motion.div>

        <div className="space-y-6">
          {projectsData.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
