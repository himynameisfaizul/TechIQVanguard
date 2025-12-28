
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeContent from './components/HomeContent';
import AboutContent from './components/AboutContent';
import ServicesPageContent from './components/ServicesPageContent';
import HighlightsPageContent from './components/HighlightsPageContent';
import ContactPageContent from './components/ContactPageContent';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'about' | 'services' | 'highlights' | 'contact'>('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // When switching views, scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  return (
    <div className="relative antialiased selection:bg-accent selection:text-slate-900">
      {/* Global Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[60] origin-left" 
        style={{ scaleX }}
      />

      <Navbar currentView={view} onNavigate={setView} />
      
      <main>
        {view === 'home' && <HomeContent onNavigate={setView} />}
        {view === 'about' && <AboutContent onNavigate={setView} />}
        {view === 'services' && <ServicesPageContent onNavigate={setView} />}
        {view === 'highlights' && <HighlightsPageContent onNavigate={setView} />}
        {view === 'contact' && <ContactPageContent />}
      </main>

      <Footer onNavigate={setView} />
    </div>
  );
};

export default App;
