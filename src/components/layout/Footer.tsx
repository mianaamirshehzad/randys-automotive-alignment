import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'
import { CONTACT_INFO } from '@/utils/data'

const footerLinks = [
  {
    title: 'Services',
    links: [
      'Auto Repair',
      'Wheel Alignment',
      'Brake Repair',
      'Oil Change',
      'Suspension',
      'Engine Diagnostics',
      'Vehicle Inspection',
      'Preventive Maintenance',
    ],
  },
  {
    title: 'Company',
    links: ['About', 'Our Process', 'Testimonials', 'FAQ', 'Contact'],
  },
  {
    title: 'Hours',
    links: [
      'Monday - Friday: 7:30 AM - 6:00 PM',
      'Saturday: 8:00 AM - 4:00 PM',
      'Sunday: Closed',
      'Emergency Service Available',
    ],
  },
]

const socialLinks = [
  { icon: <FiFacebook className="h-5 w-5" />, href: '#', label: 'Facebook' },
  { icon: <FiTwitter className="h-5 w-5" />, href: '#', label: 'Twitter' },
  { icon: <FiInstagram className="h-5 w-5" />, href: '#', label: 'Instagram' },
  { icon: <FiLinkedin className="h-5 w-5" />, href: '#', label: 'LinkedIn' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#000000]">
      <div className="absolute inset-0 carbon-fibre opacity-30" />

      <div className="relative container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#0066cc]" />
                <div className="absolute inset-1.5 rounded-full bg-[#000000] flex items-center justify-center">
                  <span className="font-display text-lg font-bold text-white">R</span>
                </div>
              </div>
              <div>
                <span className="font-display text-xl font-bold text-white">RANDYS</span>
                <span className="block text-sm text-gray-500">Automotive Alignment</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium automotive repair and alignment services in Tulsa, Oklahoma.
              Trusted by 5000+ customers since 2009.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 transition-all hover:border-[#00d4ff]/30 hover:text-[#00d4ff]"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-4">
              <h3 className="font-display text-lg font-bold text-white">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href={
                        column.title === 'Company' && link === 'About'
                          ? '#about'
                          : column.title === 'Company' && link === 'Our Process'
                          ? '#process'
                          : column.title === 'Company' && link === 'Testimonials'
                          ? '#testimonials'
                          : column.title === 'Company' && link === 'FAQ'
                          ? '#faq'
                          : column.title === 'Company' && link === 'Contact'
                          ? '#contact'
                          : '#'
                      }
                      className="text-gray-400 text-sm hover:text-[#00d4ff] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <FiPhone className="h-4 w-4 text-[#00d4ff]" />
                <span>{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMail className="h-4 w-4 text-[#00d4ff]" />
                <span>{CONTACT_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMapPin className="h-4 w-4 text-[#00d4ff]" />
                <span>Tulsa, OK</span>
              </div>
            </div>
            <div className="text-center text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} Randys Automotive Alignment. All rights reserved.</p>
              <p className="mt-1">Licensed & Insured | ASE Certified Technicians</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/30 to-transparent" />
    </footer>
  )
}
