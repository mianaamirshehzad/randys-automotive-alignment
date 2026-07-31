import { useRef, useState } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { FiUser } from 'react-icons/fi'
import * as THREE from 'three'
import { TESTIMONIALS } from '@/utils/data'

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      ref={sectionRef}
      id="testimonials"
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
                Customer Reviews
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              What Our <span className="gradient-text">Customers</span> Say
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Real stories from real customers who trust Randys Automotive Alignment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px]">
              <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 10, 5]} intensity={1} />
                <AssemblingEngine isInView={isInView} />
              </Canvas>
            </div>

            <div className="space-y-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className={`relative rounded-xl p-6 transition-all cursor-pointer ${
                    activeIndex === index
                      ? 'bg-gradient-to-r from-[#00d4ff]/10 to-[#0066cc]/10 border border-[#00d4ff]/30'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                  onClick={() => setActiveIndex(index)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc]">
                      <FiUser className="h-6 w-6 text-black" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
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
                        <span className="text-xs text-gray-500">{testimonial.date}</span>
                      </div>
                      <p className="text-gray-300 italic mb-3">"{testimonial.comment}"</p>
                      <div className="font-bold text-white">{testimonial.name}</div>
                    </div>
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

function AssemblingEngine({ isInView }: { isInView: boolean }) {
  const engineRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (engineRef.current) {
      engineRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <group ref={engineRef}>
      <EngineBlockBase />
      <EnginePart position={[-0.5, 0.3, 0]} delay={0} />
      <EnginePart position={[0.5, 0.3, 0]} delay={0.2} />
      <EnginePart position={[0, -0.3, 0]} delay={0.4} />
      <EnginePart position={[-0.3, 0.5, 0]} delay={0.6} />
      <EnginePart position={[0.3, 0.5, 0]} delay={0.8} />
      <EnginePart position={[0, 0.7, 0]} delay={1} />
      <TurboCharger position={[0, 0.9, 0]} delay={1.2} />
    </group>
  )
}

function EngineBlockBase() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.6]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  )
}

function EnginePart({ position, delay }: { position: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.05
      ref.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 1.5 + delay) * 0.05
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  )
}

function TurboCharger({ position, delay }: { position: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Group>(null!)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 3
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.4, 32]} />
        <meshStandardMaterial color="#00d4ff" metalness={0.9} roughness={0.05} emissive="#00d4ff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}
