import { Link } from 'react-router-dom'
import { Instagram, MapPin, MessageCircle, Phone, Play } from 'lucide-react'
import { BIZ, HOURS, RATINGS } from '../lib/salon'
import { whatsappFor } from '../lib/booking'
import { Logo, TikTokIcon, Wordmark } from './ui'

export default function Footer() {
  return (
    <footer className="relative border-t border-plum-900/8 bg-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={46} />
            <Wordmark className="text-2xl" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-plum-600">
            Braids, twists, cornrows, wig installs and weaves — plus high-quality human hair and wigs — for Afro-Caribbean
            hair, all genders, in the heart of Peckham. Every style by Pat.
          </p>
          <div className="mt-4 flex gap-2">
            <a
              href={BIZ.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-plum-900/12 text-plum-600 transition hover:border-rose-400 hover:text-rose-600"
              aria-label="Hair Palace on Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href={BIZ.tiktok}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-plum-900/12 text-plum-600 transition hover:border-rose-400 hover:text-rose-600"
              aria-label="Hair Palace on TikTok"
            >
              <TikTokIcon size={15} />
            </a>
            <a
              href={whatsappFor()}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-plum-900/12 text-plum-600 transition hover:border-rose-400 hover:text-rose-600"
              aria-label="WhatsApp Pat"
            >
              <MessageCircle size={16} />
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {RATINGS.map((r) => (
              <a
                key={r.source}
                href={r.url}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-plum-900/10 bg-white px-3 py-1.5 text-xs font-semibold text-plum-600 transition hover:border-rose-400"
              >
                {r.score.toFixed(1)}★ · {r.count} on {r.source}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-plum-600">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-rose-500" />
              <span>
                {BIZ.addressLine}
                <br />
                {BIZ.city} {BIZ.postcode}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="shrink-0 text-rose-500" />
              <a href={`tel:${BIZ.phone}`} className="hover:text-plum-900">
                {BIZ.phonePretty}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={16} className="mt-0.5 shrink-0 text-rose-500" />
              <a href={whatsappFor()} target="_blank" rel="noreferrer noopener" className="hover:text-plum-900">
                WhatsApp Pat — fastest reply
              </a>
            </li>
            <li className="flex gap-3">
              <Play size={16} className="mt-0.5 shrink-0 text-rose-500" />
              <a href={BIZ.tiktok} target="_blank" rel="noreferrer noopener" className="hover:text-plum-900">
                Watch her work on TikTok
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Opening hours</h3>
          <ul className="space-y-1.5 text-sm text-plum-600">
            {HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 border-b border-plum-900/6 pb-1.5">
                <span>{h.day}</span>
                <span className={h.closed ? 'text-plum-400' : 'font-semibold text-plum-900'}>
                  {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
                </span>
              </li>
            ))}
          </ul>
          <Link to="/book" className="btn-primary mt-6 w-full">
            Book an appointment
          </Link>
        </div>
      </div>

      <div className="border-t border-plum-900/8 px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-plum-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {BIZ.fullName}. All rights reserved.
          </span>
          <Link to="/owner" className="transition hover:text-rose-600">
            Salon owner view &rarr;
          </Link>
        </div>
      </div>
    </footer>
  )
}
