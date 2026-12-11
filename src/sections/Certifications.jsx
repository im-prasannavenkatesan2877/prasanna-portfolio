import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Eye, FileWarning, X } from 'lucide-react';
import {
  certificationsData,
  certificationsSectionData,
} from '../data/certifications';
import { EASE_OUT_EXPO, REVEAL_VIEWPORT, scrollReveal } from '../utils/motion';

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCert, setActiveCert] = useState(null);
  const [assetError, setAssetError] = useState(false);

  useEffect(() => {
    if (!activeCert) return;
    setAssetError(false);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const isPdf = (cert) =>
    cert?.fileType === 'pdf' ||
    (typeof cert?.filePath === 'string' && cert.filePath.toLowerCase().endsWith('.pdf'));

  return (
    <section
      id="certifications"
      className="relative border-t border-[#211D1A]/8 bg-[#FAF8F5] py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-8 h-72 w-72 rounded-full bg-[#FBE8E1] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Section Header */}
        <motion.div
          {...(shouldReduceMotion ? {} : scrollReveal(0))}
          className="max-w-3xl space-y-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
            Verified Learning
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#211D1A]">
            {certificationsSectionData.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#817A73]">
            {certificationsSectionData.subtitle}
          </p>
        </motion.div>

        {/* Sequential List: ONLY sequential number, title, and eye icon initially */}
        <div className="divide-y divide-[#211D1A]/8 overflow-hidden rounded-3xl border border-[#211D1A]/8 bg-white/80 backdrop-blur-md shadow-warm-card">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
              className="group flex items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 transition-colors duration-200 hover:bg-[#FBE8E1]/35"
            >
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <span className="font-display text-sm sm:text-base font-extrabold tracking-wider text-[#F36C43] shrink-0">
                  {cert.number}
                </span>
                <span className="h-4 w-[1px] bg-[#211D1A]/15 shrink-0" aria-hidden="true" />
                <h3 className="truncate font-display text-base sm:text-xl font-bold text-[#211D1A] transition-colors group-hover:text-[#EB603D]">
                  {cert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                aria-label={`View ${cert.title}`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#211D1A]/10 bg-[#FAF8F5] text-[#211D1A] shadow-sm transition-all duration-200 hover:scale-105 hover:border-[#F36C43] hover:bg-[#F36C43] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
              >
                <Eye className="h-[18px] w-[18px]" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Centred Certificate Modal (Supports JPEG, PNG & PDF) */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211D1A]/55 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#211D1A]/10 bg-[#FAF8F5] shadow-warm-float"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#211D1A]/8 bg-white px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="rounded-full bg-[#FBE8E1] px-2.5 py-1 font-display text-xs font-extrabold text-[#EB603D]">
                    {activeCert.number}
                  </span>
                  <h4 className="truncate font-display text-base sm:text-lg font-bold text-[#211D1A]">
                    {activeCert.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {activeCert.filePath && !assetError && (
                    <a
                      href={activeCert.filePath}
                      download={activeCert.downloadName || true}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F36C43] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate viewer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#211D1A]/12 bg-[#FAF8F5] text-[#211D1A] transition-colors hover:border-[#F36C43] hover:text-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-auto bg-[#F8F5EF] p-4 sm:p-6 flex items-center justify-center">
                {!activeCert.filePath || assetError ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-14 text-center max-w-md">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBE8E1] text-[#EB603D]">
                      <FileWarning className="h-6 w-6" />
                    </div>
                    <h5 className="font-display text-lg font-bold text-[#211D1A]">
                      Certificate Unavailable
                    </h5>
                    <p className="text-sm leading-relaxed text-[#817A73]">
                      This certificate file is currently unavailable or pending upload.
                    </p>
                  </div>
                ) : isPdf(activeCert) ? (
                  <iframe
                    title={`${activeCert.title} PDF`}
                    src={`${activeCert.filePath}#view=FitH`}
                    className="h-[68vh] w-full rounded-2xl border border-[#211D1A]/10 bg-white"
                  />
                ) : (
                  <img
                    src={activeCert.filePath}
                    alt={activeCert.title}
                    onError={() => setAssetError(true)}
                    className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-[#211D1A]/10 bg-white object-contain shadow-warm-card"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
