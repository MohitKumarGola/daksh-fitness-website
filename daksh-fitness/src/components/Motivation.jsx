import { motion } from 'framer-motion'
import { MOTIVATION, HERO, waLink, GENERAL_MSG } from '../config'

export default function Motivation() {
  const bg = MOTIVATION || HERO
  return (
    <section className="relative overflow-hidden py-32 text-center">
      {bg ? <img src={bg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_20%]" />
          : <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(237,23,31,.3),transparent_60%),#0c0c0c]" />}
      <div className="absolute inset-0 bg-black/70" />
      <motion.div initial={{ opacity: 0, scale: .9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .8 }} className="relative mx-auto max-w-5xl px-5">
        <h2 className="font-display text-6xl leading-none md:text-9xl">NO EXCUSES.<br /><span className="text-brand">JUST RESULTS.</span></h2>
        <p className="mt-6 font-display text-2xl tracking-[.2em] text-zinc-200 md:text-3xl">Train Hard. Stay Consistent. Transform Yourself.</p>
        <a href={waLink(GENERAL_MSG)} target="_blank" rel="noreferrer" className="btn btn-red mt-10">Start Today</a>
      </motion.div>
    </section>
  )
}
