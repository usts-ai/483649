import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'CBD', href: '#cbd' },
  { label: 'Vape', href: '#vape' },
  { label: 'Collections', href: '#produits' },
  { label: 'Conformite', href: '#conformite' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-xl shadow-lg shadow-[#E60023]/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
        animate={{ paddingTop: scrolled ? 0 : 0 }}
      >
        <a href="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center"
          >
            <span className="text-white font-black text-lg">V</span>
          </motion.div>
          <motion.div className="hidden sm:block">
            <span className="text-white font-bold text-lg tracking-tight">
              Vape<span className="text-[#E60023]">&</span>CBD
            </span>
            <span className="block text-[10px] text-[#FFC0CB]/70 uppercase tracking-widest">
              France
            </span>
          </motion.div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm text-white/80 hover:text-white transition-colors group"
              whileHover={{ y: -2 }}
            >
              {link.label}
              <motion.span
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: '60%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.div className="hidden lg:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2.5 text-white/80 hover:text-white"
            aria-label="Panier"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#E60023] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </motion.button>
          <motion.a
            href="#produits"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(230,0,35,0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white text-sm font-semibold rounded-full"
          >
            Commander
          </motion.a>
        </motion.div>

        <button
          type="button"
          className="lg:hidden p-2 text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-white/90 hover:text-[#FF6F00] rounded-lg hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#produits"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-3 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-semibold rounded-xl text-center"
              >
                Voir la boutique
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
