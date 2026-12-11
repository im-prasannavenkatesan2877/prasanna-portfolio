import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  FileWarning,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { profileData } from '../data/profile';
import MagneticButton from '../components/MagneticButton';
import { EASE_OUT_EXPO, scrollReveal } from '../utils/motion';

export default function Resume() {
  const shouldReduceMotion = useReducedMotion();
  const { documents, brand } = profileData;
  const hasResume = Boolean(documents.resumeUrl);

  const [viewerOpen, setViewerOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!viewerOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setViewerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewerOpen]);

  const handleOpenViewer = () => {
    setZoom(100);
    setViewerOpen(true);
  };

  return (
    <section
      id="resume"
      className="relative border-t border-[#211D1A]/8 bg-[#F8F5EF]/85 py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#FBE8E1] blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Section Header */}
        <motion.div
          {...(shouldReduceMotion ? {} : scrollReveal(0))}
          className="max-w-3xl space-y-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
            Curriculum Vitae
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#211D1A]">
            {documents.heading}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#817A73]">
            {documents.subtitle}
          </p>
        </motion.div>

        {/* Recruiter-Friendly Resume Card */}
        <motion.div
          {...(shouldReduceMotion ? {} : scrollReveal(0.08))}
          className="glass-warm-card rounded-3xl p-6 sm:p-10 transition-all duration-300"
        >
          {hasResume ? (
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4 max-w-xl">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FBE8E1] text-[#EB603D]">
                  <FileText className="h-7 w-7" />
                </div>

                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F7EE] px-3 py-0.5 text-[11px] font-bold text-[#15803D]">
                    PDF Ready
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#211D1A]">
                    {brand.fullName} — Resume
                  </h3>
                  <p className="text-sm text-[#817A73]">
                    File: <span className="font-semibold text-[#211D1A]">{documents.resumeFileName}</span>
                  </p>
                </div>
              </div>

              {/* Independent VIEW RESUME and DOWNLOAD RESUME actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleOpenViewer}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F36C43] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-coral-glow transition-all duration-300 hover:bg-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] focus-visible:ring-offset-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Resume</span>
                  </button>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href={documents.resumeUrl}
                    download={documents.resumeFileName}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#211D1A]/15 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#211D1A] shadow-sm transition-all duration-300 hover:border-[#F36C43] hover:text-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] focus-visible:ring-offset-2"
                  >
                    <Download className="h-4 w-4 text-[#F36C43]" />
                    <span>Download Resume</span>
                  </a>
                </MagneticButton>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBE8E1] text-[#EB603D]">
                <FileWarning className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#211D1A]">
                {documents.unavailableTitle}
              </h3>
              <p className="max-w-md text-sm text-[#817A73]">
                {documents.unavailableDescription}
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Centred Resume Document Viewer Modal with Zoom & Scroll */}
      <AnimatePresence>
        {viewerOpen && hasResume && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${brand.fullName} Resume Viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setViewerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211D1A]/60 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#211D1A]/10 bg-[#FAF8F5] shadow-warm-float"
            >
              {/* Viewer Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#211D1A]/8 bg-white px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="h-[18px] w-[18px] text-[#F36C43] shrink-0" />
                  <h4 className="truncate font-display text-sm sm:text-base font-bold text-[#211D1A]">
                    {documents.resumeFileName}
                  </h4>
                </div>

                {/* Zoom & Action Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center rounded-full border border-[#211D1A]/10 bg-[#FAF8F5] p-1">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(60, z - 20))}
                      aria-label="Zoom out"
                      className="rounded-full p-1.5 text-[#211D1A] transition-colors hover:bg-[#FBE8E1] hover:text-[#EB603D]"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 text-xs font-semibold text-[#211D1A] min-w-[44px] text-center">
                      {zoom}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(200, z + 20))}
                      aria-label="Zoom in"
                      className="rounded-full p-1.5 text-[#211D1A] transition-colors hover:bg-[#FBE8E1] hover:text-[#EB603D]"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(100)}
                      aria-label="Reset zoom"
                      className="rounded-full p-1.5 text-[#817A73] transition-colors hover:bg-[#FBE8E1] hover:text-[#EB603D]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <a
                    href={documents.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#211D1A]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#211D1A] transition-colors hover:border-[#F36C43] hover:text-[#EB603D]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>

                  <a
                    href={documents.resumeUrl}
                    download={documents.resumeFileName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F36C43] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#EB603D]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#211D1A]/12 bg-[#FAF8F5] text-[#211D1A] transition-colors hover:border-[#F36C43] hover:text-[#EB603D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable & Zoomable PDF Container */}
              <div className="flex-1 overflow-auto bg-[#F8F5EF] p-3 sm:p-5">
                <div
                  className="mx-auto transition-all duration-200"
                  style={{ width: `${zoom}%`, minWidth: '100%' }}
                >
                  <iframe
                    title={`${brand.fullName} Resume PDF`}
                    src={`${documents.resumeUrl}#view=FitH`}
                    className="h-[74vh] w-full rounded-2xl border border-[#211D1A]/10 bg-white shadow-warm-card"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
