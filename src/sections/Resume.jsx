import { motion } from 'framer-motion';
import { Download, Eye, FileText, Info } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Resume() {
  const { documents, brand } = profileData;
  const hasResume = Boolean(documents.resumeUrl);

  return (
    <section
      id="resume"
      className="relative border-t border-[#8656DB]/15 bg-[#EAE5FA] py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#4350EA]/10 blur-3xl"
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
          <span className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#8656DB] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
            Curriculum Vitae
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#11111D]">
            {documents.heading}
          </h2>
          <p className="font-body text-base sm:text-lg leading-relaxed text-[#77798A]">
            {documents.subtitle}
          </p>
        </motion.div>

        {/* Resume Preview & Actions Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/95 bg-white/85 p-6 sm:p-10 shadow-lavender-float backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Document Preview Area */}
            <div className="lg:col-span-7">
              {hasResume ? (
                <div className="overflow-hidden rounded-2xl border border-[#8656DB]/20 bg-[#F0ECFF] shadow-inner">
                  <iframe
                    title={`${brand.fullName} Resume PDF`}
                    src={documents.resumeUrl}
                    className="h-[420px] w-full"
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#8656DB]/30 bg-gradient-to-br from-[#F0ECFF] via-white to-[#EAE5FA] p-8 sm:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-lavender-grid opacity-60"
                  />

                  <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8656DB] via-[#A45BF0] to-[#4350EA] text-white shadow-violet-glow">
                      <FileText className="h-8 w-8" />
                    </div>

                    <span className="rounded-full border border-[#8656DB]/25 bg-white px-3.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#4350EA]">
                      PDF Placeholder · Not Uploaded Yet
                    </span>

                    <h3 className="font-heading text-xl font-bold text-[#11111D]">
                      {documents.placeholderTitle}
                    </h3>

                    <p className="max-w-md font-body text-sm leading-relaxed text-[#77798A]">
                      {documents.placeholderDescription}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Controls & Metadata */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#8656DB]/15 bg-[#F0ECFF]/80 p-5 space-y-3">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#4350EA]">
                  Document Details
                </p>
                <div className="space-y-1.5 font-body text-sm text-[#11111D]">
                  <p>
                    <span className="font-semibold text-[#77798A]">Owner:</span>{' '}
                    <span className="font-bold">{brand.fullName}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[#77798A]">Status:</span>{' '}
                    <span className="font-bold">
                      {hasResume ? 'Available (PDF)' : documents.lastUpdated}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                {hasResume ? (
                  <>
                    <a
                      href={documents.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA] px-6 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-white shadow-violet-glow transition-all duration-300 hover:scale-[1.02] hover:shadow-lavender-float"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Resume</span>
                    </a>

                    <a
                      href={documents.resumeUrl}
                      download={documents.resumeFileName}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#8656DB]/30 bg-white px-6 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-[#11111D] shadow-sm transition-all duration-300 hover:border-[#4350EA] hover:text-[#4350EA]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </a>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-[#8656DB]/20 bg-[#EAE5FA]/70 px-6 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-[#77798A]"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Resume</span>
                    </button>

                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-[#8656DB]/20 bg-[#EAE5FA]/70 px-6 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-[#77798A]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </button>

                    <p className="flex items-start gap-2 rounded-2xl border border-[#8656DB]/15 bg-[#F0ECFF]/70 px-4 py-3 font-body text-xs leading-relaxed text-[#77798A]">
                      <Info className="h-4 w-4 shrink-0 text-[#8656DB] mt-0.5" />
                      <span>
                        Buttons will activate automatically once the final resume PDF is uploaded.
                      </span>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
