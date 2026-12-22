import { Phone, MapPin, Instagram } from 'lucide-react'
import { Logo } from './ui'
import { GYM } from '../config'

const links = [['Home', '#home'], ['About Us', '#about'], ['Programs', '#programs'], ['Gallery', '#gallery'], ['Membership', '#membership'], ['Contact', '#contact']]
export default function Footer() {
  return (
    <footer className="border-t border-brand/40 bg-black pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 md:grid-cols-3">
        <div><Logo size={52} /><p className="mt-4 text-sm text-zinc-400">Strength, discipline and transformation in Mathura.</p></div>
        <div>
          <h4 className="mb-4 font-display text-2xl tracking-widest text-brand">QUICK LINKS</h4>
          <ul className="grid grid-cols-2 gap-2 text-zinc-300">{links.map(([n, h]) => <li key={h}><a href={h} className="hover:text-brand">{n}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-2xl tracking-widest text-brand">CONTACT</h4>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex gap-2"><MapPin size={18} className="shrink-0 text-brand" />{GYM.address}</li>
            <li className="flex gap-2"><Phone size={18} className="shrink-0 text-brand" /><a href={GYM.phoneTel} className="hover:text-brand">{GYM.phoneDisplay}</a></li>
            <li className="flex gap-2"><Instagram size={18} className="shrink-0 text-brand" />{GYM.instagram ? <a href={GYM.instagram} target="_blank" rel="noreferrer" className="hover:text-brand">Instagram</a> : <span className="text-zinc-500">Instagram – coming soon</span>}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-zinc-500">© {new Date().getFullYear()} {GYM.name}. All rights reserved.</p>
    </footer>
  )
}
