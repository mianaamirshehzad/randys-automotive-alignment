export interface Service {
  id: string
  title: string
  description: string
  icon: string
  color: string
}

export interface Testimonial {
  id: string
  name: string
  rating: number
  comment: string
  date: string
}

export interface Statistic {
  id: string
  value: string
  label: string
  description: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface VehiclePart {
  id: string
  name: string
  description: string
  position: [number, number, number]
}

export interface ContactInfo {
  phone: string
  email: string
  address: string
  hours: string
}
