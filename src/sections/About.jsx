import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Compass, GraduationCap } from 'lucide-react';
import { profileData } from '../data/profile';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../utils/motion';

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { brand, about } = profileData;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const frameParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 0 : 20, shouldReduceMotion ? 0 : -20]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex items-center border-t border-[#283B53]/55 bg-[#0A192F]/85 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — STICKY CHAPTER PHOTOGRAPH (SAME PHOTO AS HERO, INDEPENDENT FRAMING) */}
          {/* Shared portrait path is defined in src/data/profile.js (SHARED_PORTRAIT_PATH). */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={CINEMATIC_VIEWPORT}
            transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
            style={{ y: frameParallaxY }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Architectural offset champagne-gold frame accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 h-24 w-24 rounded-tl-2xl border-t border-l border-[#D6B56D]/60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 rounded-br-2xl border-b border-r border-[#D6B56D]/60"
              />

              <div className="group relative overflow-hidden rounded-2xl border border-[#283B53] bg-[#13243A] shadow-card-luxury transition-colors duration-500 hover:border-[#D6B56D]/50">
                <img
                  src={brand.aboutPhotoPath}
                  alt={brand.aboutPhotoAlt}
                  loading="lazy"
                  className={`${brand.aboutPhotoAspect} w-full object-cover ${brand.aboutPhotoPosition} transition-transform duration-700 ease-out group-hover:scale-[1.025]`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071426]/75 via-[#071426]/20 to-transparent"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT — BIOGRAPHY CHAPTERS */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={CINEMATIC_VIEWPORT}
              transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
              className="space-y-3"
            >
              <p className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-white">
                {about.heading}
              </p>
              <h2 className="text-sm sm:text-base font-medium uppercase tracking-[0.26em] text-[#D6B56D]">
                {about.supportingHeading}
              </h2>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={CINEMATIC_VIEWPORT}
              transition={{ duration: 0.75, delay: 0.08, ease: CINEMATIC_EASE }}
              className="space-y-4 border-t border-[#283B53] pt-6"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8FA8C8]">
                {about.bioTitle}
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-[#F5F0E6]/90">
                {about.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={CINEMATIC_VIEWPORT}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + idx * 0.06,
                      ease: CINEMATIC_EASE,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.div>

            {/* Education & Focus Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              {about.highlights.map((item, idx) => {
                const Icon = idx === 0 ? GraduationCap : Compass;
                return (
                  <motion.div
                    key={item.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={CINEMATIC_VIEWPORT}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 + idx * 0.08,
                      ease: CINEMATIC_EASE,
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className="rounded-xl border border-[#283B53] bg-[#13243A]/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D]/55 hover:shadow-gold-subtle"
                  >
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6B56D]">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-base font-medium text-white">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Philosophy */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={CINEMATIC_VIEWPORT}
              transition={{ duration: 0.7, delay: 0.16, ease: CINEMATIC_EASE }}
              className="border-t border-[#283B53] pt-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8FA8C8]">
                Philosophy
              </p>
              <p className="mt-1.5 text-base sm:text-lg font-medium italic text-[#F5F0E6]">
                {about.philosophy}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
