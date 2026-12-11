import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  ImageOff,
  X,
} from 'lucide-react';
import {
  certificationsData,
  certificationsSectionData,
} from '../data/certifications';
import { profileData } from '../data/profile';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../utils/motion';

function CredentialPreview({ item, onOpen }) {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`${item.actionLabel}: ${item.title}`}
      className="group/thumb relative block w-full overflow-hidden rounded-xl border border-[#283B53] bg-[#071426]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
    >
      {!imageError && item.assetPath ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={item.assetPath}
            alt={item.previewAlt || item.title}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover/thumb:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040B16]/75 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover/thumb:opacity-90"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#D6B56D]/50 bg-[#071426]/85 px-3 py-1 text-[11px] font-medium tracking-wider text-[#FAF0CA] backdrop-blur-md">
            <Eye className="h-3 w-3 text-[#D6B56D]" />
            <span>Preview</span>
          </span>
        </div>
      ) : (
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 p-6 text-center">
          <ImageOff className="h-7 w-7 text-[#D6B56D]/75" />
          <p className="text-xs font-medium text-[#C4D0DE]">
            Preview file pending upload
          </p>
        </div>
      )}
    </button>
  );
}

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();
  const [activeItem, setActiveItem] = useState(null);
  const { documents, brand } = profileData;
  const hasResume = Boolean(documents.resumeUrl);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t border-[#283B53]/55 bg-gradient-to-b from-[#071426] via-[#0B1C35] to-[#071426] py-24 lg:py-28"
    >
      {/* Subtle royal-blue & champagne-gold depth accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-[#14315B]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-10 h-72 w-72 rounded-full bg-[#D6B56D]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 space-y-14">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={CINEMATIC_VIEWPORT}
          transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
          className="max-w-3xl space-y-3"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-white">
            {certificationsSectionData.heading}
          </h2>
          <div className="h-[1px] w-24 bg-[#D6B56D]/75" aria-hidden="true" />
          <p className="pt-1 text-base sm:text-lg leading-relaxed text-[#C4D0DE]">
            {certificationsSectionData.subtitle}
          </p>
        </motion.div>

        {/* Four Certifications & Academic Presentation Entries — Balanced 2x2 Desktop Grid, Stacked Mobile */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certificationsData.map((item, idx) => {
            const isAcademic = item.category === 'Academic Presentation';
            const Icon = isAcademic ? GraduationCap : Award;

            return (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={CINEMATIC_VIEWPORT}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#283B53] bg-[#13243A]/70 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D]/60 hover:shadow-gold-glow"
              >
                {/* Top shimmer hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6B56D]/0 to-transparent transition-all duration-500 group-hover:via-[#D6B56D]/80"
                />

                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B56D]/45 bg-[#D6B56D]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#D6B56D]">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.category}</span>
                    </span>
                  </div>

                  <CredentialPreview item={item} onOpen={setActiveItem} />

                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl tracking-[0.06em] text-white transition-colors duration-300 group-hover:text-[#FAF0CA]">
                      {item.title}
                    </h3>
                    {item.institution && (
                      <p className="text-sm font-medium text-[#C4D0DE]">
                        {item.institution}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#283B53]/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D6B56D]/55 bg-[#D6B56D]/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF0CA] transition-all duration-300 hover:bg-[#D6B56D] hover:text-[#071426] hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{item.actionLabel}</span>
                  </button>

                  {item.assetPath && (
                    <a
                      href={item.assetPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#8FA8C8] transition-colors hover:text-[#D6B56D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D] rounded"
                    >
                      <span>Open File</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* SEPARATE RESUME DOCUMENT CARD AT THE END OF CERTIFICATIONS */}
        <motion.div
          id="resume"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={CINEMATIC_VIEWPORT}
          transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
          className="scroll-mt-24 pt-4"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#283B53] pb-3">
            <span className="font-display text-xs sm:text-sm tracking-[0.24em] text-[#D6B56D]">
              CURRICULUM VITAE · SEPARATE DOCUMENT
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-[#8FA8C8]">
              {hasResume ? documents.lastUpdated : 'Placeholder'}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#D6B56D]/40 bg-gradient-to-br from-[#13243A]/85 via-[#0E2038]/90 to-[#071426]/95 p-6 sm:p-8 lg:p-10 shadow-card-luxury backdrop-blur-xl transition-all duration-300 hover:border-[#D6B56D]/70 hover:shadow-gold-glow">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Document Preview */}
              <div className="lg:col-span-7">
                {hasResume ? (
                  <div className="overflow-hidden rounded-xl border border-[#283B53] bg-[#040B16] shadow-inner">
                    <iframe
                      title={`${brand.fullName} Resume PDF Preview`}
                      src={`${documents.resumeUrl}#view=FitH`}
                      className="h-[380px] sm:h-[420px] w-full"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#283B53] bg-[#071426]/70 p-10 text-center space-y-3">
                    <FileText className="h-9 w-9 text-[#D6B56D]" />
                    <h3 className="font-display text-lg text-white">
                      {documents.placeholderTitle}
                    </h3>
                    <p className="max-w-md text-sm text-[#C4D0DE]">
                      {documents.placeholderDescription}
                    </p>
                  </div>
                )}
              </div>

              {/* Resume Title & Actions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B56D]/45 bg-[#D6B56D]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B56D]">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Document</span>
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl tracking-[0.1em] text-white">
                    {documents.cardTitle}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[#C4D0DE]">
                    {documents.subtitle}
                  </p>
                </div>

                <div className="rounded-xl border border-[#283B53] bg-[#071426]/65 p-4 space-y-1.5 text-sm">
                  <p className="text-[#C4D0DE]">
                    <span className="text-[#8FA8C8]">Owner:</span>{' '}
                    <span className="font-medium text-white">{brand.fullName}</span>
                  </p>
                  <p className="text-[#C4D0DE]">
                    <span className="text-[#8FA8C8]">File:</span>{' '}
                    <span className="font-medium text-[#FAF0CA]">
                      {documents.resumeFileName}
                    </span>
                  </p>
                </div>

                {hasResume && (
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                    <a
                      href={documents.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D6B56D] bg-[#D6B56D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#071426] shadow-gold-subtle transition-all duration-300 hover:bg-[#E7CB8B] hover:shadow-gold-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0CA]"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Resume</span>
                    </a>

                    <a
                      href={documents.resumeUrl}
                      download={documents.resumeFileName}
                      className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D6B56D]/60 bg-[#13243A]/85 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E6] transition-all duration-300 hover:border-[#D6B56D] hover:bg-[#D6B56D]/15 hover:text-[#FAF0CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
                    >
                      <Download className="h-4 w-4 text-[#D6B56D]" />
                      <span>Download Resume</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal for Viewing Certificates & Presentations */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030812]/85 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D6B56D]/45 bg-[#071426] shadow-card-luxury"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#283B53] px-5 py-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B56D]">
                    {activeItem.category}
                  </p>
                  <h4 className="font-display text-base sm:text-lg text-white">
                    {activeItem.title}
                    {activeItem.institution ? ` — ${activeItem.institution}` : ''}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {activeItem.assetPath && (
                    <a
                      href={activeItem.assetPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#283B53] bg-[#13243A] px-3 py-1.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:border-[#D6B56D] hover:text-[#D6B56D]"
                    >
                      <span>Open Original</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Close preview"
                    className="rounded-lg border border-[#283B53] bg-[#13243A] p-2 text-[#C4D0DE] transition-colors hover:border-[#D6B56D] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[#040B16] p-4 sm:p-6 flex items-center justify-center">
                <img
                  src={activeItem.assetPath}
                  alt={activeItem.previewAlt || activeItem.title}
                  className="max-h-[72vh] w-auto max-w-full rounded-lg border border-[#283B53] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
