import { motion } from 'framer-motion';
import { features } from '../data/mockProducts';

export default function ComplianceSection() {
  return (
    <section id="conformite" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFC0CB]/20 via-white to-[#4CAF50]/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4CAF50] bg-[#4CAF50]/10 rounded-full mb-4">
              Conformite & Securite
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black leading-tight">
              100% legal,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4CAF50] to-[#007BFF]">
                100% protege
              </span>
            </h2>
            <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
              Modules CBD Legal et TPD Manager integres pour garantir le respect de la legislation francaise.
              Verification d age automatique et restrictions regionales appliquees en temps reel.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ x: 8 }}
                  className="flex gap-4 p-4 rounded-2xl bg-white shadow-md shadow-black/5 border border-gray-100"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: feature.color }} />
                  </motion.div>
                  <motion.div>
                    <h3 className="font-bold text-black text-sm sm:text-base">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">{feature.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src="https://images.unsplash.com/photo-1587854692152-c3d09a3b7b24?w=800&h=1000&fit=crop&q=80"
                alt=""
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 p-4 sm:p-6 bg-white rounded-2xl shadow-xl border border-gray-100 max-w-[200px] sm:max-w-none"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl sm:text-4xl font-black text-[#4CAF50]"
              >
                0,3%
              </motion.div>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">THC maximum legal</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 p-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-2xl shadow-xl text-white"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-sm font-bold">Paiement SSL</span>
              </div>
              <p className="text-[10px] text-white/80 mt-1">MONEI & Viva Wallet</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
