import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import CursorSpotlight from './components/CursorSpotlight';
import Navbar from './components/Navbar';
import MimiAssistant from './components/MimiAssistant';
import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen luxury-ambient-bg text-[#F5F0E6]">
        <Preloader isVisible={loading} onComplete={() => setLoading(false)} />
        <ScrollProgress />
        <CursorSpotlight />
        <Navbar />

        <main>
          <Home />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <MimiAssistant />
      </div>
    </MotionConfig>
  );
}
