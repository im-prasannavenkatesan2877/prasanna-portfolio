import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import CursorSpotlight from './components/CursorSpotlight';
import Navbar from './components/Navbar';
import MimiAssistant from './components/MimiAssistant';
import AmbientMusicPlayer from './components/AmbientMusicPlayer';
import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Resume from './sections/Resume';
import Contact from './sections/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen lavender-ambient-bg font-body text-[#11111D]">
        <Preloader isVisible={loading} onComplete={() => setLoading(false)} />
        <ScrollProgress />
        <CursorSpotlight />
        <Navbar />

        <main>
          <Home />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Resume />
          <Contact />
        </main>

        <AmbientMusicPlayer />
        <MimiAssistant />
      </div>
    </MotionConfig>
  );
}
