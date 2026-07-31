import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type {
  ContactInfo,
  FAQItem,
  Service,
  Statistic,
  Testimonial,
} from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const SERVICES: Service[] = [
  {
    id: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    description: 'Advanced computerized diagnostics to identify and resolve engine issues quickly.',
    icon: '🔧',
    color: '#00d4ff',
  },
  {
    id: 'wheel-alignment',
    title: 'Wheel Alignment',
    description: 'Precision alignment using state-of-the-art equipment for optimal tire wear and handling.',
    icon: '🎯',
    color: '#00d4ff',
  },
  {
    id: 'brake-repair',
    title: 'Brake Repair',
    description: 'Complete brake service including pads, rotors, calipers, and fluid replacement.',
    icon: '🛑',
    color: '#00d4ff',
  },
  {
    id: 'oil-change',
    title: 'Oil Change',
    description: 'Premium synthetic and conventional oil changes with filter replacement.',
    icon: '🛢️',
    color: '#00d4ff',
  },
  {
    id: 'suspension',
    title: 'Suspension',
    description: 'Full suspension repair and replacement for a smooth, stable ride.',
    icon: '🔄',
    color: '#00d4ff',
  },
  {
    id: 'engine-repair',
    title: 'Engine Repair',
    description: 'Comprehensive engine repair and rebuild services for all makes and models.',
    icon: '⚙️',
    color: '#00d4ff',
  },
  {
    id: 'vehicle-inspection',
    title: 'Vehicle Inspection',
    description: 'Thorough multi-point inspection to ensure your vehicle is road-ready.',
    icon: '🔍',
    color: '#00d4ff',
  },
  {
    id: 'preventive-maintenance',
    title: 'Preventive Maintenance',
    description: 'Scheduled maintenance to keep your vehicle running at peak performance.',
    icon: '📋',
    color: '#00d4ff',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Michael Rodriguez',
    rating: 5,
    comment: 'Best automotive service I\'ve ever experienced. The team at Randy\'s truly cares about your vehicle. My car has never run better!',
    date: '2024-06-15',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    rating: 5,
    comment: 'Finally found a shop I can trust. Fair pricing, honest mechanics, and fast service. Highly recommend!',
    date: '2024-05-22',
  },
  {
    id: '3',
    name: 'David Thompson',
    rating: 5,
    comment: 'The alignment service was incredible. My car drives straight as an arrow now. These guys know their stuff.',
    date: '2024-04-10',
  },
  {
    id: '4',
    name: 'Jennifer Martinez',
    rating: 5,
    comment: 'Outstanding customer service and quality work. My brakes are silent and the car feels brand new.',
    date: '2024-06-01',
  },
  {
    id: '5',
    name: 'Robert Johnson',
    rating: 5,
    comment: 'Been coming here for 3 years. Never had a problem. Honest, reliable, and the best in Tulsa.',
    date: '2024-03-18',
  },
]

export const STATISTICS: Statistic[] = [
  {
    id: '1',
    value: '4.9',
    label: 'Google Rating',
    description: 'Based on 94+ verified reviews',
  },
  {
    id: '2',
    value: '15+',
    label: 'Years Experience',
    description: 'Serving Tulsa since 2009',
  },
  {
    id: '3',
    value: '5000+',
    label: 'Vehicles Serviced',
    description: 'Happy customers across Oklahoma',
  },
  {
    id: '4',
    value: '24/7',
    label: 'Emergency Service',
    description: '24-hour roadside assistance',
  },
]

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'How often should I get an oil change?',
    answer: 'We recommend oil changes every 3,000-5,000 miles for conventional oil, or every 7,500-10,000 miles for synthetic oil. Your owner\'s manual has specific recommendations for your vehicle.',
  },
  {
    id: '2',
    question: 'What are the signs I need an alignment?',
    answer: 'If your car pulls to one side, your steering wheel is off-center, or your tires show uneven wear, you likely need an alignment. We recommend alignments every 10,000 miles or annually.',
  },
  {
    id: '3',
    question: 'How do I know if my brakes need service?',
    answer: 'Listen for squealing or grinding noises, feel for vibrations when braking, or notice longer stopping distances. If you experience any of these, schedule a brake inspection immediately.',
  },
  {
    id: '4',
    question: 'Do you offer loaner vehicles?',
    answer: 'Yes, we provide complimentary loaner vehicles for customers who need them during service. Just let us know when scheduling your appointment.',
  },
  {
    id: '5',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, cash, checks, and financing options through our partners. Contact us for details on payment plans.',
  },
]

export const CONTACT_INFO: ContactInfo = {
  phone: '(918) 555-0123',
  email: 'info@randysautomotive.com',
  address: '1234 S. Harvard Ave, Tulsa, OK 74104',
  hours: 'Mon-Fri: 7:30 AM - 6:00 PM | Sat: 8:00 AM - 4:00 PM',
}
