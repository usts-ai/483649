import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Panier', desc: 'Ajoutez vos produits favoris' },
  { num: '02', title: 'Verification', desc: 'Controle age & conformite TPD' },
  { num: '03', title: 'Paiement', desc: 'MONEI ou Viva Wallet securise' },
  { num: '04', title: 'Livraison', desc: 'Expedition sous 48h en France' },
];

export default function CheckoutBanner() {
  return (
    <section className="py-20 sm:py-28 bg-black relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(90deg, rgba(230,0,35,0.1) 0%, transparent 50%, rgba(255,111,0,0.1) 100%)',
            'linear-gradient(90deg, rgba(255,111,0,0.1) 0%, transparent 50%, rgba(76,175,80,0.1) 100%)',
            'linear-gradient(90deg, rgba(230,0,35,0.1) 0%, transparent 50%, rgba(255,111,0,0.1) 100%)',
          ],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#E60023]/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            One Page{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#FFC0CB]">
              Checkout
            </span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto text-sm sm:text-base">
            Commandez en 4 etapes simples. Processus optimise pour une experience fluide sur mobile et desktop.
          </p>
        </motion.div>

        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6, borderColor: 'rgba(230,0,35,0.5)' }}
              className="relative p-5 sm:p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 text-center group"
            >
              <motion.span
                className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent"
                whileHover={{ scale: 1.1 }}
              >
                {step.num}
              </motion.span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-2 group-hover:text-[#FF6F00] transition-colors">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/40 mt-2">{step.desc}</p>
              {i < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#E60023] to-[#FF6F00]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-2xl border border-white/20"
          >
            <div className="w-10 h-6 bg-[#E60023] rounded flex items-center justify-center text-[8px] font-bold text-white">
              MONEI
            </div>
            <span className="text-sm text-white/70">Paiement rapide</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-2xl border border-white/20"
          >
            <motion.div className="w-10 h-6 bg-[#4CAF50] rounded flex items-center justify-center text-[8px] font-bold text-white">
              VIVA
            </motion.div>
            <span className="text-sm text-white/70">Wallet securise</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
