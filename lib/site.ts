const whatsappNumber = '447700900123'
const whatsappMessage = "Hi Halden Studio, I'd like to enquire about a project."
const address = '14 Ash Lane, Shoreditch, London E2 7DJ'

export const site = {
  name: 'Halden Studio',
  tagline: 'Quiet, considered interiors for homes and small spaces.',
  address,
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  instagramUrl: 'https://instagram.com/haldenstudio',
  instagramHandle: '@haldenstudio',
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  hours: [
    { days: 'Monday – Friday', time: '9:00 – 18:00' },
    { days: 'Saturday', time: '10:00 – 16:00, by appointment' },
    { days: 'Sunday', time: 'Closed' },
  ],
  services: [
    {
      title: 'Full interior design',
      description: 'Concept to completion for whole homes, including layout, finishes, furniture and styling.',
    },
    {
      title: 'Room refresh',
      description: 'A focused redesign of a single room with a clear shopping list and styling plan.',
    },
    {
      title: 'Kitchen & bathroom planning',
      description: 'Detailed layouts, material selection and joinery drawings for the hardest-working rooms.',
    },
    {
      title: 'Commercial spaces',
      description: 'Cafés, studios and boutique retail designed to feel calm, welcoming and on-brand.',
    },
    {
      title: 'Design consultation',
      description: 'A two-hour session at your space with practical advice you can act on straight away.',
    },
  ],
  projects: [
    { src: '/images/project-1.png', title: 'Oak & Travertine Kitchen', location: 'Hackney' },
    { src: '/images/project-2.png', title: 'Linen Bedroom', location: 'Islington' },
    { src: '/images/project-3.png', title: 'Stone Bathroom', location: 'Clapton' },
    { src: '/images/project-4.png', title: 'Round Table Dining', location: 'Peckham' },
    { src: '/images/project-5.png', title: 'Corner Café', location: 'Bethnal Green' },
    { src: '/images/project-6.png', title: 'Reading Nook', location: 'Stoke Newington' },
    { src: '/images/project-7.png', title: 'Arched Entryway', location: 'Highbury' },
    { src: '/images/project-8.png', title: 'Warehouse Loft', location: 'Shoreditch' },
  ],
}
