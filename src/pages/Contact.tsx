import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../utils';

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = `Hello IMB HOMES, my name is ${formData.name}. ${formData.message}`;
    window.open(getWhatsAppLink(whatsappMsg), '_blank');
  };

  return (
    <div className="pt-[70px] md:pt-[122px] bg-support">
      <section className="py-24 px-10 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 
              variants={revealVariants}
              className="text-5xl md:text-7xl font-heading text-primary mb-8 leading-tight italic"
            >
              Connect With The Studio
            </motion.h1>
            <motion.p 
              variants={revealVariants}
              className="text-lg font-light text-primary/70 leading-relaxed mb-12 max-w-lg"
            >
              Have a question about our services or products? Reach out to us through any of our channels below or visit our studio in Port Harcourt.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-12">
              <motion.div variants={revealVariants} className="flex items-center space-x-8 group">
                <div className="w-16 h-16 bg-white border border-secondary shadow-lg flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40 mb-2">Private Line</h4>
                  <p className="text-xl font-heading font-medium text-primary tracking-wide">+234 800 000 0000</p>
                </div>
              </motion.div>
              <motion.div variants={revealVariants} className="flex items-center space-x-8 group">
                <div className="w-16 h-16 bg-white border border-secondary shadow-lg flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40 mb-2">Official Email</h4>
                  <p className="text-xl font-heading font-medium text-primary tracking-wide">info@imbhomes.com</p>
                </div>
              </motion.div>
              <motion.div variants={revealVariants} className="flex items-center space-x-8 group">
                <div className="w-16 h-16 bg-white border border-secondary shadow-lg flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40 mb-2">Studio Residence</h4>
                  <p className="text-xl font-heading font-medium text-primary tracking-wide">Port Harcourt, Nigeria</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-14 shadow-2xl border border-secondary"
          >
            <h3 className="text-3xl font-heading mb-10 text-primary italic">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary font-light"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Mobile</label>
                <input 
                  type="tel" 
                  required
                  className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary font-light"
                  placeholder="+234"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Your Request</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary resize-none font-light"
                  placeholder="How can our studio assist you?"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full btn-luxury-primary"
                >
                  Send to WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
