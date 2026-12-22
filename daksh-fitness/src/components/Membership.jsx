import { MessageCircle } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { waLink } from '../config'

const plans = [
  { name: 'Monthly', tag: 'MONTHLY MEMBERSHIP', options: [['Individual Male', '₹799'], ['Individual Female', '₹799'], ['Couple', '₹1,299']] },
  { name: '6 Month', tag: '6 MONTH MEMBERSHIP', hot: true, options: [['Individual', '₹4,199'], ['Couple', '₹3,999']] },
  { name: 'Yearly', tag: 'YEARLY MEMBERSHIP', options: [['Individual', '₹7,999'], ['Couple', '₹9,999']] },
]
export default function Membership() {
  return (
    <section id="membership" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="CHOOSE YOUR PLAN" title="MEMBERSHIP PLANS" sub="Tap JOIN NOW on any plan to message us on WhatsApp with your selection." />
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <div className={`relative h-full border p-8 transition duration-300 hover:-translate-y-2 ${p.hot ? 'border-brand bg-gradient-to-b from-brand/15 to-char shadow-[0_0_50px_rgba(237,23,31,.2)]' : 'border-white/10 bg-char'}`}>
                {p.hot && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand px-4 py-1 font-display tracking-widest">BEST VALUE</span>}
                <h3 className="text-center font-display text-3xl tracking-widest text-brand">{p.tag}</h3>
                <ul className="mt-6 space-y-4">
                  {p.options.map(([label, price]) => (
                    <li key={label} className="flex items-center justify-between gap-3 border border-white/10 bg-ink p-4">
                      <div><p className="text-sm uppercase tracking-wider text-zinc-400">{label}</p><p className="font-display text-5xl leading-none">{price}</p></div>
                      <a target="_blank" rel="noreferrer" aria-label={`Join ${p.name} ${label} plan`}
                        href={waLink(`Hello Daksh Fitness & Nutrition, I want to join the ${p.tag} (${label}) plan at ${price}. Please share the details.`)}
                        className="btn btn-red !px-4 !py-2 !text-lg shrink-0"><MessageCircle size={16} /> Join Now</a>
                    </li>))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
