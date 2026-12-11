import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { EASE_OUT_EXPO } from '../utils/motion';

/**
 * Warm ivory navigation bar inspired by the design reference:
 * Brand wordmark on left, rounded pill active state (#FBE8E1 / #EB603D),
 * and coral "Let's Talk" CTA pill on right.
 */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profileData.navigation.map((item) => item.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-32% 0px -50% 0px',
          threshold: 0.01,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-warm-nav shadow-[0_8px_28px_rgba(33,29,26,0.05)]'
          : 'bg-[#FAF8F5]/65 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10"
      >
        {/* Clean text wordmark (no Krishna or religious logo) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#211D1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] rounded-md px-1"
        >
          Prasanna<span className="text-[#F36C43]">.</span>Venkatesan
        </a>

        {/* Desktop 7-section navigation + Let's Talk CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <ul className="flex items-center gap-1">
            {profileData.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative z-10 inline-block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] ${
                      isActive
                        ? 'text-[#EB603D]'
                        : 'text-[#817A73] hover:text-[#211D1A]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeWarmNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#FBE8E1]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="inline-flex items-center rounded-full bg-[#F36C43] px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(243,108,67,0.28)] transition-all duration-200 hover:bg-[#EB603D] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EB603D] focus-visible:ring-offset-2"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#211D1A]/10 bg-white p-2 text-[#211D1A] shadow-sm transition-colors hover:border-[#F36C43]/40 hover:text-[#EB603D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Responsive Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="lg:hidden overflow-hidden border-t border-[#211D1A]/8 bg-[#FAF8F5]/95 backdrop-blur-xl"
          >
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 px-5 py-4">
              {profileData.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#FBE8E1] text-[#EB603D]'
                          : 'text-[#211D1A]/80 hover:bg-[#F8F5EF] hover:text-[#EB603D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-[#F36C43]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
