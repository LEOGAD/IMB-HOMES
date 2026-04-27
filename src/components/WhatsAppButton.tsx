import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../utils';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppLink("Hello IMB HOMES, I saw your transformation projects on your website and I would like to upgrade my space.")}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-colors group"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare size={28} />
      <span className="absolute right-full mr-4 bg-white text-primary text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block border border-secondary">
        Chat with IMB HOMES
      </span>
    </motion.a>
  );
}
