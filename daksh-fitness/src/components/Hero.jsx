import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { HERO, waLink, GENERAL_MSG } from '../config'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(237,23,31,.3),transparent_55%),#080808]" />
      {HERO && <motion.img src={HERO} alt="Bodybuilder showing back double biceps pose – Daksh Fitness & Nutrition, Mathura" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2, ease: 'easeOut' }} className="absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_15%] opacity-50 lg:w-[58%] lg:opacity-100" />}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/40" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24">
        <motion.p initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2 }} className="eyebrow mb-4">DAKSH FITNESS &amp; NUTRITION · MATHURA</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .8 }}
          className="font-display text-[3.4rem] sm:text-8xl lg:text-[9rem] leading-[.92] tracking-wide">
          BUILD YOUR BODY.<br /><span className="text-brand">BUILD YOUR CONFIDENCE.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }} className="mt-6 text-lg md:text-2xl text-zinc-300">Your Fitness Journey Starts Here.</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-9 flex flex-wrap gap-4">
          <a href={waLink(GENERAL_MSG)} target="_blank" rel="noreferrer" className="btn btn-red">Join Now</a>
          <a href="#programs" className="btn btn-line">Explore Programs</a>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 animate-bounce"><ChevronDown size={32} /></a>
    </section>
  )
}
