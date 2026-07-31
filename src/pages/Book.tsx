import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Camera, Check, Clock, MapPin, MessageCircle, Search, Sparkles } from 'lucide-react'
import { BIZ, CATEGORIES, SERVICES, durationLabel, priceLabel, type CategoryId } from '../lib/salon'
import { bookingWhatsApp, openDays, prettyDate, prettyDateLong, timeChoices, useBooking, type Booking } from '../lib/booking'

/**
 * On-site booking. Everything stays on this site: pick a real style, a real
 * preferred day and time (from her real opening hours — no faked availability),
 * and your details. That becomes a request Pat confirms; it's saved for the
 * owner view and delivered to Pat on WhatsApp, pre-filled, so it actually
 * reaches her.
 */
export default function Book() {
  const { draft, setDraft, service, confirm, resetDraft } = useBooking()
  const [cat, setCat] = useState<CategoryId>((service?.cat as CategoryId) ?? 'braids')
  const [q, setQ] = useState('')
  const [done, setDone] = useState<Booking | null>(null)
  const [error, setError] = useState('')

  const days = useMemo(() => openDays(14), [])
  const times = useMemo(() => (draft.date ? timeChoices(draft.date) : []), [draft.date])

  // Default to the first day that still has times to offer (today's may be gone).
  useEffect(() => {
    if (service && !draft.date) setDraft({ date: days.find((d) => timeChoices(d).length) ?? days[0] })
  }, [service, draft.date, days, setDraft])

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return SERVICES.filter((s) => s.cat === cat)
    return SERVICES.filter((s) => `${s.name} ${s.desc}`.toLowerCase().includes(needle))
  }, [cat, q])

  const submit = () => {
    if (!service) {
      setError('Pick a style first.')
      return
    }
    if (!draft.date || !draft.time) {
      setError('Choose a preferred day and time.')
      return
    }
    if (!draft.name.trim() || draft.phone.replace(/\D/g, '').length < 7) {
      setError('We need a name and a working number so Pat can confirm your appointment.')
      return
    }
    const b = confirm('website')
    if (!b) {
      setError('Something is missing — check your style, day and time.')
      return
    }
    // Deliver the request to Pat, pre-filled, then show confirmation.
    window.open(bookingWhatsApp(b), '_blank', 'noopener')
    setDone(b)
    resetDraft()
  }

  if (done) return <Confirmed booking={done} />

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900">
        <ArrowLeft size={15} /> Back to the salon
      </Link>

      <h1 className="h-display text-3xl sm:text-5xl">Book with Pat</h1>
      <p className="mt-3 max-w-xl text-plum-600">
        Pick your style, a preferred day and time, and pop in your details. Pat gets your request and confirms it with
        you — braids are long appointments, so it helps to plan ahead.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          {/* 1 — style */}
          <div className="glass-strong rounded-[1.75rem] p-5 sm:p-7">
            <h2 className="h-display text-xl">1 · Your style</h2>

            <div className="relative mt-4">
              <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-plum-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={`Search all ${SERVICES.length} styles…`}
                className="field !py-3 !pl-11"
                aria-label="Search styles"
              />
            </div>

            {!q.trim() && (
              <div className="no-bar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2">
                {CATEGORIES.map((c) => (
                  <button key={c.id} onClick={() => setCat(c.id)} className={`chip shrink-0 ${cat === c.id ? 'chip-on' : ''}`}>
                    {c.short}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 max-h-[22rem] space-y-2 overflow-y-auto pr-1">
              {list.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setDraft({ serviceId: s.id })}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                    draft.serviceId === s.id ? 'border-rose-500 bg-rose-50' : 'border-plum-900/10 bg-white/60 hover:border-rose-300 hover:bg-white'
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-plum-900">{s.name}</span>
                    <span className="mt-0.5 block text-xs text-plum-500">from {durationLabel(s.mins)} · {s.desc}</span>
                  </span>
                  <span className="price shrink-0 text-lg">{priceLabel(s)}</span>
                </button>
              ))}
              {list.length === 0 && (
                <p className="py-8 text-center text-sm text-plum-500">
                  Nothing matches “{q.trim()}”. Try a different word, or ask Blossom — Pat also does silk press, colour and
                  locs she prices in person.
                </p>
              )}
            </div>
          </div>

          {/* 2 — day & time */}
          <AnimatePresence>
            {service && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong rounded-[1.75rem] p-5 sm:p-7"
              >
                <h2 className="h-display text-xl">2 · Preferred day & time</h2>
                <p className="mt-1 text-xs text-plum-500">Pat confirms the exact time — this just tells her what suits you.</p>

                <div className="no-bar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2">
                  {days.map((d) => {
                    const on = draft.date === d
                    return (
                      <button
                        key={d}
                        onClick={() => setDraft({ date: d, time: undefined })}
                        className={`w-[4.8rem] shrink-0 rounded-2xl border px-2 py-3 text-center transition ${
                          on ? 'border-rose-500 bg-rose-50' : 'border-plum-900/10 bg-white/60 hover:border-rose-300'
                        }`}
                      >
                        <span className="block text-[0.65rem] uppercase tracking-wider text-plum-400">{prettyDate(d).split(' ')[0]}</span>
                        <span className="block font-display text-lg font-semibold text-plum-900">{prettyDate(d).split(' ')[1]}</span>
                        <span className="block text-[0.6rem] text-plum-400">{prettyDate(d).split(' ')[2]}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {times.map((t) => (
                    <button
                      key={t}
                      onClick={() => setDraft({ time: t })}
                      className={`rounded-xl border py-3 text-sm transition ${
                        draft.time === t
                          ? 'border-rose-500 bg-rose-500 font-bold text-white'
                          : 'border-plum-900/10 bg-white/60 text-plum-800 hover:border-rose-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                  {times.length === 0 && <p className="col-span-full text-sm text-plum-500">No times left that day — pick another.</p>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3 — details */}
          <AnimatePresence>
            {service && draft.date && draft.time && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong rounded-[1.75rem] p-5 sm:p-7"
              >
                <h2 className="h-display text-xl">3 · Your details</h2>
                <div className="mt-4 space-y-3">
                  <input className="field" placeholder="Your name" value={draft.name} onChange={(e) => setDraft({ name: e.target.value })} autoComplete="name" />
                  <input
                    className="field"
                    placeholder="Mobile number"
                    inputMode="tel"
                    value={draft.phone}
                    onChange={(e) => setDraft({ phone: e.target.value })}
                    autoComplete="tel"
                  />
                  <textarea
                    className="field min-h-[84px] resize-y"
                    placeholder="Anything Pat should know? Length you want, your own hair or extensions, a photo link…"
                    value={draft.notes}
                    onChange={(e) => setDraft({ notes: e.target.value })}
                  />
                </div>

                {error && <p className="mt-3 text-sm font-medium text-rose-600">{error}</p>}

                <button onClick={submit} className="btn-primary mt-5 w-full !py-4 text-base">
                  <MessageCircle size={17} /> Request this appointment
                </button>
                <p className="mt-3 text-center text-[0.7rem] text-plum-400">
                  Opens WhatsApp with your request pre-filled — add your style photo and send. Pat confirms from there.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* summary rail */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass rounded-[1.75rem] p-6">
            <p className="eyebrow mb-4">Your request</p>
            {service ? (
              <>
                <h2 className="font-display text-xl font-semibold text-plum-900">{service.name}</h2>
                <p className="price mt-1 text-3xl">{priceLabel(service)}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-plum-500">
                  <Clock size={14} /> from {durationLabel(service.mins)}
                </p>
                {service.variants && service.variants.length > 1 && (
                  <div className="mt-4 space-y-1.5 border-t border-plum-900/8 pt-4 text-sm">
                    {service.variants.map((v) => (
                      <div key={v.label} className="flex justify-between">
                        <span className="text-plum-500">{v.label}</span>
                        <span className="font-semibold text-plum-900">£{v.price}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-4 border-t border-plum-900/8 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-plum-500">When</span>
                    <span className="font-semibold text-plum-900">
                      {draft.date && draft.time ? `${prettyDate(draft.date)} · ${draft.time}` : '—'}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-plum-500">Pick a style on the left and its real price, sizes and time show up here.</p>
            )}

            <div className="mt-5 flex gap-2.5 rounded-2xl bg-white/70 p-3.5 text-xs text-plum-500">
              <Camera size={14} className="mt-0.5 shrink-0 text-rose-500" />
              <span>Have a photo of the look you want ready — Pat matches it exactly.</span>
            </div>
            <div className="mt-2.5 flex gap-2.5 rounded-2xl bg-white/70 p-3.5 text-xs text-plum-500">
              <MapPin size={14} className="mt-0.5 shrink-0 text-rose-500" />
              <span>{BIZ.addressLine}, {BIZ.postcode}</span>
            </div>
          </div>

          <button
            onClick={() => window.dispatchEvent(new Event('blossom:open'))}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-rose-300 bg-rose-50/60 p-4 text-xs font-semibold text-plum-700 transition hover:border-rose-500"
          >
            <Sparkles size={14} className="text-rose-500" /> Not sure which to pick? Ask Blossom
          </button>
        </aside>
      </div>
    </div>
  )
}

function Confirmed({ booking }: { booking: Booking }) {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-champagne-400 text-white shadow-petal"
      >
        <Check size={38} />
      </motion.div>

      <h1 className="h-display mt-6 text-center text-3xl sm:text-4xl">Request sent to Pat</h1>
      <p className="mt-3 text-center text-plum-600">
        Reference <span className="font-mono font-bold text-rose-600">{booking.ref}</span>. If your WhatsApp didn’t open,
        tap the button below to send it — Pat confirms your time from there.
      </p>

      <div className="glass-strong mt-8 rounded-[1.75rem] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="h-display text-xl">{booking.serviceName}</h2>
          <span className="text-sm text-plum-500">with Pat</span>
        </div>
        <p className="price mt-2 text-2xl">
          {prettyDateLong(booking.date)} · {booking.time}
        </p>
        <p className="mt-1 text-sm text-plum-500">
          {booking.from ? 'from ' : ''}£{booking.price} · from {durationLabel(booking.mins)} · preferred time, Pat confirms
        </p>
        {booking.notes && <p className="mt-3 rounded-xl bg-rose-50 p-3 text-sm italic text-plum-600">“{booking.notes}”</p>}

        <div className="mt-5 flex gap-3 rounded-2xl bg-rose-50 p-4 text-sm text-plum-600">
          <MapPin size={16} className="mt-0.5 shrink-0 text-rose-500" />
          <span>{BIZ.findingUs}</span>
        </div>
      </div>

      <a href={bookingWhatsApp(booking)} target="_blank" rel="noreferrer noopener" className="btn-gold mt-4 w-full !py-3.5">
        <MessageCircle size={16} /> Send my request to Pat
      </a>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary flex-1">
          Back to the salon
        </Link>
        <Link to="/owner" className="btn-ghost flex-1">
          See the owner view
        </Link>
      </div>
    </div>
  )
}
