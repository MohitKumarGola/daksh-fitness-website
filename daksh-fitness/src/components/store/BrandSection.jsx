import { BRANDS, PRODUCTS } from '../../data/supplements'
import { Reveal, SectionHead } from '../ui'
export default function BrandSection({ onPick }) {
  return (
    <section className="bg-char py-16"><div className="mx-auto max-w-7xl px-5">
      <SectionHead eyebrow="TOP NAMES" title="SHOP BY BRAND" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Object.entries(BRANDS).map(([b, m], i) => { const n = PRODUCTS.filter((p) => p.brand === b).length
          return (<Reveal key={b} y={20} delay={(i % 4) * .06}>
            <button onClick={() => onPick(b)} disabled={!n} className="w-full rounded-2xl border border-white/10 bg-ink p-5 text-center transition hover:-translate-y-1 hover:border-brand disabled:opacity-40">
              <p className="font-display text-3xl tracking-wide">{b}</p>
              {m.maker && <p className="mt-1 text-[11px] text-zinc-500">{m.maker}</p>}
              <p className="mt-2 text-xs uppercase tracking-widest text-brand">{n ? `${n} product${n > 1 ? 's' : ''}` : 'Ask us'}</p>
            </button></Reveal>) })}
      </div></div></section>
  )
}
