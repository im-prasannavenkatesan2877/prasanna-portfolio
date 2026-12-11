import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import CursorSpotlight from './components/CursorSpotlight';
import Navbar from './components/Navbar';
import AmbientMusicPlayer from './components/AmbientMusicPlayer';
import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Resume from './sections/Resume';
import Contact from './sections/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen warm-ambient-bg font-sans text-[#211D1A]">
        {/* Subtle 3% opacity warm film-grain overlay */}
        <div
          aria-hidden="true"
          className="warm-film-grain pointer-events-none fixed inset-0 z-[5]"
        />

        <ScrollProgress />
        <CursorSpotlight />
        <Navbar />

        {/* Strictly the 7 requested sections in exact order */}
        <main className="relative z-10">
          <Home />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Resume />
          <Contact />
        </main>

        <AmbientMusicPlayer />
      </div>
    </MotionConfig>
  );
}
