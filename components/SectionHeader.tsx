import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  tag: string;
  title: string;
  description?: string;
  dark?: boolean;
}

const SectionHeader: React.FC<Props> = ({ tag, title, description, dark = false }) => {
  return (
    <div className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className={`w-12 h-[1px] ${dark ? 'bg-white/30' : 'bg-slate-300'}`} />
          <span className={`text-[11px] font-bold uppercase tracking-[0.3em] ${dark ? 'text-accent' : 'text-slate-500'}`}>{tag}</span>
        </div>
        <h2 className={`text-4xl md:text-5xl font-extrabold mb-8 max-w-3xl leading-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h2>
        {description && (
          <p className={`text-lg max-w-2xl leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            {description}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default SectionHeader;