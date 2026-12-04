import { motion } from 'framer-motion';
import SkillCard from '../components/SkillCard';
import { skillsData } from '../data/skills';

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#8656DB]/15 bg-[#EAE5FA] py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#A45BF0]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#8656DB] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
            Technical Toolkit
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#11111D]">
            {skillsData.heading}
          </h2>
          <p className="font-body text-base sm:text-lg leading-relaxed text-[#77798A]">
            {skillsData.subtitle}
          </p>
        </motion.div>

        {/* 01 — CURRENT SKILLS */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8656DB]/20 pb-3">
            <h3 className="font-heading text-sm sm:text-base font-bold tracking-[0.14em] text-[#4350EA]">
              01 — CURRENT SKILLS
            </h3>
            <span className="font-body text-xs font-semibold tracking-wider text-[#77798A] uppercase">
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
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8656DB]/20 pb-3">
            <h3 className="font-heading text-sm sm:text-base font-bold tracking-[0.14em] text-[#4350EA]">
              02 — CURRENTLY EXPLORING
            </h3>
            <span className="font-body text-xs font-semibold tracking-wider text-[#77798A] uppercase">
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
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-white/95 bg-gradient-to-br from-white/85 to-[#F0ECFF]/95 p-5 shadow-lavender-card backdrop-blur-md transition-all duration-300 hover:border-[#8656DB]/40 hover:shadow-lavender-float"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-[10px] font-bold tracking-[0.18em] text-[#8656DB]">
                    EXPLORING
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#B9F326] ring-4 ring-[#B9F326]/20 transition-transform group-hover:scale-125" />
                </div>
                <h4 className="mt-3 font-body text-base font-bold text-[#11111D] transition-colors group-hover:text-[#4350EA]">
                  {topic.name}
                </h4>
                <p className="mt-1.5 font-body text-xs sm:text-sm leading-relaxed text-[#77798A]">
                  {topic.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 03 — FUTURE LEARNING */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8656DB]/20 pb-3">
            <h3 className="font-heading text-sm sm:text-base font-bold tracking-[0.14em] text-[#4350EA]">
              03 — FUTURE LEARNING
            </h3>
            <span className="font-body text-xs font-semibold tracking-wider text-[#77798A] uppercase">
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
                className="rounded-full border border-white/95 bg-white/80 px-5 py-2.5 font-body text-xs sm:text-sm font-semibold text-[#11111D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8656DB]/45 hover:text-[#4350EA]"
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
          className="border-t border-[#8656DB]/15 pt-8 text-center"
        >
          <p className="font-heading text-xs sm:text-sm font-bold tracking-[0.26em] bg-gradient-to-r from-[#8656DB] to-[#4350EA] bg-clip-text text-transparent">
            {skillsData.footerMotto}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
