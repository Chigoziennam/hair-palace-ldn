import { motion } from 'framer-motion'
import { BellRing, MessageSquare, PoundSterling, ShieldQuestion, Star } from 'lucide-react'
import { BIZ, RATINGS, SERVICE_COUNT } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Reveal, Section } from './ui'

/** The chat that plays itself — a soundless demo of Blossom, mid-page. */
function MiniChat() {
  const script = [
    { who: 'them', text: 'hiya how much are knotless braids and do you do a silk press' },
    {
      who: 'blossom',
      text: 'Knotless Braids are from £90 — Short £90, Medium £110, Long £150, about 4–6 hours. That’s Pat’s own price. A silk press isn’t on her published list though, so I won’t guess — message her on WhatsApp with a photo and she’ll price it.',
    },
    { who: 'them', text: 'perfect. do you do nails too' },
    {
      who: 'blossom',
      text: 'Pat’s a hair specialist, so no nails here — but braids, twists, cornrows, wigs and weaves are all her. Want the knotless booking link?',
    },
  ]

  return (
    <div className="glass-strong rounded-[1.75rem] p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2 border-b border-plum-900/8 pb-3">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-semibold text-plum-600">Blossom · answering now</span>
        <span className="ml-auto text-[0.58rem] font-bold uppercase tracking-wider text-rose-500">11:42pm</span>
      </div>
      <div className="space-y-2.5">
        {script.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.5, duration: 0.4 }}
            className={`flex ${m.who === 'them' ? 'justify-end' : 'justify-start'}`}
          >
            <span
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[0.8rem] leading-relaxed ${
                m.who === 'them'
                  ? 'rounded-br-md bg-gradient-to-br from-rose-500 to-rose-600 font-medium text-white'
                  : 'rounded-bl-md border border-plum-900/8 bg-white text-plum-700'
              }`}
            >
              {m.text}
            </span>
          </motion.div>
        ))}
      </div>
      <button onClick={() => window.dispatchEvent(new Event('blossom:open'))} className="btn-ghost mt-4 w-full !py-2.5 text-xs">
        Try it yourself &rarr;
      </button>
    </div>
  )
}

export default function AlwaysOn() {
  const pillars = [
    {
      icon: MessageSquare,
      title: 'Answers at 11pm on a Sunday',
      body: `Blossom knows all ${SERVICE_COUNT} styles and their prices. Nobody waits for a reply and drifts off to whichever salon answered first — the number is there the moment they ask.`,
    },
    {
      icon: ShieldQuestion,
      title: 'She says “ask Pat” out loud',
      body: 'Ask about a silk press, colour, locs or a cut and she won’t invent a number to keep you talking. She quotes what’s published and hands the rest to Pat. A confident wrong answer is how a bot loses a customer.',
    },
    {
      icon: PoundSterling,
      title: 'Every price already public',
      body: 'Pat publishes everything on Fresha. This page just puts it up front — braids from £70, twists from £60, cornrows from £25 — instead of a DM-for-prices wait.',
    },
    {
      icon: BellRing,
      title: 'Built for long appointments',
      body: 'Braids take hours, so a no-show costs a whole afternoon. Blossom points every booking at the real Fresha diary and can send reminders once it’s switched on.',
    },
    {
      icon: Star,
      title: 'Reviews that ask for themselves',
      body: `${RATINGS[0].count} five-star Fresha reviews but only ${RATINGS[1].count} on Google — where new customers actually look. One polite ask after each appointment, link included, closes that gap.`,
    },
  ]

  return (
    <Section
      id="always-on"
      eyebrow="Never miss another one"
      title="The salon that always answers"
      lead="Most bookings are lost in the gap between somebody asking and somebody replying. Pat is in the chair with a client for most of the week — this closes that gap to nothing, without her touching her phone."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-start">
        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <article className="card h-full">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                  <p.icon size={19} />
                </span>
                <h3 className="font-display text-lg font-semibold leading-snug text-plum-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-500">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="space-y-4 lg:sticky lg:top-24">
          <Reveal delay={0.15}>
            <MiniChat />
          </Reveal>

          {/*
            Deliberately no n8n workflow ships with this build. Blossom runs
            entirely on the local grounded brain, which is why the demo goes
            straight to Vercel with no server, no key and no monthly cost. The
            live LLM + WhatsApp + reminder layer is one environment variable away
            IF Pat says yes — that is the question this card asks.
          */}
          <Reveal delay={0.22}>
            <div className="rounded-[1.75rem] border-2 border-dashed border-rose-300 bg-rose-50/70 p-6">
              <p className="eyebrow mb-2">One question for Pat</p>
              <h3 className="font-display text-xl font-semibold leading-snug text-plum-900">
                Everything on this page already works. Want to make it yours?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-plum-600">
                Blossom answers from your real price list today, with no server behind her and nothing to pay monthly.
                Say the word and she gets a full language model, WhatsApp answering, review requests and reminders wired
                to your Fresha diary — that part gets built when you want it, not before.
              </p>
              <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="btn-primary mt-5 w-full !py-3">
                Talk it through with us
              </a>
              <p className="mt-3 text-center text-[0.7rem] text-plum-400">{BIZ.phonePretty} · {BIZ.instagramHandle}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
