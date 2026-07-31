import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { FiAward, FiClock, FiDollarSign, FiShield, FiUsers, FiStar } from 'react-icons/fi'

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const benefits = [
  {
    id: 'honest',
    icon: <FiShield className="h-8 w-8" />,
    title: 'Honest Mechanics',
    description: 'Transparent diagnostics with no hidden fees. We explain every issue clearly.',
  },
  {
    id: 'fair',
    icon: <FiDollarSign className="h-8 w-8" />,
    title: 'Fair Pricing',
    description: 'Competitive rates with upfront quotes. No job too small or too large.',
  },
  {
    id: 'fast',
    icon: <FiClock className="h-8 w-8" />,
    title: 'Fast Service',
    description: 'Same-day service for most repairs. Emergency appointments available.',
  },
  {
    id: 'trusted',
    icon: <FiUsers className="h-8 w-8" />,
    title: 'Trusted Repairs',
    description: 'ASE-certified technicians with 15+ years of experience.',
  },
  {
    id: 'satisfaction',
    icon: <FiStar className="h-8 w-8" />,
    title: 'Customer Satisfaction',
    description: '100% satisfaction guarantee on all our work.',
  },
]

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="why-choose"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 carbon-fibre" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#0a0a0a] to-[#000000]" />

      <div className="relative container mx-auto px-6">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Why Choose Us
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              The <span className="gradient-text">Difference</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              What sets us apart from other automotive shops in Tulsa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                className="group relative"
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="h-full rounded-2xl glass-strong p-8 transition-all duration-300 group-hover:border-[#00d4ff]/30">
                  <motion.div
                    className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-r from-[#00d4ff]/20 to-[#0066cc]/20 text-[#00d4ff] transition-transform group-hover:scale-110"
                    whileHover={{ rotate: 10 }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {benefit.description}
                  </p>
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
                    initial={{ opacity: 0 }}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00d4ff]/5 to-[#0066cc]/5" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center"
            variants={fadeInUp}
          >
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-[#00d4ff]/10 to-[#0066cc]/10 border border-[#00d4ff]/20">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="h-5 w-5 fill-yellow-400"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L18 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7.2 14.14 3 9.27l2.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-white font-bold">4.9★ Google Rating</span>
              <span className="text-gray-500">(94+ Reviews)</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
