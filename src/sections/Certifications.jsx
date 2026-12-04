import { motion } from 'framer-motion';
import { Award, ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  certificationsData,
  certificationsSectionData,
} from '../data/certifications';

export default function Certifications() {
  const hasCertificates = certificationsData.length > 0;

  return (
    <section
      id="certifications"
      className="relative border-t border-[#8656DB]/15 bg-[#F0ECFF] py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-lavender-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#8656DB]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
            Verified Learning
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#11111D]">
            {certificationsSectionData.heading}
          </h2>
          <p className="font-body text-base sm:text-lg leading-relaxed text-[#77798A]">
            {certificationsSectionData.subtitle}
          </p>
        </motion.div>

        {hasCertificates ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificationsData.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/95 bg-gradient-to-br from-white/95 to-[#F0ECFF]/95 p-6 shadow-lavender-card backdrop-blur-md transition-all duration-300 hover:border-[#8656DB]/35 hover:shadow-lavender-float"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8656DB] to-[#4350EA] text-white shadow-sm">
                      <Award className="h-5 w-5" />
                    </div>
                    {cert.date && (
                      <span className="rounded-full bg-[#EAE5FA] px-3 py-1 font-body text-xs font-semibold text-[#4350EA]">
                        {cert.date}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#11111D] group-hover:text-[#4350EA] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-body text-sm font-medium text-[#77798A]">
                      {cert.issuer}
                    </p>
                  </div>

                  {Array.isArray(cert.skills) && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#8656DB]/15 bg-white px-3 py-1 font-body text-xs font-semibold text-[#11111D]/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="mt-6 pt-4 border-t border-[#8656DB]/10">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-xs font-bold uppercase tracking-wider text-[#4350EA] hover:text-[#8656DB]"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-3xl border border-white/95 bg-gradient-to-br from-white/90 via-[#F0ECFF]/90 to-[#EAE5FA]/90 p-8 sm:p-10 shadow-lavender-float backdrop-blur-xl"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8656DB] via-[#A45BF0] to-[#4350EA] text-white shadow-violet-glow">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#EAE5FA] px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#4350EA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B9F326]" />
                    Placeholder · Ready for Updates
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#11111D]">
                    {certificationsSectionData.placeholderTitle}
                  </h3>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-[#77798A]">
                    {certificationsSectionData.placeholderDescription}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
