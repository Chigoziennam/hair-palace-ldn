import { ExternalLink, Instagram, MessageCircle, Phone, Quote, TrainFront } from 'lucide-react'
import { BIZ, HOURS } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Reveal, Section, SourceTag, TikTokIcon } from './ui'

const TODAY_INDEX = () => (new Date().getDay() + 6) % 7

export default function FindUs() {
  const today = TODAY_INDEX()

  return (
    <Section
      id="find-us"
      eyebrow="Find us"
      title="On Choumert Road, in the heart of Peckham"
      lead="One of the prettiest streets off Rye Lane — a few minutes from the station, with the pink flower wall in the window."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 space-y-5 lg:order-1">
          <Reveal>
            <div className="overflow-hidden rounded-[1.75rem] border-4 border-white shadow-lift">
              <iframe
                title={`Map to ${BIZ.fullName}`}
                src={`https://www.google.com/maps?q=${BIZ.mapQuery}&output=embed`}
                className="h-[300px] w-full border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="overflow-hidden rounded-[1.75rem] border-4 border-white shadow-lift">
              <img src="/photos/work-1.jpg" alt="Inside Hair Palace LDN — the pink cherry-blossom flower wall" loading="lazy" className="w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-3 bg-white px-5 py-3 text-xs text-plum-500">
                <span>The flower wall inside the salon — look for it through the window</span>
                <SourceTag>Pat’s photo</SourceTag>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="order-1 space-y-4 lg:order-2">
          <Reveal>
            <div className="glass rounded-[1.75rem] p-6">
              <p className="eyebrow mb-2">The address</p>
              <p className="font-display text-xl leading-snug text-plum-900">
                {BIZ.addressLine}
                <br />
                {BIZ.city} {BIZ.postcode}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={BIZ.mapsLink} target="_blank" rel="noreferrer noopener" className="btn-primary !px-5 !py-2.5 text-xs">
                  Open in Maps <ExternalLink size={13} />
                </a>
                <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
                  <MessageCircle size={13} /> WhatsApp Pat
                </a>
                <a href={`tel:${BIZ.phone}`} className="btn-ghost !px-5 !py-2.5 text-xs">
                  <Phone size={13} /> {BIZ.phonePretty}
                </a>
                <a href={BIZ.instagram} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
                  <Instagram size={13} /> {BIZ.instagramHandle}
                </a>
                <a href={BIZ.tiktok} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-5 !py-2.5 text-xs">
                  <TikTokIcon size={13} /> TikTok
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="rounded-[1.75rem] border border-rose-200 bg-rose-50/70 p-6">
              <Quote size={18} className="mb-3 text-rose-500" />
              <blockquote className="font-display text-[1.05rem] leading-snug text-plum-800">
                &ldquo;Not far from the station and was seen pretty straight away.&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center justify-between gap-2 border-t border-rose-200 pt-3.5 text-sm text-plum-600">
                Alana T <SourceTag>Fresha review</SourceTag>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="flex gap-4 rounded-2xl border border-plum-900/8 bg-white/70 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <TrainFront size={18} />
              </span>
              <div>
                <p className="font-semibold text-plum-900">Getting here</p>
                <p className="mt-1 text-sm leading-relaxed text-plum-500">
                  A few minutes on foot from Peckham Rye station, right on the Choumert Road market street. Every Rye Lane
                  bus stops nearby.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass rounded-[1.75rem] p-6">
              <p className="eyebrow mb-3">Opening hours</p>
              <ul className="space-y-1.5 text-sm">
                {HOURS.map((h, i) => (
                  <li
                    key={h.day}
                    className={`flex justify-between gap-4 rounded-lg px-2 py-1 ${i === today ? 'bg-rose-100 font-semibold text-plum-900' : 'text-plum-600'}`}
                  >
                    <span>
                      {h.day}
                      {i === today && <span className="ml-2 text-[0.65rem] uppercase tracking-wider text-rose-500">today</span>}
                    </span>
                    <span className={h.closed ? 'text-plum-400' : 'font-semibold text-plum-900'}>
                      {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-plum-400">
                These are the hours on her Fresha booking diary. Google lists slightly different times — book on Fresha to
                see live availability.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
