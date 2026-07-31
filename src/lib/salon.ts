/**
 * REACHLY — CLIENT RECORD  ·  hair-palace-ldn
 *
 * The ONLY place business facts live. The website reads it and Blossom (the AI
 * front desk) reads it. Change a price here and the price list, the search, the
 * booking hand-off and the chat all move together.
 *
 * SOURCES (all verified 2026-07-31):
 *  - Google Business Profile "Hair Palace LDN" — name, "5 Choumert Rd, London
 *    SE15 4SE", phone, 5.0★ from 2 Google reviews, category "Hairdresser",
 *    and the Fresha "Book online" link that led to everything below.
 *  - fresha.com/a/hair-palace-ldn-peckham-rye-5-choumert-road-qzr03wgv (her live
 *    booking page) — the ENTIRE price list below, every "from" figure and
 *    duration exactly as she publishes it; her own description; 5.0★ from 62
 *    reviews; the eleven review quotes; the lead stylist "Pat"; and the nine
 *    photographs in public/photos (her own portfolio + salon shots).
 *  - Owner's WhatsApp business blurb (supplied by the client): "We specialise in
 *    a wide range of high-quality human hair, wigs, various Afro-Caribbean hair
 *    types for all genders and also operate a professional salon… contact us at
 *    07529 935172."
 *
 * NOTHING HERE IS INVENTED. Every price is Pat's own published Fresha figure —
 * unlike earlier REACHLY builds there is not a single benchmark or guide number
 * on this site. The three things still to confirm with her are the *only* open
 * questions and they are all listed in CLIENT-FACTS-TO-CONFIRM.md:
 *   1. Google shows 10–8 / Thu 10–6; Fresha (her booking diary) shows 9–7 /
 *      Thu 9:30. We show Fresha's, because that is what her diary actually runs.
 *   2. Reviews mention "both hairstylists" — only Pat is named. Second name?
 *   3. Whether she wants the live AI + WhatsApp layer switched on (the card asks).
 */

export const CLIENT_ID = 'hair-palace-ldn'

export const BIZ = {
  name: 'Hair Palace',
  fullName: 'Hair Palace LDN',
  type: 'Afro-Caribbean hair salon · Peckham',
  tagline: 'Braids, twists, wigs and weaves — laid in the heart of Peckham.',
  blurb:
    'A Peckham hair salon on Choumert Road specialising in Afro-Caribbean hair for all genders — knotless braids, cornrows, twists, wig installs and weaves, plus high-quality human hair and wigs. Every price on this page is Pat’s own, published to the pound on her booking page.',
  /** Her own words, from the Fresha profile — quoted, not rewritten. */
  story:
    'Hair Palace LDN, where the rhythm of London meets the artistry of hair. A haven for every hair type — from children’s styles to the intricate beauty of braiding and Afro hair expertise. Whether it’s the precision of twists or the magic in every strand, your hair reigns supreme in the heart of London.',
  /** From the client's WhatsApp business profile. */
  productBlurb:
    'We specialise in a wide range of high-quality human hair, wigs and various Afro-Caribbean hair types for all genders — committed to excellence, customer satisfaction, and the promotion of beauty and confidence.',
  ownerName: 'Pat',
  ownerShortName: 'Pat',
  ownerRole: 'Lead stylist',
  addressLine: '5 Choumert Road',
  city: 'Peckham, London',
  postcode: 'SE15 4SE',
  get fullAddress() {
    return `${this.addressLine}, ${this.city} ${this.postcode}`
  },
  phone: '+447529935172',
  phonePretty: '07529 935172',
  /**
   * Her mobile in WhatsApp's international format (no +, no spaces). The client's
   * own WhatsApp business profile invites contact on this number, so the green
   * button is on. If it ever bounces, set to null and the button disappears.
   */
  whatsapp: '447529935172' as string | null,
  email: null as string | null,
  instagram: 'https://www.instagram.com/hairpalaceldn',
  instagramHandle: '@hairpalaceldn',
  /** TikTok — confirmed by the client. A lot of her video work lives here. */
  tiktok: 'https://www.tiktok.com/@hairpalaceldn',
  tiktokHandle: '@hairpalaceldn',
  facebook: null as string | null,
  /** Her live booking channel today — this is where "Book" sends people. */
  fresha: 'https://www.fresha.com/book-now/pat-beauty-zai667ws/all-offer?id=558662&pId=522464',
  freshaProfile: 'https://www.fresha.com/a/hair-palace-ldn-peckham-rye-5-choumert-road-qzr03wgv',
  currency: '£',
  currencyCode: 'GBP',
  mapQuery: 'Hair+Palace+LDN,+5+Choumert+Road,+Peckham,+London+SE15+4SE',
  mapsLink: 'https://maps.app.goo.gl/bw693CN4GXarESoZ8',
  lat: 51.44272994995117,
  lng: -0.05117030069231987,
  /** Real, from an Alana T review: "Not far from the station and was seen pretty straight away." */
  findingUs:
    'Right on Choumert Road, the pretty pedestrian street off Rye Lane in the heart of Peckham — a few minutes’ walk from Peckham Rye station, and you’ll spot the pink flower wall through the window.',
  transport: 'A few minutes on foot from Peckham Rye station.',
  /** From the client's WhatsApp blurb — her own declaration, not our label. */
  allGenders: true,
  currentSite: null as string | null,
} as const

/**
 * Source: her Fresha booking diary (the authoritative one — it is what her
 * online booking actually runs on). Google lists different hours; the mismatch
 * is flagged in FindUs and in CLIENT-FACTS-TO-CONFIRM.md.
 */
export const HOURS: { day: string; short: string; open: string; close: string; closed?: boolean }[] = [
  { day: 'Monday', short: 'Mon', open: '', close: '', closed: true },
  { day: 'Tuesday', short: 'Tue', open: '09:00', close: '19:00' },
  { day: 'Wednesday', short: 'Wed', open: '09:00', close: '19:00' },
  { day: 'Thursday', short: 'Thu', open: '09:30', close: '19:00' },
  { day: 'Friday', short: 'Fri', open: '09:00', close: '19:00' },
  { day: 'Saturday', short: 'Sat', open: '09:00', close: '19:00' },
  { day: 'Sunday', short: 'Sun', open: '', close: '', closed: true },
]

export type CategoryId = 'braids' | 'cornrows' | 'twists' | 'wigs' | 'wash'

export type Variant = { label: string; price: number; mins?: number }

export type Service = {
  id: string
  name: string
  cat: CategoryId
  /** minutes — the shortest length she books it at (her own figure) */
  mins: number
  /** the "from" price in £ — her own published figure */
  price: number
  /** her prices scale with length/fullness, so almost everything is a genuine "from" */
  from?: boolean
  /** the real S/M/L breakdown off her booking page, when she publishes one */
  variants?: Variant[]
  desc: string
  tag?: 'popular' | 'signature' | 'quick' | 'natural'
}

export const CATEGORIES: { id: CategoryId; label: string; short: string; blurb: string }[] = [
  {
    id: 'braids',
    label: 'Braids & Extensions',
    short: 'Braids',
    blurb:
      'The heart of the salon. Knotless, box, single plaits, goddess and boho braids, and feed-in French braids — every one a real published “from” price that moves with the length and fullness you choose.',
  },
  {
    id: 'cornrows',
    label: 'Cornrows & Natural Hair',
    short: 'Cornrows',
    blurb:
      'Straight-backs, didi and stitch cornrows, parted clean. On your own hair — for the boys especially, send Pat a photo of the style on Instagram first.',
  },
  {
    id: 'twists',
    label: 'Twists',
    short: 'Twists',
    blurb: 'Passion twists, kinky twists, natural twists and crochet — sized and finished the way you want them.',
  },
  {
    id: 'wigs',
    label: 'Wigs & Weaves',
    short: 'Wigs',
    blurb:
      'Frontal wig installs — laid, plucked and styled to your head — and sew-in weaves. Drop your unit a day or two ahead if it needs bleaching and plucking.',
  },
  {
    id: 'wash',
    label: 'Wash & Style',
    short: 'Wash',
    blurb: 'A wash and blow dry to start fresh, or before a style. Fuller hair takes a little longer.',
  },
]

/**
 * ⚠️ EVERY PRICE AND DURATION BELOW IS PAT'S OWN PUBLISHED FIGURE, transcribed
 * from her Fresha booking page on 2026-07-31. Nothing is a benchmark or a guess.
 *
 * Almost everything is a real "from" price because braid prices genuinely move
 * with length and fullness — where she publishes the Short/Medium/Long steps,
 * they are listed in `variants`, to the pound. The `desc` lines are ours: plain
 * English that describes the style and never adds a claim.
 */
export const SERVICES: Service[] = [
  // ── Braids & Extensions ─────────────────────────────────────────────────────
  {
    id: 'knotless',
    name: 'Knotless Braids',
    cat: 'braids',
    mins: 255,
    price: 90,
    from: true,
    variants: [
      { label: 'Short', price: 90, mins: 255 },
      { label: 'Medium', price: 110, mins: 315 },
      { label: 'Long', price: 150, mins: 375 },
    ],
    desc: 'Lightweight, tension-free braids with no knot at the root. Price and time move with length.',
    tag: 'popular',
  },
  {
    id: 'knotless-goddess',
    name: 'Knotless Goddess Braids',
    cat: 'braids',
    mins: 225,
    price: 90,
    from: true,
    variants: [
      { label: 'Short', price: 90, mins: 225 },
      { label: 'Medium', price: 110, mins: 300 },
      { label: 'Long', price: 130, mins: 330 },
    ],
    desc: 'Knotless braids with soft curly pieces left out through the length.',
    tag: 'signature',
  },
  {
    id: 'knotless-goddess-curly',
    name: 'Knotless Goddess with Curls',
    cat: 'braids',
    mins: 270,
    price: 120,
    from: true,
    variants: [
      { label: 'Medium', price: 120, mins: 270 },
      { label: 'Long', price: 150, mins: 330 },
    ],
    desc: 'The fuller goddess set, with more curly hair worked through it.',
  },
  {
    id: 'boho',
    name: 'Boho Braids',
    cat: 'braids',
    mins: 240,
    price: 90,
    from: true,
    variants: [
      { label: 'Standard', price: 90, mins: 240 },
      { label: 'Medium', price: 120, mins: 360 },
      { label: 'Long', price: 150, mins: 450 },
    ],
    desc: 'Braids with loose curly strands for that undone, bohemian finish. Very long or extra-full sets can go higher — send Pat a photo first.',
  },
  {
    id: 'box-braids',
    name: 'Box / Star Braids',
    cat: 'braids',
    mins: 210,
    price: 70,
    from: true,
    variants: [
      { label: 'Short (bra length)', price: 70, mins: 210 },
      { label: 'Medium', price: 90, mins: 240 },
      { label: 'Long', price: 120, mins: 330 },
    ],
    desc: 'Classic box braids, parted into clean squares. Send a photo of the length you want.',
  },
  {
    id: 'single-plaits',
    name: 'Single Plaits',
    cat: 'braids',
    mins: 210,
    price: 70,
    from: true,
    variants: [
      { label: 'Standard', price: 70, mins: 210 },
      { label: 'Medium', price: 90, mins: 270 },
      { label: 'Long', price: 120, mins: 330 },
    ],
    desc: 'Individual plaits, sized to your liking. Price moves with length and fullness.',
  },
  {
    id: 'french-braid',
    name: 'French Braid',
    cat: 'braids',
    mins: 195,
    price: 100,
    from: true,
    variants: [
      { label: 'Medium (not very full)', price: 100, mins: 195 },
      { label: 'Full head', price: 120, mins: 300 },
    ],
    desc: 'Feed-in French braids, close to the scalp, as full as you like.',
  },

  // ── Twists ──────────────────────────────────────────────────────────────────
  {
    id: 'passion-twist',
    name: 'Passion Twist',
    cat: 'twists',
    mins: 240,
    price: 90,
    from: true,
    desc: 'Bohemian rope twists with a soft, textured curl. 4–6 hours depending on length.',
    tag: 'popular',
  },
  {
    id: 'kinky-twist',
    name: 'Kinky Twist',
    cat: 'twists',
    mins: 120,
    price: 60,
    from: true,
    variants: [
      { label: 'Short', price: 60, mins: 120 },
      { label: 'Medium', price: 90, mins: 210 },
      { label: 'Long', price: 120, mins: 270 },
    ],
    desc: 'Two-strand twists with a natural, coily texture.',
  },
  {
    id: 'twists',
    name: 'Twists (natural hair)',
    cat: 'twists',
    mins: 65,
    price: 30,
    from: true,
    desc: 'Twists on your own natural hair. For the boys especially, send a photo of the style on Instagram, with your name.',
    tag: 'natural',
  },
  {
    id: 'crochet',
    name: 'Crochet',
    cat: 'twists',
    mins: 120,
    price: 70,
    from: true,
    desc: 'Pre-looped hair crocheted onto cornrows — a faster way to a full, curly look.',
  },

  // ── Cornrows & Natural Hair ─────────────────────────────────────────────────
  {
    id: 'cornrows',
    name: 'Cornrows',
    cat: 'cornrows',
    mins: 65,
    price: 25,
    from: true,
    variants: [{ label: 'Didi cornrows', price: 25, mins: 65 }],
    desc: 'Straight-back cornrows on natural hair, parted clean. For the boys, send a photo of the style on Instagram first, with your name.',
    tag: 'natural',
  },
  {
    id: 'stitch-cornrows',
    name: 'Stitch Cornrows',
    cat: 'cornrows',
    mins: 105,
    price: 40,
    from: true,
    variants: [
      { label: '4 cornrows', price: 40, mins: 105 },
      { label: '6–10 cornrows', price: 60, mins: 150 },
      { label: 'Very long', price: 80, mins: 120 },
    ],
    desc: 'The crisp, stitched feed-in cornrows — clean lines from front to back.',
    tag: 'popular',
  },

  // ── Wigs & Weaves ───────────────────────────────────────────────────────────
  {
    id: 'frontal-wig',
    name: 'Frontal Wig Installation',
    cat: 'wigs',
    mins: 95,
    price: 90,
    from: true,
    desc: 'Your unit laid, blended and styled. Drop it a day or two ahead if it needs bleaching and plucking.',
    tag: 'signature',
  },
  {
    id: 'weave',
    name: 'Weave',
    cat: 'wigs',
    mins: 100,
    price: 70,
    from: true,
    desc: 'A sew-in weave, installed and styled — leave-out or closure.',
  },

  // ── Wash & Style ────────────────────────────────────────────────────────────
  {
    id: 'wash-blow',
    name: 'Wash & Blow Dry',
    cat: 'wash',
    mins: 55,
    price: 20,
    from: true,
    variants: [
      { label: 'Standard', price: 20, mins: 55 },
      { label: 'Fuller hair', price: 30, mins: 95 },
    ],
    desc: 'Cleanse, condition and a smooth blow-dry — on its own or before a style.',
    tag: 'quick',
  },
]

export const priceLabel = (s: Service) => `${s.from ? 'from ' : ''}£${s.price}`

export const findService = (id: string) => SERVICES.find((s) => s.id === id)

export const SERVICE_COUNT = SERVICES.length
/** How many distinct priced options once the S/M/L variants are counted — her Fresha listing calls it 35. */
export const OPTION_COUNT = SERVICES.reduce((n, s) => n + Math.max(1, s.variants?.length ?? 1), 0)

export const durationLabel = (mins: number) => {
  if (mins < 60) return `${mins} min`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m ? `${h} hr ${m} min` : `${h} hr${h > 1 ? 's' : ''}`
}

export const cheapestIn = (cat: CategoryId) =>
  SERVICES.filter((s) => s.cat === cat).reduce((min, s) => (s.price < min ? s.price : min), Infinity)

export const countIn = (cat: CategoryId) => SERVICES.filter((s) => s.cat === cat).length

export const CHEAPEST = SERVICES.reduce((a, b) => (b.price < a.price ? b : a))
export const DEAREST = SERVICES.reduce((a, b) => (b.price > a.price ? b : a))

/**
 * Things people ask a hair salon for that Pat may well do, but doesn't publish a
 * fixed price for on her booking page. Never guessed at — routed to her.
 *
 * The three-way split — YES (published), ASK (this list), NO (NOT_OFFERED) — is
 * what keeps Blossom honest: she quotes what's real, hands over what isn't, and
 * says a clean no to what the salon doesn't do at all.
 */
export const ASK_OWNER: { keys: string[]; label: string }[] = [
  { keys: ['loc', 'locs', 'dreadlock', 'dreadlocks', 'faux locs', 'retwist'], label: 'locs and faux locs' },
  { keys: ['silk press', 'silkpress', 'straighten', 'press my hair', 'flat iron'], label: 'a silk press or straightening' },
  { keys: ['colour', 'color', 'dye', 'bleach my hair', 'highlights'], label: 'colour, dye or highlights' },
  { keys: ['relaxer', 'relax my hair', 'perm', 'texturiser', 'texturizer'], label: 'relaxers or perms' },
  { keys: ['haircut', 'hair cut', 'cut my hair', 'trim', 'fade', 'barber', 'taper'], label: 'cuts, trims and barbering' },
  {
    keys: ['buy hair', 'buy a wig', 'human hair', 'bundles', 'purchase hair', 'sell hair', 'hair for sale'],
    label: 'buying human hair or a wig from the salon',
  },
  { keys: ['kids', 'kid', 'child', 'children', 'my daughter', 'my son', 'toddler'], label: 'children’s styles' },
]

/**
 * Things a braiding-and-wig salon genuinely does not do. Checked BEFORE pricing,
 * because sending someone off for nothing beats quoting them for it.
 */
export const NOT_OFFERED: { keys: string[]; label: string }[] = [
  { keys: ['nails', 'manicure', 'pedicure', 'gel nails', 'acrylic', 'acrylics'], label: 'nails' },
  { keys: ['lash', 'lashes', 'eyelash', 'lash extensions'], label: 'lashes' },
  { keys: ['brow', 'brows', 'eyebrow', 'lamination', 'microblading'], label: 'brows' },
  { keys: ['wax', 'waxing', 'brazilian', 'hollywood'], label: 'waxing' },
  { keys: ['facial', 'facials', 'massage'], label: 'facials or massage' },
  { keys: ['makeup', 'make up', 'mua', 'bridal makeup'], label: 'makeup' },
  { keys: ['botox', 'filler', 'fillers', 'injectable', 'injection'], label: 'injectables' },
  { keys: ['tattoo', 'piercing'], label: 'tattoos or piercings' },
]

export type Stylist = { id: string; name: string; role: string; note: string; rating: number }

/**
 * Her booking page names one stylist, Pat, and her reviews use Pat's name over
 * and over ("My girl Pat took such great care", "Pat is a lovely hairstylist").
 * Reviews also mention "both hairstylists", so there is at least one more — but
 * we have no name for her, so we do not invent one. See CLIENT-FACTS.
 */
export const STYLISTS: Stylist[] = [
  {
    id: 'pat',
    name: 'Pat',
    role: 'Lead stylist · Hair Palace LDN',
    note: 'The name in nearly every five-star review — “my girl Pat”, “Pat is a lovely hairstylist with exceptional precision and talent”. Braids, twists, cornrows, wigs and weaves.',
    rating: 5.0,
  },
]

export type Review = {
  name: string
  when: string | null
  text: string
  stars: number
  source: 'Fresha' | 'Google'
  service?: string
  stylist?: string
}

/**
 * Real reviews, quoted word for word, with the reviewer's public name, the
 * service they had and the platform. These are the eleven Fresha reviews that
 * carry text (the salon has 62 in total, 59 of them five-star). Nothing
 * paraphrased, nothing written for her.
 */
export const REVIEWS: Review[] = [
  {
    name: 'Bunty I',
    when: '10 months ago',
    text: 'Pat is a lovely hairstylist with exceptional precision and talent. She braided and styled my hair perfectly and made sure I achieved my desired result. Thank you, Pat!',
    stars: 5,
    source: 'Fresha',
    service: 'Boho Braids',
    stylist: 'Pat',
  },
  {
    name: 'Tiyane A',
    when: 'a month ago',
    text: 'Amazing service! I’m really happy with how my hair turned out. Their incredibly attentive and makes sure to do it exactly the way you want, to perfection. 10/10 highly recommend!',
    stars: 5,
    source: 'Fresha',
    service: 'Frontal wig installation',
    stylist: 'Pat',
  },
  {
    name: 'Lookman O',
    when: 'a month ago',
    text: 'My girl Pat took such great care with my hair, I’d give 6 stars if I could!',
    stars: 5,
    source: 'Fresha',
    service: '2 services',
    stylist: 'Pat',
  },
  {
    name: 'raissa b',
    when: '11 months ago',
    text: 'I love this place, I had a good time, I love the way they treat me — nice, with respect. I am so happy with the result, it’s even better than I expected. I got a lot of compliments with this hairstyle. I will definitely come back. Thank you so much.',
    stars: 5,
    source: 'Fresha',
    service: 'Weave',
    stylist: 'Pat',
  },
  {
    name: 'Christobel O',
    when: '3 months ago',
    text: 'Both hairstylists were professional and polite. My braid looks amazing.',
    stars: 5,
    source: 'Fresha',
    service: 'Box / Star Braids',
    stylist: 'Pat',
  },
  {
    name: 'Savannah H',
    when: '3 months ago',
    text: 'Excellent service, very friendly and my hair looks fabulous! Thank you x',
    stars: 5,
    source: 'Fresha',
    service: '2 services',
    stylist: 'Pat',
  },
  {
    name: 'Abi F',
    when: '4 months ago',
    text: 'Always a great experience! My braids came out looking perfect!',
    stars: 5,
    source: 'Fresha',
    service: 'Single Plaits',
    stylist: 'Pat',
  },
  {
    name: 'Jaime T',
    when: '10 months ago',
    text: 'Had got passion twists and the staff were really efficient and lovely!',
    stars: 5,
    source: 'Fresha',
    service: 'Passion Twist',
    stylist: 'Pat',
  },
  {
    name: 'Rachel G',
    when: '11 months ago',
    text: 'Very nice and clean, both hairstylists were lovely.',
    stars: 5,
    source: 'Fresha',
    service: 'Box / Star Braids',
    stylist: 'Pat',
  },
  {
    name: 'Alana T',
    when: '11 months ago',
    text: 'Pretty good. Not far from the station and was seen pretty straight away.',
    stars: 5,
    source: 'Fresha',
    service: 'Stitch Cornrows',
    stylist: 'Pat',
  },
  {
    name: 'Mario S',
    when: '7 months ago',
    text: 'Always amazing.',
    stars: 5,
    source: 'Fresha',
    service: 'Twists',
    stylist: 'Pat',
  },
]

/**
 * Two independent 5.0s. The Fresha count is the one that should stop a prospect
 * — 62 reviews and a 5.0 average, 59 of them five stars.
 */
export const RATINGS = [
  { source: 'Fresha', score: 5.0, count: 62, url: BIZ.freshaProfile },
  { source: 'Google', score: 5.0, count: 2, url: BIZ.mapsLink },
] as const

export const TOTAL_REVIEWS = RATINGS.reduce((n, r) => n + r.count, 0)

/**
 * Her real photographs — Pat's own portfolio and salon shots off her booking
 * page, downloaded and self-hosted in public/photos so nothing depends on a
 * signed Fresha URL that expires. Captions describe what is actually in each
 * frame; the pink flower wall in several of them is her real salon backdrop.
 * (public/photos/pat.jpg is a close-up of box braids, not a portrait, so it is
 * used only as a texture detail, never as "a photo of Pat".)
 */
export const LOOKBOOK: { id: string; title: string; sub: string; src: string; serviceId?: string }[] = [
  { id: 'ponytail', title: 'Sleek laid ponytail', sub: 'Laid edges, glass-smooth finish', src: '/photos/work-1.jpg', serviceId: 'weave' },
  { id: 'curly-pony', title: 'High curly ponytail', sub: 'Full, bouncy and lifted', src: '/photos/work-2.jpg', serviceId: 'weave' },
  { id: 'lemonade', title: 'Side feed-in braids', sub: 'Colour-dipped, swept to one side', src: '/photos/work-4.jpg', serviceId: 'french-braid' },
  { id: 'bodywave', title: 'Body-wave sew-in', sub: 'Side part, soft bouncy curls', src: '/photos/work-6.jpg', serviceId: 'weave' },
  { id: 'topknot', title: 'Sleek top-knot bun', sub: 'Not a hair out of place', src: '/photos/work-3.jpg', serviceId: 'wash-blow' },
  { id: 'ginger', title: 'Ginger ombré curls', sub: 'Coloured wig, blow-out curl', src: '/photos/work-7.jpg', serviceId: 'frontal-wig' },
  { id: 'goddess-bun', title: 'Feed-in cornrow bun', sub: 'Stitch cornrows into a low bun', src: '/photos/work-8.jpg', serviceId: 'stitch-cornrows' },
  { id: 'kids', title: 'Cornrows to the back', sub: 'Neat naturals, all ages', src: '/photos/work-9.jpg', serviceId: 'cornrows' },
  { id: 'silk', title: 'Silk middle-part', sub: 'Sleek frontal, laid parting', src: '/photos/work-5.jpg', serviceId: 'frontal-wig' },
]

/** The salon's real flower-wall backdrop shots — the strongest hero images. */
export const HERO_SHOTS = ['/photos/work-1.jpg', '/photos/work-6.jpg', '/photos/work-2.jpg']

/**
 * Everything Blossom can answer from without a model behind her.
 *
 * Written to anticipate what customers actually type at 11pm — arriving,
 * deposits, how long braids take, bringing your own hair, kids, the boys' photo
 * rule, WhatsApp — rather than three tidy sample questions.
 *
 * Keys are matched on WORD BOUNDARIES, never as substrings (see ai.ts): "press"
 * inside "express" and "ai" inside "braids" have both burned earlier builds.
 */
export const FAQ: { q: string[]; a: string }[] = [
  {
    q: ['where', 'address', 'location', 'find you', 'directions', 'choumert', 'lost'],
    a: `${BIZ.addressLine}, ${BIZ.city} ${BIZ.postcode}. ${BIZ.findingUs}`,
  },
  {
    q: ['open', 'hours', 'close', 'closed', 'what time', 'monday', 'sunday', 'today', 'tonight'],
    a: 'Tuesday to Saturday, 9am–7pm (Thursdays from 9:30). Closed Sunday and Monday. Tap “Book” to request a time and Pat confirms it with you.',
  },
  {
    q: ['park', 'parking', 'bus', 'train', 'station', 'tube', 'overground', 'drive'],
    a: 'Peckham Rye station is a few minutes’ walk and every Rye Lane bus stops nearby. Choumert Road is a pedestrian street, so the train or bus is easiest — one reviewer said she was “not far from the station and seen pretty straight away”.',
  },
  {
    q: ['deposit', 'pay', 'payment', 'card', 'cash', 'bank transfer'],
    a: 'Request your appointment right here on the site and Pat confirms the details — including anything about a deposit — with you directly on WhatsApp (07529 935172).',
  },
  {
    q: ['cancel', 'reschedule', 'move', 'change my', 'late', 'running late'],
    a: 'Message Pat on 07529 935172 as early as you can — braids are long appointments, so a no-show costs her the whole slot and she can offer it to someone else.',
  },
  {
    q: ['bring', 'own hair', 'provide hair', 'supply hair', 'my own', 'buy the hair', 'extensions included'],
    a: 'For braids, twists and weaves you’ll usually bring your own hair or extensions — Pat also sells high-quality human hair and wigs, so message her on WhatsApp (07529 935172) and she’ll tell you exactly what to get, or sort it for you.',
  },
  {
    q: ['photo', 'picture', 'inspo', 'send a pic', 'style i want'],
    a: `Yes — for most styles Pat asks you to send a photo of the look you want, on Instagram (${BIZ.instagramHandle}) or WhatsApp (07529 935172), with your name. For the boys’ cornrows and twists especially, that photo is required before your appointment.`,
  },
  {
    q: ['how long', 'take', 'duration', 'time does it take'],
    a: 'Braids and twists are long appointments — anywhere from about 2 hours for cornrows to 4–6 hours for a full set of knotless. Each style on the price list shows its own time. Tell me which style and I’ll give you the exact figure.',
  },
  {
    q: ['kid', 'kids', 'child', 'children', 'daughter', 'son', 'boys', 'boy'],
    a: `Pat does children’s styles — the salon is a haven for every hair type and age. There’s no separate kids’ price on the booking page, so message her on 07529 935172 with a photo and she’ll confirm. For the boys, that photo (sent on Instagram with the name) is needed before the appointment.`,
  },
  {
    q: ['men', 'man', 'guy', 'male', 'all genders', 'unisex'],
    a: 'Yes — Hair Palace works with Afro-Caribbean hair for all genders. Cornrows, twists and more for men and boys; send a photo of the style first.',
  },
  {
    q: ['human hair', 'buy hair', 'buy a wig', 'bundles', 'wig for sale', 'sell hair'],
    a: 'Pat specialises in high-quality human hair and wigs alongside the salon. Prices depend on the hair, so message her on WhatsApp (07529 935172) or Instagram and she’ll show you what she has.',
  },
  {
    q: ['review', 'reviews', 'rating', 'rated', 'stars', 'trust'],
    a: '5.0 on Fresha from 62 reviews, and 5.0 on Google. Every quote on this page is one of them, word for word.',
  },
  {
    q: ['who', 'pat', 'stylist', 'staff', 'team', 'owner'],
    a: 'Pat is the lead stylist — the name in nearly every review. Reviewers also mention “both hairstylists”, so there’s a second pair of hands too.',
  },
  {
    q: ['book', 'booking', 'appointment', 'reserve', 'fresha'],
    a: 'Tap any “Book” button here to pick your style and request a time right on the site — Pat gets it and confirms with you. Prefer to talk it through first? WhatsApp her on 07529 935172.',
  },
  {
    q: ['whatsapp', 'text', 'message', 'phone', 'call', 'contact', 'number'],
    a: 'The quickest way to reach Pat is WhatsApp on 07529 935172 — send a photo of the style you want and any questions.',
  },
  {
    q: ['bot', 'robot', 'human', 'real person', 'are you ai', 'chatbot'],
    a: `Yes — I’m Blossom, the AI front desk for ${BIZ.fullName}. I answer from Pat’s real published price list so nobody waits for a reply. Anything I shouldn’t guess at, I hand straight to her.`,
  },
]
