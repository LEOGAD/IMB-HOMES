import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { getWhatsAppLink } from '../utils';
import { ArrowRight } from 'lucide-react';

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
    transition: { staggerChildren: 0.1 }
  }
};

export default function Services() {
  return (
    <div className="pt-[70px] md:pt-[122px]">
      {/* Hero */}
      <section className="py-24 bg-primary text-support px-6 text-center overflow-hidden">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            variants={revealVariants}
            className="text-5xl md:text-7xl font-heading mb-6 italic"
          >
            Our Expertise
          </motion.h1>
          <motion.p 
            variants={revealVariants}
            className="text-lg font-light opacity-70 mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            From concept to finishing, we provide a full spectrum of luxury interior solutions for residential and commercial spaces.
          </motion.p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-support">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                variants={revealVariants}
                className="bg-white p-10 border border-secondary hover:shadow-2xl transition-all duration-500 flex flex-col items-start group relative overflow-hidden"
              >
                <motion.div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/5 rounded-full group-hover:scale-150 transition-transform duration-700"></motion.div>
                <div className="bg-support p-4 text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-colors duration-300 relative z-10">
                  <service.icon size={28} />
                </div>
                <h3 className="text-2xl font-heading text-primary mb-4 leading-tight relative z-10 italic">{service.title}</h3>
                <p className="text-sm text-primary/70 font-light leading-relaxed mb-8 flex-grow relative z-10">
                  {service.description}
                </p>
                <div className="w-full relative z-10">
                  <a 
                    href={getWhatsAppLink(`Hello IMB HOMES, I am interested in your ${service.title} service.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-luxury-primary text-center"
                  >
                    Inquire Studio
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-primary px-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-heading text-white italic">Ready to transform your space?</h2>
          <Link to="/book-consultation" className="btn-luxury-red inline-block">
            Book Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
