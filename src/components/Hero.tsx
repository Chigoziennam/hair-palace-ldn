import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { BIZ, CHEAPEST, LOOKBOOK, RATINGS, SERVICE_COUNT } from '../lib/salon'
import { hoursFor } from '../lib/booking'
import { Stars } from './ui'

/** Live open/closed, recalculated every minute — the "real time" the site promises. */
function useLiveStatus() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  return useMemo(() => {
    const today = hoursFor(now)
    const mins = now.getHours() * 60 + now.getMinutes()
    const toMins = (s: string) => {
      const [h, m] = s.split(':').map(Number)
      return h * 60 + m
    }
    if (!today.closed && mins >= toMins(today.open) && mins < toMins(today.close)) {
      const left = toMins(today.close) - mins
      return { open: true, label: left <= 60 ? `Open — closing in ${left} min` : `Open now · until ${today.close}` }
    }
    for (let i = today.closed || mins >= toMins(today.close) ? 1 : 0; i <= 7; i++) {
      const d = new Date(now)
      d.setDate(d.getDate() + i)
      const h = hoursFor(d)
      if (!h.closed) {
        const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : h.day
        return { open: false, label: `Closed · opens ${when} at ${h.open}` }
      }
    }
    return { open: false, label: 'Closed' }
  }, [now])
}

/** The three flower-wall shots that lead the hero, taken from her real photos. */
const FRAMES = [LOOKBOOK[0], LOOKBOOK[3], LOOKBOOK[1]]

export default function Hero() {
  const status = useLiveStatus()

  return (
    <section className="relative overflow-hidden pt-[74px]">
      {/* soft drifting petals behind the hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {[8, 22, 38, 61, 78, 90].map((left, i) => (
          <span
            key={left}
            className="animate-sway absolute -top-6 block h-3 w-3 rounded-[45%_55%_50%_50%] bg-rose-300/60"
            style={{ left: `${left}%`, animationDelay: `${i * 0.7}s`, animationDuration: `${5 + (i % 3)}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs shadow-lift backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              {status.open && <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-emerald-500" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-champagne-400'}`} />
            </span>
            <span className="font-semibold text-plum-800">{status.label}</span>
            <span className="text-plum-300">|</span>
            <span className="flex items-center gap-1 text-plum-500">
              <MapPin size={12} className="text-rose-500" /> Choumert Road, Peckham
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="h-display text-[2.6rem] leading-[1.03] text-balance sm:text-[3.4rem] lg:text-[3.7rem]"
          >
            Braids, twists
            <br />
            and wigs, laid to
            <br />
            <span className="gilt">perfection.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-plum-600 sm:text-lg"
          >
            {BIZ.blurb}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link to="/book" className="btn-primary group !px-7 !py-3.5 text-base">
              Book with Pat
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <button onClick={() => window.dispatchEvent(new Event('blossom:open'))} className="btn-ghost !px-6 !py-3.5 text-base">
              <Sparkles size={17} className="text-rose-500" />
              Ask Blossom anything
            </button>
          </motion.div>

          {/* Two independent five-star ratings — the Fresha count is the one that
              stops a prospect scrolling, so it is printed at full size. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-plum-900/8 pt-6"
          >
            {RATINGS.map((r) => (
              <a key={r.source} href={r.url} target="_blank" rel="noreferrer noopener" className="group flex items-center gap-3">
                <span className="h-display text-3xl text-plum-900">{r.score.toFixed(1)}</span>
                <span className="leading-tight">
                  <Stars size={12} />
                  <span className="mt-0.5 block text-xs text-plum-500 group-hover:text-rose-600">
                    {r.count} reviews on {r.source}
                  </span>
                </span>
              </a>
            ))}
            <span className="text-xs leading-tight text-plum-500">
              {SERVICE_COUNT} styles
              <br />
              <span className="text-plum-400">from £{CHEAPEST.price}</span>
            </span>
          </motion.div>
        </div>

        {/* Her real work — three flower-wall shots from the salon. */}
        <div>
          <div className="grid h-[420px] grid-cols-2 grid-rows-5 gap-3.5 sm:h-[520px] lg:h-[560px]">
            {FRAMES.map((shot, i) => {
              const spans = ['col-start-1 row-span-5', 'col-start-2 row-span-3', 'col-start-2 row-span-2']
              return (
                <motion.figure
                  key={shot.id}
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative overflow-hidden rounded-[1.6rem] border-4 border-white shadow-petal ${spans[i]}`}
                >
                  <img src={shot.src} alt={shot.title} loading={i === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-900/85 to-transparent p-3 pt-10 text-[0.7rem] font-semibold tracking-wide text-white">
                    {shot.title}
                  </figcaption>
                </motion.figure>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mt-3.5 flex items-center gap-3 rounded-2xl border border-white bg-white/85 px-4 py-3 shadow-lift backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm">📸</span>
            <p className="text-[0.78rem] leading-snug text-plum-600">
              <span className="font-bold uppercase tracking-[0.14em] text-rose-500">Pat’s own work ·</span> every photo here is
              a real Hair Palace client, straight off her booking page. See more on{' '}
              <a
                href={BIZ.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-plum-900 underline decoration-rose-300 underline-offset-2"
              >
                {BIZ.instagramHandle}
              </a>
              .
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
