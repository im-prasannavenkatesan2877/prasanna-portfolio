import { motion, useReducedMotion } from 'framer-motion';
import SkillCard from '../components/SkillCard';
import { skillsData } from '../data/skills';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../utils/motion';

const SKILL_CATEGORIES = [
  {
    title: 'Languages & Core CS',
    subtitle: 'Foundational programming & problem solving',
    ids: ['java', 'python', 'dsa', 'oop'],
  },
  {
    title: 'Data & Scientific Libraries',
    subtitle: 'Numerical computing & exploratory analysis',
    ids: ['numpy', 'pandas', 'matplotlib'],
  },
  {
    title: 'Developer Tools',
    subtitle: 'Daily workflow & version control',
    ids: ['github', 'cursor', 'vscode'],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const skillById = new Map(skillsData.currentSkills.map((s) => [s.id, s]));

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#283B53]/55 bg-gradient-to-b from-[#071426] via-[#0A1E3A] to-[#071426] py-24 lg:py-28"
    >
      {/* Subtle royal-blue & champagne-gold depth lights behind frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#14315B]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-12 h-72 w-72 rounded-full bg-[#D6B56D]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={CINEMATIC_VIEWPORT}
          transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
          className="max-w-3xl space-y-4"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-white">
            {skillsData.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#F5F0E6]/85">
            {skillsData.subtitle}
          </p>
        </motion.div>

        {/* 01 — CURRENT SKILLS IN FROSTED GLASSMORPHISM COLUMNS */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#283B53] pb-3">
            <h3 className="font-display text-sm sm:text-base tracking-[0.22em] text-[#D6B56D]">
              01 — CURRENT SKILLS
            </h3>
            <span className="text-xs tracking-[0.16em] text-[#8FA8C8] uppercase">
              Hands-on foundation &amp; daily tools
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category, colIdx) => {
              const items = category.ids
                .map((id) => skillById.get(id))
                .filter(Boolean);

              return (
                <motion.div
                  key={category.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={CINEMATIC_VIEWPORT}
                  transition={{
                    duration: 0.7,
                    delay: colIdx * 0.1,
                    ease: CINEMATIC_EASE,
                  }}
                  className="glass-frosted-skill flex flex-col justify-between rounded-2xl p-6 transition-all duration-300"
                >
                  <div className="space-y-5">
                    <div className="border-b border-white/[0.12] pb-3.5">
                      <h4 className="font-display text-xs sm:text-sm tracking-[0.18em] text-[#D6B56D] uppercase">
                        {category.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#F5F0E6]/75">
                        {category.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {items.map((skill, idx) => (
                        <SkillCard
                          key={skill.id}
                          skill={skill}
                          index={colIdx * 3 + idx}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={CINEMATIC_VIEWPORT}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.05,
                  ease: CINEMATIC_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="glass-frosted-skill group rounded-2xl p-5 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#D6B56D]">
                    EXPLORING
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D6B56D]/80 transition-transform duration-300 group-hover:scale-125" />
                </div>
                <h4 className="mt-2.5 text-base font-medium text-white transition-colors group-hover:text-[#FAF0CA]">
                  {topic.name}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F5F0E6]/80">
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
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={CINEMATIC_VIEWPORT}
            transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
            className="flex flex-wrap gap-3"
          >
            {skillsData.futureLearning.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/[0.16] bg-white/[0.08] px-4 py-2 text-xs sm:text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-200 hover:border-[#D6B56D]/60 hover:bg-white/[0.12] hover:text-[#FAF0CA] hover:shadow-gold-subtle"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Footer Motto */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={CINEMATIC_VIEWPORT}
          transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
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
