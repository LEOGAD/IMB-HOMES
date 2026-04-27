import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2 } from 'lucide-react';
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

export default function BookConsultation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'Living room',
    budget: 'Premium Luxury',
    date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello IMB HOMES I just booked a free consultation from your website and would like to proceed. 
Name: ${formData.name}
Phone: ${formData.phone}
Project: ${formData.projectType}
Budget: ${formData.budget}
Date: ${formData.date}`;
    
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <div className="pt-[70px] md:pt-[122px]">
      <section className="py-32 px-10 md:px-20 bg-support overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 
              variants={revealVariants}
              className="text-5xl md:text-7xl font-heading text-primary mb-8 leading-tight italic"
            >
              Consult The Studio
            </motion.h1>
            <motion.p 
              variants={revealVariants}
              className="text-lg font-light text-primary/70 leading-relaxed mb-12 max-w-lg"
            >
              Start your space transformation journey today. Our lead designer will walk you through potential concepts and help you plan your dream interior.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-12">
              <motion.div variants={revealVariants} className="flex items-start space-x-6">
                <div className="bg-accent text-white p-4 rounded-sm shadow-xl shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-heading mb-2 text-primary italic">No Commitment</h4>
                  <p className="text-sm font-light text-primary/60 max-w-sm">Our initial consultation is completely free with no obligation to start.</p>
                </div>
              </motion.div>
              <motion.div variants={revealVariants} className="flex items-start space-x-6">
                <div className="bg-accent text-white p-4 rounded-sm shadow-xl shrink-0">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-heading mb-2 text-primary italic">Expert Planning</h4>
                  <p className="text-sm font-light text-primary/60 max-w-sm">Get professional insights on space optimization and material selection.</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-14 shadow-2xl border border-secondary"
          >
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-heading text-primary mb-2 italic">Consultation Request</h2>
              <p className="text-[11px] text-primary/60 uppercase tracking-[0.2em]">Private Intake Form</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary font-light"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary font-light"
                  placeholder="+234"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Project Type</label>
                  <select 
                    className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary appearance-none font-light cursor-pointer"
                    value={formData.projectType}
                    onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                  >
                    <option>Living room</option>
                    <option>Bedroom</option>
                    <option>Office</option>
                    <option>Full house</option>
                    <option>Renovation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Budget Range</label>
                  <select 
                    className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary appearance-none font-light cursor-pointer"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  >
                    <option>Standard Luxury</option>
                    <option>Premium Luxury</option>
                    <option>Elite Signature</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Preferred Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full bg-support/50 border-b border-secondary focus:border-accent p-4 outline-none transition-all text-primary font-light"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="pt-6">
                <button 
                  type="submit" 
                  className="w-full btn-luxury-red"
                >
                  Confirm Request via WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
