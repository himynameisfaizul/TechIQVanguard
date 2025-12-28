
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'about' | 'services' | 'highlights' | 'contact';
  onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void;
}

const NavbarLogo = () => (
  <svg className="w-10 h-10 text-slate-900" viewBox="0 0 296.02 353.3" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M248.43,291.87c12.15,12.61,23.87,7.94,35.56,14.94,28.09,16.83,1.9,59.5-26.62,42.62-16.34-9.67-7.83-28.11-9.3-42.7-1.37-13.67-15.35-29.39-28.73-32.27-9.35-2.02-11.56.64-19.23-7.77-10.6-11.62-10.5-26.86,2.06-36.88,11.04-8.81,23.06-8.85,32.32,2.5,10.52,12.9,1.52,26.27,3.83,41.17.83,5.37,6.3,14.44,10.11,18.39Z"/>
      <path d="M130.74,59.55c9.09,9.01,7.28,17.63,25.08,20.42,14.16,2.23,17.61-4.68,28.12-5.16,26.47-1.22,24.92,37.54.9,34.19-14.48-2.02-12.87-12.92-20.74-20.3-7.3-6.85-19.65-9.21-29.29-7.26-5.16,1.05-11.56,7.8-17.28,8.71-17.23,2.74-27.96-13.79-15.96-26.96,6.87-7.54,21.27-11.48,29.18-3.64Z"/>
      <path d="M38.78,121.43c10.36-2.41,10.18,5.71,15.8,10.78,6.16,5.56,14.97,5.28,22.48,2.49,10.32-3.84,12.82-12.73,27.04-9.02,17.92,4.68,13.88,41.85-10.07,38.09-14.91-2.34-13.36-20.12-27.89-23.11-16.35-3.37-19,12.91-28.58,13.61-16.96,1.24-10.58-30.1,1.22-32.84Z"/>
      <path d="M74.8,193.45c18.65-3.84,17.73,12.41,27.25,20.29,6.67,5.53,18.08,7.67,26.46,6.41,3.93-.59,7.4-3.77,11-5,14.15-4.82,30.22,3.2,24.8,19.8-3.64,11.15-23.96,13.44-32.28,6.82-3.75-2.98-5.88-9.95-9.41-13.59-4.48-4.61-15.65-8.71-22.01-9.01-9.84-.47-17.45,7.31-27.23,2.25-12.1-6.27-10.68-25.48,1.43-27.97Z"/>
      <path d="M259.84,186.46c6.9,6.86-6.91,31.94-16.73,33.36-6.26.91-7.36-9.62-15.5-10.61-18.07-2.2-26.77,15.13-41.04,14.82-5.48-.12-11.61-4.41-13.02-9.77-5.23-19.95,20.57-37.08,34.06-21.05,6.71,7.97,5.15,13.28,19.03,12.07,13.25-1.16,18.78-20.19,28.92-20.09,1.16.01,3.49.49,4.29,1.29Z"/>
      <path d="M206.82,114.45c17.64-2.78,16.78,19.47,31.76,20.81,13.8,1.24,15.51-15.13,22.06-16.08,15.88-2.31,3.17,47.05-9.57,28.54-4.1-5.96-3.83-10.89-14.25-10.26-15.06.91-18.21,19.4-34.41,11.93-14.68-6.77-10.95-32.51,4.42-34.94Z"/>
      <path d="M54.77,108.52c-5.73-6.49-16.93-2.97-22.21,2.68-2.39,2.56-12.4,22.79-17.02,16.05-4.62-6.75,2.85-30.96,10.84-34.31,5.62-2.35,6.12,6.56,10.95,8.52,18.71,7.59,27.28-24.66,45.8-15.8,15.26,7.31,4.03,38.89-18.32,34.32-7.23-1.48-6.78-7.79-10.03-11.47Z"/>
      <path d="M156.81,39.46c7.31-1.24,17.01.79,22.26,6.27,8.12,8.48,5.92,12.77,20.47,17.53,11.32,3.7,12.7.34,22.02-.11,22.44-1.06,20.83,30.52-1.22,23.3-7.45-2.44-10.3-14.99-20.06-19.94-17.11-8.67-21.24-.03-34.88.32-21.75.56-28.44-24-8.6-27.37Z"/>
      <path d="M179.73,267.87c-7.37,7-24.91,9.78-32.17,1.37-6.18-7.15-4.02-8.68-14.71-12.29-14.24-4.81-17.49-1.62-30.26-1.74-20.33-.18-27.4-24.29-4.11-23.89,16.66.29,18.4,17.69,33.91,23.08,19.49,6.77,28.61-7.6,44.53-2.53,7.65,2.43,8.14,10.92,2.81,15.99Z"/>
      <circle cx="167.08" cy="161.92" r="20.22"/>
      <path d="M271.79,174.91c-5.77,4.9-5.87-4.41-9.4-5.5-14.14-4.33-21.34,19.99-32.82,20.87-18.26,1.39-14.73-33.17,3.46-36.64,13.43-2.56,10.63,15.93,25.08,12.1,9.55-2.53,10-19.94,17.48-25.52,1.32-.29,1.83.72,2.27,1.71,2.58,5.86-.94,28.63-6.07,32.98Z"/>
      <circle cx="140.71" cy="116.95" r="20.04"/>
      <circle cx="123.06" cy="188.36" r="19.03"/>
      <path d="M217.71,40.62c14.53,10.43-6.4,20.17-20.57,10.03-6.49-4.64-6.79-11.46-15.01-15.99-20.13-11.1-29.31.74-46.28-3.72-15.71-4.12-7.38-16.39,5.73-17.71,6.18-.62,13.24-.16,18.42,3.56,3.32,2.39,4.86,6.38,8.05,8.95,14.35,11.59,37.9,6.45,49.65,14.89Z"/>
      <path d="M15.17,187.12c-2.5-6.99-2.54-13.6-.4-20.72,5.07-16.87,9.97-.22,15.57,2.06,13.63,5.53,18.16-13.96,31.16-12.2,14.13,1.91,16.08,27.98,1.42,32.28-18.05,5.29-13.99-20.25-32.12-16.1-8.22,1.88-6.33,16.75-15.62,14.69Z"/>
      <path d="M50.78,236.42c7.3-2.19,15.99,2.53,20.81,7.78,7.88,8.59,9.29,12.11,21.53,16.47,9.78,3.49,11.68,1.23,20.41,1.53,4.36.15,17.07,2.74,19.02,7.03,6.06,13.27-24.22,11.33-31.47,3.48-4.15-4.49-2.8-6.55-9.34-10.66-12.09-7.6-20.01-7.65-32.47-11.53-5.28-1.65-17.74-11.32-8.5-14.09Z"/>
      <path d="M101.86,25.45c11.08-1.18,17,6.73,10.22,16.26-9.71,13.64-39.59,17.76-31.73-1.73,2.75-6.83,14.4-13.77,21.51-14.53Z"/>
      <path d="M60.84,53.42c7.34-1.04,10.11,4.72,9.17,11.23-1.18,8.18-14.2,21.71-22.56,22.52s-8.09-3.86-7.38-10.46c.92-8.58,11.98-22.05,20.77-23.29Z"/>
      <path d="M242.81,91.42c14.87-1.54,15.46,30.47-2.23,28.84-14.67-1.35-10.87-27.48,2.23-28.84Z"/>
      <path d="M56.07,35.22c6.31,9.06-23.3,35.81-26.98,32v-4.02s-1.99-.47-1.99-.47c2.1-5.07,24.66-30.59,28.97-27.51Z"/>
      <path d="M68.08,30.21c-.1-1.39-.02-2.72.45-4.05,2.29-6.53,27.13-21.2,34.56-14.42-6.52,11.32-21.94,18.92-35.01,18.47Z"/>
      <path d="M38.77,205.92c-8.95,10-16.26-1.14-14.45-11.96,3.34-19.99,26.41-1.4,14.45,11.96Z"/>
      <path d="M159.14,287.15c-3.71-5.47,19.05-11.44,22.54-11.83,4.05-.45,11.16-1.27,13.34,2.51,1.13,6.92-30.3,15.44-35.89,9.32Z"/>
      <path d="M193.58,29.22c-3.69-.58-20.31-7.21-16.41-12.91,8.19-3.75,27.18,2.28,32.36,8.95.61.79,2.33,3.95.05,3.95-4.67,0-11.76.67-16,0Z"/>
      <path d="M42.79,212.43c16.66-3.81,22.77,21.13,1.84,17.72-8.72-1.42-11.89-15.43-1.84-17.72Z"/>
      <path d="M153.07,5.2c-11.36,4.77-24.42,6.47-36.42,3.14l-.64-4.06-2.92-1.05c9.99-1.49,20.37-3.92,30.53-3.05,3.3.28,9.38.7,9.46,5.02Z"/>
      <path d="M266.78,203.33l3.84,1.91c.88,1.35.18,2.42-.29,3.69-1.75,4.71-15.71,28.27-20.73,27.29-3.63-.71.18-9.92,1.09-11.89,1.55-3.38,13.35-20.29,16.09-21Z"/>
      <path d="M21.07,77.22c2.97,3.45-8.51,32.32-12.43,35.06-1.2.84-2.08,1.16-3.56.93-1.87-1.91,6.5-23.73,8.29-27.2.54-1.05,5.87-10.92,7.7-8.79Z"/>
      <path d="M11.06,138.22c3.84,10.37,1.69,24.41-3.48,33.97-4.58-.02-3.21-27.22-.72-31.7,1.1-1.99,1.66-2.65,4.21-2.27Z"/>
      <path d="M125.58,283.22c5.77,2.34,19.43.19,20.5,8h-16.5c-1.3,0-11.76-2.64-13.73-3.27-2.34-.75-4.27-2.44-6.77-2.74-.29-.37,1.31-1.99,1.5-1.99h15Z"/>
      <path d="M84.86,265.43c.69,1.23.07,3.33.22,4.79-11.42-.74-21.05-6.71-28.98-14.5,1.35-2.06,1.57-.93,2.78-.83,4.47.4,24.01,7.04,25.98,10.54Z"/>
      <path d="M245.79,60.4c10.68-3.16,20.28,14.49,6.81,13.89-8.26-.37-13.26-11.98-6.81-13.89Z"/>
      <path d="M261.78,75.33c6.79-1.75,7.31,18.74-.02,19.73-7.78-1.84-6.29-18.1.02-19.73Z"/>
      <path d="M270.34,113.94c-3.63-3.68-2.17-18-1.24-23.21.25-1.43.78-2.65,2.47-2.51,4.03.91,3.99,19.09,3.56,22.54-.35,2.79-2.2,5.8-4.79,3.18Z"/>
      <path d="M202.08,15.21c-9.11-2.49-20.67-3.7-29.26-7.23-2.56-1.05-6.78-2.42-6.74-5.75,1.75-1.56,33.87,7.37,36,12.98Z"/>
      <path d="M254.07,58.21c-8.19-3.39-22.3-3.97-23-14.99,5.19-.94,8.44,1.3,12.53,3.97,1.52,1,12.01,9.55,10.47,11.02Z"/>
      <path d="M277.99,189.14l-2.91.08c-2.04-1.96,5.01-27.8,6.72-31.78.53-1.23.53-2.95,2.26-3.23.57,11.99-2.54,23.66-6.08,34.92Z"/>
      <path d="M231.66,30.64c3.29,2.67,7.92,6.64,10.95,9.55.84.81,4.48,3.99,3.46,5.03-5.83-4.2-19.83-8.13-23.5-13.99-.44-.7-1.14-1.7.03-2.03l5.48.03-6.99-5c4.05.13,7.53,3.94,10.57,6.41Z"/>
      <path d="M282.08,128.72l-2.99,1.5c.29-.98-1.01-2.1-1.01-2.5v-27.5c1.99.88,4,9.51,4,11.5v17Z"/>
      <path d="M94.08,281.21c-10.05-1.5-19.86-8.04-28-13.98,9.38,3.48,20.84,7.05,28,13.98Z"/>
      <path d="M2.07,159.21c-1.31-.48-1.75-5.32-1.87-6.62-.74-8.7.68-17.88,2.38-26.38,3.53-.11-1.32,29.75-.51,33.01Z"/>
      <path d="M28.91,220.41c.59.34,3.43,6.19,2.51,7.55-5.34,5.93-6.99-.66-7.26-6.1.55-1.74,3.38-2.23,4.75-1.45Z"/>
      <path d="M22.07,221.21c-1.74-1.09-3.5-5.92-3.77-7.75-.42-2.82-.03-4.62.8-7.24,3.71-2.67,5.25,12.75,2.98,14.99Z"/>
      <path d="M15.07,194.22c.54.49,2.68,13.42-.98,14-.98-3.96-5.06-13.02.98-14Z"/>
      <path d="M40.08,240.21c-1.33,1.09-11.08-5.1-10.99-7.98,6.29-1.01,8.64,3.07,10.99,7.98Z"/>
    </g>
  </svg>
);

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section for home view links
      if (currentView === 'home') {
        const sections = ['industries', 'approach'];
        let current = '';
        
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            // If the section is roughly in the top half of the viewport
            if (rect.top <= 200 && rect.bottom >= 200) {
              current = section;
              break;
            }
          }
        }
        setActiveSection(current);
      } else {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const navLinks = [
    { name: 'About', view: 'about' as const, href: '#about' },
    { name: 'Services', view: 'services' as const, href: '#services' },
    { name: 'Industries', view: 'home' as const, href: '#industries' },
    { name: 'Approach', view: 'home' as const, href: '#approach' },
    { name: 'Highlights', view: 'highlights' as const, href: '#highlights' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { name: string, view: 'home' | 'about' | 'services' | 'highlights' | 'contact', href: string }) => {
    e.preventDefault();
    if (currentView !== link.view) {
      onNavigate(link.view);
      // If navigating to a home section from other views
      if (link.view === 'home' && link.href.startsWith('#')) {
        setTimeout(() => {
          const target = document.querySelector(link.href);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(link.href.replace('#', ''));
        }, 100);
      }
    } else {
      const target = document.querySelector(link.href);
      if (target && link.href.startsWith('#') && link.view === 'home') {
        target.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(link.href.replace('#', ''));
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('');
      }
    }
    setIsMobileMenuOpen(false);
  };

  const isLinkActive = (link: typeof navLinks[0]) => {
    if (currentView !== link.view) return false;
    // For home view, differentiate between sub-sections
    if (link.view === 'home' && link.href.startsWith('#')) {
      return activeSection === link.href.replace('#', '');
    }
    return true;
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center space-x-3 border border-transparent cursor-pointer group" 
          onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveSection(''); }}
        >
          <NavbarLogo />
          <span className={`brand-font font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-accent transition-colors`}>
            TECHIQ<span className="text-accent font-light">VANGUARD</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`group relative text-xs font-bold uppercase tracking-widest transition-colors ${
                  active ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  active ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            );
          })}
          <button 
            onClick={() => onNavigate('contact')}
            className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            <span>Connect</span>
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-900 p-2">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`text-lg font-bold uppercase tracking-widest ${active ? 'text-accent' : 'text-slate-700'}`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <button 
                onClick={() => { onNavigate('contact'); setIsMobileMenuOpen(false); }}
                className="bg-slate-900 text-white w-full py-4 rounded-sm font-bold uppercase tracking-widest text-center"
              >
                Connect With Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;