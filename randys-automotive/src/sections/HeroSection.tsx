import { Suspense, useEffect, useState, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useMotionValue } from 'framer-motion'
import { FiArrowDown, FiPhone, FiMapPin } from 'react-icons/fi'
import { CarModel, GarageEnvironment } from '@/3d/CarModel'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Navigation } from '@/components/layout/Navigation'
import { CONTACT_INFO } from '@/utils/data'
import gsap from 'gsap'

export function HeroSection() {
  const [showContent, setShowContent] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!heroRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = heroRef.current!.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      mouseX.set(x * 10)
      mouseY.set(y * 10)
    }

    heroRef.current.addEventListener('mousemove', handleMouseMove)
    return () => heroRef.current?.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <>
      <ScrollProgress />
      <Navigation />

      <section ref={heroRef} id="hero" className="relative h-screen w-full overflow-hidden">
        <Canvas
          camera={{ position: [0, 1.5, 6], fov: 50 }}
          gl={{ antialias: true, alpha: true, shadowMap: true }}
        >
          <color attach="background" args={['#000000']} />
          <fog attach="fog" args={['#000000', 5, 30]} />
          <Suspense fallback={null}>
            <GarageEnvironment />
            <CarModel mouseX={mouseX} mouseY={mouseY} />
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
