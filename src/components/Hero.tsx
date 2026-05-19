import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { heroStats } from '../data/mockProducts';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const words = ['CBD', 'Legal', '&', 'Vape', 'Premium'];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <motion.div style={{ y: yBg, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1607619056574-7b8d3ee8b9e4?w=1920&h=1080&fit=crop&q=80"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(230,0,35,0.3) 50%, rgba(0,0,0,0.9) 100%)',
              'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(255,111,0,0.25) 50%, rgba(0,0,0,0.85) 100%)',
              'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(76,175,80,0.2) 50%, rgba(0,0,0,0.9) 100%)',
              'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(230,0,35,0.3) 50%, rgba(0,0,0,0.9) 100%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.div
        className="absolute top-1/4 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#E60023]/20 blur-[100px]"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#FF6F00]/15 blur-[80px]"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
          <span className="text-xs sm:text-sm text-white/90 font-medium">
            +200 references | Livraison 48h en France
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 60, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.4 + i * 0.1,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-2 sm:mr-3 ${
                word === '&' ? 'text-[#FFC0CB]' : word === 'CBD' || word === 'Vape' ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]' : ''
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-base sm:text-lg text-white/70 max-w-xl mb-8 leading-relaxed"
        >
          Boutique en ligne specialisee CBD et vape. Conformite legale garantie,
          paiement MONEI & Viva Wallet, experience One Page Checkout fluide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <motion.a
            href="#produits"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(230,0,35,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-bold rounded-2xl text-center text-sm sm:text-base"
          >
            Explorer la boutique
          </motion.a>
          <motion.a
            href="#conformite"
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-2xl text-center text-sm sm:text-base"
          >
            Notre conformite
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
        >
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + i * 0.1 }}
              whileHover={{ y: -4, borderColor: 'rgba(230,0,35,0.5)' }}
              className="p-4 sm:p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center"
            >
              <motion.div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
                {stat.value}
              </motion.div>
              <motion.div className="text-xs sm:text-sm text-white/50 mt-1">{stat.label}</motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-[#E60023]"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
