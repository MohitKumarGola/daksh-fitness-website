import { motion } from 'framer-motion'
import { Dumbbell } from 'lucide-react'
import { LOGO } from '../config'

export const Reveal = ({ children, delay = 0, className = '', y = 40 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }}>{children}</motion.div>
)

export const SectionHead = ({ eyebrow, title, sub }) => (
  <Reveal className="text-center max-w-3xl mx-auto mb-14">
    <p className="eyebrow mb-2">{eyebrow}</p>
    <h2 className="title">{title}</h2>
    <div className="mx-auto mt-5 h-1 w-20 bg-brand" />
    {sub && <p className="mt-5 text-zinc-400">{sub}</p>}
  </Reveal>
)

export const Logo = ({ size = 44 }) => LOGO
  ? <img src={LOGO} alt="Daksh Fitness & Nutrition logo" style={{ height: size * 1.5 }} className="w-auto rounded-full" />
  : (
    <div className="flex items-center gap-2" aria-label="Daksh Fitness & Nutrition">
      <span className="grid place-items-center bg-brand text-white" style={{ width: size, height: size }}><Dumbbell size={size * 0.55} /></span>
      <span className="font-display leading-none"><span className="block text-2xl tracking-widest">DAKSH</span><span className="block text-[11px] tracking-[.25em] text-brand">FITNESS &amp; NUTRITION</span></span>
    </div>
  )

// Shown when no photo has been added yet
export const Placeholder = ({ label = 'Add your photo here', className = '' }) => (
  <div className={`grid place-items-center bg-gradient-to-br from-steel via-char to-black text-zinc-600 ${className}`}
    role="img" aria-label={label}>
    <div className="text-center p-4"><Dumbbell className="mx-auto mb-2 text-brand/60" size={36} /><span className="text-xs uppercase tracking-widest">{label}</span></div>
  </div>
)
