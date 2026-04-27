import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  Sparkles,
  Layers,
  Search
} from 'lucide-react';
import { 
  SERVICES, 
  WHY_CHOOSE_US, 
  WORK_STEPS, 
  PORTFOLIO, 
  TRANSFORMATIONS,
} from '../constants';
import { cn, getWhatsAppLink } from '../utils';

const revealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 1, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="overflow-hidden bg-support pt-0 md:pt-8 min-h-screen">
      {/* Layout Grid: Hero + Sidebar */}
      <main className="grid grid-cols-1 lg:grid-cols-[1fr_400px] min-h-[calc(100vh-80px)]">
        {/* Hero Section */}
        <section ref={heroRef} className="relative flex items-center px-10 md:px-20 py-32 md:py-0 overflow-hidden text-white bg-primary">
          <motion.div style={{ y }} className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
              alt="Luxury Interior" 
              className="w-full h-full object-cover opacity-60 scale-110"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div style={{ opacity }} className="relative z-10 max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl font-heading mb-6 leading-[1.1] italic font-normal"
            >
              Book Your Free Interior Design Consultation Today
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl font-light mb-10 opacity-90 leading-relaxed"
            >
              We transform homes and workspaces into elegant, functional and timeless environments across Port Harcourt.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link to="/services" className="btn-luxury-primary w-full sm:w-auto text-center">
                Explore Services
              </Link>
              <Link to="/products" className="btn-luxury-outline w-full sm:w-auto text-center">
                Browse Products
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Sidebar Transformation & Workflow */}
        <aside className="bg-secondary/30 border-l border-secondary p-8 md:p-12 flex flex-col gap-10">
          <div>
            <h2 className="text-lg md:text-xl font-heading font-bold border-b-2 border-accent pb-3 mb-6 uppercase tracking-wider">
              See The Transformation
            </h2>
            <div className="space-y-4">
              {TRANSFORMATIONS.slice(0, 1).map((item, idx) => (
                <div key={idx} className="group overflow-hidden rounded-sm shadow-md bg-white">
                  <div className="flex aspect-video overflow-hidden">
                    <div className="flex-1 border-r border-accent relative">
                      <img src={item.before} className="w-full h-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
                      <span className="absolute bottom-2 left-2 text-[8px] bg-primary/80 text-white px-1.5 py-0.5 uppercase">Before</span>
                    </div>
                    <div className="flex-1 relative">
                      <img src={item.after} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute bottom-2 left-2 text-[8px] bg-accent text-white px-1.5 py-0.5 uppercase">After</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider mb-1">{item.title}</p>
                    <p className="text-[10px] opacity-60 leading-normal">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-10 border-t border-secondary">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-primary">Premium Studio Workflow</p>
            <div className="space-y-5">
              {WORK_STEPS.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-[12px] font-bold leading-none mb-1 group-hover:text-accent transition-colors">{step.title}</p>
                    <p className="text-[10px] opacity-50 font-light">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Services Strip */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="bg-white border-y border-secondary grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 min-h-[240px]"
      >
        {SERVICES.slice(0, 4).map((service, idx) => (
          <motion.div 
            key={idx} 
            variants={revealVariants}
            className="p-10 border-r border-secondary last:border-r-0 hover:bg-support transition-all flex flex-col justify-center group cursor-pointer"
          >
            <div className="w-8 h-[2px] bg-accent mb-6 group-hover:w-16 transition-all duration-500"></div>
            <h3 className="text-lg font-heading font-medium mb-3 tracking-wide">{service.title}</h3>
            <p className="text-[11px] text-primary/60 leading-relaxed line-clamp-2">{service.description}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Why Choose Us & Gallery Combined Minimal Section */}
      <section className="py-32 px-10 md:px-20 bg-support">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-20 items-start mb-32"
          >
            <motion.div variants={revealVariants}>
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-6">IMB Excellence</h2>
              <h3 className="text-3xl md:text-4xl font-heading text-primary leading-tight mb-8">Uncompromising Quality & Refined Aesthetic</h3>
              <div className="space-y-4">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    <span className="text-[11px] uppercase tracking-wider opacity-60 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              {PORTFOLIO.slice(0, 2).map((project, idx) => (
                <motion.div 
                  key={idx} 
                  variants={revealVariants}
                  className="aspect-square bg-secondary/20 overflow-hidden group relative"
                >
                  <img src={project.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[10px] text-white uppercase font-bold tracking-widest leading-none">{project.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Projects & Transformation Showcase */}
      <section className="py-32 px-10 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6"
          >
            <motion.div variants={revealVariants} className="text-left">
              <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-4">The Portfolio</h2>
              <h3 className="text-4xl md:text-5xl font-heading text-primary">Signature Transformations</h3>
            </motion.div>
            <motion.div variants={revealVariants}>
              <Link to="/services" className="group flex items-center space-x-2 text-primary font-bold uppercase tracking-widest text-[11px] border-b border-accent pb-1">
                <span>View All Projects</span>
                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {TRANSFORMATIONS.slice(0, 2).map((item, idx) => (
              <motion.div 
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={revealVariants}
                className="space-y-6"
              >
                <div className="aspect-[16/10] overflow-hidden group relative shadow-2xl bg-secondary/20 rotate-1 group-hover:rotate-0 transition-transform duration-700">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    src={item.after} 
                    alt={item.title} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute top-6 left-6 bg-primary text-white text-[9px] px-3 py-1 uppercase tracking-widest font-bold">New Project No. 0{idx + 1}</div>
                </div>
                <div className="flex justify-between items-start pt-2">
                  <div className="max-w-xs">
                    <h4 className="text-2xl font-heading text-primary mb-2 italic">{item.title}</h4>
                    <p className="text-[11px] text-primary/60 leading-relaxed font-light">{item.description}</p>
                  </div>
                  <Link to="/book-consultation" className="p-3 border border-secondary hover:bg-primary hover:text-white transition-all text-primary">
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary relative overflow-hidden text-center text-support px-10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
            alt="Design Contact" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading mb-12 leading-tight italic"
          >
            Let’s Design Your Dream Space
          </motion.h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/book-consultation" className="btn-luxury-primary w-full sm:w-auto min-w-[240px]">
              Book Free Consultation
            </Link>
            <a 
              href={getWhatsAppLink("Hello IMB HOMES, I saw your transformation projects on your website and I would like to upgrade my space.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-10 py-5 text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center space-x-3 shadow-xl w-full sm:w-auto min-w-[240px]"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
