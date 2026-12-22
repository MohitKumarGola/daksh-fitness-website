import { Dumbbell, Flame, Zap, Scale, HeartPulse, Trophy } from 'lucide-react'
import { Reveal, SectionHead, Placeholder } from './ui'
const PROGRAM_IMGS = Object.entries(import.meta.glob('../assets/programs/*.jpg', { eager: true, import: 'default' })).sort(([x], [y]) => x.localeCompare(y)).map(([, v]) => v) // fixed photos for the 6 program cards

const programs = [
  [Dumbbell, 'Weight Training', 'Build a solid base with free weights and machines, guided progression and good form.'],
  [Flame, 'Muscle Building', 'Hypertrophy-focused routines to add size, shape and definition over time.'],
  [Zap, 'Strength Training', 'Get stronger on the big lifts with structured overload and recovery.'],
  [Scale, 'Fat Loss', 'Combine smart training and consistency to lean out and keep the results.'],
  [HeartPulse, 'Cardio Training', 'Improve stamina and heart health with cardio sessions that fit your level.'],
  [Trophy, 'Fitness Transformation', 'A complete commitment to change – training, habits and mindset together.'],
]
export default function Programs() {
  return (
    <section id="programs" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="WHAT WE OFFER" title="TRAINING PROGRAMS" sub="Pick your goal. We will help you work towards it." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(([I, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.1}>
              <article className="group relative h-80 overflow-hidden bg-char">
                {PROGRAM_IMGS[i] ? <img src={PROGRAM_IMGS[i]} alt={`${t} at Daksh Fitness Mathura`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_25%] transition duration-700 group-hover:scale-110" />
                            : <Placeholder className="absolute inset-0" label="" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20 transition group-hover:from-brand/90 group-hover:via-black/70" />
                <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                  <I className="mb-3 text-brand transition group-hover:text-white" size={30} />
                  <h3 className="font-display text-3xl tracking-wide">{t}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-zinc-200 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 max-md:max-h-24 max-md:opacity-100">{d}</p>
                </div>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
