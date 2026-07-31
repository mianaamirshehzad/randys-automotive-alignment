import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { FiTool, FiSettings, FiActivity, FiCheckCircle } from 'react-icons/fi'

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

const steps = [
  {
    id: '1',
    title: 'Schedule',
    description: 'Call or book online for a convenient appointment time.',
    icon: <FiCheckCircle className="h-8 w-8" />,
  },
  {
    id: '2',
    title: 'Diagnose',
    description: 'Our certified technicians perform a thorough inspection.',
    icon: <FiTool className="h-8 w-8" />,
  },
  {
    id: '3',
    title: 'Repair',
    description: 'We perform the repair using premium parts and precision tools.',
    icon: <FiSettings className="h-8 w-8" />,
  },
  {
    id: '4',
    title: 'Deliver',
    description: 'We test drive and quality check before returning your vehicle.',
    icon: <FiActivity className="h-8 w-8" />,
  },
]

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 carbon-fibre" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#000000] to-[#0a0a0a]" />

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
                Our Process
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Simple <span className="gradient-text">Process</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We've streamlined our service process for maximum convenience.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#00d4ff] to-transparent md:block hidden" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="flex-1">
                    <motion.div
                      className="relative rounded-2xl glass-strong p-8 transition-all hover:border-[#00d4ff]/30"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="mb-4 flex items-center gap-4">
                        <motion.div
                          className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#00d4ff]/20 to-[#0066cc]/20 text-[#00d4ff]"
                          whileHover={{ rotate: 10 }}
                        >
                          {step.icon}
                        </motion.div>
                        <span className="font-display text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#0066cc]">
                          Step {step.id}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  <div className="flex justify-center">
                    <motion.div
                      className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#00d4ff]/30 bg-gradient-to-r from-[#00d4ff]/10 to-[#0066cc]/10"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="font-display text-2xl font-bold text-white">
                        {step.id}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
