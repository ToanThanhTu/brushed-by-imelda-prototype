// Content for the Soft Luxe site: a freelance MAKEUP ARTIST.
// Studio basics (artist name, city, email...) come from ../../shared/content.
// Everything in [brackets] is a placeholder to replace with real details.

export type LuxePage = 'home' | 'about' | 'services' | 'gallery' | 'contact'

export const brand = {
  name: 'Brushed by Imelda',
  prefix: 'Brushed by',
  artist: 'Imelda',
  descriptor: 'Makeup Artist',
}

export const navItems: { id: LuxePage; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
]

/** Link to a Soft Luxe page; keeps the design switcher on "Soft Luxe". */
export const pageHref = (page: LuxePage) => (page === 'home' ? '?design=luxe' : `?design=luxe&page=${page}`)

/** Placeholder photo tones: skin, blush, lip and highlight shades. */
export const tones = {
  porcelain: '#F3E4D9',
  ivory: '#EAD3C2',
  sand: '#D9B79C',
  honey: '#C4916A',
  caramel: '#A56E4A',
  chestnut: '#7E5038',
  espresso: '#4E3226',
  blush: '#E5B3AA',
  rose: '#C98088',
  berry: '#8C3F52',
  mauve: '#7A4A57',
  champagne: '#E9D5B5',
  bronze: '#A9784F',
  linen: '#EBDFD6',
}

/** Skin-tone range shown as round makeup pans. */
export const skinSwatches = [
  { label: 'Porcelain', tone: '#F4E1D4' },
  { label: 'Fair', tone: '#EBCDB9' },
  { label: 'Light', tone: '#DDB497' },
  { label: 'Light medium', tone: '#CFA07F' },
  { label: 'Medium', tone: '#BD8A65' },
  { label: 'Tan', tone: '#A8744F' },
  { label: 'Deep tan', tone: '#8C5A3C' },
  { label: 'Deep', tone: '#6E4430' },
  { label: 'Rich', tone: '#553326' },
  { label: 'Ebony', tone: '#3E251C' },
]

/** Small decorative palette: blush, lip and highlight shades. */
export const accentSwatches = ['#E5B3AA', '#C98088', '#8C3F52', '#E9D5B5', '#A9784F']

export const signatureServices = [
  {
    name: 'Bridal',
    text: 'A calm, unhurried morning and a look that lasts from the first look to the last dance. Trial included.',
    price: 'from [PRICE]',
    tone: tones.ivory,
    caption: 'Photo: bridal portrait',
  },
  {
    name: 'Occasion',
    text: 'Soft glam or full glam for galas, birthdays, graduations and every evening worth dressing up for.',
    price: 'from [PRICE]',
    tone: tones.rose,
    caption: 'Photo: evening glam',
  },
  {
    name: 'Editorial',
    text: 'Camera-ready makeup for photoshoots, campaigns and film, with on-set touch-ups throughout.',
    price: 'day rate on request',
    tone: tones.bronze,
    caption: 'Photo: editorial look',
  },
]

export const experienceSteps = [
  { numeral: 'I', title: 'Consult', text: 'We talk through your skin, your outfit, the setting and the feeling you want to have.' },
  { numeral: 'II', title: 'Prepare', text: 'Skin prep tailored to you, so everything that follows sits smoothly and lasts.' },
  { numeral: 'III', title: 'Create', text: 'Your look, built in layers, checked in daylight and adjusted until it feels right.' },
  { numeral: 'IV', title: 'Finish', text: 'Set to last, with a touch-up plan for the day so you never have to think about it.' },
]

export const kitPromises = [
  'Brushes cleaned and sanitised between every client',
  'Single-use mascara wands, sponges and lip applicators',
  'Foundations and concealers for every skin tone, undertone and type',
  'Skin-first products from [your favourite brands]',
]

export const testimonials = [
  { quote: '[A few words from a bride about how she felt on the day.]', name: '[Client name], bride' },
  { quote: '[A short line about how long the makeup lasted and how it photographed.]', name: '[Client name], event' },
  { quote: '[A sentence from a photographer or brand you have worked with.]', name: '[Name], photographer' },
]

export const values = [
  { numeral: 'I', title: 'Skin first', text: 'Healthy, prepped skin is the base of every look. Less product, better result.' },
  { numeral: 'II', title: 'Enhance, never mask', text: 'You should look in the mirror and recognise yourself, only more luminous.' },
  { numeral: 'III', title: 'Calm on the day', text: 'Timings planned to the minute, so your morning feels like the best part.' },
]

export const credentials = [
  { title: '[Professional makeup diploma]', detail: '[Academy], [Year]' },
  { title: '[Bridal makeup certification]', detail: '[Academy or educator], [Year]' },
  { title: '[Featured in / worked with]', detail: '[Publication, brand or production]' },
]

export type MenuItem = { name: string; text?: string; duration: string; price: string }
export type MenuCategory = { id: string; title: string; intro: string; items: MenuItem[] }

export const menu: MenuCategory[] = [
  {
    id: 'bridal',
    title: 'Bridal',
    intro: 'Every bridal booking begins with a trial, so the look is perfected long before the day.',
    items: [
      { name: 'Bridal trial', text: 'A full run-through of your look, with time to refine it.', duration: '90 min', price: '[PRICE]' },
      { name: 'Wedding day makeup', text: 'Your finalised look, with lashes and a touch-up kit.', duration: '75 min', price: '[PRICE]' },
      { name: 'Trial + wedding day', text: 'The complete bridal package.', duration: '2 sessions', price: '[PRICE]' },
      { name: 'Bridal party', text: 'Bridesmaids, mothers and guests, per person.', duration: '45 min', price: '[PRICE]' },
      { name: 'Stay for touch-ups', text: 'I stay through ceremony and photos.', duration: 'per hour', price: '[PRICE]' },
    ],
  },
  {
    id: 'occasion',
    title: 'Occasion',
    intro: 'For evenings, events and celebrations, in the studio or at your home or hotel.',
    items: [
      { name: 'Soft glam', text: 'Fresh, glowing and polished.', duration: '60 min', price: '[PRICE]' },
      { name: 'Full glam', text: 'Sculpted skin, defined eyes, a statement lip.', duration: '75 min', price: '[PRICE]' },
      { name: 'Lashes', text: 'Individual or strip lashes, added to any look.', duration: '+10 min', price: '+[PRICE]' },
    ],
  },
  {
    id: 'editorial',
    title: 'Editorial & commercial',
    intro: 'Photoshoots, campaigns, film and TV. Rates include kit and on-set touch-ups.',
    items: [
      { name: 'Half day', text: 'Up to [4] hours on set.', duration: 'half day', price: '[PRICE]' },
      { name: 'Full day', text: 'Up to [8] hours on set.', duration: 'full day', price: '[PRICE]' },
      { name: 'Personal headshots', text: 'One look, camera-ready.', duration: '45 min', price: '[PRICE]' },
    ],
  },
  {
    id: 'lessons',
    title: 'Lessons',
    intro: 'Learn the techniques that work for your face, with your own products.',
    items: [
      { name: 'One-to-one makeup lesson', text: 'Everyday and evening looks, step by step.', duration: '2 hours', price: '[PRICE]' },
      { name: 'Makeup bag edit', text: 'What to keep, what to replace and how to use it.', duration: '90 min', price: '[PRICE]' },
    ],
  },
]

export const extras = [
  { name: 'Travel to your location', price: '[PRICE / zone]' },
  { name: 'Early start (before [7:00])', price: '+[PRICE]' },
]

export const policies = [
  { title: 'Retainer', text: 'A non-refundable retainer of [AMOUNT] secures your date and is taken off your final balance.' },
  { title: 'Changes & cancellations', text: 'Occasion bookings can be moved with [48 hours] notice. Wedding dates follow the terms in your booking agreement.' },
  { title: 'Travel & early starts', text: 'I travel to homes, hotels and venues. Travel and early-start fees are confirmed in your quote.' },
  { title: 'Skin & allergies', text: 'Let me know about sensitivities or allergies when you book. A patch test can be arranged before your date.' },
]

export type LuxeCategory = 'bridal' | 'editorial' | 'occasion' | 'natural'

export const galleryFilters: { id: 'all' | LuxeCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'occasion', label: 'Occasion' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'natural', label: 'Natural' },
]

export const categoryLabel: Record<LuxeCategory, string> = {
  bridal: 'Bridal',
  occasion: 'Occasion',
  editorial: 'Editorial',
  natural: 'Natural',
}

export type LuxeWork = { id: string; title: string; category: LuxeCategory; tone: string; image?: string }

export const works: LuxeWork[] = [
  { id: 'garden', title: 'Garden wedding glow', category: 'bridal', tone: tones.ivory },
  { id: 'berry', title: 'Berry-stained lip', category: 'editorial', tone: tones.berry },
  { id: 'dewy', title: 'Dewy, skin-first', category: 'natural', tone: tones.sand },
  { id: 'gala', title: 'Gala soft glam', category: 'occasion', tone: tones.rose },
  { id: 'civil', title: 'City hall elegance', category: 'bridal', tone: tones.champagne },
  { id: 'bronze', title: 'Sculpted bronze', category: 'editorial', tone: tones.bronze },
  { id: 'freckles', title: 'Freckles on show', category: 'natural', tone: tones.honey },
  { id: 'evening', title: 'Evening smoky eye', category: 'occasion', tone: tones.espresso },
  { id: 'veil', title: 'Under the veil', category: 'bridal', tone: tones.porcelain },
  { id: 'campaign', title: 'Campaign close-up', category: 'editorial', tone: tones.chestnut },
  { id: 'birthday', title: 'Birthday glow', category: 'occasion', tone: tones.blush },
  { id: 'nomakeup', title: 'The "no-makeup" makeup', category: 'natural', tone: tones.caramel },
]

export const availability = [
  { label: 'Studio appointments', value: '[Tue – Sat]' },
  { label: 'Weddings & events', value: '7 days, by booking' },
  { label: 'Earliest start', value: '[05:30]' },
]

export const bookingSteps = [
  { numeral: 'I', title: 'Enquire', text: 'Share your date, location and the look you have in mind.' },
  { numeral: 'II', title: 'Consult & trial', text: 'We confirm details, secure your date and perfect your look.' },
  { numeral: 'III', title: 'Your day', text: 'I arrive early, set up quietly and you simply sit back.' },
]

export const faqs = [
  {
    q: 'Do you travel to the venue?',
    a: 'Yes. I work in my studio in [Neighbourhood] and on location across [Your City] and [surrounding areas]. Travel is quoted based on distance.',
  },
  {
    q: 'Do I need a bridal trial?',
    a: 'I always recommend one. It is relaxed time to try ideas, test longevity and make sure you feel completely like yourself on the day.',
  },
  {
    q: 'How far ahead should I book?',
    a: 'Wedding dates often book [6–12 months] ahead, especially in peak season. Occasion bookings are usually fine [1–2 weeks] before.',
  },
  {
    q: 'Will the makeup last all day?',
    a: 'Skin prep, layering and setting are planned for your skin type and the length of your day, and I can stay for touch-ups if you would like.',
  },
  {
    q: 'What if I have sensitive skin?',
    a: 'Tell me when you book. I adapt products for sensitive and reactive skin and can arrange a patch test beforehand.',
  },
]
