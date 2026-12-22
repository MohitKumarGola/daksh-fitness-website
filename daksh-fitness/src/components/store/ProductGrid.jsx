import ProductCard from './ProductCard'
export default function ProductGrid({ products, onOpen }) {
  if (!products.length) return <p className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-zinc-400">No products match your search. Try clearing the filters.</p>
  return <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{products.map((p) => <ProductCard key={p.id} p={p} onOpen={onOpen} />)}</div>
}
