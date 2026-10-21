const whatsappNumber = '917411602736'
const whatsappMessage = 'Hi MJ Interiors, I’d like to enquire about a project.'
const address =
  "Shop Number: 4, Koppa Rd, opp. to St. Antony's School, Begur Road, Yelenahalli, Akshayanagar, Bengaluru-560114"

export const site = {
  name: 'MJ Interiors',
  tagline: 'Thoughtful, liveable interiors for homes and workspaces in Bengaluru.',
  address,
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  hours: [
    { days: 'Monday (Pargat Diwas)', time: '9 am – 7 pm' },
    { days: 'Tuesday – Sunday', time: '9 am – 7 pm' },
  ],
  hoursNote: 'Hours might differ.',
  services: [
    {
      title: 'Interior Designing',
      description:
        'Complete interior design for homes and commercial spaces, from layout and materials to furniture and finishing touches.',
    },
    {
      title: 'Kitchen & bathroom planning',
      description:
        'Detailed layouts, material selection and joinery drawings for the hardest-working rooms.',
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
    { src: '/images/project-1.png', title: 'Oak & Travertine Kitchen' },
    { src: '/images/project-2.png', title: 'Linen Bedroom' },
    { src: '/images/project-3.png', title: 'Stone Bathroom' },
    { src: '/images/project-4.png', title: 'Round Table Dining' },
    { src: '/images/project-5.png', title: 'Corner Café' },
    { src: '/images/project-6.png', title: 'Reading Nook' },
    { src: '/images/project-7.png', title: 'Arched Entryway' },
    { src: '/images/project-8.png', title: 'Loft Living' },
  ],
}
