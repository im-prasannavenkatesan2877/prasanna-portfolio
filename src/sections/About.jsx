import { motion, useReducedMotion } from 'framer-motion';
import { Compass, GraduationCap } from 'lucide-react';
import { profileData } from '../data/profile';
import { EASE_OUT_EXPO, REVEAL_VIEWPORT, scrollReveal } from '../utils/motion';

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const { brand, about } = profileData;

  return (
    <section
      id="about"
      className="relative border-t border-[#211D1A]/8 bg-[#F8F5EF]/85 py-24 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — REUSES EXACT SAME PHOTOGRAPH AS HERO (INDEPENDENT STYLING & ASPECT) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[390px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-gradient-to-br from-[#FBE8E1] to-[#F36C43]/15"
              />

              <div className="group relative overflow-hidden rounded-[1.75rem] border border-[#211D1A]/8 bg-white p-2.5 shadow-warm-float">
                <div className="overflow-hidden rounded-[1.25rem] bg-[#F8F5EF]">
                  <img
                    src={brand.aboutPhotoPath}
                    alt={brand.aboutPhotoAlt}
                    loading="lazy"
                    className={`${brand.aboutPhotoAspect} w-full object-cover ${brand.aboutPhotoPosition} transition-transform duration-700 ease-out group-hover:scale-[1.025]`}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — BIOGRAPHY & HIGHLIGHTS */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              {...(shouldReduceMotion ? {} : scrollReveal(0))}
              className="space-y-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
                {about.supportingHeading}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#211D1A]">
                {about.heading}
              </h2>
            </motion.div>

            <motion.div
              {...(shouldReduceMotion ? {} : scrollReveal(0.08))}
              className="glass-warm-card rounded-3xl p-6 sm:p-8 space-y-4 transition-all duration-300"
            >
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#EB603D]">
                {about.bioTitle}
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-[#211D1A]/85">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Education & Focus Cards (soft mint & ivory cards inspired by reference) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {about.highlights.map((item, idx) => {
                const Icon = idx === 0 ? GraduationCap : Compass;
                const isMint = idx === 0;
                return (
                  <motion.div
                    key={item.label}
                    {...(shouldReduceMotion ? {} : scrollReveal(0.12 + idx * 0.08))}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className={`rounded-2xl border p-5 transition-all duration-300 shadow-warm-card ${
                      isMint
                        ? 'border-[#211D1A]/8 bg-[#E5F7EE]/85 hover:border-[#F36C43]/35'
                        : 'border-[#211D1A]/8 bg-white/85 hover:border-[#F36C43]/35'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#EB603D]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#F36C43] shadow-sm">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-3 font-display text-sm sm:text-base font-bold text-[#211D1A]">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Philosophy */}
            <motion.div
              {...(shouldReduceMotion ? {} : scrollReveal(0.2))}
              className="rounded-2xl border border-[#F36C43]/15 bg-[#FBE8E1]/55 px-6 py-4"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB603D]">
                Philosophy
              </p>
              <p className="mt-1 font-serif text-xl sm:text-2xl italic text-[#211D1A]">
                {about.philosophy}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
