import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ChevronDown, 
  X, 
  ChevronLeft, 
  Search,
  Users,
  Briefcase,
  ShieldAlert,
  Cpu,
  Building2,
  Maximize2,
  Image as ImageIcon
} from 'lucide-react';

interface HighlightItem {
  id: number;
  category: string;
  title: string;
  description: string;
  images: string[];
}

const CATEGORIES = [
  { id: 'all', label: 'All', icon: <Search size={14} /> },
  { id: 'corporate', label: 'Corporate', icon: <Users size={14} /> },
  { id: 'executive', label: 'Executive', icon: <Briefcase size={14} /> },
  { id: 'safety', label: 'Safety & Crisis', icon: <ShieldAlert size={14} /> },
  { id: 'technology', label: 'Technology', icon: <Cpu size={14} /> },
  { id: 'facilities', label: 'Facilities', icon: <Building2 size={14} /> },
];

const HIGHLIGHTS: HighlightItem[] = [
  // Corporate Training
  { 
    id: 1, 
    category: 'corporate', 
    title: 'Project Management Workshop', 
    description: 'Specialized agile delivery training for regional infrastructure lead teams focusing on adaptive planning and workflow efficiency.',
    images: [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1517048676732-d676936d9b24?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    id: 2, 
    category: 'corporate', 
    title: 'Workforce Upskilling Cycle', 
    description: 'On-site technical capacity building session for industrial operators to bridge the digital divide in manufacturing.',
    images: [
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  // Executive Development
  { 
    id: 3, 
    category: 'executive', 
    title: 'Strategic Leadership Summit', 
    description: 'High-level strategy session for C-suite executives on ESG frameworks and long-term organizational value creation.',
    images: [
      'https://images.unsplash.com/photo-1517245327045-9794f803fc11?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    id: 4, 
    category: 'executive', 
    title: 'Governance Roundtable', 
    description: 'Cross-industry governance alignment workshop for international partners to standardize compliance protocols.',
    images: [
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  // Safety & Crisis
  { 
    id: 5, 
    category: 'safety', 
    title: 'Industrial HAZMAT Simulation', 
    description: 'Full-scale chemical spill response drill with incident command integration and real-time hazard mitigation.',
    images: [
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1540151125281-2244296763a8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    id: 6, 
    category: 'safety', 
    title: 'Crisis Leadership Exercise', 
    description: 'Live simulation of emergency protocols for industrial facility leads, emphasizing rapid decision-making under pressure.',
    images: [
      'https://images.unsplash.com/photo-1516216628859-9bccecab13ca?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1454165833767-027ff33027ef?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  // Technology
  { 
    id: 7, 
    category: 'technology', 
    title: 'BIM Implementation Training', 
    description: 'Digital construction simulation utilizing advanced building information models for large-scale urban infrastructure.',
    images: [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1581092580497-e0d242d443d6?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    id: 8, 
    category: 'technology', 
    title: 'Robotics Integration Demo', 
    description: 'Live demonstration of automated workflow optimization for smart manufacturing and logistical precision.',
    images: [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  // Facilities
  { 
    id: 9, 
    category: 'facilities', 
    title: 'Vanguard Simulation Lab', 
    description: 'Our flagship laboratory for immersive industrial emergency response training and specialized R&D.',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1532187863486-abf51ad9c694?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    id: 10, 
    category: 'facilities', 
    title: 'Digital Learning Hub', 
    description: 'Next-generation training environment equipped with real-time data analytics and VR integration.',
    images: [
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200'
    ]
  }
];

const HighlightsPageContent: React.FC<{ onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void }> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState<HighlightItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredHighlights = HIGHLIGHTS.filter(item => 
    activeFilter === 'all' ? true : item.category === activeFilter
  );

  const handleOpenLightbox = (item: HighlightItem) => {
    setSelectedItem(item);
    setCurrentImageIndex(0);
  };

  const handleNextImage = () => {
    if (!selectedItem) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedItem.images.length);
  };

  const handlePrevImage = () => {
    if (!selectedItem) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedItem.images.length) % selectedItem.images.length);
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
              <span>Evidence of Capability</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
              Programme Highlights
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-6">
              Real-world training delivery, simulations, and industry engagement in action.
            </p>
            <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
              This page showcases selected highlights from TechIQ Vanguard’s training programmes, consultancy engagements, simulations, and learning environments across industries.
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

      {/* 2. Category Filter Navigation - Static (not sticky as requested) */}
      <section className="bg-white border-y border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`flex items-center space-x-2 px-5 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === cat.id 
                    ? 'bg-slate-900 text-white shadow-lg scale-105' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                <span className={activeFilter === cat.id ? 'text-accent' : 'text-slate-400'}>
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Highlights Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredHighlights.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative cursor-pointer"
                  onClick={() => handleOpenLightbox(item)}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100 rounded-sm">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-500 flex items-center justify-center">
                      <div className="flex flex-col items-center space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="p-4 bg-white/90 backdrop-blur-sm rounded-full text-slate-900 shadow-xl"
                        >
                          <Maximize2 size={24} />
                        </motion.div>
                        <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-slate-900/50 px-3 py-1 rounded-full backdrop-blur-sm">
                          {item.images.length} Photos
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                          {CATEGORIES.find(c => c.id === item.category)?.label}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-slate-300">
                        <ImageIcon size={12} />
                        <span className="text-[10px] font-bold">{item.images.length}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. Lightbox Image Experience */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 md:p-12"
          >
            {/* Close button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors z-[110]"
            >
              <X size={36} />
            </button>

            {/* Image Navigation buttons */}
            {selectedItem.images.length > 1 && (
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-12 pointer-events-none z-[110]">
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                  className="p-5 rounded-full bg-slate-900/5 hover:bg-slate-900/10 text-slate-900 transition-all pointer-events-auto border border-slate-900/10"
                >
                  <ChevronLeft size={36} />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                  className="p-5 rounded-full bg-slate-900/5 hover:bg-slate-900/10 text-slate-900 transition-all pointer-events-auto border border-slate-900/10"
                >
                  <ArrowRight size={36} />
                </button>
              </div>
            )}

            {/* Content container */}
            <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-12 items-center relative">
              <motion.div
                key={`${selectedItem.id}-${currentImageIndex}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 aspect-[4/3] md:aspect-auto md:h-[75vh] w-full rounded-sm overflow-hidden bg-white shadow-2xl relative border border-slate-100"
              >
                <img 
                  src={selectedItem.images[currentImageIndex]} 
                  alt={`${selectedItem.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain"
                />
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md px-5 py-2 rounded-full text-white text-[11px] font-bold tracking-widest shadow-lg">
                  {currentImageIndex + 1} / {selectedItem.images.length}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:w-1/3 text-left"
              >
                <div className="inline-block px-3 py-1 bg-slate-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 shadow-sm">
                  {CATEGORIES.find(c => c.id === selectedItem.category)?.label}
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                  {selectedItem.title}
                </h2>
                <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
                  {selectedItem.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  {selectedItem.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-16 h-16 rounded-sm overflow-hidden border-2 transition-all ${
                        currentImageIndex === idx ? 'border-accent scale-110 shadow-xl' : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="h-1 w-16 bg-accent mb-8" />
                <div className="space-y-3">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <ImageIcon size={16} className="text-slate-900" />
                    <span>Reference Archive: {selectedItem.id.toString().padStart(4, '0')}</span>
                  </p>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    Verification Status: <span className="text-slate-900">Certified Industrial Portfolio</span>
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Closing CTA */}
      <section className="py-40 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-12 leading-tight">
              Interested in delivering similar <br />programmes for your organisation?
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(0, 229, 255, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-6 bg-slate-900 text-white font-extrabold rounded-sm flex items-center justify-center space-x-3 group"
                onClick={() => onNavigate('services')}
              >
                <span>Explore Our Services</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <button 
                onClick={() => onNavigate('contact')}
                className="px-12 py-6 border-2 border-slate-900 text-slate-900 font-extrabold rounded-sm hover:bg-slate-900 hover:text-white transition-all active:scale-95"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HighlightsPageContent;