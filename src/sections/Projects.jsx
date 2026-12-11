import { motion, useReducedMotion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { projectsData, projectsSectionData } from '../data/projects';
import { scrollReveal } from '../utils/motion';

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative border-t border-[#211D1A]/8 bg-[#F8F5EF]/85 py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-[#FBE8E1] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
        <motion.div
          {...(shouldReduceMotion ? {} : scrollReveal(0))}
          className="max-w-3xl space-y-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
            Projects
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#211D1A]">
            {projectsSectionData.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#817A73]">
            {projectsSectionData.subtitle}
          </p>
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
