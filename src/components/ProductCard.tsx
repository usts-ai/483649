import { motion } from 'framer-motion';
import type { Product } from '../data/mockProducts';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-black/5 border border-gray-100"
    >
      <motion.div className="relative aspect-square overflow-hidden bg-gray-50">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        {product.badge && (
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full"
          >
            {product.badge}
          </motion.span>
        )}
        {product.thcFree && (
          <span className="absolute top-3 right-3 px-2 py-1 text-[10px] font-semibold text-[#4CAF50] bg-[#4CAF50]/10 rounded-full border border-[#4CAF50]/30">
            THC &lt; 0,3%
          </span>
        )}
        <motion.div
          className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-2.5 bg-white text-black text-sm font-bold rounded-xl"
          >
            Ajouter au panier
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div className="p-4 sm:p-5">
        <span className="text-[10px] uppercase tracking-widest text-[#FF6F00] font-semibold">
          {product.category}
        </span>
        <h3 className="text-sm sm:text-base font-bold text-black mt-1 line-clamp-2 group-hover:text-[#E60023] transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-lg sm:text-xl font-black text-black">
            {product.price.toFixed(2)} &euro;
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {product.originalPrice.toFixed(2)} &euro;
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-3 h-3 ${star <= 4 ? 'text-[#FF6F00]' : 'text-gray-200'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-[10px] text-gray-400 ml-1">(128)</span>
        </div>
      </motion.div>
    </motion.article>
  );
}
