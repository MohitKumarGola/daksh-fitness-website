import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from './ui'
import { Link, STORE } from '../router'
import { waLink, GENERAL_MSG } from '../config'

const links = [['Home', '#home'], ['About Us', '#about'], ['Programs', '#programs'], ['Gallery', '#gallery'], ['Membership', '#membership'], ['Contact', '#contact']]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-ink/95 backdrop-blur border-b border-white/10 py-2' : 'py-4'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" aria-label="Home"><Logo /></a>
        <ul className="hidden lg:flex items-center gap-8">
          {links.map(([n, h]) => (
            <li key={h}><a href={h} className="font-display text-xl tracking-widest text-zinc-300 hover:text-brand transition-colors">{n}</a></li>
          ))}
          <li><Link to={STORE} className="font-display text-xl tracking-widest text-brand transition-colors hover:text-white">Supplement Store</Link></li>
        </ul>
        <div className="flex items-center gap-3">
          <a href={waLink(GENERAL_MSG)} target="_blank" rel="noreferrer" className="btn btn-red !py-2 !px-5 !text-lg">Join Now</a>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-ink px-5">
            {links.map(([n, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-display text-2xl tracking-widest">{n}</a></li>
            ))}
            <li><Link to={STORE} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl tracking-widest text-brand">Supplement Store</Link></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
