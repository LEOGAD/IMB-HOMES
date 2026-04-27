import { Link } from 'react-router-dom';
import { NAVIGATION_LINKS, SERVICES, PRODUCTS } from '../constants';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-support pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-3xl font-bold tracking-widest font-heading uppercase">IMB HOMES</span>
              <span className="text-xs tracking-[0.3em] uppercase opacity-60">Interior Design Studio</span>
            </Link>
            <p className="text-sm opacity-70 leading-relaxed font-light">
              Transforming homes and workspaces into elegant, functional and timeless environments across Port Harcourt and beyond.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-accent transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">Studio</h4>
            <ul className="space-y-3 flex flex-col">
              {NAVIGATION_LINKS.map((link) => (
                <Link key={link.name} to={link.href} className="text-sm font-light opacity-60 hover:opacity-100 hover:text-white transition-all">
                  {link.name}
                </Link>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">Expertise</h4>
            <ul className="space-y-3 flex flex-col">
              {SERVICES.slice(0, 5).map((service) => (
                <Link key={service.title} to="/services" className="text-sm font-light opacity-60 hover:opacity-100 transition-all">
                  {service.title}
                </Link>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">Inquire</h4>
            <ul className="space-y-5">
              <li className="flex items-start space-x-4 text-sm font-light opacity-60">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span>Port Harcourt, Nigeria</span>
              </li>
              <li className="flex items-start space-x-4 text-sm font-light opacity-60">
                <Phone size={16} className="text-accent shrink-0 mt-0.5" />
                <span>+234 800 000 0000</span>
              </li>
              <li className="flex items-start space-x-4 text-sm font-light opacity-60">
                <Mail size={16} className="text-accent shrink-0 mt-0.5" />
                <span>info@imbhomes.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-support/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs opacity-50 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} IMB HOMES. All rights reserved.</p>
          <p>Luxury Interior Design Studio</p>
        </div>
      </div>
    </footer>
  );
}
