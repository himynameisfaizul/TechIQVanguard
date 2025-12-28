
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

interface ProcessProps {
  onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void;
}

const steps = [
  {
    num: "01",
    title: "Discovery & Audit",
    text: "We begin with an exhaustive technical audit and culture assessment to understand the existing operational baseline."
  },
  {
    num: "02",
    title: "Strategic Blueprinting",
    text: "Development of a custom roadmap that aligns industrial goals with technological capabilities and regulatory standards."
  },
  {
    num: "03",
    title: "Agile Implementation",
    text: "Phased integration of solutions, ensuring minimal disruption to critical workflows through specialized management."
  },
  {
    num: "04",
    title: "Sustained Evolution",
    text: "Continuous monitoring and workforce training cycles to ensure the organization adapts to future shifts autonomously."
  }
];

const Process: React.FC<ProcessProps> = ({ onNavigate }) => {
  return (
    <section id="approach" className="py-32 bg-slate-900 text-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          tag="Methodology" 
          title="A systematic framework for organizational resilience." 
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative"
            >
              <div className="mb-8 flex items-end space-x-4">
                <span className="text-6xl font-black text-white/10 brand-font">{step.num}</span>
                <div className="h-[2px] w-12 bg-accent mb-4" />
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-32 pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-12"
        >
          <div>
            <h4 className="text-3xl font-bold mb-4">Ready to upgrade your infrastructure?</h4>
            <p className="text-slate-400">Join 40+ global enterprises leveraging the Vanguard methodology.</p>
          </div>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-12 py-5 bg-accent text-slate-900 font-extrabold rounded-sm hover:bg-cyan-400 transition-all active:scale-95 whitespace-nowrap shadow-xl shadow-accent/20"
          >
            Schedule a Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
