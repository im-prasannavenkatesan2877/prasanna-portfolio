import { motion } from 'framer-motion';
import SkillCard from '../components/SkillCard';
import { skillsData } from '../data/skills';

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#283B53]/50 bg-[#071426] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-[#F5F0E6]">
            {skillsData.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#C4D0DE]">
            {skillsData.subtitle}
          </p>
        </motion.div>

        {/* 01 — CURRENT SKILLS */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#283B53] pb-3">
            <h3 className="font-display text-sm sm:text-base tracking-[0.22em] text-[#D6B56D]">
              01 — CURRENT SKILLS
            </h3>
            <span className="text-xs tracking-[0.16em] text-[#8FA8C8] uppercase">
              Hands-on foundation &amp; daily tools
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.currentSkills.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} index={idx} />
            ))}
          </div>
        </div>

        {/* 02 — CURRENTLY EXPLORING */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#283B53] pb-3">
            <h3 className="font-display text-sm sm:text-base tracking-[0.22em] text-[#D6B56D]">
              02 — CURRENTLY EXPLORING
            </h3>
            <span className="text-xs tracking-[0.16em] text-[#8FA8C8] uppercase">
              Active curiosity &amp; study domains
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.currentlyExploring.map((topic, idx) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="group rounded-xl border border-[#283B53] bg-transparent p-5 transition-all duration-300 hover:border-[#D6B56D]/55 hover:bg-[#10243D]/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#8FA8C8]">
                    EXPLORING
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D6B56D]/70 transition-transform group-hover:scale-125" />
                </div>
                <h4 className="mt-2.5 text-base font-medium text-[#F5F0E6] transition-colors group-hover:text-[#D6B56D]">
                  {topic.name}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#C4D0DE]/85">
                  {topic.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 03 — FUTURE LEARNING */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#283B53] pb-3">
            <h3 className="font-display text-sm sm:text-base tracking-[0.22em] text-[#D6B56D]">
              03 — FUTURE LEARNING
            </h3>
            <span className="text-xs tracking-[0.16em] text-[#8FA8C8] uppercase">
              Planned roadmap ahead
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            {skillsData.futureLearning.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#283B53] bg-[#10243D]/45 px-4 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#C4D0DE] transition-colors duration-200 hover:border-[#D6B56D]/55 hover:text-[#F5F0E6]"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Footer Motto */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="border-t border-[#283B53]/70 pt-8 text-center"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.34em] text-[#D6B56D]">
            {skillsData.footerMotto}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
