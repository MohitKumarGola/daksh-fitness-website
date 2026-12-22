import { Dumbbell, Users, ShieldCheck, HeartHandshake } from 'lucide-react'
import { Reveal, Placeholder } from './ui'
import { ABOUT, GALLERY } from '../config'

const points = [
  [ShieldCheck, 'Professional gym environment'], [Dumbbell, 'Strength & bodybuilding training'],
  [Users, 'Supportive fitness community'], [HeartHandshake, 'Personal fitness guidance'],
]
export default function About() {
  const img = ABOUT || GALLERY[0]
  return (
    <section id="about" className="py-24 bg-char">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal y={0} className="relative">
          <div className="absolute -left-3 -top-3 h-full w-full border-2 border-brand" />
          {img ? <img src={img} alt="Training inside Daksh Fitness & Nutrition gym, Mathura" loading="lazy" className="relative aspect-[4/5] w-full object-cover" />
               : <Placeholder className="relative aspect-[4/5] w-full" label="Add about photo (src/assets/about.jpg)" />}
        </Reveal>
        <Reveal>
          <p className="eyebrow mb-2">ABOUT US</p>
          <h2 className="title">MORE THAN <span className="text-brand">JUST A GYM.</span></h2>
          <p className="mt-6 text-zinc-300 leading-relaxed">Daksh Fitness &amp; Nutrition in Govind Nagar, Mathura is a fitness destination built around strength, discipline and transformation. Whether you are lifting for the first time or chasing a new personal best, this is a place to train with purpose.</p>
          <p className="mt-4 text-zinc-400 leading-relaxed">Owned and run by Rahul Daksh, we focus on honest effort, steady progress and a community that pushes you to show up every day.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map(([I, t]) => (
              <li key={t} className="flex items-center gap-3 border border-white/10 bg-ink p-4 transition hover:border-brand">
                <I className="shrink-0 text-brand" /> <span className="font-medium">{t}</span>
              </li>))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
