import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { profileData } from '../data/profile';
import MagneticButton from '../components/MagneticButton';
import { EASE_OUT_EXPO, maskRevealLine } from '../utils/motion';

function RoleTypewriter({ roles }) {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(shouldReduceMotion ? roles[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayed(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 34 : 62;
      timeout = setTimeout(() => {
        setDisplayed((prev) =>
          isDeleting
            ? currentRole.slice(0, prev.length - 1)
            : currentRole.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex, roles, shouldReduceMotion]);

  return (
    <div className="flex items-center gap-2.5 min-h-[1.75rem]" aria-live="polite">
      <span className="h-2 w-2 rounded-full bg-[#F36C43]" aria-hidden="true" />
      <p className="text-sm sm:text-base font-semibold text-[#211D1A]">
        <span>{displayed}</span>
        {!shouldReduceMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-4 w-[2px] align-middle bg-[#F36C43] animate-pulse"
          />
        )}
      </p>
    </div>
  );
}

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const { brand, typingRoles, quote, contact } = profileData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24 flex items-center"
    >
      {/* Warm ambient peach & coral blurred mesh orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[4%] h-[420px] w-[420px] rounded-full bg-[#F36C43]/[0.11] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#FBE8E1] blur-[90px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — INTRODUCTION, NAME, QUOTE & MAGNETIC CTAS */}
          <div className="lg:col-span-7 space-y-6">
            {/* Reference-inspired peach pill badge */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F36C43]/20 bg-[#FBE8E1] px-4 py-1.5 text-xs font-semibold text-[#EB603D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{brand.yearStanding}</span>
              </span>
            </motion.div>

            {/* Masked kinetic typography for PRASANNA VENKATESAN */}
            <div className="space-y-2">
              <div className="overflow-hidden">
                <motion.p
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
                  className="text-xs font-bold uppercase tracking-[0.26em] text-[#817A73]"
                >
                  {brand.greeting}
                </motion.p>
              </div>

              <h1 className="font-display font-extrabold text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.04] tracking-[-0.03em] text-[#211D1A]">
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    {...(shouldReduceMotion ? {} : maskRevealLine(0.12))}
                  >
                    {brand.firstName}
                  </motion.span>
                </span>
                <span className="relative inline-block overflow-hidden pb-2">
                  <motion.span
                    className="block text-[#F36C43]"
                    {...(shouldReduceMotion ? {} : maskRevealLine(0.22))}
                  >
                    {brand.lastName}
                    <span className="text-[#211D1A]">.</span>
                  </motion.span>
                  {/* Signature coral brush underline from reference */}
                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 320 14"
                    fill="none"
                    initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.85, delay: 0.48, ease: EASE_OUT_EXPO }}
                    className="pointer-events-none absolute bottom-0 left-0 w-full h-3"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M3 10.5C92 3.5 218 3.5 317 9.5"
                      stroke="#F36C43"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </span>
              </h1>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EASE_OUT_EXPO }}
            >
              <RoleTypewriter roles={typingRoles} />
            </motion.div>

            {/* Preserved opening quote directly underneath */}
            <motion.blockquote
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="max-w-xl rounded-2xl border border-[#211D1A]/8 bg-white/75 px-5 py-4 backdrop-blur-md shadow-warm-card"
            >
              <div className="border-l-[3px] border-[#F36C43] pl-4">
                <p className="font-serif text-2xl sm:text-[1.65rem] italic leading-snug text-[#211D1A]">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer className="mt-1.5 text-[11px] font-bold tracking-[0.2em] text-[#EB603D]">
                  {quote.reference}
                </footer>
              </div>
            </motion.blockquote>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT_EXPO }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#817A73]"
            >
              Second-year Computer Science Engineering student strengthening foundations in{' '}
              <span className="font-semibold text-[#211D1A]">
                Software Engineering, Data Structures &amp; Algorithms, and Artificial Intelligence
              </span>{' '}
              while building purposeful projects.
            </motion.p>

            {/* Magnetic CTA Buttons matching reference */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#F36C43] px-7 py-3.5 text-sm font-semibold text-white shadow-coral-glow transition-all duration-300 hover:bg-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] focus-visible:ring-offset-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#211D1A]/12 bg-white px-7 py-3.5 text-sm font-semibold text-[#211D1A] shadow-sm transition-all duration-300 hover:border-[#F36C43]/45 hover:text-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] focus-visible:ring-offset-2"
                >
                  <span>Get in Touch</span>
                </button>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#211D1A]/10 bg-white/80 px-4 py-2 text-xs font-semibold text-[#211D1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F36C43]/40 hover:text-[#EB603D]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#F36C43]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#211D1A]/10 bg-white/80 px-4 py-2 text-xs font-semibold text-[#211D1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F36C43]/40 hover:text-[#EB603D]"
              >
                <Github className="h-3.5 w-3.5 text-[#F36C43]" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                aria-label="Send email to Prasanna Venkatesan"
                className="inline-flex items-center gap-2 rounded-full border border-[#211D1A]/10 bg-white/80 px-4 py-2 text-xs font-semibold text-[#211D1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F36C43]/40 hover:text-[#EB603D]"
              >
                <Mail className="h-3.5 w-3.5 text-[#F36C43]" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT — EXISTING PHOTOGRAPH ON RIGHT SIDE */}
          <div className="relative lg:col-span-5 flex items-center justify-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-[400px] sm:max-w-[430px]"
            >
              {/* Soft peach backdrop card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#FBE8E1] border border-[#F36C43]/15"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white bg-[#F8F5EF] shadow-warm-float">
                <img
                  src={brand.heroPhotoPath}
                  alt={brand.heroPhotoAlt}
                  className={`${brand.heroPhotoAspect} w-full object-cover ${brand.heroPhotoPosition} transition-transform duration-700 ease-out hover:scale-[1.02]`}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
