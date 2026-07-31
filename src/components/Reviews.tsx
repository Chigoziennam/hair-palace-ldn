import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Quote } from 'lucide-react'
import { RATINGS, REVIEWS } from '../lib/salon'
import { Reveal, Section, SourceTag, Stars } from './ui'

type Filter = 'all' | 'Fresha' | 'Google'

/**
 * Real reviews, quoted word for word, each stamped with the platform it came
 * from — because "5.0 from 62 reviews" is a claim and "here are the words, go
 * and check" is proof. These eleven are the Fresha reviews that carry text; the
 * salon has 62 in all, 59 of them five stars.
 */
export default function Reviews() {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = filter === 'all' ? REVIEWS : REVIEWS.filter((r) => r.source === filter)

  return (
    <div id="reviews" className="relative overflow-hidden border-y border-plum-900/8 bg-white/55 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 rounded-full bg-rose-200/50 blur-[120px]"
      />
      <Section
        eyebrow="What people say"
        title={
          <>
            5.0 stars. <span className="gilt">64 reviews.</span> Not one below five.
          </>
        }
        lead="5.0 on Fresha, where 62 people have rated her, and 5.0 on Google. Every quote below is one of them, word for word, with the platform printed next to it — and Pat’s name in almost all of them."
        className="!py-0 !pb-10"
      />

      {/* the two scores, side by side and clickable */}
      <Reveal>
        <div className="mx-auto mb-10 grid max-w-6xl gap-4 px-5 sm:grid-cols-3 sm:px-8">
          {RATINGS.map((r) => (
            <a
              key={r.source}
              href={r.url}
              target="_blank"
              rel="noreferrer noopener"
              className="glass group flex items-center gap-5 rounded-[1.75rem] p-6 transition hover:-translate-y-0.5 hover:border-rose-200 hover:shadow-petal"
            >
              <span className="h-display gilt text-5xl">{r.score.toFixed(1)}</span>
              <span>
                <Stars size={14} />
                <span className="mt-1.5 block text-sm font-semibold text-plum-900">{r.count} reviews</span>
                <span className="flex items-center gap-1 text-xs text-plum-500 group-hover:text-rose-600">
                  on {r.source} <ExternalLink size={11} />
                </span>
              </span>
            </a>
          ))}
          <div className="glass flex flex-col justify-center rounded-[1.75rem] p-6">
            <p className="h-display gold text-4xl">Pat</p>
            <p className="mt-1 text-sm font-semibold text-plum-900">named again and again</p>
            <p className="mt-1 text-xs leading-relaxed text-plum-500">
              “My girl Pat”, “Pat is a lovely hairstylist with exceptional precision and talent.”
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mb-8 flex max-w-6xl flex-wrap gap-2 px-5 sm:px-8">
        {(['all', 'Fresha', 'Google'] as Filter[]).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`chip ${filter === f ? 'chip-on' : ''}`} aria-pressed={filter === f}>
            {f === 'all' ? `All ${REVIEWS.length}` : f}
            <span className={`ml-1.5 ${filter === f ? 'text-white/70' : 'text-plum-400'}`}>
              {f === 'all' ? '' : REVIEWS.filter((r) => r.source === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {shown.length === 0 ? (
          <p className="rounded-[1.75rem] border border-dashed border-plum-900/15 p-10 text-center text-sm text-plum-500">
            The two Google reviews are five-star ratings without written text. All the written quotes are on Fresha —
            switch the filter to see them.
          </p>
        ) : (
          <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
            {shown.map((r, i) => (
              <motion.figure
                key={`${r.source}-${r.name}-${i}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i, 8) * 0.05, duration: 0.45 }}
                className="glass mb-4 flex break-inside-avoid flex-col rounded-[1.75rem] p-6"
              >
                <Quote size={18} className="mb-3 text-rose-400" />
                <blockquote className="flex-1 font-display text-[1.02rem] leading-snug text-plum-800">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-plum-900/8 pt-4 text-sm">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-plum-700">
                      {r.name}
                      {r.when && <span className="ml-1.5 font-normal text-plum-400">· {r.when}</span>}
                    </span>
                    <span className="flex items-center gap-2">
                      <Stars n={r.stars} size={11} />
                      <SourceTag>{r.source}</SourceTag>
                    </span>
                  </span>
                  {r.service && <span className="mt-2 block text-xs text-plum-400">{r.service}</span>}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>

      <Reveal delay={0.1}>
        <div className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-center gap-3 px-5 sm:px-8">
          {RATINGS.map((r) => (
            <a key={r.source} href={r.url} target="_blank" rel="noreferrer noopener" className="btn-ghost !px-6 !py-3 text-sm">
              Read all {r.count} on {r.source} <ExternalLink size={14} />
            </a>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
