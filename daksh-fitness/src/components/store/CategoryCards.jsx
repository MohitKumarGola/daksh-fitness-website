import { Dumbbell, FlaskConical, Scale, Fish, Pill, Zap } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../../data/supplements'
import { Reveal, SectionHead } from '../ui'
const icons = { whey: Dumbbell, creatine: FlaskConical, mass: Scale, fish: Fish, multi: Pill, pre: Zap }
export default function CategoryCards({ onPick }) {
  return (
    <section className="py-16"><div className="mx-auto max-w-7xl px-5">
      <SectionHead eyebrow="BROWSE" title="SHOP BY CATEGORY" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {CATEGORIES.map((c, i) => { const I = icons[c.id]; const n = PRODUCTS.filter((p) => p.category === c.id).length
          return (<Reveal key={c.id} delay={(i % 3) * .08} y={20}>
            <button onClick={() => onPick(c.id)} className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-steel to-char p-6 text-left transition hover:-translate-y-1 hover:border-brand">
              <I className="mb-6 text-brand transition group-hover:scale-110" size={40} />
              <h3 className="font-display text-2xl tracking-wide sm:text-3xl">{c.label}</h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">{n} product{n > 1 && 's'}</p>
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
            </button></Reveal>) })}
      </div></div></section>
  )
}
