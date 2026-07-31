import { motion } from 'framer-motion'
import { Baby, Crown, Sparkles, Users } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Reveal, Section } from './ui'

/**
 * The "more than a chair" section. Straight from Pat's own WhatsApp business
 * profile: she doesn't just style hair, she supplies high-quality human hair and
 * wigs, for all genders and all ages. It's the part of the offer no aggregator
 * listing captures, and it's why the deep, glossy photos sit here.
 */
const PILLARS = [
  {
    icon: Crown,
    title: 'High-quality human hair & wigs',
    body: 'Pat specialises in human hair and wigs alongside the salon — so you can source the hair and have it laid in one place. Message her for what she has in.',
  },
  {
    icon: Sparkles,
    title: 'Braids, twists, wigs & weaves',
    body: 'Knotless, box, goddess and boho braids, passion and kinky twists, frontal installs and sew-in weaves — the full Afro-Caribbean repertoire.',
  },
  {
    icon: Users,
    title: 'For all genders',
    body: 'Cornrows, twists and natural styles for men and boys too. Send a photo of the look you want before your appointment.',
  },
  {
    icon: Baby,
    title: 'A haven for every age',
    body: 'From children’s styles to grown-up glamour — “a haven for every hair type”, in her own words.',
  },
]

export default function HumanHair() {
  return (
    <div id="hair" className="relative overflow-hidden border-y border-plum-900/8 bg-white/55">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-champagne-200/70 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-rose-200/60 blur-[110px]" />
      <Section
        eyebrow="More than a chair"
        title={
          <>
            The hair, the wig, and the hands to <span className="gilt">lay it.</span>
          </>
        }
        lead={BIZ.productBlurb}
        className="!pb-10"
      >
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-center">
          <Reveal>
            <div className="relative">
              <div className="grid grid-cols-2 gap-3.5">
                <figure className="relative overflow-hidden rounded-[1.5rem] border-4 border-white shadow-petal">
                  <img src="/photos/work-7.jpg" alt="Ginger ombré curly wig, blow-out finish" className="aspect-[3/4] w-full object-cover" />
                </figure>
                <figure className="relative mt-8 overflow-hidden rounded-[1.5rem] border-4 border-white shadow-petal">
                  <img src="/photos/work-6.jpg" alt="Body-wave sew-in with soft bouncy curls" className="aspect-[3/4] w-full object-cover" />
                </figure>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white bg-white/90 px-4 py-2 text-xs font-semibold text-plum-800 shadow-lift backdrop-blur"
              >
                Real installs by Pat 🌸
              </motion.span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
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
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[1.75rem] border border-champagne-300 bg-champagne-200/40 p-6 sm:flex-row">
            <p className="text-sm leading-relaxed text-plum-700">
              <span className="font-semibold text-plum-900">Looking for a specific wig or hair?</span> Message Pat with a
              photo and she’ll tell you what she has and what it costs.
            </p>
            <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="btn-gold shrink-0 !px-6 !py-3 text-sm">
              WhatsApp Pat
            </a>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
