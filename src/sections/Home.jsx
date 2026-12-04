import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Cpu,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { profileData } from '../data/profile';

/**
 * Smooth typing/deleting role rotator styled for Lavender 3D Futurism.
 */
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
    <div
      className="inline-flex items-center gap-2.5 rounded-full border border-[#8656DB]/20 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-md"
      aria-live="polite"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-[#B9F326] ring-4 ring-[#B9F326]/25" aria-hidden="true" />
      <p className="font-body text-sm sm:text-base font-semibold text-[#11111D]">
        <span>{displayed}</span>
        {!shouldReduceMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-4 w-[2px] align-middle bg-[#4350EA] animate-pulse"
          />
        )}
      </p>
    </div>
  );
}

/**
 * Subtle 3D floating geometric elements and soft glass shapes for the Hero.
 */
function HeroFloatingElements() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [8, 16, 8] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-28 left-[44%] h-20 w-20 rounded-3xl border border-white/80 bg-gradient-to-br from-[#A45BF0]/25 to-[#4350EA]/15 backdrop-blur-md shadow-lavender-card"
      />
      <motion.div
        animate={{ y: [0, 12, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute bottom-24 left-[7%] h-12 w-12 rounded-2xl border border-[#8656DB]/25 bg-white/60 backdrop-blur-sm shadow-sm rotate-12"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-36 right-14 h-4 w-4 rounded-full bg-[#B9F326] shadow-[0_0_16px_rgba(185,243,38,0.75)]"
      />
    </div>
  );
}

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const { brand, typingRoles, quote, contact } = profileData;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const panelParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 48]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#EAE5FA] via-[#F0ECFF] to-[#EAE5FA] pt-24 pb-16 lg:pt-28 lg:pb-20 flex items-center"
    >
      {/* Square grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-lavender-grid opacity-90"
      />

      {/* Soft ambient purple/blue orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#A45BF0]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#4350EA]/12 blur-3xl"
      />

      <HeroFloatingElements />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN — STRICT ORDER: 1. NAME -> 2. QUOTE -> 3. INTRODUCTION & ACTIONS */}
          <div className="lg:col-span-6 space-y-7">
            {/* 1. PRASANNA VENKATESAN (Visually dominant, first element) */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-heading font-extrabold uppercase text-[clamp(2.3rem,5vw,4.35rem)] leading-[1.03] tracking-[-0.025em] text-[#11111D]">
                <span className="block">{brand.firstName}</span>
                <span className="block bg-gradient-to-r from-[#11111D] via-[#4350EA] to-[#8656DB] bg-clip-text text-transparent">
                  {brand.lastName}
                </span>
              </h1>
            </motion.div>

            {/* 2. OPENING QUOTE DIRECTLY UNDERNEATH NAME (Original wording preserved, typography redesigned) */}
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl rounded-2xl border border-white/90 bg-white/75 p-5 shadow-lavender-card backdrop-blur-md"
            >
              <div className="border-l-[3px] border-[#8656DB] pl-4">
                <p className="font-body text-lg sm:text-xl font-semibold italic leading-snug text-[#11111D]">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer className="mt-2 font-heading text-[11px] font-bold tracking-[0.18em] text-[#4350EA]">
                  {quote.reference}
                </footer>
              </div>
            </motion.blockquote>

            {/* 3. INTRODUCTION & REMAINING HERO CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <RoleTypewriter roles={typingRoles} />

              <p className="max-w-xl font-body text-base sm:text-lg leading-relaxed text-[#77798A]">
                Second-year Computer Science Engineering student strengthening foundations in
                Software Engineering, Data Structures &amp; Algorithms, and Artificial Intelligence
                while building purposeful projects.
              </p>

              {/* Rounded Gradient CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA] px-7 py-3.5 font-body text-sm font-semibold text-white shadow-violet-glow transition-all duration-300 hover:scale-[1.03] hover:shadow-lavender-float"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#8656DB]/25 bg-white/85 px-7 py-3.5 font-body text-sm font-semibold text-[#11111D] shadow-sm transition-all duration-300 hover:border-[#4350EA] hover:bg-white hover:text-[#4350EA] hover:scale-[1.02]"
                >
                  <span>Let&apos;s Connect</span>
                </button>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2 font-body text-xs font-semibold text-[#11111D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4350EA]/40 hover:text-[#4350EA]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#4350EA]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2 font-body text-xs font-semibold text-[#11111D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8656DB]/40 hover:text-[#8656DB]"
                >
                  <Github className="h-3.5 w-3.5 text-[#8656DB]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Send email to Prasanna Venkatesan"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2 font-body text-xs font-semibold text-[#11111D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8656DB]/40 hover:text-[#4350EA]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#4350EA]" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN — PORTRAIT OVER DIAGONAL PURPLE GEOMETRIC PANEL + FLOATING CARDS */}
          <div className="relative lg:col-span-6 flex items-center justify-center py-6 lg:py-0">
            <div className="relative w-full max-w-[490px]">
              {/* Large Diagonal Purple Geometric Panel behind Portrait */}
              <motion.div
                aria-hidden="true"
                style={{ y: panelParallaxY }}
                initial={{ opacity: 0, scale: 0.92, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -inset-4 sm:-inset-6 rounded-[2.75rem] bg-gradient-to-br from-[#8656DB] via-[#A45BF0] to-[#4350EA] shadow-lavender-float"
              />

              {/* Secondary offset translucent geometric layer */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 sm:-inset-3 rotate-3 rounded-[2.5rem] border border-white/55 bg-white/20 backdrop-blur-sm"
              />

              {/* Portrait Container */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2.25rem] border-4 border-white/90 bg-[#11111D] shadow-lavender-float"
              >
                <img
                  src={brand.heroPhotoPath}
                  alt={brand.heroPhotoAlt}
                  className="aspect-[4/4.7] w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#11111D]/55 via-[#11111D]/15 to-transparent"
                />
              </motion.div>

              {/* Floating Info Card 1 — Education */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: shouldReduceMotion ? 0 : [0, -6, 0],
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.38 },
                  x: { duration: 0.6, delay: 0.38 },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="hidden sm:flex items-center gap-3 absolute -left-8 top-10 rounded-2xl border border-white/95 bg-white/90 px-4 py-3 shadow-lavender-float backdrop-blur-xl"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#4350EA]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#77798A]">
                    Degree
                  </p>
                  <p className="font-body text-xs font-bold text-[#11111D]">
                    B.E. CSE · 2nd Year
                  </p>
                </div>
              </motion.div>

              {/* Floating Info Card 2 — Focus */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: shouldReduceMotion ? 0 : [0, 6, 0],
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.48 },
                  x: { duration: 0.6, delay: 0.48 },
                  y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="hidden sm:flex items-center gap-3 absolute -right-6 bottom-10 rounded-2xl border border-white/95 bg-white/90 px-4 py-3 shadow-lavender-float backdrop-blur-xl"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8656DB] to-[#4350EA] text-white">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#B9F326]" />
                    <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-[#77798A]">
                      Focus
                    </p>
                  </div>
                  <p className="font-body text-xs font-bold text-[#11111D]">
                    SWE &amp; AI/ML
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center lg:justify-start">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#8656DB]/20 bg-white/75 px-4 py-2 font-body text-xs font-semibold text-[#77798A] shadow-sm transition-colors hover:border-[#4350EA]/40 hover:text-[#4350EA]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#8656DB] transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
