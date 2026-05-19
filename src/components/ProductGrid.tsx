import { motion } from 'framer-motion';
import { products } from '../data/mockProducts';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  return (
    <section id="produits" className="py-20 sm:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E60023] bg-[#E60023]/10 rounded-full mb-4"
          >
            Selection premium
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black">
            Nos produits{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
              phares
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
            Decouvrez notre catalogue de 200 references CBD et vape, filtres avances et conformite legale integree.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {['Tous', 'CBD', 'Vape', 'E-liquides', 'Promos'].map((filter, i) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.05, backgroundColor: i === 0 ? '#E60023' : '#000' }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors ${
                i === 0
                  ? 'bg-[#E60023] text-white'
                  : 'bg-white text-black border border-gray-200 hover:text-white'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-black text-white font-bold rounded-2xl text-sm sm:text-base"
          >
            Voir les 200 produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
