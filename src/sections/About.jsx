import { motion } from 'framer-motion';
import { Compass, GraduationCap } from 'lucide-react';
import { profileData } from '../data/profile';

export default function About() {
  const { brand, about } = profileData;

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center border-t border-[#8656DB]/15 bg-[#F0ECFF] py-24 lg:py-28 overflow-hidden"
    >
      {/* Subtle square grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-lavender-grid opacity-55"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — PHOTOGRAPH WITH 3D LAVENDER LAYERED FRAME */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Angled purple-blue 3D backing card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 -rotate-3 rounded-[2.25rem] bg-gradient-to-br from-[#8656DB]/80 via-[#A45BF0]/70 to-[#4350EA]/80 shadow-lavender-float"
              />

              <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-white p-2 shadow-lavender-float">
                <div className="overflow-hidden rounded-[1.5rem] bg-[#EAE5FA]">
                  <img
                    src={brand.aboutPhotoPath}
                    alt={brand.aboutPhotoAlt}
                    loading="lazy"
                    className="aspect-[4/4.4] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — BIOGRAPHY */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8656DB]/20 bg-white/85 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
                {about.supportingHeading}
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#11111D]">
                {about.heading}
              </h2>
            </div>

            <div className="rounded-3xl border border-white/95 bg-white/80 p-6 sm:p-8 shadow-lavender-card backdrop-blur-md space-y-4">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#8656DB]">
                {about.bioTitle}
              </h3>

              <div className="space-y-4 font-body text-base leading-relaxed text-[#11111D]/85">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Education & Focus Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {about.highlights.map((item, idx) => {
                const Icon = idx === 0 ? GraduationCap : Compass;
                return (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border border-white/95 bg-white/85 p-5 shadow-lavender-card backdrop-blur-md transition-shadow hover:shadow-lavender-float"
                  >
                    <div className="flex items-center gap-2.5 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#4350EA]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAE5FA] text-[#8656DB]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-3 font-body text-sm sm:text-base font-bold text-[#11111D]">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Philosophy */}
            <div className="rounded-2xl border border-[#8656DB]/15 bg-gradient-to-r from-white/85 to-[#EAE5FA]/90 px-6 py-4 shadow-sm">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#8656DB]">
                Philosophy
              </p>
              <p className="mt-1 font-body text-base sm:text-lg font-semibold italic text-[#11111D]">
                {about.philosophy}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
