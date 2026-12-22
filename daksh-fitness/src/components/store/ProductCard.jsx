import { MessageCircle } from 'lucide-react'
import { catLabel, BRANDS } from '../../data/supplements'
import { ProductImage, enquiryLink } from './StoreShared'
export default function ProductCard({ p, onOpen }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-char transition duration-300 hover:-translate-y-1 hover:border-brand/70 hover:shadow-[0_12px_40px_rgba(237,23,31,.15)]">
      <button onClick={() => onOpen(p)} className="aspect-square overflow-hidden bg-steel p-2" aria-label={`View details of ${p.name}`}><ProductImage p={p} className="transition duration-500 group-hover:scale-105" /></button>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="font-display text-lg tracking-widest text-brand">{p.brand}</p>
        <h3 className="mt-0.5 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug sm:text-base">{p.name}</h3>
        <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">{catLabel(p.category)}</p>
        {(p.flavour || p.weight) && <p className="mt-2 line-clamp-2 text-xs text-zinc-400">{[p.flavour && `Flavour: ${p.flavour}`, p.weight && `Size: ${p.weight}`].filter(Boolean).join(' · ')}</p>}
        <div className="mt-auto grid gap-2 pt-4">
          <button onClick={() => onOpen(p)} className="rounded-full border border-white/25 py-2 text-sm font-medium transition hover:border-white hover:bg-white hover:text-ink">Product Details</button>
          <a href={enquiryLink(p.name)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1 rounded-full bg-brand py-2 text-sm font-semibold transition hover:bg-white hover:text-ink"><MessageCircle size={15} /> ENQUIRE NOW</a>
        </div>
      </div>
    </article>
  )
}
