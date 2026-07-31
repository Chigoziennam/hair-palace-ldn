import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Receipt, Sparkles, Star, Users } from 'lucide-react'
import Hero from '../components/Hero'
import Services from '../components/Services'
import HumanHair from '../components/HumanHair'
import Lookbook from '../components/Lookbook'
import Quiz from '../components/Quiz'
import Reviews from '../components/Reviews'
import AlwaysOn from '../components/AlwaysOn'
import FaqWall from '../components/FaqWall'
import FindUs from '../components/FindUs'
import { Reveal } from '../components/ui'
import { BIZ } from '../lib/salon'

const PROMISES = [
  { icon: Star, t: '5.0 from 62 reviews', d: 'Not one below five stars on Fresha, plus 5.0 on Google.' },
  { icon: Receipt, t: 'Every price up front', d: 'Her real Fresha prices — no “DM for prices”.' },
  { icon: Users, t: 'All hair, all genders', d: 'Afro-Caribbean hair, every age, in her own words.' },
  { icon: MapPin, t: 'Choumert Road, Peckham', d: 'A few minutes from Peckham Rye station.' },
]

export default function Landing() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 120)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero />

      <div className="border-y border-plum-900/8 bg-white/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <div className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                  <p.icon size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-plum-900">{p.t}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-plum-500">{p.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Services />
      <HumanHair />
      <Lookbook />
      <Quiz />
      <Reviews />
      <AlwaysOn />
      <FaqWall />
      <FindUs />

      {/* closing CTA */}
      <section className="relative overflow-hidden border-t border-plum-900/8 py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-200/60 blur-[130px]"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="h-display text-3xl text-balance sm:text-5xl">Come and sit in the chair.</h2>
            <p className="mx-auto mt-4 max-w-xl text-plum-600">
              {BIZ.addressLine} · {BIZ.city} {BIZ.postcode}. Book online any time, or send Pat a photo of the style you
              want and she’ll make it happen.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/book" className="btn-primary !px-8 !py-4 text-base">
                Book with Pat
              </Link>
              <button onClick={() => window.dispatchEvent(new Event('blossom:open'))} className="btn-ghost !px-8 !py-4 text-base">
                <Sparkles size={17} className="text-rose-500" /> Ask a question first
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
