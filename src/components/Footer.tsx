import { motion } from 'framer-motion';

const footerLinks = {
  boutique: ['CBD', 'Vape', 'E-liquides', 'Promotions'],
  aide: ['Livraison', 'Retours', 'FAQ', 'Contact'],
  legal: ['Mentions legales', 'CGV', 'Politique de confidentialite', 'Cookies'],
};

const socials = [
  { name: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { name: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
  { name: 'Twitter', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, #E60023 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, #FF6F00 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, #4CAF50 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, #E60023 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="h-1 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#4CAF50] origin-left"
      />

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center"
              >
                <span className="text-white font-black text-xl">V</span>
              </motion.div>
              <div>
                <span className="text-xl font-bold">
                  Vape<span className="text-[#E60023]">&</span>CBD
                </span>
                <p className="text-xs text-white/50">Boutique certifiee France</p>
              </div>
            </motion.div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Votre destination premium pour le CBD legal et la vape en France.
              200 references, conformite TPD et paiement securise.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href="/"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E60023] transition-colors group"
                  aria-label={social.name}
                >
                  <svg className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#FF6F00] mb-4 capitalize">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="/"
                      className="text-sm text-white/60 hover:text-white inline-block relative group"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E60023] group-hover:w-full transition-all duration-300" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-white/40 text-center sm:text-left">
            2026 Vape&CBD France. Interdit aux mineurs. CBD &lt; 0,3% THC.
          </p>
          <div className="flex items-center gap-4">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 text-[10px] font-medium bg-[#4CAF50]/20 text-[#4CAF50] rounded-full border border-[#4CAF50]/30"
            >
              CBD Legal
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 text-[10px] font-medium bg-[#FF6F00]/20 text-[#FF6F00] rounded-full border border-[#FF6F00]/30"
            >
              TPD Conforme
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 text-[10px] font-medium bg-[#FFC0CB]/20 text-[#FFC0CB] rounded-full border border-[#FFC0CB]/30"
            >
              Paiement SSL
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
