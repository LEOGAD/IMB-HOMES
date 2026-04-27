import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { NAVIGATION_LINKS } from '../constants';
import { cn, getWhatsAppLink } from '../utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll(); // Check on mount
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isHomePage = location.pathname === '/';

  return (
    <>
      {/* Confidence Strip */}
      <div className="fixed top-0 left-0 w-full z-[60] bg-primary text-white text-[10px] uppercase tracking-[0.15em] py-2 px-6 justify-between items-center hidden md:flex font-sans">
        <div className="flex space-x-6 items-center">
          <span className="opacity-80">Serving clients across Port Harcourt</span>
          <span className="opacity-40">|</span>
          <span className="opacity-80">Free consultation</span>
        </div>
        <div className="flex space-x-6 items-center">
          <a href="tel:+2348000000000" className="flex items-center space-x-1.5 hover:text-accent transition-colors">
            <Phone size={10} />
            <span>+234 800 000 0000</span>
          </a>
          <span className="opacity-40">|</span>
          <a href="mailto:info@imbhomes.com" className="hover:text-accent transition-colors">
            INFO@IMBHOMES.COM
          </a>
        </div>
      </div>

      <nav
        className={cn(
          "fixed top-0 md:top-8 left-0 w-full z-50 transition-all duration-300 px-6",
          isScrolled || isOpen
            ? "bg-white text-primary shadow-sm h-[70px] flex items-center"
            : isHomePage
              ? "bg-gradient-to-b from-black/50 to-transparent text-white h-[80px] md:h-[100px] flex items-center"
              : "bg-white text-primary shadow-sm h-[70px] md:h-[90px] flex items-center"
        )}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between relative">
          <Link to="/" className="flex flex-col z-50">
            <span className="text-xl md:text-2xl font-bold tracking-widest font-heading uppercase leading-none">IMB HOMES</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-[12px] font-bold tracking-widest uppercase transition-colors hover:text-accent",
                  location.pathname === link.href ? "text-accent" : ""
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/book-consultation"
              className="btn-luxury-red"
            >
              Book Free Consultation
            </Link>
          </div>

          <button
            className={cn(
              "lg:hidden p-2 focus:outline-none z-50 transition-colors",
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden bg-white text-primary absolute top-full left-0 w-full overflow-hidden flex flex-col items-center py-10 space-y-6 shadow-2xl z-40 border-t border-secondary"
            >
              {NAVIGATION_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-sm font-bold uppercase tracking-[0.3em]",
                    location.pathname === link.href ? "text-accent" : "text-primary/70"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 w-full px-10 text-center">
                <Link
                  to="/book-consultation"
                  className="btn-luxury-red w-full"
                >
                  Book Free Consultation
                </Link>
                <a 
                  href="tel:+2348000000000" 
                  className="flex items-center justify-center space-x-2 text-primary/70 text-xs uppercase tracking-widest mt-4 font-bold"
                >
                  <Phone size={14} />
                  <span>+234 800 000 0000</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
