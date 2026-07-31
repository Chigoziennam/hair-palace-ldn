/**
 * On-site booking + lead store.
 *
 * Booking stays on THIS site — no hand-off to an external booking site. A
 * visitor picks a real style, a real preferred day and time (drawn from her real
 * opening hours, not a faked availability grid), and their details; that becomes
 * a booking REQUEST that Pat confirms. The request is recorded locally (so the
 * owner view can show it) and delivered to Pat on WhatsApp, pre-filled — because
 * a request nobody receives is worse than no request at all.
 *
 *   • `draft` holds the in-progress request.
 *   • `confirm()` turns a complete draft into a stored Booking.
 *   • `bookingWhatsApp(b)` is the message that actually reaches Pat.
 *   • `leads` logs every question Blossom answers, for the owner view.
 *
 * It all lives in the browser, so the whole thing runs with no server.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { BIZ, HOURS, findService, priceLabel, type Service } from './salon'

const LS_BOOKINGS = 'reachly-hairpalace-bookings-v1'
const LS_LEADS = 'reachly-hairpalace-leads-v1'

export type Booking = {
  ref: string
  serviceId: string
  serviceName: string
  price: number
  from: boolean
  mins: number
  date: string // yyyy-mm-dd
  time: string // HH:MM (preferred)
  name: string
  phone: string
  notes?: string
  createdAt: number
  source: 'website' | 'ai-concierge'
}

export type Lead = {
  id: string
  question: string
  intent: 'price' | 'booking' | 'hours' | 'location' | 'handoff' | 'other'
  createdAt: number
  handled: boolean
}

/* ------------------------------------------------------------------ dates */

export const iso = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export const parseIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const prettyDate = (s: string) =>
  parseIso(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

export const prettyDateLong = (s: string) =>
  parseIso(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

/** HOURS is indexed Monday-first; JS getDay() is Sunday-first. */
export const hoursFor = (date: Date) => HOURS[(date.getDay() + 6) % 7]
export const isClosed = (date: Date) => !!hoursFor(date).closed

/** Next `count` open days starting today. */
export const openDays = (count: number, from = new Date()) => {
  const out: string[] = []
  const cur = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  let guard = 0
  while (out.length < count && guard++ < 120) {
    if (!isClosed(cur)) out.push(iso(cur))
    cur.setDate(cur.getDate() + 1)
  }
  return out
}

const toMins = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const fromMins = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

/**
 * Preferred start times for a day, drawn from her REAL opening hours (not a
 * faked "3 slots free" diary). Hourly starts from open until an hour before
 * close; today's past times drop off. These are what the customer would *like* —
 * Pat confirms the actual time.
 */
export function timeChoices(dateStr: string): string[] {
  const h = hoursFor(parseIso(dateStr))
  if (h.closed) return []
  const open = toMins(h.open)
  const close = toMins(h.close)
  const now = new Date()
  const isToday = iso(now) === dateStr
  const nowMins = now.getHours() * 60 + now.getMinutes()
  const out: string[] = []
  for (let t = open; t <= close - 60; t += 60) {
    if (isToday && t < nowMins + 60) continue
    out.push(fromMins(t))
  }
  return out
}

export const makeRef = () => 'HP-' + Math.random().toString(36).slice(2, 7).toUpperCase()

/* ----------------------------------------------------------- whatsapp msgs */

/** A generic WhatsApp deep-link (no specific booking yet). */
export const whatsappFor = (service?: Service) => {
  if (!BIZ.whatsapp) return `tel:${BIZ.phone}`
  const style = service ? ` I’d like to book a ${service.name}.` : ' I’d like to book an appointment.'
  const msg = encodeURIComponent(`Hi Pat! I found Hair Palace LDN online.${style} Here’s a photo of the style I want:`)
  return `https://wa.me/${BIZ.whatsapp}?text=${msg}`
}

/** The full booking request, pre-filled — this is what actually reaches Pat. */
export const bookingWhatsApp = (b: Booking) => {
  const svc = findService(b.serviceId)
  const priceStr = svc ? priceLabel(svc) : `£${b.price}`
  const lines = [
    `Hi Pat! I’d like to request an appointment at Hair Palace LDN 🌸`,
    ``,
    `Style: ${b.serviceName} (${priceStr})`,
    `Preferred: ${prettyDateLong(b.date)} at ${b.time}`,
    `Name: ${b.name}`,
    `Number: ${b.phone}`,
    b.notes ? `Notes: ${b.notes}` : ``,
    `Ref: ${b.ref}`,
    ``,
    `I’ll send a photo of the style I want next.`,
  ].filter(Boolean)
  if (!BIZ.whatsapp) return `tel:${BIZ.phone}`
  return `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

/* ------------------------------------------------------------------ store */

type Draft = {
  serviceId?: string
  date?: string
  time?: string
  name: string
  phone: string
  notes: string
}

const emptyDraft: Draft = { name: '', phone: '', notes: '' }

type Ctx = {
  draft: Draft
  setDraft: (patch: Partial<Draft>) => void
  resetDraft: () => void
  service: Service | undefined
  bookings: Booking[]
  confirm: (source?: Booking['source']) => Booking | null
  leads: Lead[]
  addLead: (l: Pick<Lead, 'question' | 'intent'>) => void
  markLead: (id: string) => void
}

const BookingCtx = createContext<Ctx | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraftState] = useState<Draft>(emptyDraft)
  const [bookings, setBookings] = useState<Booking[]>(() => load<Booking[]>(LS_BOOKINGS, []))
  const [leads, setLeads] = useState<Lead[]>(() => load<Lead[]>(LS_LEADS, []))

  useEffect(() => {
    localStorage.setItem(LS_BOOKINGS, JSON.stringify(bookings))
  }, [bookings])
  useEffect(() => {
    localStorage.setItem(LS_LEADS, JSON.stringify(leads))
  }, [leads])

  const setDraft = useCallback((patch: Partial<Draft>) => setDraftState((d) => ({ ...d, ...patch })), [])
  const resetDraft = useCallback(() => setDraftState(emptyDraft), [])

  const service = useMemo(() => findService(draft.serviceId ?? ''), [draft.serviceId])

  const confirm = useCallback(
    (source: Booking['source'] = 'website') => {
      if (!service || !draft.date || !draft.time || !draft.name.trim() || !draft.phone.trim()) return null
      const b: Booking = {
        ref: makeRef(),
        serviceId: service.id,
        serviceName: service.name,
        price: service.price,
        from: !!service.from,
        mins: service.mins,
        date: draft.date,
        time: draft.time,
        name: draft.name.trim(),
        phone: draft.phone.trim(),
        notes: draft.notes.trim() || undefined,
        createdAt: Date.now(),
        source,
      }
      setBookings((prev) => [b, ...prev])
      return b
    },
    [draft, service],
  )

  const addLead = useCallback((l: Pick<Lead, 'question' | 'intent'>) => {
    setLeads((prev) => {
      if (prev[0]?.question === l.question) return prev
      return [{ ...l, id: Math.random().toString(36).slice(2), createdAt: Date.now(), handled: false }, ...prev].slice(0, 60)
    })
  }, [])

  const markLead = useCallback(
    (id: string) => setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, handled: true } : l))),
    [],
  )

  const value: Ctx = { draft, setDraft, resetDraft, service, bookings, confirm, leads, addLead, markLead }
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingCtx)
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>')
  return ctx
}
