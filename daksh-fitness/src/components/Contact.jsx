import { useState } from 'react'
import { Phone, MessageCircle, MapPin, Instagram, User } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { GYM, waLink, DIRECTIONS, MAP_EMBED } from '../config'

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', message: '' })
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Please enter your name.'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, ''))) x.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (f.message.trim().length < 5) x.message = 'Please write a short message (5+ characters).'
    setErr(x)
    if (Object.keys(x).length) return
    window.open(waLink(`Hello Daksh Fitness & Nutrition, my name is ${f.name.trim()}. My number is ${f.phone.trim()}. ${f.message.trim()}`), '_blank', 'noopener')
  }
  const field = 'w-full border bg-ink px-4 py-3 outline-none transition focus:border-brand '
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="GET IN TOUCH" title="CONTACT US" />
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-4xl tracking-wide text-brand">{GYM.name}</h3>
            <ul className="mt-6 space-y-5 text-zinc-300">
              <li className="flex gap-3"><User className="shrink-0 text-brand" /> Owner: {GYM.owner}</li>
              <li className="flex gap-3"><MapPin className="shrink-0 text-brand" /> {GYM.address}</li>
              <li className="flex gap-3"><Phone className="shrink-0 text-brand" /> <a href={GYM.phoneTel} className="hover:text-brand">{GYM.phoneDisplay}</a></li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={GYM.phoneTel} className="btn btn-red !text-lg"><Phone size={18} /> Call Now</a>
              <a href={waLink('Hello Daksh Fitness & Nutrition, I want to enquire about your gym.')} target="_blank" rel="noreferrer" className="btn btn-line !text-lg"><MessageCircle size={18} /> WhatsApp</a>
              <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="btn btn-line !text-lg"><MapPin size={18} /> Directions</a>
              {GYM.instagram
                ? <a href={GYM.instagram} target="_blank" rel="noreferrer" className="btn btn-line !text-lg"><Instagram size={18} /> Instagram</a>
                : <span className="btn border-2 border-dashed border-white/20 !text-lg text-zinc-500 cursor-not-allowed" title="Add your Instagram link in src/config.js"><Instagram size={18} /> Instagram (coming soon)</span>}
            </div>
            <iframe title="Daksh Fitness & Nutrition location map" src={MAP_EMBED} loading="lazy" className="mt-8 h-64 w-full border-0 grayscale invert-[.9] contrast-[.9]" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
          <Reveal delay={0.15}>
            <form onSubmit={submit} noValidate className="border border-white/10 bg-char p-8">
              <h3 className="font-display text-3xl tracking-wide">SEND US AN ENQUIRY</h3>
              <p className="mt-1 mb-6 text-sm text-zinc-400">Your details open WhatsApp with your message ready to send.</p>
              {[['name', 'Your Name', 'text'], ['phone', 'Phone Number', 'tel']].map(([k, ph, t]) => (
                <div key={k} className="mb-5">
                  <label htmlFor={k} className="mb-1 block text-sm text-zinc-400">{ph}</label>
                  <input id={k} type={t} value={f[k]} onChange={set(k)} placeholder={ph} className={field + (err[k] ? 'border-brand' : 'border-white/15')} />
                  {err[k] && <p className="mt-1 text-sm text-brand">{err[k]}</p>}
                </div>))}
              <div className="mb-6">
                <label htmlFor="message" className="mb-1 block text-sm text-zinc-400">Message</label>
                <textarea id="message" rows={4} value={f.message} onChange={set('message')} placeholder="I want to know about..." className={field + (err.message ? 'border-brand' : 'border-white/15')} />
                {err.message && <p className="mt-1 text-sm text-brand">{err.message}</p>}
              </div>
              <button type="submit" className="btn btn-red w-full"><MessageCircle size={20} /> Send on WhatsApp</button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
