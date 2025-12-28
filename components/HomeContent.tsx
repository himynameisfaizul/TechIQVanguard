
import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Industries from './Industries';
import Process from './Process';
import Stats from './Stats';

interface HomeContentProps {
  onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void;
}

const HomeContent: React.FC<HomeContentProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Stats />
      <Services onNavigate={onNavigate} />
      <Industries />
      <Process onNavigate={onNavigate} />
    </>
  );
};

export default HomeContent;
