import { motion } from 'framer-motion'
import { BRANDS } from '../../data/supplements'
export default function SupplementHero({ onShop }) {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(237,23,31,.3),transparent_55%),#080808]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
        <div>
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="eyebrow mb-3">DAKSH SUPPLEMENT STORE</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }} className="font-display text-6xl leading-[.95] sm:text-8xl">FUEL YOUR <span className="text-brand">FITNESS</span> JOURNEY</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }} className="mt-5 text-lg text-zinc-300">Explore Premium Supplements from Leading Fitness Brands.</motion.p>
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }} onClick={onShop} className="btn btn-red mt-8">Shop Now</motion.button>
        </div>
        <motion.div initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .3 }} className="grid grid-cols-3 gap-3" aria-label="Brands available">
          {Object.keys(BRANDS).map((b, i) => (
            <div key={b} className={`grid aspect-[4/3] place-items-center rounded-2xl border border-white/10 bg-char p-2 text-center font-display text-xl tracking-wider sm:text-2xl ${i % 4 === 0 ? 'text-brand' : 'text-white'}`}>{b}</div>))}
        </motion.div>
      </div>
    </section>
  )
}
