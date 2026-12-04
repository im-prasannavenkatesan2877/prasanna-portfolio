import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { projectsData, projectsSectionData } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-[#283B53]/50 bg-[#10243D]/35 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-[#F5F0E6]">
            {projectsSectionData.heading}
          </h2>
          <div className="h-[1px] w-24 bg-[#D6B56D]/70" aria-hidden="true" />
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
