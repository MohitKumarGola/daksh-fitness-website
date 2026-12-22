import { Home, Search, MessageCircle } from 'lucide-react'
import { Link } from '../../router'
import { Logo } from '../ui'
import { waLink, GENERAL_MSG } from '../../config'
export default function SupplementNavbar({ query, setQuery, onSearch }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2">
        <Link to="/" className="flex shrink-0 items-center gap-1 text-sm text-zinc-300 hover:text-brand" aria-label="Back to Home"><Home size={18} /><span className="hidden sm:inline">Back to Home</span></Link>
        <div className="mx-1 hidden h-8 w-px bg-white/10 sm:block" />
        <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Supplement Store"><Logo size={34} /><span className="hidden font-display text-2xl tracking-widest md:inline">SUPPLEMENT <span className="text-brand">STORE</span></span></a>
        <form className="relative mx-auto min-w-0 flex-1 md:max-w-xl" onSubmit={(e) => { e.preventDefault(); onSearch() }} role="search">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products or brands" aria-label="Search products or brands"
            className="w-full rounded-full border border-white/15 bg-char py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand" />
        </form>
        <a href={waLink(GENERAL_MSG.replace('membership plans', 'supplements'))} target="_blank" rel="noreferrer" className="btn btn-red !gap-1 !rounded-full !px-4 !py-2 !text-base shrink-0"><MessageCircle size={16} /><span className="hidden sm:inline">Order</span></a>
      </div>
    </header>
  )
}
