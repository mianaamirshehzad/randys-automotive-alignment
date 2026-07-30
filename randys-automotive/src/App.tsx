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
import { CustomCursor } from '@/components/ui/CustomCursor'
import { FloatingCallButton, StickyCTA, EmergencyBanner, CallToActionSection } from '@/components/ui/CTAs'
import { CompactBookingForm } from '@/components/ui/CTAs'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isLoading ? 'hidden' : ''
  }, [isLoading])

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
          <CustomCursor />
          <HeroSection />
          <AboutSection />

          <section className="relative py-12 md:py-16">
            <div className="container mx-auto px-6">
              <EmergencyBanner />
              <CallToActionSection
                title="Need Expert Auto Repair?"
                subtitle="Schedule your appointment today and experience Tulsa's most trusted automotive service. Same-day appointments available."
                primaryText="Book Appointment"
                secondaryText="Call (918) 555-0123"
              />
            </div>
          </section>

          <ServicesSection />

          <section className="relative py-12 md:py-16">
            <div className="container mx-auto px-6">
              <CallToActionSection
                title="Get a Free Estimate"
                subtitle="Tell us about your vehicle and we'll provide a detailed quote. No hidden fees, no surprises."
                primaryText="Request Estimate"
                secondaryText="Call Now"
              />
            </div>
          </section>

          <WhyChooseSection />
          <TestimonialsSection />

          <section className="relative py-12 md:py-16">
            <div className="container mx-auto px-6">
              <CallToActionSection
                title="Schedule Your Vehicle Inspection"
                subtitle="Comprehensive multi-point inspection by ASE-certified technicians."
                primaryText="Schedule Inspection"
                secondaryText="Call (918) 555-0123"
              />
            </div>
          </section>

          <StatisticsSection />
          <FAQSection />
          <ProcessSection />

          <section className="relative py-12 md:py-16">
            <div className="container mx-auto px-6 max-w-3xl mx-auto text-center">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#00d4ff]/5 to-[#0066cc]/5 p-8 md:p-12">
                <motion.h3
                  className="font-display text-2xl md:text-3xl font-bold text-white mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  Quick Quote - Just Your Name & Phone
                </motion.h3>
                <motion.p
                  className="text-gray-300 mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  Leave your details and we'll call you back within 15 minutes
                </motion.p>
                <CompactBookingForm />
                <motion.div
                  className="mt-4 flex items-center justify-center gap-3 text-xs text-gray-500"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <span>4.9★ Rating</span>
                  <span>•</span>
                  <span>94+ Reviews</span>
                </motion.div>
              </div>
            </div>
          </section>

          <ContactSection />
          <Footer />
          <FloatingCallButton />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
