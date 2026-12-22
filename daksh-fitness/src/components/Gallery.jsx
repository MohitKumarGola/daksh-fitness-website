import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal, SectionHead, Placeholder } from './ui'
import { GALLERY } from '../config'

const ALTS = ['Double biceps pose at Daksh Fitness gym, Mathura', 'Shoulder and arm training at Daksh Fitness gym', 'Members posing in front of the wall art at Daksh Fitness', 'Back biceps pose, black and white', 'Gym members with barbell and blue equipment', 'Back double biceps pose, black and white', 'Two members posing inside Daksh Fitness gym']
export default function Gallery() {
  const [i, setI] = useState(null)
  const n = GALLERY.length
  useEffect(() => {
    if (i === null) return
    const k = (e) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') setI((x) => (x + 1) % n); if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [i, n])
  return (
    <section id="gallery" className="py-24 bg-char">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="INSIDE THE GYM" title="GYM GALLERY" />
        {n === 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((k) => <Placeholder key={k} className="aspect-square" label="Add gym photos in src/assets/gallery" />)}
          </div>
        ) : (
          <div className="columns-2 gap-3 md:columns-3">
            {GALLERY.map((src, k) => (
              <Reveal key={src} y={20} className="mb-3 break-inside-avoid">
                <button onClick={() => setI(k)} className="group relative block w-full overflow-hidden" aria-label={`Open gym photo ${k + 1}`}>
                  <img src={src} alt={ALTS[k] || `Daksh Fitness & Nutrition gym photo ${k + 1}`} loading="lazy" className="w-full transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-brand/0 transition group-hover:bg-brand/30" />
                </button>
              </Reveal>))}
          </div>)}
      </div>
      <AnimatePresence>
        {i !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/95 p-4" role="dialog" aria-modal="true">
            <button className="absolute right-4 top-4 p-2" aria-label="Close"><X size={32} /></button>
            <button className="absolute left-2 p-2 md:left-6" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setI((i - 1 + n) % n) }}><ChevronLeft size={40} /></button>
            <img src={GALLERY[i]} alt={`Gym photo ${i + 1}`} onClick={(e) => e.stopPropagation()} className="max-h-[88vh] max-w-full object-contain" />
            <button className="absolute right-2 p-2 md:right-6" aria-label="Next" onClick={(e) => { e.stopPropagation(); setI((i + 1) % n) }}><ChevronRight size={40} /></button>
          </motion.div>)}
      </AnimatePresence>
    </section>
  )
}
