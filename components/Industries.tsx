
import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Factory, Plane, Anchor, Droplets, HardHat } from 'lucide-react';
import SectionHeader from './SectionHeader';

const industries = [
  { name: 'Government & Defense', icon: <Landmark size={40} /> },
  { name: 'Advanced Manufacturing', icon: <Factory size={40} /> },
  { name: 'Aerospace & Aviation', icon: <Plane size={40} /> },
  { name: 'Maritime & Logistics', icon: <Anchor size={40} /> },
  { name: 'Energy & Utilities', icon: <Droplets size={40} /> },
  { name: 'Infrastructure & Construction', icon: <HardHat size={40} /> }
];

const Industries: React.FC = () => {
  return (
    <section id="industries" className="py-32 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          tag="Sectors" 
          title="Sector-specific intelligence for high-stakes industries."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 flex flex-col items-center text-center group transition-all duration-300 shadow-sm border border-slate-100"
            >
              <div className="text-slate-300 group-hover:text-accent transition-colors duration-300 mb-6">
                {industry.icon}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-600 leading-tight">
                {industry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
