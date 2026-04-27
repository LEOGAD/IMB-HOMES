import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import { getWhatsAppLink } from '../utils';
import { ShoppingBag } from 'lucide-react';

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

export default function Products() {
  return (
    <div className="pt-[70px] md:pt-[122px]">
      {/* Hero */}
      <section className="py-24 bg-support text-primary px-6 text-center border-b border-secondary overflow-hidden">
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
            Curated Collections
          </motion.h1>
          <motion.p 
            variants={revealVariants}
            className="text-lg font-light text-primary/70 leading-relaxed max-w-2xl mx-auto"
          >
            Exclusive furniture and interior accessories selected for their craftsmanship, luxury, and timeless appeal.
          </motion.p>
        </motion.div>
      </section>

      {/* Product Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
          >
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                variants={revealVariants}
                className="group flex flex-col"
              >
                <div className="relative aspect-square overflow-hidden mb-6 bg-support">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <h3 className="text-xl font-heading font-medium text-primary mb-2 line-clamp-1 italic">{product.name}</h3>
                <p className="text-xs text-primary/60 font-light mb-6 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                <div className="mt-auto">
                  <a 
                    href={getWhatsAppLink(`Hello I am interested in the ${product.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-luxury-primary text-center border border-secondary"
                  >
                    Direct Purchase
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-24 bg-primary text-support px-10 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl font-heading italic">Looking for something specific?</h2>
          <p className="font-light opacity-70">We source bespoke furniture directly from premium manufacturers. Let us find the perfect piece for your space.</p>
          <a 
            href={getWhatsAppLink("Hello IMB HOMES, I would like to inquire about a custom furniture order.")}
            className="btn-luxury-red inline-block"
          >
            Inquire About Custom Sourcing
          </a>
        </div>
      </section>
    </div>
  );
}
