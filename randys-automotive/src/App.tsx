import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { ServicesSection } from '@/sections/ServicesSection'
import { WhyChooseSection } from '@/sections/WhyChooseSection'
import { TestimonialsSection } from '@/sections/TestimonialsSection'
import { ProcessSection } from '@/sections/ProcessSection'
import { StatisticsSection, FAQSection } from '@/sections/StatisticsSection'
import { ContactSection } from '@/sections/ContactSection'
import { Footer } from '@/components/layout/Footer'
import { LoadingScreen } from '@/components/ui/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-[#000000] text-white overflow-x-hidden"
        >
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WhyChooseSection />
          <TestimonialsSection />
          <ProcessSection />
          <StatisticsSection />
          <FAQSection />
          <ContactSection />
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
