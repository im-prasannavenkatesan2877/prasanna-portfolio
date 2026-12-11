import { motion, useReducedMotion } from 'framer-motion';
import SkillCard from '../components/SkillCard';
import { skillsData } from '../data/skills';
import { EASE_OUT_EXPO, REVEAL_VIEWPORT, scrollReveal } from '../utils/motion';

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#211D1A]/8 bg-[#FAF8F5] py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#FBE8E1] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Section Header */}
        <motion.div
          {...(shouldReduceMotion ? {} : scrollReveal(0))}
          className="max-w-3xl space-y-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
            Technical Toolkit
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#211D1A]">
            {skillsData.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#817A73]">
            {skillsData.subtitle}
          </p>
        </motion.div>

        {/* 1. CURRENT SKILLS */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#211D1A]/10 pb-3">
            <h3 className="font-display text-sm sm:text-base font-bold tracking-[0.06em] text-[#EB603D]">
              01 — Current Skills
            </h3>
            <span className="text-xs font-semibold tracking-wider text-[#817A73] uppercase">
              Hands-on foundation &amp; daily tools
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.currentSkills.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} index={idx} />
            ))}
          </div>
        </div>

        {/* 2. CURRENTLY LEARNING */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#211D1A]/10 pb-3">
            <h3 className="font-display text-sm sm:text-base font-bold tracking-[0.06em] text-[#EB603D]">
              02 — Currently Learning
            </h3>
            <span className="text-xs font-semibold tracking-wider text-[#817A73] uppercase">
              Planned &amp; ongoing skill roadmap
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {skillsData.futureLearning.map((item, idx) => (
              <motion.div
                key={item}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="glass-warm-card group flex items-center justify-between gap-3 rounded-2xl p-4 transition-all duration-300"
              >
                <span className="font-display text-sm font-bold text-[#211D1A] transition-colors group-hover:text-[#EB603D]">
                  {item}
                </span>
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F36C43]/70" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. CURRENTLY EXPLORING */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#211D1A]/10 pb-3">
            <h3 className="font-display text-sm sm:text-base font-bold tracking-[0.06em] text-[#EB603D]">
              03 — Currently Exploring
            </h3>
            <span className="text-xs font-semibold tracking-wider text-[#817A73] uppercase">
              Active curiosity &amp; study domains
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillsData.currentlyExploring.map((topic, idx) => (
              <motion.div
                key={topic.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="glass-warm-card group rounded-2xl p-5 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FBE8E1] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#EB603D]">
                    EXPLORING
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F36C43] transition-transform duration-300 group-hover:scale-125" />
                </div>
                <h4 className="mt-3 font-display text-base font-bold text-[#211D1A] transition-colors group-hover:text-[#EB603D]">
                  {topic.name}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#817A73]">
                  {topic.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer Motto */}
        <motion.div
          {...(shouldReduceMotion ? {} : scrollReveal(0.1))}
          className="border-t border-[#211D1A]/8 pt-8 text-center"
        >
          <p className="font-display text-xs sm:text-sm font-bold tracking-[0.24em] text-[#EB603D]">
            {skillsData.footerMotto}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
