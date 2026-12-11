import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';
import { CINEMATIC_EASE, cinematicMaskLine } from '../utils/motion';

/**
 * Smooth typing/deleting role rotator styled for Dark Navy + Champagne Gold.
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
    <div className="flex items-center gap-3 min-h-[2rem]" aria-live="polite">
      <span className="h-[1px] w-7 bg-[#D6B56D]" aria-hidden="true" />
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
 * Subtle geometric depth accents exclusive to the Hero background.
 */
function HeroFloatingGeometry() {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute top-28 left-[43%] h-24 w-24 rounded-2xl border border-[#D6B56D]/20 bg-[#14315B]/20 backdrop-blur-[2px]"
      />
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [12, 20, 12] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute bottom-28 left-[6%] h-12 w-12 rounded-lg border border-[#8FA8C8]/20 bg-[#10243D]/30"
      />
      <motion.div
        animate={{ y: [0, -8, 0], opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute bottom-36 left-[46%] h-3.5 w-3.5 rotate-45 border border-[#D6B56D]/55"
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
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 70]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 36]);

  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#040B16] via-[#071426] to-[#0E2444]"
    >
      {/* Subtle moving film grain */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="cinematic-grain pointer-events-none absolute inset-0 z-[2]"
        />
      )}

      {/* Multi-layer parallax architectural grid + royal blue / champagne ambient lighting */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#14315B]/35 blur-3xl" />
        <div className="absolute bottom-8 right-1/4 h-80 w-80 rounded-full bg-[#D6B56D]/[0.06] blur-3xl" />
      </motion.div>

      <HeroFloatingGeometry />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-24 pb-16 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-28 lg:pb-20">
        {/* LEFT COLUMN — STRICT IDENTITY PRESERVATION */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          {/* Top-left Krishna Logo — preserved uncropped and unstretched */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: CINEMATIC_EASE }}
          >
            <div className="inline-block w-24 sm:w-28 overflow-hidden rounded-lg border border-[#283B53]/85 bg-[#040B16] p-1 shadow-gold-subtle">
              <img
                src={brand.logoPath}
                alt={brand.logoAlt}
                className="block w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Main Introduction & Quote */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="overflow-hidden">
                <motion.p
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.24, ease: CINEMATIC_EASE }}
                  className="text-xs sm:text-sm font-medium uppercase tracking-[0.34em] text-[#D6B56D]"
                >
                  {brand.greeting}
                </motion.p>
              </div>

              {/* Line-by-line masked reveal for PRASANNA VENKATESAN */}
              <h1 className="font-display text-[clamp(2rem,4.4vw,3.85rem)] leading-[1.12] tracking-[0.14em] text-white">
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    {...(shouldReduceMotion ? {} : cinematicMaskLine(0.32))}
                  >
                    {brand.firstName}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-[#F5F0E6]"
                    {...(shouldReduceMotion ? {} : cinematicMaskLine(0.44))}
                  >
                    {brand.lastName}
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: CINEMATIC_EASE }}
            >
              <RoleTypewriter roles={typingRoles} />
            </motion.div>

            {/* Bhagavad Gita Quote directly beneath name/role */}
            <motion.blockquote
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.66, ease: CINEMATIC_EASE }}
              className="max-w-lg border-l-2 border-[#D6B56D]/75 pl-5 py-1"
            >
              <p className="font-script text-2xl sm:text-[1.75rem] leading-snug text-[#F5F0E6]">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer className="mt-2 font-sans text-[11px] font-medium tracking-[0.28em] text-[#D6B56D]">
                {quote.reference}
              </footer>
            </motion.blockquote>

            {/* Intro Summary */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.74, ease: CINEMATIC_EASE }}
              className="max-w-xl text-sm sm:text-base leading-relaxed text-[#C4D0DE]"
            >
              Second-year Computer Science Engineering student strengthening foundations in
              Software Engineering, Data Structures &amp; Algorithms, and Artificial Intelligence
              while building purposeful projects.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.82, ease: CINEMATIC_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#283B53] bg-[#13243A]/75 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F0E6] backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D] hover:text-[#D6B56D] hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <Linkedin className="h-4 w-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                <span>LINKEDIN</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#283B53] bg-[#13243A]/75 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F0E6] backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D] hover:text-[#D6B56D] hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <Github className="h-4 w-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                <span>GITHUB</span>
              </a>

              <a
                href={`mailto:${contact.email}`}
                aria-label="Send email to Prasanna Venkatesan"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#D6B56D]/45 bg-[#D6B56D]/10 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F5F0E6] backdrop-blur-md transition-all duration-300 hover:border-[#D6B56D] hover:bg-[#D6B56D]/20 hover:text-[#D6B56D] hover:shadow-gold-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <Mail className="h-4 w-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                <span>EMAIL</span>
              </a>
            </motion.div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={scrollToAbout}
              className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#8FA8C8] transition-colors hover:text-[#D6B56D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D] rounded-md px-1 py-1"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#D6B56D] transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN — HERO PHOTOGRAPH WITH KEN BURNS & CINEMATIC LIGHTING */}
        {/* Shared portrait file (/images/Prasanna.jpeg) configured in src/data/profile.js */}
        <div className="relative lg:col-span-6 flex items-center justify-center">
          <motion.div
            style={{ y: portraitParallaxY }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.3, ease: CINEMATIC_EASE }}
            className="relative w-full max-w-[420px] sm:max-w-[450px]"
          >
            {/* Subtle warm golden halo behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#D6B56D]/15 via-[#14315B]/30 to-transparent blur-2xl"
            />

            {/* Offset architectural champagne-gold frame accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 rounded-tr-2xl border-t border-r border-[#D6B56D]/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-2xl border-b border-l border-[#D6B56D]/60"
            />

            <div className="relative overflow-hidden rounded-2xl border border-[#283B53] bg-[#040B16] shadow-card-luxury">
              <img
                src={brand.heroPhotoPath}
                alt={brand.heroPhotoAlt}
                className={`${brand.heroPhotoAspect} w-full object-cover ${brand.heroPhotoPosition} ${
                  shouldReduceMotion ? '' : 'ken-burns-slow'
                }`}
              />

              {/* Subtle cinematic vignettes & golden rim blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-[#071426]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#D6B56D]/20 rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom scroll hairline on large screens */}
      <div className="pointer-events-none hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex-col items-center">
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-[1px] bg-gradient-to-b from-[#D6B56D] to-transparent"
        />
      </div>
    </section>
  );
}
