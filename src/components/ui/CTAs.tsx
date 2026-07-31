import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPhone, FiMessageCircle, FiCalendar, FiX } from 'react-icons/fi'
import { CONTACT_INFO } from '@/utils/data'

export function FloatingCallButton() {
  const [isVisible, setIsVisible] = useState(true)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById('contact')
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect()
        setIsVisible(rect.top > window.innerHeight)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-8 right-8 z-40 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        >
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                className="mb-2 rounded-full bg-[#00d4ff] px-3 py-1 text-xs font-bold text-black"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                Call Now
              </motion.div>
            )}
          </AnimatePresence>

          <motion.a
            href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc] text-black shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all hover:scale-110 hover:shadow-[0_0_50px_rgba(0,212,255,0.6)]"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc] opacity-75 blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <FiPhone className="relative h-7 w-7 animate-pulse" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function StickyCTA() {
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-30 hidden md:block"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8, ease: 'easeOut' }}
    >
      <div className="relative mx-auto mb-6 max-w-5xl rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-4">
            <motion.div
              className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc]"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
            >
              <FiPhone className="h-6 w-6 text-black" />
            </motion.div>
            <div>
              <div className="font-bold text-white">Call Now: {CONTACT_INFO.phone}</div>
              <div className="text-xs text-gray-400">Mon-Fri: 7:30 AM - 6:00 PM | Same-Day Service</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.a
              href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
              className="magnetic-button text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiPhone className="h-4 w-4" />
              Call Now
            </motion.a>
            <motion.a
              href="#contact"
              className="chrome-button text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiCalendar className="h-4 w-4" />
              Book Online
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TrustBadge({ 
  icon, 
  text, 
  subtext 
}: { 
  icon: React.ReactNode
  text: string
  subtext: string
}) {
  return (
    <motion.div
      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00d4ff]/10 to-[#0066cc]/10 px-3 py-1.5 text-xs"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
      >
        {icon}
      </motion.div>
      <span className="font-medium text-white">{text}</span>
      <span className="text-gray-500">• {subtext}</span>
    </motion.div>
  )
}

export function CompactBookingForm() {
  const [formData, setFormData] = useState({ name: '', phone: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ name: '', phone: '' })
      const event = new Event('appointment-request')
      window.dispatchEvent(event)
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
        className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 transition-colors text-sm"
        placeholder="Your Name"
      />
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        required
        className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff]/50 transition-colors text-sm"
        placeholder="(918) 555-____"
      />
      <motion.button
        type="submit"
        disabled={isSubmitting}
        className="magnetic-button px-6 py-2.5 text-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isSubmitting ? 'Sending...' : 'Get Quote'}
      </motion.button>
    </form>
  )
}

export function EmergencyBanner() {
  return (
    <motion.div
      className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#ff0000]/20 to-[#cc0000]/20 border border-[#ff0000]/30 px-6 py-3 mb-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#ff0000]/10 to-[#cc0000]/10"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <div className="relative flex items-center justify-center gap-3 text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <FiPhone className="h-5 w-5 text-[#ff0000] animate-bounce" />
        </motion.div>
        <span className="font-bold text-white">
          24/7 Emergency Service Available • Call {CONTACT_INFO.phone}
        </span>
      </div>
    </motion.div>
  )
}

export function CallToActionSection({ 
  title, 
  subtitle, 
  primaryText = 'Book Appointment',
  secondaryText = 'Call Now'
}: { 
  title: string
  subtitle: string
  primaryText?: string
  secondaryText?: string
}) {
  return (
    <div className="relative rounded-3xl border border-white/10 bg-gradient-to-r from-[#00d4ff]/5 to-[#0066cc]/5 p-8 md:p-12 text-center">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#00d4ff]/5 to-[#0066cc]/5" />
      
      <motion.h3
        className="font-display text-2xl md:text-3xl font-bold text-white mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h3>
      
      <motion.p
        className="text-gray-300 mb-6 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        {subtitle}
      </motion.p>
      
      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <motion.a
          href="#contact"
          className="magnetic-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {primaryText}
        </motion.a>
        <motion.a
          href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
          className="chrome-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {secondaryText}
        </motion.a>
      </motion.div>
      
      <motion.div
        className="mt-6 flex items-center justify-center gap-4 text-xs text-gray-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <span>4.9★ Google Rating</span>
        <span>•</span>
        <span>94+ Reviews</span>
        <span>•</span>
        <span>Licensed & Insured</span>
      </motion.div>
    </div>
  )
}
