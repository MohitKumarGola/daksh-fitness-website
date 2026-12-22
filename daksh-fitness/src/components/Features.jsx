import { Dumbbell, Smile, Activity, UserCheck, BadgeIndianRupee, Users } from 'lucide-react'
import { Reveal, SectionHead } from './ui'

const features = [
  [Dumbbell, 'Modern Gym Equipment', 'Train with equipment suited to strength, muscle and cardio goals.'],
  [Smile, 'Friendly Fitness Environment', 'A welcoming space for beginners and experienced lifters alike.'],
  [Activity, 'Strength & Conditioning', 'Programs built around getting stronger, fitter and more resilient.'],
  [UserCheck, 'Personal Fitness Guidance', 'Get direction on your routine, form and goals.'],
  [BadgeIndianRupee, 'Affordable Membership', 'Plans starting at just ₹799 per month.'],
  [Users, 'Fitness Community', 'Train alongside people who keep you motivated and accountable.'],
]
export default function Features() {
  return (
    <section className="relative py-24 bg-char overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="THE DAKSH DIFFERENCE" title="WHY CHOOSE US?" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([I, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.1}>
              <div className="group h-full border border-white/10 bg-ink p-8 transition duration-300 hover:-translate-y-2 hover:border-brand hover:shadow-[0_10px_40px_rgba(237,23,31,.2)]">
                <div className="mb-5 grid h-14 w-14 place-items-center bg-brand/15 text-brand transition group-hover:bg-brand group-hover:text-white"><I /></div>
                <h3 className="font-display text-2xl tracking-wide">{t}</h3>
                <p className="mt-2 text-sm text-zinc-400">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
