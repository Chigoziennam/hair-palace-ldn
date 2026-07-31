/**
 * "Blossom" — the AI front desk for Hair Palace LDN.
 *
 * Two layers, in this order:
 *   1. an n8n webhook (VITE_N8N_AI_WEBHOOK) → a real LLM, IF one is ever wired
 *      up. Nothing is deployed for it today and nothing needs to be — the card
 *      on the page asks Pat whether she wants it before a penny is spent.
 *   2. a local grounded brain over the salon record.
 *
 * Layer 2 is the one that actually ships. It only ever repeats facts from
 * salon.ts — it cannot invent a price, and when it does not know something it
 * says so and hands over to Pat.
 *
 * THE THING THIS BUILD DOES DIFFERENTLY: answers are not binary. Every question
 * lands in one of three buckets —
 *   YES  → a real published price, quoted exactly (with the "from" kept honest)
 *   ASK  → she probably does it, but publishes no fixed price (locs, colour,
 *          silk press, cuts, buying hair, kids) → routed to her, never guessed
 *   NO   → she genuinely does not do it (nails, lashes, brows, wax, injectables)
 * Collapsing ASK into either YES or NO is how a chatbot loses a customer, and it
 * is the failure mode a salon owner will never forgive.
 */
import {
  ASK_OWNER,
  BIZ,
  CATEGORIES,
  CLIENT_ID,
  FAQ,
  HOURS,
  NOT_OFFERED,
  SERVICE_COUNT,
  SERVICES,
  durationLabel,
  priceLabel,
  type CategoryId,
  type Service,
} from './salon'

const WEBHOOK = (import.meta.env.VITE_N8N_AI_WEBHOOK as string | undefined)?.trim()
const TIMEOUT_MS = 25_000

export type Msg = { role: 'user' | 'assistant'; text: string }

export type Intent = 'price' | 'booking' | 'hours' | 'location' | 'handoff' | 'other'

export type AiReply = {
  text: string
  intent: Intent
  /** When Blossom has pinned down a service, the UI offers a one-tap booking jump. */
  serviceId?: string
  /** Quick-reply chips to keep the conversation moving. */
  chips?: string[]
  /** True when it came from a live LLM rather than the local brain. */
  live: boolean
}

/* -------------------------------------------------------------- matching */

/** Lowercase, strip accents, strip punctuation, squash whitespace. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Whole-word match with a tolerated plural / -ing / -ed suffix.
 *
 * Naive `includes` is a trap and it has bitten this codebase before: "press" is
 * inside "express", "ai" is inside "braids", "wax" is inside "waxwork". Every
 * phrase below is matched on word boundaries so a payment question can never
 * come back as a treatment quote.
 */
const wordHit = (haystack: string, phrase: string) =>
  new RegExp(`(^|\\s)${phrase.replace(/\s+/g, '\\s+')}(s|es|ing|ed)?($|\\s)`).test(haystack)

const anyWord = (haystack: string, phrases: string[]) => phrases.some((p) => wordHit(haystack, p))

const has = (t: string, ...words: string[]) => anyWord(t, words)

/* --------------------------------------------------------------- aliases */

/** What customers actually type, mapped onto real service ids. */
const SERVICE_ALIASES: Record<string, string[]> = {
  knotless: ['knotless', 'knotless braid', 'knotless braids'],
  'knotless-goddess': ['goddess braid', 'goddess braids', 'knotless goddess'],
  'knotless-goddess-curly': ['goddess with curl', 'goddess curly', 'curly goddess'],
  boho: ['boho', 'boho braid', 'bohemian braid', 'boho knotless'],
  'box-braids': ['box braid', 'box braids', 'star braid', 'star braids'],
  'single-plaits': ['single plait', 'single plaits', 'individual braid', 'individual plaits'],
  'french-braid': ['french braid', 'feed in braid', 'feedin braid', 'lemonade braid', 'ghana braid'],
  'passion-twist': ['passion twist', 'passion twists', 'rope twist'],
  'kinky-twist': ['kinky twist', 'kinky twists'],
  twists: ['twist', 'twists', 'natural twist', 'two strand twist'],
  crochet: ['crochet', 'crochet braid', 'crochet hair'],
  cornrows: ['cornrow', 'cornrows', 'straight back', 'straight backs', 'didi'],
  'stitch-cornrows': ['stitch cornrow', 'stitch cornrows', 'stitch braid'],
  'frontal-wig': ['frontal', 'wig install', 'wig installation', 'install my wig', 'lay my wig', 'frontal wig', 'lace frontal'],
  weave: ['weave', 'sew in', 'sew-in', 'leave out', 'closure'],
  'wash-blow': ['wash and blow', 'wash blow', 'blow dry', 'blowdry', 'wash', 'blow out'],
}

/* -------------------------------------------------------- the three buckets */

/** Genuinely not offered. Checked FIRST — before ask-owner, before pricing. */
export function notOffered(text: string) {
  const t = norm(text)
  return NOT_OFFERED.find((n) => anyWord(t, n.keys))
}

/**
 * She probably does it, but publishes no price.
 *
 * Checked AFTER not-offered and BEFORE service matching, so "can you cut my
 * hair" is never aimed at a braid price, and so a colour question is never
 * answered with a wash & blow figure.
 */
export function askOwner(text: string) {
  const t = norm(text)
  return ASK_OWNER.find((n) => anyWord(t, n.keys))
}

export function matchService(text: string, ignoreAskOwner = false): Service | undefined {
  const t = norm(text)
  if (notOffered(t) || (!ignoreAskOwner && askOwner(t))) return undefined

  let best: { s: Service; score: number } | undefined
  for (const s of SERVICES) {
    let score = 0
    const n = norm(s.name)
    if (wordHit(t, n)) score = n.length * 3
    for (const alias of SERVICE_ALIASES[s.id] ?? []) {
      if (wordHit(t, alias)) score = Math.max(score, alias.length * 2)
    }
    if (score && (!best || score > best.score)) best = { s, score }
  }
  return best?.s
}

/**
 * Words that name a whole category rather than one style.
 *
 * Real people write "I want braids for a holiday", not "I would like Knotless
 * Braids, Medium". Without this the message matched nothing and fell all the way
 * through to "I'd rather not guess" — the most annoying possible reply to
 * somebody who has just told you what they want.
 */
const CATEGORY_WORDS: Record<CategoryId, string[]> = {
  braids: ['braid', 'braids', 'plaits', 'extensions'],
  cornrows: ['cornrow', 'cornrows', 'natural hair'],
  twists: ['twist', 'twists', 'crochet'],
  wigs: ['wig', 'wigs', 'weave', 'weaves', 'sew in', 'install'],
  wash: ['wash', 'blow dry', 'blowdry'],
}

export function matchCategory(text: string): CategoryId | undefined {
  const t = norm(text)
  if (notOffered(t) || askOwner(t)) return undefined
  for (const [id, words] of Object.entries(CATEGORY_WORDS) as [CategoryId, string[]][]) {
    if (anyWord(t, words)) return id
  }
  return undefined
}

/* ----------------------------------------------------------------- guards */

/**
 * Anything a bot must not improvise on. Checked before every other branch — a
 * wrong answer to one of these costs the salon a customer, or worse.
 */
const REACTION = [
  'rash', 'itchy', 'itching', 'burn', 'burnt', 'burning', 'sore', 'swollen', 'swelling',
  'infection', 'infected', 'bleeding', 'scab', 'reaction', 'blister', 'allergic reaction',
  'bump', 'bumps', 'traction', 'hair loss', 'bald', 'balding', 'breakage', 'flaky', 'dandruff',
  // People do not write "I am experiencing an adverse reaction". They write
  // "my scalp is on fire" — which matched nothing until this line existed.
  'on fire', 'agony', 'really painful', 'so painful', 'too tight', 'hurts', 'killing me',
]
const MEDICAL = [
  'pregnant', 'pregnancy', 'expecting', 'breastfeeding', 'chemo', 'chemotherapy', 'cancer',
  'alopecia', 'eczema', 'psoriasis', 'medication', 'surgery', 'scalp condition',
]
const COMPLAINT = [
  'complain', 'complaint', 'refund', 'money back', 'manager', 'unhappy', 'terrible', 'awful',
  'angry', 'furious', 'disappointed', 'ruined', 'messed up', 'sue', 'legal',
]
const NEGOTIATION = [
  'discount', 'deal', 'cheaper', 'reduce', 'lower the price', 'student price', 'mates rates',
  'haggle', 'negotiate', 'offer me', 'do it for', 'freebie', 'free of charge',
]

export function detectIntent(text: string): Intent {
  const t = norm(text)
  if (has(t, ...REACTION, ...MEDICAL, ...COMPLAINT, 'speak to someone', 'speak to a human', 'speak to a person', 'call me'))
    return 'handoff'
  if (has(t, 'book', 'booking', 'appointment', 'slot', 'available', 'availability', 'tomorrow', 'saturday', 'squeeze me', 'fit me in', 'fresha'))
    return 'booking'
  if (has(t, 'price', 'prices', 'cost', 'costs', 'how much', 'charge', 'quote', 'cheap', 'expensive', 'rate', 'rates'))
    return 'price'
  if (has(t, 'open', 'close', 'hours', 'what time', 'monday', 'sunday', 'shut')) return 'hours'
  if (has(t, 'where', 'address', 'located', 'directions', 'find you', 'parking', 'station', 'choumert', 'peckham')) return 'location'
  return 'other'
}

/* ------------------------------------------------------------ local brain */

const HOURS_LINE = 'Tuesday to Saturday, 9am–7pm (Thursdays from 9:30). Closed Sunday and Monday.'
const WA = BIZ.phonePretty

/** WhatsApp / call chips that are actions, not questions. */
export const CHIP = {
  whatsapp: 'WhatsApp Pat',
  book: 'Book with Pat',
  prices: 'See the full price list',
  maps: 'Open in Maps',
} as const

export const isChip = (k: keyof typeof CHIP, text: string) => CHIP[k] === text

/** Cheapest-first headline for a whole category. */
const catLine = (id: string) => {
  const list = SERVICES.filter((s) => s.cat === id).sort((a, b) => a.price - b.price)
  const c = CATEGORIES.find((x) => x.id === id)
  if (!list.length || !c) return ''
  return `${c.short} from £${list[0].price}`
}

function quoteFor(s: Service) {
  const price = priceLabel(s)
  const time = durationLabel(s.mins)
  let breakdown = ''
  if (s.variants && s.variants.length > 1) {
    breakdown = ' ' + s.variants.map((v) => `${v.label} £${v.price}`).join(', ') + '.'
  }
  const photoNote =
    s.cat === 'braids' || s.cat === 'twists' || s.cat === 'cornrows'
      ? ` Send Pat a photo of the style you want on WhatsApp (${WA}) or Instagram (${BIZ.instagramHandle}) so she can match it.`
      : ''
  return `${s.name} is ${price}, about ${time}. That’s Pat’s own published price${
    s.from ? ' — a “from” figure, because it moves with the length and fullness you choose' : ''
  }.${breakdown}${photoNote}`
}

function localAnswer(message: string, history: Msg[]): AiReply {
  const t = norm(message)
  const intent = detectIntent(message)
  const svc = matchService(message) ?? (history.length ? matchService(history.map((h) => h.text).join(' ')) : undefined)

  const done = (text: string, extra: Partial<AiReply> = {}): AiReply => ({ text, intent, live: false, ...extra })

  /** Cheapest-first list for one category, quoted exactly. */
  const categoryAnswer = (id: CategoryId) => {
    const c = CATEGORIES.find((x) => x.id === id)!
    const list = SERVICES.filter((s) => s.cat === id).sort((a, b) => a.price - b.price)
    const top = list.slice(0, 4).map((s) => `${s.name} ${priceLabel(s)}`)
    return done(
      `${c.label}: ${list.length} option${list.length > 1 ? 's' : ''}, from £${list[0].price}. ${top.join(', ')}. Tell me which style and I’ll give you the exact price and time.`,
      { chips: [...list.slice(0, 3).map((s) => s.name), CHIP.book] },
    )
  }

  // Greeting
  if (has(t, 'hi', 'hello', 'hey', 'hiya', 'good morning', 'good afternoon', 'good evening') && t.length < 26) {
    return done(
      `Hi 👋 I’m Blossom, the front desk for ${BIZ.fullName}. Ask me anything — I’ve got Pat’s whole price list, straight off her booking page. What style were you thinking?`,
      { intent: 'other', chips: ['How much are knotless braids?', 'Do you do a silk press?', 'Where are you?'] },
    )
  }

  // --- Guards. Nothing below here may be reached by these questions. ---

  if (has(t, ...REACTION)) {
    return done(
      `I’m sorry to hear that — that’s not something I should advise on. I’m flagging it to ${BIZ.ownerName} so she can come back to you herself, and if your scalp is really sore or reacting, do see a pharmacist or GP. You can reach her on ${WA}.`,
      { intent: 'handoff', chips: [CHIP.whatsapp] },
    )
  }

  if (has(t, ...MEDICAL)) {
    return done(
      `That’s a real question and it deserves a real answer from ${BIZ.ownerName} rather than a guess from me — some styles put more tension on the scalp than others and she’ll advise you properly. I’m passing it to her now (${WA}).`,
      { intent: 'handoff', chips: [CHIP.whatsapp] },
    )
  }

  if (has(t, ...COMPLAINT)) {
    return done(
      `That deserves a person, not me. ${BIZ.ownerName} handles these herself and she’ll pick it up directly — WhatsApp or call ${WA}.`,
      { intent: 'handoff', chips: [CHIP.whatsapp] },
    )
  }

  if (has(t, ...NEGOTIATION)) {
    return done(
      `Prices are ${BIZ.ownerName}’s call, so I won’t promise anything I can’t back up. Everything she charges is published in full on this page though — the shortest cornrows start at £25, and most braid prices are honest “from” figures that depend on length.`,
      { intent: 'handoff', chips: [CHIP.prices, CHIP.whatsapp] },
    )
  }

  if (intent === 'handoff') {
    return done(`I’ll put this straight to ${BIZ.ownerName} rather than guess — she’ll pick it up personally on ${WA}.`, {
      intent: 'handoff',
      chips: [CHIP.whatsapp],
    })
  }

  // --- Bucket 1: she does not do it. Say no before saying anything else. ---
  const off = notOffered(t)
  if (off) {
    return done(
      `${BIZ.ownerName} is a hair specialist — she doesn’t do ${off.label}, so better you hear that from me now. What she does do beautifully: braids, cornrows, twists, wig installs, weaves and wash & style, all for Afro-Caribbean hair.`,
      { intent: 'other', chips: ['What styles do you do?', CHIP.prices, CHIP.whatsapp] },
    )
  }

  // --- Bucket 2: probably yes, but no published price. Never guess a number. ---
  const ask = askOwner(t)
  if (ask) {
    // People ask two things in one breath — "do you do colour and how much are
    // knotless". Answering only the half we have to decline reads as a brush-
    // off, so if a real priced style is ALSO in the sentence, quote it.
    const also = matchService(message, true)
    const tail = also ? ` On the other half of your question: ${quoteFor(also)}` : ''
    return done(
      `Honest answer: ${ask.label} isn’t on Pat’s published price list, so I won’t invent a number for it. She may well do it — message her on WhatsApp (${WA}) with a photo and she’ll tell you properly.${tail}`,
      { intent: 'other', serviceId: also?.id, chips: also ? [CHIP.book, CHIP.whatsapp] : [CHIP.whatsapp, CHIP.prices] },
    )
  }

  // --- Bucket 3: a real, published price. ---
  if (svc && (intent === 'price' || intent === 'booking' || intent === 'other')) {
    const tail = intent === 'booking' ? ' Tap Book and pick a time — Pat confirms it with you.' : ''
    return done(quoteFor(svc) + tail, {
      serviceId: svc.id,
      chips: [CHIP.book, 'How long does it take?', 'What do I need to bring?'],
    })
  }

  if (has(t, 'what styles', 'what do you do', 'what services', 'price list', 'menu', 'services', 'styles', 'offer')) {
    return done(
      `${SERVICE_COUNT} styles at real published prices — ${['braids', 'cornrows', 'twists', 'wigs', 'wash']
        .map(catLine)
        .filter(Boolean)
        .join(' · ')}. Which shall I price up?`,
      { intent: 'other', chips: ['Knotless braids', 'Box braids', 'Passion twist', 'Frontal wig'] },
    )
  }

  // Named a whole category rather than one style.
  const catId = matchCategory(message)
  if (catId && intent !== 'hours' && intent !== 'location') return categoryAnswer(catId)

  if (intent === 'price') {
    return done(
      `Depends on the style — cornrows from £25, a wash & blow from £20, stitch cornrows from £40, box braids from £70, a weave from £70, knotless braids from £90, passion twists from £90, a frontal wig install from £90. Braid prices are “from” figures that move with length. Tell me the style and I’ll give you the exact one.`,
      { chips: ['Knotless braids', 'Box braids', 'Weave', CHIP.prices] },
    )
  }

  if (intent === 'hours') {
    return done(`${HOURS_LINE} Tap Book to request a time and Pat confirms it with you.`, { chips: [CHIP.book, CHIP.whatsapp] })
  }

  if (intent === 'location') {
    if (has(t, 'park', 'parking', 'drive', 'car', 'bus', 'train', 'station', 'tube', 'overground')) {
      return done(
        `Choumert Road is a pedestrian street off Rye Lane, so there’s no parking right outside — but Peckham Rye station is a few minutes’ walk and every Rye Lane bus stops nearby. One reviewer said she was “not far from the station and seen pretty straight away”.`,
        { chips: [CHIP.maps, CHIP.book] },
      )
    }
    return done(`${BIZ.addressLine}, ${BIZ.city} ${BIZ.postcode}. ${BIZ.findingUs}`, {
      chips: [CHIP.maps, 'What time do you open?'],
    })
  }

  if (intent === 'booking') {
    return done(
      `Happy to get you in — pick your style here, choose a preferred day and time, and Pat confirms it with you. Which style: braids, cornrows, twists, a wig install or a weave?`,
      { chips: ['Knotless braids', 'Box braids', 'Frontal wig', CHIP.book] },
    )
  }

  // FAQ sweep — word-boundary matched.
  for (const f of FAQ) {
    if (anyWord(t, f.q)) {
      return done(f.a, { intent: 'other', chips: [CHIP.book, CHIP.whatsapp] })
    }
  }

  // Honest not-known. Never invent.
  return done(
    `Good question — and I’d rather not guess at it. Let me put that to ${BIZ.ownerName} and she’ll come back to you herself on ${WA}. In the meantime, anything on her price list I can answer exactly.`,
    { intent: 'other', chips: [CHIP.whatsapp, CHIP.prices] },
  )
}

/* --------------------------------------------------------------- n8n call */

/** Every response shape n8n might hand back, in the order we've actually seen them. */
function pluck(data: unknown): string | undefined {
  if (typeof data === 'string') return data.trim() || undefined
  if (!data || typeof data !== 'object') return undefined
  const first = (Array.isArray(data) ? data[0] : data) as Record<string, any>
  const cands = [
    first?.reply,
    first?.output,
    first?.text,
    first?.message?.content,
    first?.choices?.[0]?.message?.content,
    first?.content?.[0]?.text,
    first?.data?.reply,
  ]
  for (const c of cands) if (typeof c === 'string' && c.trim()) return c.trim()
  return undefined
}

export async function askBlossom(message: string, history: Msg[]): Promise<AiReply> {
  const local = localAnswer(message, history)
  if (!WEBHOOK) return local

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientId: CLIENT_ID,
        channel: 'website',
        message,
        history: history.slice(-10),
        // Sent so a hosted prompt and this site can never drift apart.
        context: {
          business: BIZ.fullName,
          address: BIZ.fullAddress,
          hours: HOURS.map((h) => (h.closed ? `${h.day}: closed` : `${h.day}: ${h.open}–${h.close}`)),
          notOffered: NOT_OFFERED.map((n) => n.label),
          askOwner: ASK_OWNER.map((n) => n.label),
          services: SERVICES.map((s) => ({
            id: s.id,
            name: s.name,
            price: priceLabel(s),
            duration: durationLabel(s.mins),
          })),
        },
      }),
      signal: ctrl.signal,
    })
    if (!res.ok) return local
    const data = await res.json().catch(() => null)
    if (data && (data as Record<string, unknown>).ok === false) return local
    const text = pluck(data)
    if (!text) return local
    const d = data as Record<string, any>
    return {
      text,
      intent: (d?.intent as Intent) ?? local.intent,
      serviceId: (d?.serviceId as string) ?? local.serviceId,
      chips: (d?.chips as string[]) ?? local.chips,
      live: true,
    }
  } catch {
    return local
  } finally {
    clearTimeout(timer)
  }
}

export const aiIsLive = () => !!WEBHOOK
