import { CATEGORIES } from '../../data/supplements'
const chip = (on) => `shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${on ? 'border-brand bg-brand text-white' : 'border-white/15 text-zinc-300 hover:border-white'}`
export default function ProductFilters({ f, set, brands, clear, count }) {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Categories">
        <button className={chip(f.category === 'all')} onClick={() => set({ category: 'all', brand: 'all' })}>All Products</button>
        {CATEGORIES.map((c) => <button key={c.id} className={chip(f.category === c.id)} onClick={() => set({ category: c.id, brand: 'all' })}>{c.label}</button>)}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Brands">
        <button className={chip(f.brand === 'all')} onClick={() => set({ brand: 'all' })}>All Brands</button>
        {brands.map((b) => <button key={b} className={chip(f.brand === b)} onClick={() => set({ brand: b })}>{b}</button>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">{count} product{count !== 1 && 's'} found</p>
        <div className="flex items-center gap-3">
          <select value={f.sort} onChange={(e) => set({ sort: e.target.value })} aria-label="Sort products" className="rounded-full border border-white/15 bg-char px-4 py-2 text-sm outline-none focus:border-brand">
            <option value="az">Alphabetical A–Z</option><option value="za">Alphabetical Z–A</option>
          </select>
          <button onClick={clear} className="rounded-full border border-brand px-4 py-2 text-sm text-brand transition hover:bg-brand hover:text-white">Clear Filters</button>
        </div>
      </div>
    </div>
  )
}
