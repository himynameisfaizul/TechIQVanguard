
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
  AlertTriangle 
} from 'lucide-react';
import SectionHeader from './SectionHeader';

interface ServicesProps {
  onNavigate: (view: 'home' | 'about' | 'services' | 'highlights' | 'contact') => void;
}

const services = [
  {
    icon: <BookOpen className="text-accent" size={32} />,
    title: "Corporate Training Services",
    description: "Tailored professional development modules designed to enhance leadership, management, and executive competency.",
    targetId: "corporate"
  },
  {
    icon: <ShieldCheck className="text-accent" size={32} />,
    title: "Sustainability & Governance",
    description: "Strategic frameworks for ESG compliance, corporate ethics, and long-term institutional stability.",
    targetId: "sustainability"
  },
  {
    icon: <Cpu className="text-accent" size={32} />,
    title: "Technology & Industry Transformation",
    description: "Navigating digital shifts through industrial AI integration and automated workflow optimization.",
    targetId: "technology"
  },
  {
    icon: <Languages className="text-accent" size={32} />,
    title: "Professional & Language Services",
    description: "Specialized technical communication and cross-border language proficiency for global operations.",
    targetId: "professional"
  },
  {
    icon: <UserPlus className="text-accent" size={32} />,
    title: "Human Capital & Organisational Services",
    description: "Optimizing workforce structures and talent retention through data-driven HR strategies.",
    targetId: "human-capital"
  },
  {
    icon: <Megaphone className="text-accent" size={32} />,
    title: "Strategic Communications",
    description: "Managing corporate reputation and stakeholder relations through clear, high-impact messaging.",
    targetId: "communications"
  },
  {
    icon: <Truck className="text-accent" size={32} />,
    title: "Supply Chain & Logistics",
    description: "Streamlining global distribution networks and enhancing logistical resilience in volatile markets.",
    targetId: "supply-chain"
  },
  {
    icon: <AlertTriangle className="text-accent" size={32} />,
    title: "Safety, Risk & Crisis Management",
    description: "Advanced risk assessment and crisis response protocols for high-consequence industrial environments.",
    targetId: "safety"
  }
];

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const handleServiceClick = (targetId: string) => {
    onNavigate('services');
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <section id="expertise" className="py-32 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          tag="Core Services" 
          title="Industry-driven solutions for global enterprises."
          description="We deliver specialized consultancy and training across mission-critical pillars of modern industry."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border border-slate-100">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => handleServiceClick(service.targetId)}
              className="group bg-white p-8 lg:p-10 hover:bg-slate-50 transition-all duration-500 relative overflow-hidden flex flex-col h-full cursor-pointer"
            >
              <div className="relative z-10 flex-grow">
                <div className="mb-6 p-3 inline-block bg-slate-50 rounded-lg group-hover:bg-white transition-colors duration-500">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 tracking-tight group-hover:text-accent transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
              
              <div className="mt-8 flex items-center text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-accent transition-colors">
                <span>Detailed Brief</span>
                <motion.span 
                  className="ml-2"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >→</motion.span>
              </div>

              {/* Subtle hover indicator */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
