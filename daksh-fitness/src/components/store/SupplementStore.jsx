import { useMemo, useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { PRODUCTS, CATEGORIES, BRANDS } from '../../data/supplements'
import { SectionHead, Reveal } from '../ui'
import { waLink, GENERAL_MSG } from '../../config'
import SupplementNavbar from './SupplementNavbar'
import SupplementHero from './SupplementHero'
import CategoryCards from './CategoryCards'
import BrandSection from './BrandSection'
import ProductFilters from './ProductFilters'
import ProductGrid from './ProductGrid'
import ProductCard from './ProductCard'
import ProductDetails from './ProductDetails'
import SupplementFooter, { WhyChoose } from './SupplementFooter'

const INIT = { category: 'all', brand: 'all', sort: 'az' }
export default function SupplementStore() {
  const [f, setF] = useState(INIT)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(null)
  const set = (patch) => setF((x) => ({ ...x, ...patch }))
  const close = useCallback(() => setOpen(null), [])
  const toGrid = () => setTimeout(() => document.getElementById('all-products')?.scrollIntoView({ behavior: 'smooth' }), 50)
  const brands = useMemo(() => Object.keys(BRANDS).filter((b) => PRODUCTS.some((p) => p.brand === b && (f.category === 'all' || p.category === f.category))), [f.category])
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return PRODUCTS.filter((p) => (f.category === 'all' || p.category === f.category) && (f.brand === 'all' || p.brand === f.brand)
      && (!s || `${p.name} ${p.brand} ${BRANDS[p.brand]?.maker || ''} ${p.flavour}`.toLowerCase().includes(s)))
      .sort((a, b) => f.sort === 'az' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))
  }, [f, q])
  const clear = () => { setF(INIT); setQ('') }
  return (
    <div className="min-h-screen bg-ink">
      <SupplementNavbar query={q} setQuery={setQ} onSearch={toGrid} />
      <SupplementHero onShop={toGrid} />
      <CategoryCards onPick={(c) => { set({ category: c, brand: 'all' }); toGrid() }} />
      <BrandSection onPick={(b) => { setF({ ...INIT, brand: b }); toGrid() }} />
      <section className="py-16"><div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="BEST PICKS" title="FEATURED PRODUCTS" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">{PRODUCTS.filter((p) => p.featured).slice(0, 8).map((p) => <Reveal key={p.id} y={20}><ProductCard p={p} onOpen={setOpen} /></Reveal>)}</div>
      </div></section>
      <section id="all-products" className="scroll-mt-20 bg-char py-16"><div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="THE FULL RANGE" title="ALL SUPPLEMENTS" />
        <ProductFilters f={f} set={set} brands={brands} clear={clear} count={list.length} />
        <ProductGrid products={list} onOpen={setOpen} />
        <p className="mt-10 text-center text-zinc-400">Can’t find what you need? <a href={waLink('Hello Daksh Fitness & Nutrition, I am looking for a supplement. Please share availability and details.')} target="_blank" rel="noreferrer" className="text-brand underline">Ask us on WhatsApp</a></p>
      </div></section>
      <WhyChoose />
      <SupplementFooter />
      <a href={waLink(GENERAL_MSG.replace('membership plans', 'supplements'))} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp" className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-lg transition hover:scale-110"><MessageCircle /></a>
      <AnimatePresence>{open && <ProductDetails p={open} onClose={close} />}</AnimatePresence>
    </div>
  )
}
