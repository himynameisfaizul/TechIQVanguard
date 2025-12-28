
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50">
      {/* Background Parallax Layer */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
      >
        <div className="absolute top-20 right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-blue-200 to-transparent blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-100 to-transparent blur-3xl" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center space-x-2 bg-white/80 border border-slate-200 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest text-slate-500 uppercase mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Pioneering Industrial Intelligence</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 leading-[1.1] mb-8">
                Empowering the <br />
                <span className="text-accent">Digital Vanguard</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 leading-relaxed max-w-2xl mb-12">
                TechIQ Vanguard delivers high-precision consultancy and industrial-grade training programs designed for the leaders of tomorrow's infrastructure.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('services')}
                  className="px-10 py-5 bg-slate-900 text-white font-bold rounded-sm shadow-2xl shadow-slate-300 flex items-center space-x-3 group"
                >
                  <span>Explore Services</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
             <motion.div
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1, delay: 0.2 }}
               className="relative"
             >
                <div className="aspect-[3/4] rounded-sm bg-slate-200 overflow-hidden shadow-2xl border-[12px] border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
                    alt="Corporate Building" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-xl max-w-xs border border-slate-100">
                  <p className="text-sm font-bold text-slate-900 mb-2 italic">"Precision in strategy, excellence in execution."</p>
                  <p className="text-xs text-slate-400">— TechIQ Standards Committee</p>
                </div>
             </motion.div>
          </div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 cursor-pointer hidden md:flex flex-col items-center gap-2"
        onClick={() => document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Discover</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
};

export default Hero;
