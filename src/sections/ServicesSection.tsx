import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence, type Variants } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { FiTool, FiSettings, FiActivity, FiDroplet, FiRotateCw, FiZap, FiShield, FiCheckCircle } from 'react-icons/fi'
import { SERVICES } from '@/utils/data'
import { Service3DModel } from '@/3d/ServiceModels'

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const serviceIcons: Record<string, React.ReactNode> = {
  'engine-diagnostics': <FiTool className="h-6 w-6" />,
  'wheel-alignment': <FiSettings className="h-6 w-6" />,
  'brake-repair': <FiActivity className="h-6 w-6" />,
  'oil-change': <FiDroplet className="h-6 w-6" />,
  'suspension': <FiRotateCw className="h-6 w-6" />,
  'engine-repair': <FiZap className="h-6 w-6" />,
  'vehicle-inspection': <FiShield className="h-6 w-6" />,
  'preventive-maintenance': <FiCheckCircle className="h-6 w-6" />,
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [activeService, setActiveService] = useState('engine-diagnostics')

  return (
    <section
      ref={sectionRef}
      id="services"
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
                Our Services
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Precision <span className="gradient-text">Service</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              From routine maintenance to complex diagnostics, we provide
              comprehensive automotive services with precision engineering.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              className="lg:col-span-1 space-y-3"
              variants={fadeInUp}
            >
              {SERVICES.map((service, index) => (
                <motion.button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`group w-full text-left p-4 rounded-xl transition-all duration-300 ${
                    activeService === service.id
                      ? 'bg-gradient-to-r from-[#00d4ff]/20 to-[#0066cc]/20 border border-[#00d4ff]/30'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        activeService === service.id
                          ? 'bg-[#00d4ff] text-black'
                          : 'bg-white/10 text-gray-400 group-hover:text-white'
                      } transition-colors`}
                    >
                      {serviceIcons[service.id] || <FiTool className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3
                        className={`font-bold ${
                          activeService === service.id
                            ? 'text-white'
                            : 'text-gray-300 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>

            <motion.div
              className="lg:col-span-2"
              variants={fadeInUp}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  className="relative h-[500px] rounded-2xl glass-strong overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Canvas
                    camera={{ position: [0, 0, 5], fov: 50 }}
                    gl={{ antialias: true, alpha: true }}
                  >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[5, 10, 5]} intensity={1} />
                    <Service3DModel serviceId={activeService} />
                  </Canvas>

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      {SERVICES.find((s) => s.id === activeService)?.title}
                    </h3>
                    <p className="text-gray-300">
                      {SERVICES.find((s) => s.id === activeService)?.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
