
import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '150+', label: 'Strategic Audits Completed' },
  { value: '12k', label: 'Engineers Upskilled' },
  { value: '98%', label: 'Project Retention Rate' },
  { value: '14', label: 'Global Offices' },
];

const Stats: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <h3 className="text-5xl font-black text-slate-900 mb-2 brand-font tracking-tighter">{stat.value}</h3>
                <div className="h-1 w-10 bg-accent mb-4 mx-auto md:mx-0" />
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{stat.label}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
