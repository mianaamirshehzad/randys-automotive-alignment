import { useRef, useState } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import * as THREE from 'three'
import { CONTACT_INFO } from '@/utils/data'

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

const services = [
  'Engine Diagnostics',
  'Wheel Alignment',
  'Brake Repair',
  'Oil Change',
  'Suspension Repair',
  'Engine Repair',
  'Vehicle Inspection',
  'Preventive Maintenance',
]

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ name: '', email: '', phone: '', service: '', message: '' })
    }, 2000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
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
                Get In Touch
              </span>
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Contact <span className="gradient-text">Us</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Ready to schedule your appointment? Contact us today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div variants={fadeInUp}>
              <div className="space-y-6">
                <motion.div
                  className="rounded-xl glass-strong p-6 flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <FiPhone className="h-6 w-6 text-[#00d4ff] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-white mb-1">Phone</h3>
                    <p className="text-gray-300">{CONTACT_INFO.phone}</p>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri: 7:30 AM - 6:00 PM</p>
                  </div>
                </motion.div>

                <motion.div
                  className="rounded-xl glass-strong p-6 flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <FiMail className="h-6 w-6 text-[#00d4ff] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-white mb-1">Email</h3>
                    <p className="text-gray-300">{CONTACT_INFO.email}</p>
                    <p className="text-sm text-gray-500 mt-1">24/7 Support</p>
                  </div>
                </motion.div>

                <motion.div
                  className="rounded-xl glass-strong p-6 flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <FiMapPin className="h-6 w-6 text-[#00d4ff] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-white mb-1">Location</h3>
                    <p className="text-gray-300">{CONTACT_INFO.address}</p>
                    <p className="text-sm text-gray-500 mt-1">Serving Tulsa & Surrounding Areas</p>
                  </div>
                </motion.div>

                <motion.div
                  className="rounded-xl glass-strong p-6 flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <FiClock className="h-6 w-6 text-[#00d4ff] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-white mb-1">Hours</h3>
                    <p className="text-gray-300">{CONTACT_INFO.hours}</p>
                    <p className="text-sm text-gray-500 mt-1">Saturday Service Available</p>
                  </div>
                </motion.div>
              </div>

              <div className="mt-8 h-[300px] rounded-2xl overflow-hidden">
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                  <ambientLight intensity={0.5} />
                  <directionalLight position={[5, 10, 5]} intensity={1} />
                  <GarageScene isInView={isInView} />
                </Canvas>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                      placeholder="(918) 555-0123"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Service Needed *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                    >
                      <option value="" className="bg-[#0a0a0a]">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service} className="bg-[#0a0a0a]">
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 transition-colors resize-none"
                    placeholder="Tell us about your vehicle and the service you need..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full magnetic-button py-4 text-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Book Appointment'
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function GarageScene({ isInView }: { isInView: boolean }) {
  const garageDoorRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (garageDoorRef.current) {
      garageDoorRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
    }
  })

  return (
    <group>
      <GarageDoor ref={garageDoorRef} />
      <WorkshopLights />
      <Mechanic figurePosition={[0, -0.5, 2]} />
      <VehicleInGarage />
    </group>
  )
}

function GarageDoor({ ref }: { ref: React.Ref<THREE.Group> }) {
  return (
    <group ref={ref}>
      <mesh position={[0, 0, -3]} castShadow>
        <boxGeometry args={[5, 3, 0.2]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.5, -2.9]} castShadow>
        <boxGeometry args={[4.8, 2.8, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  )
}

function WorkshopLights() {
  return (
    <>
      <pointLight position={[-4, 8, -8]} intensity={1} color="#ffffff" decay={2} distance={15} />
      <pointLight position={[4, 8, -8]} intensity={1} color="#ffffff" decay={2} distance={15} />
      <pointLight position={[0, 8, -8]} intensity={1} color="#ffffff" decay={2} distance={15} />
      <mesh position={[-4, 7.8, -8]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[4, 7.8, -8]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 7.8, -8]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </>
  )
}

function Mechanic({ figurePosition }: { figurePosition: [number, number, number] }) {
  return (
    <group position={figurePosition}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 0.5, 0.15]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[-0.2, 0.2, 0]} castShadow>
        <boxGeometry args={[0.1, 0.3, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.2, 0.2, 0]} castShadow>
        <boxGeometry args={[0.1, 0.3, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  )
}

function VehicleInGarage() {
  return (
    <group position={[0, -0.5, 0]}>
      <mesh castShadow>
        <boxGeometry args={[2, 0.5, 0.8]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 1.5, 32]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.8, 32]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[-0.9, 0.6, 0.7]} castShadow>
        <boxGeometry args={[0.1, 0.4, 0.6]} />
        <meshPhysicalMaterial
          color="#87ceeb"
          metalness={0}
          roughness={0}
          transmission={0.9}
          opacity={0.7}
          transparent={true}
        />
      </mesh>
      <mesh position={[0.9, 0.6, 0.7]} castShadow>
        <boxGeometry args={[0.1, 0.4, 0.6]} />
        <meshPhysicalMaterial
          color="#87ceeb"
          metalness={0}
          roughness={0}
          transmission={0.9}
          opacity={0.7}
          transparent={true}
        />
      </mesh>
      <mesh position={[-0.85, 0.3, 1.65]}>
        <boxGeometry args={[0.25, 0.1, 0.02]} />
        <meshBasicMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>
      <mesh position={[0.85, 0.3, 1.65]}>
        <boxGeometry args={[0.25, 0.1, 0.02]} />
        <meshBasicMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>
      <mesh position={[-0.85, 0.3, -1.66]}>
        <boxGeometry args={[0.15, 0.08, 0.02]} />
        <meshBasicMaterial color="#ff0000" opacity={0.9} transparent />
      </mesh>
      <mesh position={[0.85, 0.3, -1.66]}>
        <boxGeometry args={[0.15, 0.08, 0.02]} />
        <meshBasicMaterial color="#ff0000" opacity={0.9} transparent />
      </mesh>
      <Wheel position={[-1.3, -0.5, 1.5]} />
      <Wheel position={[1.3, -0.5, 1.5]} />
      <Wheel position={[-1.3, -0.5, -1.5]} />
      <Wheel position={[1.3, -0.5, -1.5]} />
    </group>
  )
}

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <torusGeometry args={[0.35, 0.1, 32, 64]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.08, 32]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  )
}
