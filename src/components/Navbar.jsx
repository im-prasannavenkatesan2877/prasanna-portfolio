import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';

/**
 * Rounded floating glass navigation bar with active-section pill indicator
 * and responsive mobile drawer.
 */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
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
          rootMargin: '-32% 0px -52% 0px',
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
    <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6 lg:px-10 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6 transition-all duration-300 ${
          scrolled
            ? 'glass-lavender-nav shadow-lavender-card'
            : 'bg-white/65 backdrop-blur-md border border-white/75 shadow-sm'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8656DB]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8656DB] via-[#A45BF0] to-[#4350EA] font-heading text-xs font-extrabold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            PV
          </span>
          <span className="hidden sm:inline font-heading text-xs font-bold tracking-tight text-[#11111D]">
            Prasanna
          </span>
        </a>

        {/* Desktop Rounded Nav Pills */}
        <ul className="hidden lg:flex items-center gap-1">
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
                  className={`relative z-10 inline-block rounded-full px-3.5 py-2 font-body text-xs font-semibold tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8656DB] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#11111D]/80 hover:text-[#4350EA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#8656DB] via-[#A45BF0] to-[#4350EA] shadow-sm"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#8656DB]/25 bg-white/90 p-2 text-[#11111D] shadow-sm transition-colors hover:border-[#8656DB] hover:text-[#4350EA]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Responsive Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="pointer-events-auto lg:hidden mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl border border-white/90 bg-white/92 p-3 shadow-lavender-float backdrop-blur-xl"
          >
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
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
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 font-body text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#8656DB] to-[#4350EA] text-white shadow-sm'
                          : 'text-[#11111D]/85 hover:bg-[#F0ECFF] hover:text-[#4350EA]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-[#B9F326]" />}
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
