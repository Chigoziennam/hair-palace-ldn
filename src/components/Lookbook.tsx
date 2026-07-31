import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Instagram, X } from 'lucide-react'
import { BIZ, LOOKBOOK, findService, priceLabel } from '../lib/salon'
import { useBooking } from '../lib/booking'
import { Section, TikTokIcon } from './ui'

/**
 * Her real portfolio — nine photographs straight off Pat's booking page, several
 * against the salon's own pink cherry-blossom flower wall. Each links to the
 * style it shows and, from the lightbox, straight to her Fresha booking.
 *
 * Unlike the earlier REACHLY builds where the client had almost no images, Hair
 * Palace has a genuine gallery — so this is a real gallery, not an apology for
 * an empty one.
 */
export default function Lookbook() {
  const [open, setOpen] = useState<number | null>(null)
  const navigate = useNavigate()
  const { setDraft } = useBooking()
  const shot = open !== null ? LOOKBOOK[open] : null
  const shotService = shot ? findService(shot.serviceId ?? '') : undefined

  const bookThis = (serviceId?: string) => {
    if (serviceId) setDraft({ serviceId })
    setOpen(null)
    navigate('/book')
  }

  // A gentle masonry rhythm — a couple of tiles run tall.
  const tall = new Set(['ponytail', 'lemonade', 'ginger', 'kids'])

  return (
    <Section
      id="lookbook"
      eyebrow="Her work"
      title="Straight off Pat’s camera"
      lead="Every photo here is a real Hair Palace client — braids, twists, wig installs, cornrows and sleek finishes, most of them shot against the salon’s own flower wall. Tap any one to see the style and book it."
    >
      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
        {LOOKBOOK.map((s, i) => {
          const svc = findService(s.serviceId ?? '')
          return (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden rounded-[1.5rem] border-4 border-white text-left shadow-lift transition hover:-translate-y-1 hover:shadow-petal"
            >
              <span className={`relative block overflow-hidden ${tall.has(s.id) ? 'aspect-[3/4.6]' : 'aspect-[3/4]'}`}>
                <img
                  src={s.src}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-plum-900/85 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3.5">
                  <span className="block text-sm font-semibold text-white">{s.title}</span>
                  <span className="mt-0.5 block text-[0.7rem] text-white/75">
                    {svc ? `${svc.name} · ${priceLabel(svc)}` : s.sub}
                  </span>
                </span>
              </span>
            </motion.button>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-6 flex flex-col gap-3 rounded-[1.75rem] border border-rose-200 bg-rose-50/60 p-6 sm:flex-row sm:items-center"
      >
        <span className="text-2xl">🌸</span>
        <p className="flex-1 text-sm leading-relaxed text-plum-600">
          <span className="font-semibold text-plum-900">See a fresh set almost every day.</span> Pat posts her latest
          braids, twists and installs — watch her work in motion on TikTok, or send her the one you love and she’ll
          recreate it.
        </p>
        <div className="flex shrink-0 gap-2">
          <a href={BIZ.tiktok} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
            <TikTokIcon size={14} /> TikTok
          </a>
          <a href={BIZ.instagram} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
            <Instagram size={14} /> {BIZ.instagramHandle}
          </a>
        </div>
      </motion.div>

      <AnimatePresence>
        {shot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum-900/70 p-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-sm overflow-hidden rounded-[1.75rem] bg-white"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-plum-700 shadow-lift backdrop-blur"
                aria-label="Close"
              >
                <X size={17} />
              </button>
              <img src={shot.src} alt={shot.title} className="max-h-[60vh] w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-plum-900">{shot.title}</h3>
                <p className="mt-0.5 text-sm text-plum-500">{shot.sub}</p>
                {shotService && (
                  <p className="mt-2 text-sm text-plum-600">
                    Book as <span className="font-semibold text-plum-900">{shotService.name}</span> ·{' '}
                    <span className="price">{priceLabel(shotService)}</span>
                  </p>
                )}
                <button onClick={() => bookThis(shot.serviceId)} className="btn-primary mt-4 w-full">
                  Book this look
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
