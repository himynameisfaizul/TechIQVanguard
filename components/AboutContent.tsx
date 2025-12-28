
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Eye, Target, Shield, Zap, UserCheck, Leaf, 
  BarChart, Layers, BookOpen, Microscope, Radio, Monitor, MapPin,
  CheckCircle, Building, Laptop, FlaskConical, Truck, Handshake,
  ChevronRight, ArrowRight, Landmark, GraduationCap, Factory, Globe
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const AboutContent: React.FC<{ onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void }> = ({ onNavigate }) => {
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"]
  });

  // Create the parallax movement value
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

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
              <span>Our Identity</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
              About TechIQ Vanguard
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-6">
              Empowering organisations and professionals through future-ready training and strategic consultancy.
            </p>
            <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
              TechIQ Vanguard is a forward-thinking training and consultancy services company dedicated to professional capacity building, digital transformation, and risk-driven industry solutions across diverse sectors.
            </p>
          </motion.div>
        </div>
        {/* Animated Background Element */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 w-96 h-96 border border-slate-200 rounded-full opacity-50"
        />
      </section>

      {/* 2. Company Overview */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeader 
                tag="The Company" 
                title="Industry-driven excellence and strategic resilience." 
              />
              <p className="text-slate-600 leading-relaxed text-lg">
                TechIQ Vanguard specialises in delivering industry-driven training programmes and strategic consultancy services across corporate, industrial, construction, logistics, technology, and governance sectors. With a strong focus on quality, innovation, and global standards, the company partners with organisations to build competent workforces, strengthen operational resilience, and achieve sustainable growth.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-video bg-slate-100 rounded-sm overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Modern Office" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent/10 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission with Parallax Background */}
      <section 
        ref={parallaxRef}
        className="relative py-48 bg-slate-900 overflow-hidden"
      >
        {/* Parallax Image Layer */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0 scale-110"
        >
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
            alt="Vision and Mission Background" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
        </motion.div>
        
        {/* Tint / Overlay Layer */}
        <div className="absolute inset-0 bg-slate-900/60 z-10" />

        <div className="max-w-7xl mx-auto px-6 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/95 backdrop-blur-md p-12 border border-white/10 shadow-2xl relative overflow-hidden group"
            >
              <div className="mb-8 p-4 bg-slate-50 rounded-lg inline-block group-hover:bg-accent/10 transition-colors">
                <Eye className="text-slate-400 group-hover:text-accent transition-colors" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Our Vision</h3>
              <p className="text-slate-500 leading-relaxed text-lg">
                To become a leading regional centre of excellence in professional training, consultancy, and industry transformation.
              </p>
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 -mr-16 -mt-16 rounded-full group-hover:scale-110 transition-transform opacity-50" />
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900/90 backdrop-blur-md p-12 border border-white/5 shadow-2xl relative overflow-hidden group"
            >
              <div className="mb-8 p-4 bg-white/5 rounded-lg inline-block group-hover:bg-accent/20 transition-colors">
                <Target className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                To deliver innovative, practical, and results-driven training and consultancy solutions that enhance organisational performance, leadership capability, and operational resilience.
              </p>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 -mr-16 -mb-16 rounded-full group-hover:scale-110 transition-transform" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag="Foundations" title="Our Core Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { title: "Integrity & Professionalism", icon: <Shield size={24} />, text: "Upholding the highest ethical standards." },
              { title: "Innovation & Continuous Improvement", icon: <Zap size={24} />, text: "Staying ahead of industry shifts." },
              { title: "Client-Centric Excellence", icon: <UserCheck size={24} />, text: "Your objectives drive our solutions." },
              { title: "Sustainability & Social Responsibility", icon: <Leaf size={24} />, text: "Committed to long-term impact." },
              { title: "Accountability & Results Orientation", icon: <BarChart size={24} />, text: "Tangible outcomes, every time." },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                className="p-8 border border-slate-100 bg-slate-50/50 hover:bg-white transition-all duration-300"
              >
                <div className="text-accent mb-6">{value.icon}</div>
                <h4 className="text-sm font-bold text-slate-900 mb-4 leading-tight">{value.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Client & Strategic Partners */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            tag="Network" 
            title="Client & Strategic Partners" 
            description="TechIQ Vanguard collaborates with a diverse range of organisations to drive innovation and professional excellence across the industrial landscape."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { icon: <Building />, label: "Corporate organisations" },
              { icon: <Landmark />, label: "Government agencies" },
              { icon: <GraduationCap />, label: "Educational institutions" },
              { icon: <Factory />, label: "Industrial operators" },
              { icon: <Globe />, label: "International partner institutions" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center p-8 bg-white border border-slate-100 text-center transition-all duration-300 shadow-sm"
              >
                <div className="text-accent mb-6 p-4 bg-accent/5 rounded-full">{item.icon}</div>
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-600 leading-tight">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Quality Assurance */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-900 p-16 rounded-sm relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <SectionHeader tag="Quality" title="Uncompromising Standards" dark />
                <div className="space-y-6">
                  {[
                    "Certified professional trainers and industry experts",
                    "Internationally benchmarked course frameworks",
                    "Continuous curriculum updates",
                    "Structured assessment and certification models",
                    "Client feedback and continuous improvement systems"
                  ].map((text, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center space-x-4"
                    >
                      <CheckCircle className="text-accent shrink-0" size={20} />
                      <span className="text-slate-300 text-sm font-medium">{text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-48 h-48 border-4 border-accent/20 rounded-full flex items-center justify-center relative">
                  <div className="absolute inset-2 border-2 border-accent/40 rounded-full animate-ping" />
                  <span className="text-accent font-black text-2xl brand-font">ISO-READY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Facilities & Capabilities */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag="Infrastructure" title="Facilities & Capabilities" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { label: "Training Centres", icon: <Building /> },
              { label: "Digital Platforms", icon: <Laptop /> },
              { label: "Simulation Labs", icon: <FlaskConical /> },
              { label: "Mobile Units", icon: <Truck /> },
              { label: "Strategic Partners", icon: <Handshake /> },
            ].map((facility, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="flex flex-col items-center p-8 bg-white border border-slate-100 text-center transition-all duration-300"
              >
                <div className="text-slate-300 mb-6 group-hover:text-accent transition-colors">{facility.icon}</div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{facility.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Leadership & Governance */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag="Leadership" title="Organizational Governance" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Managing Director", role: "Corporate Strategy", bio: "20+ years of industrial leadership across multi-sector digital transformation projects." },
              { name: "Director of Training", role: "Development", bio: "Specialist in pedagogy and technical capacity building for mission-critical workforces." },
              { name: "Principal Consultant", role: "Safety & Crisis", bio: "Expert in risk mitigation, crisis simulation, and international safety compliance." },
            ].map((leader, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 border-l-2 border-slate-100 hover:border-accent bg-slate-50/30 transition-all group"
              >
                <h4 className="text-lg font-extrabold text-slate-900 mb-2">{leader.name}</h4>
                <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-6">{leader.role}</p>
                <p className="text-sm text-slate-500 leading-relaxed mb-6 italic opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {leader.bio}
                </p>
                <button className="text-[10px] font-bold uppercase tracking-tighter text-slate-400 flex items-center space-x-2">
                  <span>View Credentials</span>
                  <ChevronRight size={12} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="py-32 bg-slate-900 text-white border-t border-accent/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold mb-12 max-w-4xl mx-auto leading-tight">
              Partner with TechIQ Vanguard to build future-ready capabilities and resilient organisations.
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 229, 255, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('services')}
                className="px-10 py-5 bg-accent text-slate-900 font-extrabold rounded-sm flex items-center space-x-3 group"
              >
                <span>Explore Our Services</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutContent;
