import { Package } from 'lucide-react'
import { waLink } from '../../config'
export const enquiryLink = (name) => waLink(`Hello Daksh Fitness & Nutrition, I am interested in purchasing ${name}. Please share availability and details.`)
export const ProductImage = ({ p, className = '' }) => p.image
  ? <img src={p.image} alt={`${p.brand} ${p.name}`} loading="lazy" className={`h-full w-full object-contain ${className}`} />
  : (
    <div className={`grid h-full w-full place-items-center bg-gradient-to-br from-steel via-char to-black p-4 text-center ${className}`} role="img" aria-label={`${p.name} – product image coming soon`}>
      <div><Package className="mx-auto mb-2 text-brand/70" size={34} /><p className="font-display text-2xl leading-none tracking-wide text-zinc-300">{p.brand}</p>
        <p className="mt-2 text-[10px] uppercase tracking-widest text-zinc-500">Product image coming soon</p></div>
    </div>)
