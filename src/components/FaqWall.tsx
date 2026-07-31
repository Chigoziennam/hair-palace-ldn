import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { Reveal, Section } from './ui'

/**
 * The questions this salon actually gets asked — walked from her price list, her
 * booking-page notes (the "send a photo" rule, dropping a wig off ahead) and her
 * reviews. Every answer here is one Blossom can also give in chat, worded the
 * same way, including the honest "that's not on the list, message Pat" ones.
 */
const GROUPS: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: 'Before you book',
    items: [
      {
        q: 'Do I bring my own hair or extensions?',
        a: 'For braids, twists and weaves, usually yes — you bring the hair or extensions. Pat also sells high-quality human hair and wigs, so if you’re not sure what to get, message her a photo on WhatsApp (07529 935172) and she’ll tell you exactly what you need, or sort it for you.',
      },
      {
        q: 'Do I need to send a photo of the style?',
        a: 'Yes — for most braids, twists and cornrows Pat asks for a photo of the look you want, sent on Instagram (@hairpalaceldn) or WhatsApp, with your name. For the boys’ cornrows and twists especially, that photo is needed before the appointment.',
      },
      {
        q: 'How much is it, really?',
        a: 'Every price is on the list above, straight from her booking page. Braid prices are “from” figures because they move with length and fullness — cornrows from £25, box braids from £70, knotless from £90 — and she confirms the exact price when she sees the style you want.',
      },
      {
        q: 'I’m getting a wig installed — anything to do first?',
        a: 'If your unit needs bleaching and plucking, drop it off a day or two before your appointment so it’s ready. A frontal wig installation is from £90.',
      },
    ],
  },
  {
    group: 'Getting there',
    items: [
      {
        q: 'Where exactly are you?',
        a: '5 Choumert Road, Peckham SE15 4SE — right on the pretty pedestrian market street off Rye Lane. You’ll spot the pink flower wall through the window.',
      },
      {
        q: 'How far is the station?',
        a: 'A few minutes on foot from Peckham Rye. One reviewer said she was “not far from the station and seen pretty straight away”. Every Rye Lane bus stops nearby.',
      },
      {
        q: 'Is there parking?',
        a: 'Choumert Road is pedestrianised, so there’s no parking right outside — the train or bus is easiest.',
      },
    ],
  },
  {
    group: 'What she does — and doesn’t',
    items: [
      {
        q: 'What styles do you do?',
        a: 'Knotless, box, goddess and boho braids, single plaits, French braids, passion and kinky twists, crochet, cornrows and stitch cornrows, frontal wig installs, sew-in weaves, and wash & blow dry. All for Afro-Caribbean hair, all genders.',
      },
      {
        q: 'Do you do silk press, colour, locs or a relaxer?',
        a: 'Pat may well do these, but they’re not on her published price list, so we won’t guess a number. Message her on WhatsApp (07529 935172) with a photo and she’ll price it properly.',
      },
      {
        q: 'Do you do nails, lashes or waxing?',
        a: 'No — Pat is a hair specialist, so no nails, lashes, brows or waxing. What she does do beautifully is braids, twists, cornrows, wigs and weaves.',
      },
      {
        q: 'Do you do children’s hair, and boys?',
        a: 'Yes — a haven for every hair type and age, all genders. There’s no separate kids’ price on the booking page, so message Pat with a photo and she’ll confirm. For the boys, that photo (on Instagram, with the name) is needed first.',
      },
    ],
  },
  {
    group: 'Booking & paying',
    items: [
      {
        q: 'How do I book?',
        a: 'Online through her Fresha page — the “Book now” buttons here take you straight there with live availability. Prefer to chat first? WhatsApp Pat on 07529 935172.',
      },
      {
        q: 'How long will I be in the chair?',
        a: 'Braids and twists are long appointments — from about 2 hours for cornrows to 4–6 hours for a full set of knotless. Each style shows its own time on the price list.',
      },
      {
        q: 'How do I pay, and is there a deposit?',
        a: 'Booking runs through Fresha, which handles any deposit and lets you pay by card. Anything specific, Pat will confirm on WhatsApp.',
      },
      {
        q: 'I need to reschedule.',
        a: 'Manage your appointment on the Fresha booking you made, or message Pat on 07529 935172 as early as you can — braids are long appointments, so a missed slot is the whole afternoon.',
      },
    ],
  },
]

function Row({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-plum-900/8 last:border-0">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-start justify-between gap-4 py-4 text-left">
        <span className={`text-[0.95rem] font-semibold transition ${open ? 'text-rose-600' : 'text-plum-800'}`}>{q}</span>
        <ChevronDown size={17} className={`mt-0.5 shrink-0 text-plum-400 transition-transform duration-300 ${open ? 'rotate-180 text-rose-500' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-8 text-sm leading-relaxed text-plum-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FaqWall() {
  const [open, setOpen] = useState<string | null>('Do I bring my own hair or extensions?')
  const total = GROUPS.reduce((n, g) => n + g.items.length, 0)

  return (
    <Section
      id="faq"
      eyebrow="Asked and answered"
      title={
        <>
          The {total} questions <span className="gilt">people actually ask</span>
        </>
      }
      lead="Blossom answers all of these in chat too, worded the same way — including the ones where the honest answer is “that’s not on the list, message Pat”."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {GROUPS.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.06}>
            <div className="glass h-full rounded-[1.75rem] p-6 sm:p-7">
              <h3 className="eyebrow mb-2">{g.group}</h3>
              <div>
                {g.items.map((it) => (
                  <Row key={it.q} q={it.q} a={it.a} open={open === it.q} onToggle={() => setOpen(open === it.q ? null : it.q)} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <button
          onClick={() => window.dispatchEvent(new Event('blossom:open'))}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-[1.75rem] border border-dashed border-rose-300 bg-rose-50/60 p-6 text-sm font-semibold text-plum-800 transition hover:border-rose-500 hover:bg-rose-50"
        >
          <MessageCircle size={18} className="text-rose-500" />
          Not on the list? Ask Blossom — she has the whole price list and she’ll say so when she doesn’t know.
        </button>
      </Reveal>
    </Section>
  )
}
