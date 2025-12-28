import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  ShieldCheck, 
  Cpu, 
  Languages, 
  UserPlus, 
  Megaphone, 
  Truck, 
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  Layers,
  Target,
  Users,
  Briefcase,
  Zap,
  Globe,
  Settings,
  Shield,
  Clock,
  CheckCircle2,
  BarChart,
  Monitor,
  Radio
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const ServiceCategoryCard: React.FC<{ icon: React.ReactNode, title: string, desc: string, targetId: string }> = ({ icon, title, desc, targetId }) => (
  <motion.div
    whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
    className="bg-white p-8 border border-slate-100 group cursor-pointer"
    onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })}
  >
    <div className="mb-6 text-slate-300 group-hover:text-accent transition-colors duration-500">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-accent transition-colors">
      {title}
    </h3>
    <p className="text-slate-500 text-sm leading-relaxed mb-6">
      {desc}
    </p>
    <div className="flex items-center text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors">
      <span>View Details</span>
      <ArrowRight size={12} className="ml-2 group-hover:translate-x-1 transition-transform" />
    </div>
  </motion.div>
);

const SubServiceBlock: React.FC<{ title: string, content: string, items: string[] }> = ({ title, content, items }) => (
  <div className="mb-16">
    <h4 className="text-2xl font-bold text-slate-900 mb-4">{title}</h4>
    <p className="text-slate-500 mb-8 max-w-2xl leading-relaxed">{content}</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="flex items-center space-x-3 text-sm font-medium text-slate-700"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>{item}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const ServicesPageContent: React.FC<{ onNavigate: (view: 'home' | 'about' | 'services') => void }> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative pt-48 pb-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>Full Portfolio</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
              Training & Consultancy Services
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-6">
              Industry-driven solutions designed to build capability, resilience, and sustainable growth.
            </p>
            <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
              TechIQ Vanguard delivers comprehensive professional training and strategic consultancy services tailored to organisational needs across multiple industries.
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 w-96 h-96 border border-slate-200 rounded-full opacity-50"
        />
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 cursor-pointer hidden md:flex flex-col items-center gap-2"
          onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll Down</span>
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* 2. Services Overview Grid */}
      <section id="categories" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            tag="The Portfolio" 
            title="Comprehensive Industrial Solutions" 
            description="Our services are designed to align people, processes, technology, and governance with real-world operational demands and global standards."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border border-slate-100">
            <ServiceCategoryCard 
              targetId="corporate"
              icon={<BookOpen size={40} />} 
              title="Corporate Training Services" 
              desc="Leadership, project management, and executive upskilling." 
            />
            <ServiceCategoryCard 
              targetId="sustainability"
              icon={<ShieldCheck size={40} />} 
              title="Sustainability & Governance" 
              desc="ESG frameworks, ethics, and long-term stability advisory." 
            />
            <ServiceCategoryCard 
              targetId="technology"
              icon={<Cpu size={40} />} 
              title="Technology & Industry Transformation" 
              desc="Digital construction, robotics, and IoT integration." 
            />
            <ServiceCategoryCard 
              targetId="professional"
              icon={<Languages size={40} />} 
              title="Professional & Language Services" 
              desc="Technical communication and language certification." 
            />
            <ServiceCategoryCard 
              targetId="human-capital"
              icon={<UserPlus size={40} />} 
              title="Human Capital & Organisational Services" 
              desc="HR consultancy, talent systems, and performance frameworks." 
            />
            <ServiceCategoryCard 
              targetId="communications"
              icon={<Megaphone size={40} />} 
              title="Strategic Communications" 
              desc="Brand management, reputation, and media strategy." 
            />
            <ServiceCategoryCard 
              targetId="supply-chain"
              icon={<Truck size={40} />} 
              title="Supply Chain & Logistics" 
              desc="Procurement, warehousing, and network optimization." 
            />
            <ServiceCategoryCard 
              targetId="safety"
              icon={<AlertTriangle size={40} />} 
              title="Safety, Risk & Crisis Management" 
              desc="HSE audits, emergency response, and crisis leadership." 
            />
          </div>
        </div>
      </section>

      {/* 3. Corporate Training Services */}
      <section id="corporate" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag="Vertical 01" title="Corporate Training Services" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8">
              <SubServiceBlock 
                title="A. Corporate Upskilling"
                content="Comprehensive workforce development programmes aimed at upgrading professional competencies, digital literacy, leadership skills, and cross-functional expertise."
                items={["Leadership development", "Digital skills", "Operational excellence", "Industry best practices"]}
              />
              <SubServiceBlock 
                title="B. Project Management"
                content="Professional project management training aligned with globally recognised methodologies."
                items={["Project lifecycle management", "Risk and stakeholder management", "Procurement planning", "Cost and schedule control", "PMI, PRINCE2, Agile frameworks"]}
              />
              <SubServiceBlock 
                title="C. Executive Development Programmes"
                content="Tailored leadership and strategic management programmes for senior executives and decision-makers."
                items={["Strategic leadership", "Corporate governance", "Financial and business strategy", "Change management"]}
              />
            </div>
            <div className="lg:col-span-4 sticky top-32 h-fit">
              <div className="p-8 bg-white border border-slate-100 shadow-xl">
                <Target className="text-accent mb-6" size={32} />
                <h5 className="font-bold text-slate-900 mb-4">Focused Outcomes</h5>
                <p className="text-sm text-slate-500 mb-6 italic leading-relaxed">
                  "Our training methodology bridges the gap between theoretical knowledge and mission-critical execution."
                </p>
                <div className="space-y-4">
                   <div className="flex items-center space-x-3 text-xs font-bold text-slate-400">
                     <CheckCircle2 size={16} className="text-accent" />
                     <span>GLOBAL CERTIFICATION</span>
                   </div>
                   <div className="flex items-center space-x-3 text-xs font-bold text-slate-400">
                     <CheckCircle2 size={16} className="text-accent" />
                     <span>TAILORED MODULES</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Closing CTA */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
              Let’s design a solution tailored <br />to your organisation’s needs.
            </h2>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPageContent;