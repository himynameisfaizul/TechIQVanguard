import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  Building2, 
  ShieldCheck, 
  Send
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const ContactPageContent: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', organisation: '', email: '', phone: '', service: '', message: '' });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative pt-48 pb-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>Direct Engagement</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-6">
              Let’s discuss how we can support your organisation’s training and consultancy needs.
            </p>
            <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
              Our team is ready to work with you to design practical, results-driven solutions tailored to your organisation.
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
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll Down</span>
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* 2. Contact Information & Form Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Left Column: Info */}
            <div className="lg:col-span-5">
              <SectionHeader 
                tag="Get In Touch" 
                title="Institutional Reach & Local Expertise" 
              />
              
              <div className="space-y-12 mt-12">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300 shadow-sm border border-slate-100">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">Email Address</h4>
                    <p className="text-lg font-bold text-slate-900 group-hover:underline cursor-pointer transition-all">info@techiqvanguard.com</p>
                    <p className="text-sm text-slate-500 mt-1">General enquiries and proposals</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300 shadow-sm border border-slate-100">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">Contact Number</h4>
                    <p className="text-lg font-bold text-slate-900 group-hover:underline cursor-pointer transition-all">+6012 345 6789</p>
                    <p className="text-sm text-slate-500 mt-1">Monday – Friday, 9am – 6pm GMT</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300 shadow-sm border border-slate-100">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">Our Office</h4>
                    <p className="text-lg font-bold text-slate-900">147, Tower A, Bangsar Trade Center, Kuala Lumpur</p>
                  </div>
                </motion.div>
              </div>

              <div className="mt-20 p-8 border-l-4 border-slate-900 bg-slate-50">
                 <h5 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                   <ShieldCheck size={18} className="text-accent" />
                   Data Privacy Assurance
                 </h5>
                 <p className="text-xs text-slate-500 leading-relaxed">
                   Your communication is handled with the highest level of confidentiality. Our systems are compliant with international data protection standards.
                 </p>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 md:p-12 border border-slate-100 shadow-2xl relative">
                <AnimatePresence mode="wait">
                  {formState !== 'success' ? (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                      onSubmit={handleSubmit} 
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                          <input 
                            required
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-sm focus:bg-white focus:border-accent outline-none transition-all text-sm" 
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Organisation</label>
                          <input 
                            required
                            type="text" 
                            name="organisation"
                            value={formData.organisation}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-sm focus:bg-white focus:border-accent outline-none transition-all text-sm" 
                            placeholder="Your Company"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                          <input 
                            required
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-sm focus:bg-white focus:border-accent outline-none transition-all text-sm" 
                            placeholder="john@organisation.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                          <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-sm focus:bg-white focus:border-accent outline-none transition-all text-sm" 
                            placeholder="+60123456789"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Service Interest</label>
                        <select 
                          required
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-sm focus:bg-white focus:border-accent outline-none transition-all text-sm appearance-none cursor-pointer"
                        >
                          <option value="" disabled>Select a service pillar</option>
                          <option value="training">Corporate Training</option>
                          <option value="executive">Executive Development</option>
                          <option value="safety">Safety & Crisis Management</option>
                          <option value="tech">Technology Transformation</option>
                          <option value="esg">ESG & Governance</option>
                          <option value="other">Other Enquiry</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message / Enquiry</label>
                        <textarea 
                          required
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={5}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-sm focus:bg-white focus:border-accent outline-none transition-all text-sm resize-none" 
                          placeholder="How can we help your organisation evolve?"
                        />
                      </div>

                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={formState === 'submitting'}
                        className={`w-full py-5 font-extrabold uppercase tracking-widest rounded-sm shadow-xl transition-all flex items-center justify-center space-x-3 ${
                          formState === 'submitting' ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {formState === 'submitting' ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>Send Enquiry</span>
                            <Send size={18} />
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-20 text-center"
                    >
                      <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent mx-auto mb-8">
                        <CheckCircle2 size={48} />
                      </div>
                      <h3 className="text-3xl font-extrabold text-slate-900 mb-4">Submission Successful</h3>
                      <p className="text-slate-500 max-w-sm mx-auto mb-10">
                        Thank you for reaching out. A TechIQ Vanguard consultant will review your enquiry and contact you within 24 business hours.
                      </p>
                      <button 
                        onClick={() => setFormState('idle')}
                        className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b-2 border-accent pb-1"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Closing Confidence Statement */}
      <section className="py-40 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-1 bg-accent mx-auto mb-12 shadow-[0_0_15px_rgba(0,229,255,0.5)]" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 max-w-4xl mx-auto leading-tight">
              Techiq Vanguard is committed to delivering professional, practical, and high-impact training and consultancy solutions.
            </h2>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPageContent;