import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { BIZ, SERVICE_COUNT } from '../lib/salon'
import { aiIsLive, askBlossom, detectIntent, isChip, type Msg } from '../lib/ai'
import { useBooking, whatsappFor } from '../lib/booking'

/** Blossom's mark — the crown from the logo, on its own. */
function BlossomMark({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="blossomCrown" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fff0e6" />
        </linearGradient>
        <linearGradient id="blossomGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4e2b0" />
          <stop offset="100%" stopColor="#c99b3c" />
        </linearGradient>
      </defs>
      <path
        d="M13 42 C11 37 11 30 12 26 C15 30 18.5 31 21 29 C23.5 27 24.5 23 26 19 C28 23 30 25 32 25 C34 25 36 23 38 19 C39.5 23 40.5 27 43 29 C45.5 31 49 30 52 26 C53 30 53 37 51 42 C39 45.5 25 45.5 13 42 Z"
        fill="url(#blossomCrown)"
      />
      <rect x="15" y="41.5" width="34" height="4.4" rx="2.2" fill="url(#blossomCrown)" />
      <circle cx="32" cy="30.5" r="3" fill="url(#blossomGold)" />
    </svg>
  )
}

function Typing() {
  return (
    <div className="flex gap-1 px-1 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-rose-400"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.16 }}
        />
      ))}
    </div>
  )
}

const OPENING_CHIPS = ['How much are knotless braids?', 'Do you do a silk press?', 'Where are you?', 'Can I bring my own hair?']

export default function Concierge() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [nudged, setNudged] = useState(false)
  const [pendingService, setPendingService] = useState<string | undefined>()
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { setDraft, addLead } = useBooking()

  const greeting: Msg = useMemo(
    () => ({
      role: 'assistant',
      text: `Hi 👋 I’m Blossom, the front desk for ${BIZ.fullName}. I’ve got Pat’s whole price list — braids, twists, cornrows, wigs and weaves — straight off her booking page. Ask me anything, and I’ll tell you straight when something needs her to confirm.`,
    }),
    [],
  )

  const [msgs, setMsgs] = useState<Msg[]>([greeting])
  const [chips, setChips] = useState<string[]>(OPENING_CHIPS)

  // Openable from anywhere: window.dispatchEvent(new Event('blossom:open'))
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('blossom:open', onOpen)
    return () => window.removeEventListener('blossom:open', onOpen)
  }, [])

  useEffect(() => {
    const show = setTimeout(() => setNudged(true), 9000)
    const hide = setTimeout(() => setNudged(false), 19_000)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 260)
  }, [open])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, busy])

  const send = useCallback(
    async (raw?: string) => {
      const text = (raw ?? input).trim()
      if (!text || busy) return

      // Chips that are actions, not questions.
      if (isChip('maps', text)) {
        window.open(BIZ.mapsLink, '_blank', 'noopener')
        return
      }
      if (isChip('whatsapp', text)) {
        window.open(whatsappFor(), '_blank', 'noopener')
        return
      }
      if (isChip('book', text)) {
        if (pendingService) setDraft({ serviceId: pendingService })
        setOpen(false)
        navigate('/book')
        return
      }
      if (isChip('prices', text)) {
        setOpen(false)
        document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
        return
      }

      const history = msgs.filter((m) => m !== greeting)
      setMsgs((m) => [...m, { role: 'user', text }])
      setInput('')
      setChips([])
      setBusy(true)

      // Every question Blossom handles lands on the owner's dashboard.
      addLead({ question: text, intent: detectIntent(text) })

      const reply = await askBlossom(text, history)
      setMsgs((m) => [...m, { role: 'assistant', text: reply.text }])
      setChips(reply.chips ?? [])
      setPendingService(reply.serviceId)
      setBusy(false)
    },
    [input, busy, msgs, greeting, addLead, navigate, pendingService, setDraft],
  )

  const jumpToBooking = () => {
    if (pendingService) setDraft({ serviceId: pendingService })
    setOpen(false)
    navigate('/book')
  }

  return (
    <>
      {/* launcher */}
      <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {nudged && !open && (
            <motion.button
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => setOpen(true)}
              className="max-w-[15.5rem] rounded-2xl rounded-br-md border border-white bg-white/95 px-4 py-3 text-left text-xs leading-relaxed text-plum-700 shadow-petal backdrop-blur-xl"
            >
              Want a price? I’ve got all {SERVICE_COUNT} styles and I answer instantly. 💬
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 240, damping: 18 }}
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 via-rose-500 to-champagne-400 shadow-petal transition hover:brightness-110 active:scale-95"
          aria-label={open ? 'Close chat' : 'Chat with Blossom, the AI front desk'}
        >
          {!open && <span className="absolute inset-0 animate-pulseRing rounded-full bg-rose-400/50" />}
          <span className="relative">{open ? <X size={22} className="text-white" /> : <BlossomMark size={30} />}</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 z-40 flex max-h-[76vh] flex-col overflow-hidden rounded-[1.75rem] border border-white bg-white/95 shadow-petal backdrop-blur-2xl sm:inset-x-auto sm:right-5 sm:w-[26.5rem]"
            role="dialog"
            aria-label="Chat with Blossom"
          >
            <header className="flex items-center gap-3 border-b border-plum-900/8 bg-gradient-to-r from-rose-100 to-champagne-200/60 px-4 py-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-champagne-400">
                <BlossomMark size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-semibold text-plum-900">Blossom · {BIZ.fullName}</p>
                <p className="flex items-center gap-1.5 text-[0.68rem] text-plum-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {aiIsLive() ? 'Live AI — replies in seconds' : `Answers instantly · ${SERVICE_COUNT} styles loaded`}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-plum-500 transition hover:bg-plum-900/8 hover:text-plum-900"
                aria-label="Close chat"
              >
                <X size={17} />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-shell-100/60 px-4 py-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-br-md bg-gradient-to-br from-rose-500 to-rose-600 font-medium text-white'
                        : 'rounded-bl-md border border-plum-900/8 bg-white text-plum-700 shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {busy && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-plum-900/8 bg-white">
                    <Typing />
                  </div>
                </div>
              )}

              {pendingService && !busy && (
                <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={jumpToBooking} className="btn-ink w-full !py-2.5 text-xs">
                  <CalendarCheck size={15} /> Book this now
                </motion.button>
              )}
            </div>

            {chips.length > 0 && !busy && (
              <div className="flex flex-wrap gap-2 border-t border-plum-900/8 bg-white px-4 pb-2 pt-3">
                {chips.map((c) => (
                  <button
                    key={c}
                    onClick={() => send(c)}
                    className="rounded-full border border-rose-300 bg-rose-50 px-3 py-1.5 text-[0.72rem] font-semibold text-rose-600 transition hover:bg-rose-500 hover:text-white"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                void send()
              }}
              className="flex items-center gap-2 border-t border-plum-900/8 bg-white p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a style, a price, anything…"
                className="field !rounded-full !py-2.5"
                aria-label="Your message"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-champagne-400 text-white transition disabled:opacity-35"
                aria-label="Send"
              >
                <Send size={16} />
              </button>
            </form>

            <p className="flex items-center justify-center gap-1.5 border-t border-plum-900/8 bg-white py-2 text-center text-[0.62rem] text-plum-400">
              <Sparkles size={10} /> AI front desk · {BIZ.ownerName} takes over anything I shouldn&rsquo;t answer
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen-reader affordance so the concierge isn't mouse-only. */}
      <button onClick={() => setOpen(true)} className="sr-only">
        <MessageCircle /> Open the Blossom AI assistant
      </button>
    </>
  )
}
