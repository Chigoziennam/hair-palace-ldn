import { useDeferredValue, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Search, X } from 'lucide-react'
import {
  CATEGORIES,
  SERVICE_COUNT,
  SERVICES,
  cheapestIn,
  countIn,
  durationLabel,
  priceLabel,
  type CategoryId,
} from '../lib/salon'
import { useBooking } from '../lib/booking'
import { Reveal, Section } from './ui'

const TAG_STYLE: Record<string, string> = {
  popular: 'bg-rose-500 text-white border-rose-500',
  signature: 'bg-champagne-300 text-plum-800 border-champagne-400',
  quick: 'bg-lilac-200 text-lilac-500 border-lilac-300',
  natural: 'bg-emerald-100 text-emerald-700 border-emerald-200',
}

/**
 * The whole price list, every style, search-first.
 *
 * The question a real customer arrives with is "how much are knotless", not
 * "show me your braids menu" — so the search box crosses every category at once,
 * and a bare number ("90") means "around £90". Every figure is Pat's own
 * published Fresha price; where she lists Short/Medium/Long steps they show as
 * chips so nobody is surprised at the length upsell.
 */
export default function Services() {
  const [cat, setCat] = useState<CategoryId>('braids')
  const [q, setQ] = useState('')
  const query = useDeferredValue(q)
  const navigate = useNavigate()
  const { setDraft } = useBooking()

  const searching = query.trim().length > 0

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return SERVICES.filter((s) => s.cat === cat)
    const asNumber = Number(needle.replace(/[£\s]/g, ''))
    return SERVICES.filter((s) => {
      if (!Number.isNaN(asNumber) && needle.replace(/[£\s]/g, '') !== '') return Math.abs(s.price - asNumber) <= 20
      const hay = `${s.name} ${s.desc} ${CATEGORIES.find((c) => c.id === s.cat)?.label ?? ''}`.toLowerCase()
      return hay.includes(needle)
    })
  }, [cat, query])

  const active = CATEGORIES.find((c) => c.id === cat)

  const book = (id: string) => {
    setDraft({ serviceId: id })
    navigate('/book')
  }

  return (
    <Section
      id="services"
      eyebrow="The price list"
      title={
        <>
          Every style, <span className="gilt">every price up front.</span>
        </>
      }
      lead="No “price on request”, no DM-for-prices. Every figure below is Pat’s own, straight from her booking page — most are honest “from” prices because braids move with length and fullness, and where she lists the sizes, they’re all here to the pound."
    >
      {/* search */}
      <Reveal>
        <div className="relative mb-6">
          <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-plum-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search every style — try “knotless”, “cornrows”, “wig” or just “90”"
            className="field !rounded-full !py-4 !pr-12"
            style={{ paddingLeft: '3.25rem' }}
            aria-label="Search the price list"
          />
          {q && (
            <button
              onClick={() => setQ('')}
              className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-plum-900/8 text-plum-600 transition hover:bg-rose-500 hover:text-white"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </Reveal>

      {!searching && (
        <div className="no-bar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`chip shrink-0 !py-2.5 ${cat === c.id ? 'chip-on' : ''}`}
              aria-pressed={cat === c.id}
            >
              {c.short}
              <span className={`ml-1.5 ${cat === c.id ? 'text-white/70' : 'text-plum-400'}`}>{countIn(c.id)}</span>
            </button>
          ))}
        </div>
      )}

      <Reveal>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-plum-600">
          {searching ? (
            <>
              <span className="font-semibold text-plum-900">{list.length}</span>{' '}
              {list.length === 1 ? 'style' : 'styles'} matching “{query.trim()}”.
            </>
          ) : (
            <>
              {active?.blurb}{' '}
              {active && cheapestIn(active.id) !== Infinity && (
                <span className="font-semibold text-plum-900">From £{cheapestIn(active.id)}.</span>
              )}
            </>
          )}
        </p>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={searching ? `q:${query}` : cat}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((s) => (
            <article key={s.id} className="card group flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[1.05rem] font-semibold leading-snug text-plum-900">{s.name}</h3>
                {s.tag && (
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-wider ${TAG_STYLE[s.tag]}`}
                  >
                    {s.tag}
                  </span>
                )}
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-500">{s.desc}</p>

              {s.variants && s.variants.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.variants.map((v) => (
                    <span
                      key={v.label}
                      className="rounded-full border border-plum-900/10 bg-white/70 px-2.5 py-1 text-[0.66rem] font-semibold text-plum-600"
                    >
                      {v.label} <span className="text-rose-600">£{v.price}</span>
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <p className="price text-2xl">{priceLabel(s)}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-plum-400">
                    <Clock size={12} />
                    from {durationLabel(s.mins)}
                  </p>
                </div>
                <button onClick={() => book(s.id)} className="btn-ghost !px-4 !py-2 text-xs group-hover:border-rose-400">
                  Book
                </button>
              </div>
            </article>
          ))}

          {list.length === 0 && (
            <div className="col-span-full rounded-[1.75rem] border border-dashed border-plum-900/15 p-10 text-center">
              <p className="font-display text-lg text-plum-900">Nothing on the list matches “{query.trim()}”.</p>
              <p className="mt-2 text-sm text-plum-500">
                That doesn’t always mean no — Pat does silk press, colour, locs and more that she prices in person. Ask
                Blossom and she’ll tell you which it is.
              </p>
              <button
                onClick={() => window.dispatchEvent(new Event('blossom:open'))}
                className="btn-primary mt-5 !px-6 !py-2.5 text-xs"
              >
                Ask Blossom about it
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Reveal delay={0.1}>
        <p className="mt-8 rounded-2xl border border-plum-900/8 bg-white/50 p-5 text-xs leading-relaxed text-plum-500">
          {SERVICE_COUNT} styles, prices and durations transcribed from Pat’s own Fresha booking page on 31 July 2026.
          Braid prices are genuine “from” figures that move with length and fullness — send her a photo of the style you
          want and she’ll confirm the exact price.
        </p>
      </Reveal>
    </Section>
  )
}
