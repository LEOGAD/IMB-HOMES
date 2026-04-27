import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ShieldCheck, Target, Eye, Star, Sparkles } from 'lucide-react';

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function About() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div className="pt-[70px] md:pt-[122px] bg-support">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1616486341351-7025244bdacc?auto=format&fit=crop&q=80&w=2000" 
            alt="About IMB HOMES" 
            className="w-full h-full object-cover opacity-30 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/20"></div>
        </motion.div>
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-heading text-primary mb-6 italic font-normal"
          >
            The IMB Legacy
          </motion.h1>
          <p className="text-xs md:text-sm font-bold text-primary/60 uppercase tracking-[0.5em]">
            Excellence in Port Harcourt Interiors
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 px-10 md:px-20 max-w-7xl mx-auto bg-white border-y border-secondary">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] text-accent font-bold uppercase tracking-[0.4em] mb-6 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-heading text-primary mb-10 leading-[1.2] italic">
              A Private Studio for Discriminating Lifestyles
            </h2>
            <p className="text-lg font-light text-primary/70 leading-relaxed mb-10">
              Based in the heart of Port Harcourt, IMB HOMES is a premier interior design studio dedicated to delivering elegant residential and commercial interiors. We pride ourselves on meticulous attention to detail, uncompromising comfort, and luxury finishing.
            </p>
            <div className="pl-6 border-l-2 border-accent">
              <p className="text-xl font-heading text-primary leading-relaxed italic opacity-80">
                "We believe every space has a story. Our job is to tell it with grace, functionality, and timeless style."
              </p>
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-6 p-4 bg-support rotate-1">
            <img 
              src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-80 object-cover shadow-2xl -translate-y-6" 
              alt="Design Detail"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-80 object-cover shadow-2xl translate-y-6" 
              alt="Luxury Space"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-primary text-support px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="w-12 h-px bg-accent mb-8"></div>
            <h3 className="text-4xl font-heading italic">Our Mission</h3>
            <p className="text-xl font-light opacity-80 leading-relaxed">
              To deliver timeless interior spaces combining beauty, comfort, and functionality, tailoring every project to the unique vision of our clients.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="w-12 h-px bg-accent mb-8"></div>
            <h3 className="text-4xl font-heading italic">Our Vision</h3>
            <p className="text-xl font-light opacity-80 leading-relaxed">
              To become a leading luxury interior design studio in Nigeria, recognized for our creative ingenuity and high standards of execution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 px-10 bg-support">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <motion.h2 variants={revealVariants} className="text-11px font-bold text-accent uppercase tracking-[0.4em] mb-4">Values</motion.h2>
            <motion.h3 variants={revealVariants} className="text-4xl font-heading text-primary">Why Clients Trust IMB</motion.h3>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              { title: "Creative planning", icon: Sparkles },
              { title: "Professional supervision", icon: ShieldCheck },
              { title: "Quality sourcing", icon: Star },
              { title: "Reliable finishing standards", icon: Target }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                variants={revealVariants}
                className="bg-white p-12 text-center hover:bg-primary hover:text-white transition-all duration-500 group border border-secondary shadow-sm"
              >
                <item.icon className="w-8 h-8 text-accent mx-auto mb-8 transition-transform group-hover:scale-110" />
                <h4 className="text-sm font-bold uppercase tracking-widest">{item.title}</h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
