import { useRef, useState } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { FAQ_ITEMS, STATISTICS } from '@/utils/data'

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
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function StatisticsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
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
                By The Numbers
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="gradient-text">Statistics</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Numbers that speak for our commitment to excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STATISTICS.map((stat, index) => (
              <motion.div
                key={stat.id}
                className="relative text-center"
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative rounded-2xl glass-strong p-8 h-full flex flex-col items-center">
                  <motion.div
                    className="mb-6 text-5xl font-display font-bold gradient-text"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8, type: 'spring' }}
                  >
                    {stat.value}
                  </motion.div>
                  <h3 className="font-bold text-white text-xl mb-2">{stat.label}</h3>
                  <p className="text-gray-400 text-sm">{stat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id || null)

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 carbon-fibre" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#000000] to-[#0a0a0a]" />

      <div className="relative container mx-auto px-6">
        <motion.div
          className="mx-auto max-w-4xl"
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
                FAQ
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Everything you need to know about our services.
            </p>
          </motion.div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <motion.button
                  onClick={() => setOpenId(openId === item.id ? null : item.id)}
                  className="w-full text-left"
                >
                  <motion.div
                    className={`relative rounded-xl p-6 transition-all ${
                      openId === item.id
                        ? 'bg-gradient-to-r from-[#00d4ff]/10 to-[#0066cc]/10 border border-[#00d4ff]/30'
                        : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-white text-left pr-4">
                        {item.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: openId === item.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {openId === item.id ? (
                          <FiMinus className="h-5 w-5 text-[#00d4ff]" />
                        ) : (
                          <FiPlus className="h-5 w-5 text-gray-500" />
                        )}
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={
                        openId === item.id
                          ? { height: 'auto', opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-gray-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
