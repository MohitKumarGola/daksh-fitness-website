import { Phone, MapPin, Instagram, MessageCircle } from 'lucide-react'
import { Link } from '../../router'
import { Logo, Reveal, SectionHead } from '../ui'
import { GYM, waLink, GENERAL_MSG } from '../../config'
import { Users, Layers, HelpCircle, Smartphone, Building2 } from 'lucide-react'
const why = [[Layers, 'Multiple Supplement Brands'], [Users, 'Multiple Product Categories'], [HelpCircle, 'Product Enquiry Support'], [Smartphone, 'Convenient WhatsApp Ordering'], [Building2, 'Gym-Based Customer Support']]
export function WhyChoose() {
  return (<section className="bg-char py-16"><div className="mx-auto max-w-7xl px-5">
    <SectionHead eyebrow="THE DAKSH DIFFERENCE" title="WHY CHOOSE DAKSH FITNESS?" />
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">{why.map(([I, t], i) => <Reveal key={t} y={20} delay={i * .06}><div className="h-full rounded-2xl border border-white/10 bg-ink p-5 text-center transition hover:border-brand"><I className="mx-auto mb-3 text-brand" size={30} /><p className="font-display text-xl leading-tight tracking-wide">{t}</p></div></Reveal>)}</div>
    <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-zinc-500">Brand and product names belong to their respective owners. Daksh Fitness &amp; Nutrition does not claim any brand affiliation. Availability and details are confirmed on enquiry.</p>
  </div></section>)
}
export default function SupplementFooter() {
  return (
    <footer className="border-t border-brand/40 bg-black pt-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-8 md:grid-cols-3">
        <div><Logo size={50} /><p className="mt-3 text-sm text-zinc-400">Supplement Store by Daksh Fitness &amp; Nutrition, Mathura.</p></div>
        <div><h4 className="mb-3 font-display text-2xl tracking-widest text-brand">NAVIGATE</h4><ul className="space-y-2 text-zinc-300"><li><Link to="/" className="hover:text-brand">Back to Home</Link></li><li><a href="#all-products" className="hover:text-brand">All Supplements</a></li><li><a href="#top" className="hover:text-brand">Top of Store</a></li></ul></div>
        <div><h4 className="mb-3 font-display text-2xl tracking-widest text-brand">CONTACT</h4><ul className="space-y-3 text-sm text-zinc-300">
          <li className="flex gap-2"><MapPin size={18} className="shrink-0 text-brand" />{GYM.address}</li>
          <li className="flex gap-2"><Phone size={18} className="shrink-0 text-brand" /><a href={GYM.phoneTel} className="hover:text-brand">{GYM.phoneDisplay}</a></li>
          <li className="flex gap-2"><MessageCircle size={18} className="shrink-0 text-brand" /><a href={waLink(GENERAL_MSG.replace('membership plans', 'supplements'))} target="_blank" rel="noreferrer" className="hover:text-brand">WhatsApp us</a></li>
          <li className="flex gap-2"><Instagram size={18} className="shrink-0 text-brand" /><a href={GYM.instagram} target="_blank" rel="noreferrer" className="hover:text-brand">Instagram</a></li></ul></div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} {GYM.name}. All rights reserved.</p>
    </footer>
  )
}
