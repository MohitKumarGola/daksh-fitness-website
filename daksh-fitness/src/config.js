export const GYM = {
  name: 'DAKSH FITNESS & NUTRITION',
  owner: 'Rahul Daksh',
  address: 'Govind Nagar, Near Kusum Vatika, Mathura, Uttar Pradesh',
  phoneDisplay: '8193006123',
  phoneTel: 'tel:+918193006123',
  whatsapp: '918193006123',
  instagram: 'https://www.instagram.com/dakshfitness_nutrition',
}
export const waLink = (msg) => `https://wa.me/${GYM.whatsapp}?text=${encodeURIComponent(msg)}`
export const GENERAL_MSG = 'Hello Daksh Fitness & Nutrition, I want to enquire about your membership plans.'
export const MAPS_Q = encodeURIComponent('Govind Nagar, Near Kusum Vatika, Mathura, Uttar Pradesh')
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_Q}`
export const MAP_EMBED = `https://maps.google.com/maps?q=${MAPS_Q}&output=embed`

// Images: drop files into src/assets (logo.*, hero.*, about.*) and src/assets/gallery/
const pick = (g) => Object.values(g)[0]
export const LOGO = pick(import.meta.glob('./assets/logo.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' }))
export const HERO = pick(import.meta.glob('./assets/hero.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }))
export const ABOUT = pick(import.meta.glob('./assets/about.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }))
export const MOTIVATION = pick(import.meta.glob('./assets/motivation.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }))
export const GALLERY = Object.entries(import.meta.glob('./assets/gallery/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b)).map(([, v]) => v)
