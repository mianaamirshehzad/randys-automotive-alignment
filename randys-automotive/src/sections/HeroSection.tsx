import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { FiArrowDown, FiPhone, FiMapPin } from 'react-icons/fi'
import { CarModel, GarageEnvironment } from '@/3d/CarModel'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Navigation } from '@/components/layout/Navigation'
import { CONTACT_INFO } from '@/utils/data'

export function HeroSection() {
  const [showContent, setShowContent] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      setTimeout(() => setShowContent(true), 800)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <LoadingScreen onComplete={() => {}} />
      <ScrollProgress />
      <Navigation />

      <section id="hero" className="relative h-screen w-full overflow-hidden">
        <Canvas
          camera={{ position: [0, 1.5, 6], fov: 50 }}
          gl={{ antialias: true, alpha: true, shadowMap: { type: 'PCFSiltering' } }}
        >
          <color attach="background" args={['#000000']} />
          <fog attach="fog" args={['#000000', 5, 30]} />
          <Suspense fallback={null}>
            <GarageEnvironment />
            <CarModel />
          </Suspense>
        </Canvas>

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={showContent ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.h1
              className="font-display text-5xl font-extrabold tracking-tight text-white md:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={showContent ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <span className="block">PREMIUM</span>
              <span className="gradient-text block">AUTOMOTIVE CARE</span>
              <span className="block">SINCE 2009</span>
            </motion.h1>

            <motion.p
              className="mx-auto mt-6 max-w-2xl text-lg text-gray-300"
              initial={{ opacity: 0 }}
              animate={showContent ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              Randy's Automotive & Alignment delivers precision engineering and
              luxury automotive service in Tulsa, Oklahoma. Trust our certified
              mechanics for honest, reliable, and fast repairs.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={showContent ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <motion.button
                className="magnetic-button group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book Appointment
                </span>
              </motion.button>

              <motion.button
                className="chrome-button group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById('services')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Our Services
                </span>
              </motion.button>
            </motion.div>

            <motion.div
              className="mt-12 flex items-center justify-center gap-6 text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={showContent ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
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
                <span>4.9★ (94+ Reviews)</span>
              </div>
              <div className="h-4 w-px bg-gray-700" />
              <div className="flex items-center gap-2">
                <FiMapPin className="h-4 w-4 text-[#00d4ff]" />
                <span>Tulsa, Oklahoma</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: -10 }}
            animate={showContent ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <motion.div
              className="flex flex-col items-center gap-2 text-gray-500"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-xs uppercase tracking-wider">
                Scroll to explore
              </span>
              <FiArrowDown className="h-5 w-5" />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
