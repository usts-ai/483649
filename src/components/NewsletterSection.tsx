import { motion } from 'framer-motion';

export default function NewsletterSection() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center"
          whileHover={{ boxShadow: '0 30px 80px rgba(230,0,35,0.2)' }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#FFC0CB]"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{ backgroundSize: '200% 200%' }}
          />
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1610398760894-53727a1a85a5?w=1200&h=400&fit=crop&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10">
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              -15% sur votre premiere commande
            </motion.h2>
            <motion.p
              className="mt-3 text-white/80 text-sm sm:text-base max-w-md mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Inscrivez-vous a notre newsletter et profitez d offres exclusives sur le CBD et la vape.
            </motion.p>

            <motion.div
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <input
                type="email"
                placeholder="votre@email.fr"
                className="flex-1 px-5 py-3.5 rounded-2xl bg-white/95 text-black text-sm placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-white"
                readOnly
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 bg-black text-white font-bold rounded-2xl text-sm whitespace-nowrap"
              >
                Je profite
              </motion.button>
            </motion.div>

            <p className="mt-4 text-[10px] text-white/50">
              En vous inscrivant, vous confirmez etre majeur(e). Desinscription possible a tout moment.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
