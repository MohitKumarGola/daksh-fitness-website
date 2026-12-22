import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, MessageCircle } from 'lucide-react'
import { catLabel, BRANDS } from '../../data/supplements'
import { ProductImage, enquiryLink } from './StoreShared'
export default function ProductDetails({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'; window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [onClose])
  const rows = [['Brand', p.brand + (BRANDS[p.brand]?.maker ? ` (${BRANDS[p.brand].maker})` : '')], ['Category', catLabel(p.category)], p.flavour && ['Flavour', p.flavour], p.weight && ['Pack size', p.weight], ...p.specifications].filter(Boolean)
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/85 p-3" role="dialog" aria-modal="true" aria-label={p.name}>
      <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-ink md:grid-cols-2">
        <button onClick={onClose} className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2" aria-label="Close"><X /></button>
        <div className="aspect-square bg-steel p-4 md:aspect-auto md:min-h-[420px]"><ProductImage p={p} /></div>
        <div className="p-6">
          <p className="font-display text-xl tracking-widest text-brand">{p.brand}</p>
          <h2 className="mt-1 text-2xl font-bold leading-snug">{p.name}</h2>
          <p className="mt-3 text-sm text-zinc-300">{p.description}</p>
          {p.sizes.length > 0 && <div className="mt-4"><p className="text-xs uppercase tracking-widest text-zinc-500">Available sizes</p><div className="mt-2 flex flex-wrap gap-2">{p.sizes.map((s) => <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs">{s}</span>)}</div></div>}
          <dl className="mt-5 divide-y divide-white/10 border-y border-white/10 text-sm">
            {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-2 py-2"><dt className="text-zinc-500">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <p className="mt-4 text-xs text-zinc-500">Details are based on public brand/retailer listings. Please confirm flavour, size and availability with us before ordering.</p>
          <a href={enquiryLink(p.name)} target="_blank" rel="noreferrer" className="btn btn-red mt-5 w-full"><MessageCircle size={20} /> Enquire on WhatsApp</a>
        </div>
      </motion.div>
    </motion.div>
  )
}
