import { motion } from 'framer-motion';
import { categories } from '../data/mockProducts';

const categoryImages: Record<string, string> = {
  cbd: 'https://images.unsplash.com/photo-1610398760894-53727a1a85a5?w=800&h=600&fit=crop&q=80',
  vape: 'https://images.unsplash.com/photo-1607891834439-822942d788fa?w=800&h=600&fit=crop&q=80',
  'e-liquide': 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&h=600&fit=crop&q=80',
  accessoires: 'https://images.unsplash.com/photo-1604521721403-0c23e5f58d33?w=800&h=600&fit=crop&q=80',
};

const categoryColors: Record<string, string> = {
  cbd: '#4CAF50',
  vape: '#E60023',
  'e-liquide': '#FF6F00',
  accessoires: '#FFC0CB',
};

export default function CategoriesSection() {
  return (
    <section id="cbd" className="py-20 sm:py-28 bg-black relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#E60023] to-transparent"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            Explorez nos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4CAF50] to-[#40E0D0]">
              univers
            </span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto text-sm sm:text-base">
            Navigation intuitive avec filtres facettes pour trouver votre produit ideal en quelques clics.
          </p>
        </motion.div>

        <motion.div
          id="vape"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#produits"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img
                src={categoryImages[cat.id]}
                alt={cat.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <motion.div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to top, ${categoryColors[cat.id]}99, transparent 60%, rgba(0,0,0,0.4))` }}
              />
              <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                <motion.div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-md"
                  style={{ backgroundColor: `${categoryColors[cat.id]}40` }}
                  whileHover={{ rotate: 10 }}
                >
                  <CategoryIcon type={cat.icon} color={categoryColors[cat.id]} />
                </motion.div>
                <h3 className="text-xl sm:text-2xl font-black text-white">{cat.label}</h3>
                <motion.span
                  className="inline-flex items-center gap-1 text-sm text-white/80 mt-2 group-hover:text-white"
                  whileHover={{ x: 4 }}
                >
                  Decouvrir
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.span>
              </div>
              <motion.div
                className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold text-white backdrop-blur-md"
                style={{ backgroundColor: categoryColors[cat.id] }}
              >
                50+
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CategoryIcon({ type, color }: { type: string; color: string }) {
  const props = { className: 'w-6 h-6', fill: 'none', viewBox: '0 0 24 24', stroke: color, strokeWidth: 2 };
  if (type === 'leaf') {
    return (
      <svg {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    );
  }
  if (type === 'cloud') {
    return (
      <svg {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    );
  }
  if (type === 'drop') {
    return (
      <svg {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
