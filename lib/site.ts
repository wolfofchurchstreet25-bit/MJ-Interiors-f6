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
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171441%20%281%29~2-G2AObTDbllQ1VaNM8c6nZxmXCue655.jpg', title: 'Bright Entryway', description: 'A welcoming first impression with clean lines and layered lighting.' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171112%20%281%29-rLDd0TNd7Be9zZyk6NRkiB4jNaU9CJ.png', title: 'Warm Living Room', description: 'A comfortable gathering space grounded in warm wood and soft light.' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171504%20%281%29~2-XEQl0kjZgvd1zPowravSN1eVY8eoxr.jpg', title: 'Family Lounge', description: 'An easy-going family room designed for everyday comfort.' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171106%20%281%29-PrS1X2cwN3DcNyxfqmWfqjEgE0Autq.png', title: 'Glass Wardrobe', description: 'A sleek wardrobe detail balancing storage and a sense of openness.' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171549%20%281%29%20%281%29~2-uwFovnDhZxgG9ocokkoOWPnmuRuwCY.jpg', title: 'Statement Bedroom' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171216%20%281%29%20%281%29-vlz7qZdom85tMV79Lbl0sAgMV5l6OG.png', title: 'Turquoise Kitchen' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171602~2-iEHit2Nf1uvefSYWahal1DcDKbnf79.jpg', title: 'Blue Sofa Lounge' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171206%20%281%29-kF3ykHTvtpuFpPMiROaNwg8gYRndIe.png', title: 'Classic Kitchen' },
  ],
  modelingProjects: [
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171313%20%281%29-e92TJuD5MRdNDUb7ImabQBff4HxOfg.png', title: 'Bedroom 3D model' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20261024-171211%20%281%29-v6nnfBYG5nGGTCdlvZOp7qqJyHPMDV.png', title: 'Kitchen 3D model' },
  ],
}
