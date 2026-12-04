import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';

/**
 * Glassmorphic top navigation bar with active section tracking,
 * animated champagne-gold underline, and responsive mobile drawer.
 */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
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
          rootMargin: '-35% 0px -50% 0px',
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
          ? 'glass-nav border-b border-[#283B53]/80 shadow-[0_12px_32px_rgba(3,9,19,0.45)]'
          : 'bg-gradient-to-b from-[#071426]/85 via-[#071426]/40 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B56D]"
        >
          <span className="inline-block h-2 w-2 rotate-45 border border-[#D6B56D] bg-[#D6B56D]/25 transition-transform duration-300 group-hover:rotate-90" />
          <span className="font-display text-xs tracking-[0.26em] text-[#F5F0E6] transition-colors group-hover:text-[#D6B56D]">
            PV.
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-7 lg:gap-9">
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
                  className={`relative py-2 text-xs font-medium tracking-[0.2em] transition-colors duration-200 focus:outline-none focus-visible:text-[#D6B56D] ${
                    isActive
                      ? 'text-[#D6B56D]'
                      : 'text-[#F5F0E6]/85 hover:text-[#D6B56D]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#D6B56D]/40 via-[#D6B56D] to-[#D6B56D]/40 shadow-[0_0_10px_rgba(214,181,109,0.45)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#283B53] bg-[#13243A]/80 p-2 text-[#F5F0E6] transition-colors hover:border-[#D6B56D]/60 hover:text-[#D6B56D]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Responsive Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-[#283B53] bg-[#071426]/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col px-6 py-4 space-y-1">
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
                      className={`flex items-center justify-between rounded-lg px-4 py-3 text-xs font-medium tracking-[0.22em] transition-colors ${
                        isActive
                          ? 'bg-[#13243A] text-[#D6B56D] border border-[#D6B56D]/35'
                          : 'text-[#C4D0DE] hover:bg-[#10243D]/70 hover:text-[#F5F0E6]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#D6B56D]" />}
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
