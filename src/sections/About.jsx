import { motion } from 'framer-motion';
import { GraduationCap, Compass } from 'lucide-react';
import { profileData } from '../data/profile';

export default function About() {
  const { brand, about } = profileData;

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center border-t border-[#283B53]/50 bg-[#10243D]/40 py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — PHOTOGRAPH */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Architectural offset champagne-gold frame accent */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -left-3 h-24 w-24 border-t border-l border-[#D6B56D]/60 rounded-tl-2xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-[#D6B56D]/60 rounded-br-2xl pointer-events-none"
              />

              <div className="relative overflow-hidden rounded-2xl border border-[#283B53] bg-[#13243A] shadow-card-luxury">
                <img
                  src={brand.aboutPhotoPath}
                  alt={brand.aboutPhotoAlt}
                  loading="lazy"
                  className="aspect-[4/4.4] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071426]/65 to-transparent"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT — BIOGRAPHY */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-3">
              <p className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-[#F5F0E6]">
                {about.heading}
              </p>
              <h2 className="text-sm sm:text-base font-medium uppercase tracking-[0.26em] text-[#D6B56D]">
                {about.supportingHeading}
              </h2>
            </div>

            <div className="space-y-4 border-t border-[#283B53] pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8FA8C8]">
                {about.bioTitle}
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-[#C4D0DE]">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Education & Focus Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              {about.highlights.map((item, idx) => {
                const Icon = idx === 0 ? GraduationCap : Compass;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#283B53] bg-[#13243A]/80 p-5 backdrop-blur-md transition-colors hover:border-[#D6B56D]/50"
                  >
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6B56D]">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-medium text-[#F5F0E6]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Philosophy */}
            <div className="border-t border-[#283B53] pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8FA8C8]">
                Philosophy
              </p>
              <p className="mt-1.5 text-base sm:text-lg font-medium italic text-[#F5F0E6]">
                {about.philosophy}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
