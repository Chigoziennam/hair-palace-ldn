import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = '',
}: {
  id?: string
  eyebrow?: string
  title?: React.ReactNode
  lead?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      {(eyebrow || title || lead) && (
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl"
        >
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          {title && <h2 className="h-display text-3xl text-balance sm:text-5xl">{title}</h2>}
          {lead && <p className="mt-4 text-base leading-relaxed text-plum-600 sm:text-lg">{lead}</p>}
        </motion.header>
      )}
      {children}
    </section>
  )
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Stars({ n = 5, size = 14 }: { n?: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={size} className="fill-champagne-400 text-champagne-400" />
      ))}
    </div>
  )
}

/**
 * The Hair Palace mark.
 *
 * Their real sign is the word "Hair Palace" in gold, over a wall of pink
 * cherry-blossom, with a small line-drawing of a woman's flowing hair. This mark
 * distils all three: a CROWN — for the "Palace" — whose points are shaped like
 * curling strands of hair, jewelled with a gold centre stone, set on a
 * sakura-pink-to-gold tile. A gold sparkle sits top-right and a gloss sweeps the
 * tile every few seconds, because braids and wigs are all about the shine.
 *
 * It is a SOLID silhouette inside a SOLID tile on purpose: an earlier REACHLY
 * logo drew its subject as line-art and turned to mush at nav size. At 16px this
 * is still, unmistakably, a little gold-and-white crown on a pink square.
 */
export function Logo({ size = 40, className = '', glint = true }: { size?: number; className?: string; glint?: boolean }) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-[30%] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label="Hair Palace LDN">
        <defs>
          <linearGradient id="hpTile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8a4c1" />
            <stop offset="52%" stopColor="#e85592" />
            <stop offset="100%" stopColor="#b98f39" />
          </linearGradient>
          <linearGradient id="hpCrown" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fff0e6" />
          </linearGradient>
          <linearGradient id="hpGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4e2b0" />
            <stop offset="100%" stopColor="#c99b3c" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="64" height="64" rx="19" fill="url(#hpTile)" />

        {/*
          The crown. Peaks curl outward at their tips like strands of hair; the
          whole shape is one solid fill so it survives shrinking.
        */}
        <path
          d="M13 42
             C11 37 11 30 12 26
             C15 30 18.5 31 21 29
             C23.5 27 24.5 23 26 19
             C28 23 30 25 32 25
             C34 25 36 23 38 19
             C39.5 23 40.5 27 43 29
             C45.5 31 49 30 52 26
             C53 30 53 37 51 42
             C39 45.5 25 45.5 13 42 Z"
          fill="url(#hpCrown)"
        />
        {/* the crown's base band */}
        <rect x="15" y="41.5" width="34" height="4.4" rx="2.2" fill="url(#hpCrown)" />

        {/* jewels — gold centre stone, two blush side stones */}
        <circle cx="32" cy="30.5" r="3" fill="url(#hpGold)" />
        <circle cx="22" cy="33" r="1.9" fill="#f8a4c1" />
        <circle cx="42" cy="33" r="1.9" fill="#f8a4c1" />

        {/* champagne sparkle, top-right */}
        <path
          d="M50 11c0 4.6 1.2 5.8 5.8 5.8-4.6 0-5.8 1.2-5.8 5.8 0-4.6-1.2-5.8-5.8-5.8 4.6 0 5.8-1.2 5.8-5.8z"
          fill="#f7eccf"
        />

        <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="18.4" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      </svg>
      {glint && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 animate-glint bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
      )}
    </span>
  )
}

/** "Hair Palace" set in Fraunces, with "Palace" picked out in her gold. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-semibold tracking-tight text-plum-900 ${className}`}>
      Hair <span className="gold">Palace</span>
    </span>
  )
}

export function Glow({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`} />
}

/** TikTok glyph — lucide-react has no TikTok icon at this version, so inline it. */
export function TikTokIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-1.05-2.82h-3.1v12.02a2.59 2.59 0 1 1-2.5-3.26c.26 0 .52.04.76.11V8.7a5.7 5.7 0 0 0-.76-.05 5.68 5.68 0 1 0 5.68 5.68V8.6a7.34 7.34 0 0 0 4.3 1.38V6.87a4.28 4.28 0 0 1-3.28-1.05z" />
    </svg>
  )
}

/**
 * Every fact on this site carries the place it came from. Prospects check, and
 * a citation next to a claim is worth more than the claim.
 */
export function SourceTag({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-plum-900/10 bg-white/70 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-plum-500 ${className}`}
    >
      {children}
    </span>
  )
}
