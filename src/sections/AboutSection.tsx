import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { FiAward, FiUsers, FiClock } from 'react-icons/fi'

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="about"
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInLeft} className="space-y-8">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                variants={fadeInUp}
              >
                <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Since 2009
                </span>
              </motion.div>

              <motion.h2
                className="font-display text-4xl md:text-5xl font-bold text-white"
                variants={fadeInUp}
              >
                Precision Crafted
                <span className="block gradient-text">Automotive Excellence</span>
              </motion.h2>

              <motion.p className="text-lg text-gray-300 leading-relaxed" variants={fadeInUp}>
                At Randys Automotive Alignment, we don't just repair cars —
                we engineer perfection. Our certified technicians combine
                cutting-edge diagnostic technology with old-fashioned craftsmanship
                to deliver automotive service that exceeds expectations.
              </motion.p>

              <motion.p className="text-lg text-gray-300 leading-relaxed" variants={fadeInUp}>
                Located in Tulsa, Oklahoma, we've served over 5,000 satisfied
                customers with honest pricing, fast service, and repairs backed
                by our 100% satisfaction guarantee.
              </motion.p>

              <motion.div
                className="grid grid-cols-3 gap-4 pt-4"
                variants={fadeInUp}
              >
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="mb-2 flex justify-center">
                    <FiAward className="h-8 w-8 text-[#00d4ff]" />
                  </div>
                  <div className="text-2xl font-bold text-white">15+</div>
                  <div className="text-xs text-gray-500">Years Experience</div>
                </motion.div>
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="mb-2 flex justify-center">
                    <FiUsers className="h-8 w-8 text-[#00d4ff]" />
                  </div>
                  <div className="text-2xl font-bold text-white">5000+</div>
                  <div className="text-xs text-gray-500">Vehicles Serviced</div>
                </motion.div>
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="mb-2 flex justify-center">
                    <FiClock className="h-8 w-8 text-[#00d4ff]" />
                  </div>
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-xs text-gray-500">Emergency Service</div>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              variants={fadeInRight}
            >
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00d4ff]/20 to-[#0066cc]/20 blur-3xl" />
                <div className="relative h-full w-full rounded-2xl glass-strong flex items-center justify-center">
                  <motion.div
                    className="text-center p-8"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="mb-6 flex justify-center">
                      <div className="relative h-24 w-24">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc] animate-pulse" />
                        <div className="absolute inset-2 rounded-full bg-[#000000] flex items-center justify-center">
                          <span className="font-display text-3xl font-bold text-white">R</span>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Randy Martinez
                    </h3>
                    <p className="text-gray-400 mb-4">Master Technician & Owner</p>
                    <div className="flex items-center justify-center gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className="h-4 w-4 fill-yellow-400"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L18 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7.2 14.14 3 9.27l2.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">
                      ASE Certified Master Technician since 2005
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
