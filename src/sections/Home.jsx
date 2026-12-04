import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

/**
 * Smooth typing/deleting role rotator.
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
    <div className="flex items-center gap-2 min-h-[2rem]" aria-live="polite">
      <span className="h-[1px] w-6 bg-[#D6B56D]" aria-hidden="true" />
      <p className="text-base sm:text-lg font-medium tracking-wide text-[#C4D0DE]">
        <span>{displayed}</span>
        {!shouldReduceMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-5 w-[2px] align-middle bg-[#D6B56D] animate-pulse"
          />
        )}
      </p>
    </div>
  );
}

/**
 * Subtle 3D floating geometric elements exclusive to the Home hero.
 */
function HeroFloatingGeometry() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Orbiting faceted gold wireframe ring */}
      <motion.div
        animate={{
          y: [0, -14, 0],
          rotateZ: [0, 8, 0],
          rotateX: [18, 28, 18],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-28 left-[43%] h-24 w-24 rounded-2xl border border-[#D6B56D]/20 bg-[#13243A]/15 backdrop-blur-[2px]"
        style={{ transformStyle: 'preserve-3d' }}
      />

      {/* Subtle floating glass prism lower-left */}
      <motion.div
        animate={{
          y: [0, 12, 0],
          rotate: [12, 22, 12],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute bottom-28 left-[6%] h-14 w-14 rounded-lg border border-[#8FA8C8]/20 bg-[#10243D]/25"
      />

      {/* Minimal diagonal gold diamond accent */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          opacity: [0.25, 0.55, 0.25],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute bottom-36 left-[46%] h-3.5 w-3.5 rotate-45 border border-[#D6B56D]/50"
      />
    </div>
  );
}

export default function Home() {
  const { brand, typingRoles, quote, contact } = profileData;

  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#071426]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30"
      />

      <HeroFloatingGeometry />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* LEFT SIDE — INTRODUCTION */}
        <div className="lg:col-span-6 flex flex-col justify-between px-6 pt-24 pb-12 sm:px-10 lg:pl-16 lg:pr-10 lg:pt-24 lg:pb-14">
          {/* Top-left Krishna Logo — preserved uncropped and unstretched */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 lg:mb-6"
          >
            <div className="inline-block w-28 sm:w-32 overflow-hidden rounded-lg border border-[#283B53]/75 bg-[#000626] p-1 shadow-gold-subtle">
              <img
                src={brand.logoPath}
                alt={brand.logoAlt}
                className="block w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Main Introduction & Quote */}
          <div className="my-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.34em] text-[#D6B56D]">
                {brand.greeting}
              </p>

              <h1 className="font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.12] tracking-[0.14em] text-[#F5F0E6]">
                <span className="block">{brand.firstName}</span>
                <span className="block text-[#F5F0E6]/95">{brand.lastName}</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              <RoleTypewriter roles={typingRoles} />
            </motion.div>

            {/* Bhagavad Gita Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="max-w-lg border-l-2 border-[#D6B56D]/70 pl-5 py-1"
            >
              <p className="font-script text-2xl sm:text-[1.75rem] leading-snug text-[#F5F0E6]">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer className="mt-2 font-sans text-[11px] font-medium tracking-[0.28em] text-[#D6B56D]">
                {quote.reference}
              </footer>
            </motion.blockquote>

            {/* Social Links (No Resume button) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#283B53] bg-[#13243A]/75 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F0E6] backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D] hover:text-[#D6B56D] hover:shadow-gold-subtle"
              >
                <Linkedin className="h-4 w-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                <span>LINKEDIN</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#283B53] bg-[#13243A]/75 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F0E6] backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D] hover:text-[#D6B56D] hover:shadow-gold-subtle"
              >
                <Github className="h-4 w-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                <span>GITHUB</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                aria-label="Send email to Prasanna Venkatesan"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#D6B56D]/45 bg-[#D6B56D]/10 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F0E6] backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D] hover:bg-[#D6B56D]/20 hover:text-[#D6B56D] hover:shadow-gold-subtle"
              >
                <Mail className="h-4 w-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                <span>EMAIL</span>
              </a>
            </motion.div>
          </div>

          {/* Left bottom spacing / mobile scroll hint */}
          <div className="pt-8 lg:pt-4">
            <button
              type="button"
              onClick={scrollToAbout}
              className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#8FA8C8] transition-colors hover:text-[#D6B56D]"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#D6B56D] transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </div>
        </div>

        {/* RIGHT SIDE — FULL-HEIGHT PORTRAIT */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 min-h-[58vh] sm:min-h-[68vh] lg:min-h-screen overflow-hidden"
        >
          <img
            src={brand.heroPhotoPath}
            alt={brand.heroPhotoAlt}
            className="h-full w-full object-cover object-top"
          />

          {/* Subtle navy gradient blend near the left edge for seamless split transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#071426] via-[#071426]/65 to-transparent"
          />

          {/* Top & bottom subtle vignettes for navbar legibility and smooth section flow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071426]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#071426] via-[#071426]/45 to-transparent"
          />
        </motion.div>
      </div>

      {/* Centered subtle scroll indicator at the bottom on larger screens */}
      <div className="pointer-events-none hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-[1px] bg-gradient-to-b from-[#D6B56D] to-transparent"
        />
      </div>
    </section>
  );
}
