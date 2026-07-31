import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react'
import { SERVICES, durationLabel, priceLabel, type Service } from '../lib/salon'
import { useBooking } from '../lib/booking'
import { Section } from './ui'

/**
 * "Find your style" — three taps from "I don't know what it's called" to a real
 * style with Pat's real price and time. The scoring is a plain weighted map over
 * the actual service list, so it can only ever recommend something she genuinely
 * publishes a price for.
 */
type Answer = { label: string; sub?: string; weights: Record<string, number> }
type Question = { key: string; q: string; answers: Answer[] }

const QUESTIONS: Question[] = [
  {
    key: 'family',
    q: 'What are you in the mood for?',
    answers: [
      { label: 'Braids', sub: 'Knotless, box, goddess', weights: { knotless: 6, 'box-braids': 5, 'knotless-goddess': 5, boho: 4, 'single-plaits': 4 } },
      { label: 'Twists', sub: 'Passion, kinky, natural', weights: { 'passion-twist': 6, 'kinky-twist': 5, twists: 4, crochet: 4 } },
      { label: 'Cornrows', sub: 'Straight-backs & stitch', weights: { 'stitch-cornrows': 6, cornrows: 5, 'french-braid': 4 } },
      { label: 'Wig or weave', sub: 'Install or sew-in', weights: { 'frontal-wig': 6, weave: 5, 'wash-blow': 2 } },
    ],
  },
  {
    key: 'time',
    q: 'How long have you got in the chair?',
    answers: [
      { label: 'A couple of hours', sub: 'In and out', weights: { cornrows: 5, twists: 5, 'wash-blow': 5, 'kinky-twist': 4, crochet: 4, weave: 4, 'frontal-wig': 4, 'stitch-cornrows': 3 } },
      { label: 'Half a day', sub: '3–4 hours', weights: { 'box-braids': 5, 'single-plaits': 5, 'french-braid': 5, 'knotless-goddess': 4, 'stitch-cornrows': 4, 'passion-twist': 3 } },
      { label: 'As long as it takes', sub: 'Full, long set', weights: { knotless: 6, 'knotless-goddess-curly': 5, boho: 5, 'passion-twist': 4, 'knotless-goddess': 4 } },
    ],
  },
  {
    key: 'vibe',
    q: 'And the vibe?',
    answers: [
      { label: 'Sleek & neat', sub: 'Clean parts, laid', weights: { cornrows: 5, 'stitch-cornrows': 5, 'french-braid': 4, 'box-braids': 4, 'wash-blow': 3, 'frontal-wig': 3 } },
      { label: 'Boho & curly', sub: 'Soft, undone', weights: { boho: 6, 'knotless-goddess': 5, 'knotless-goddess-curly': 5, 'passion-twist': 4, crochet: 3 } },
      { label: 'Full & long', sub: 'Statement length', weights: { knotless: 5, 'single-plaits': 4, 'box-braids': 4, weave: 4, 'kinky-twist': 3 } },
      { label: 'Natural & simple', sub: 'On your own hair', weights: { twists: 6, cornrows: 5, 'wash-blow': 4, 'stitch-cornrows': 3 } },
    ],
  },
]

function recommend(picks: number[]): Service[] {
  const score = new Map<string, number>()
  QUESTIONS.forEach((q, qi) => {
    const pick = picks[qi]
    if (pick === undefined) return
    for (const [id, v] of Object.entries(q.answers[pick]?.weights ?? {})) score.set(id, (score.get(id) ?? 0) + v)
  })
  return SERVICES.filter((s) => score.has(s.id))
    .sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0))
    .slice(0, 3)
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [picks, setPicks] = useState<number[]>([])
  const navigate = useNavigate()
  const { setDraft } = useBooking()

  const book = (id: string) => {
    setDraft({ serviceId: id })
    navigate('/book')
  }

  const done = step >= QUESTIONS.length
  const results = useMemo(() => (done ? recommend(picks) : []), [done, picks])

  const choose = (i: number) => {
    const next = [...picks]
    next[step] = i
    setPicks(next)
    setStep(step + 1)
  }

  return (
    <Section
      id="quiz"
      eyebrow="Not sure what to book?"
      title="Find your style"
      lead="Three taps and you’ll have the name of the look you want, Pat’s real price, and how long she books for it — then straight to her booking page."
    >
      <div className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-200/60 blur-[80px]" />

        <div className="relative mb-8 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-plum-900/8">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 to-champagne-400"
              animate={{ width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <span className="text-xs font-semibold tabular-nums text-plum-400">
            {Math.min(step + (done ? 0 : 1), QUESTIONS.length)}/{QUESTIONS.length}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="relative">
              <h3 className="h-display text-2xl sm:text-3xl">{QUESTIONS[step].q}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {QUESTIONS[step].answers.map((a, i) => (
                  <button
                    key={a.label}
                    onClick={() => choose(i)}
                    className="rounded-2xl border border-plum-900/10 bg-white/70 p-5 text-left transition hover:-translate-y-0.5 hover:border-rose-400 hover:bg-white hover:shadow-petal active:scale-[0.99]"
                  >
                    <span className="block font-semibold text-plum-900">{a.label}</span>
                    {a.sub && <span className="mt-1 block text-xs text-plum-500">{a.sub}</span>}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} className="mt-6 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900">
                  <ArrowLeft size={15} /> Back
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative">
              <div className="mb-6 flex items-center gap-2">
                <Sparkles size={18} className="text-rose-500" />
                <h3 className="h-display text-2xl sm:text-3xl">Styles you’ll love</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {results.map((s, i) => (
                  <motion.article
                    key={s.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`flex flex-col rounded-2xl border p-5 ${i === 0 ? 'border-rose-400 bg-rose-50' : 'border-plum-900/10 bg-white/70'}`}
                  >
                    {i === 0 && (
                      <span className="mb-2 inline-block w-fit rounded-full bg-rose-500 px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-wider text-white">
                        Top pick
                      </span>
                    )}
                    <h4 className="font-display text-lg font-semibold text-plum-900">{s.name}</h4>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-plum-500">{s.desc}</p>
                    <p className="price mt-3 text-2xl">{priceLabel(s)}</p>
                    <p className="text-xs text-plum-400">from {durationLabel(s.mins)}</p>
                    <button onClick={() => book(s.id)} className={`mt-4 w-full ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}>
                      Book this
                    </button>
                  </motion.article>
                ))}
              </div>

              <button
                onClick={() => {
                  setPicks([])
                  setStep(0)
                }}
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-plum-500 transition hover:text-plum-900"
              >
                <RotateCcw size={15} /> Start again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}
