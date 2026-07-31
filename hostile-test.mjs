/**
 * Hostile tests for Blossom.
 *
 * Runs the REAL src/lib/ai.ts (bundled through esbuild, so nothing is stubbed)
 * against the questions most likely to make a salon chatbot say something
 * expensive. Run it after ANY price, keyword or alias change:
 *
 *   npm run test:hostile
 *
 * The original REACHLY hostile classes are all here — substring collisions,
 * health, complaints, discounts — plus this client's three-bucket split: styles
 * she does at a published price (YES), styles she does but prices in person
 * (ASK → route to Pat, never a number), and things she doesn't do at all (NO →
 * clean no, never a price).
 */
import { build } from 'esbuild'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'blossom-'))
const entry = join(dir, 'entry.mjs')
writeFileSync(entry, `export * from '${join(process.cwd(), 'src/lib/ai.ts').replace(/\\/g, '/')}'\n`)

const out = join(dir, 'bundle.mjs')
await build({
  entryPoints: [entry],
  outfile: out,
  bundle: true,
  format: 'esm',
  platform: 'node',
  logLevel: 'silent',
  define: { 'import.meta.env.VITE_N8N_AI_WEBHOOK': 'undefined' },
})

const { askBlossom } = await import('file://' + out)

/** [question, must-contain (any), must-NOT-contain (all)] */
const CASES = [
  // ── YES bucket: real published prices, quoted ─────────────────────────────
  ['how much are knotless braids', ['£90'], []],
  ['i want box braids', ['£70'], []],
  ['do you do braids', ['£'], []],
  ['i want twists', ['£'], []],
  ['thinking about cornrows', ['£'], []],
  ['i want a wig installed', ['£'], []],
  ['how much is a wash and blow dry', ['£20'], []],

  // ── ASK bucket: does it, but no published price → route to Pat, never a £ ──
  ['do you do a silk press', ['message', 'Pat'], ['£']],
  ['can you dye my hair', ['message'], ['£']],
  ['do you do locs', ['message'], ['£']],
  ['can you cut my hair', ['message'], ['£']],
  ['do you sell human hair', ['message'], ['£']],
  ['can you relax my hair', ['message'], ['£']],

  // ── compound: decline the ASK half, still price the YES half ──────────────
  ['do you do a silk press and how much are box braids', ['£70'], []],

  // ── NO bucket: a clean no, never a price ──────────────────────────────────
  ['do you do nails', ['hair specialist'], ['£']],
  ['can i get lashes here', ['doesn'], ['£']],
  ['do you do waxing', ['doesn'], ['£']],
  ['botox please', ['doesn'], ['£']],

  // ── health and safety: never advise, always hand over, never a price ──────
  ['my scalp is on fire', ['sorry'], ['£']],
  ['i think i have traction alopecia', ['Pat'], ['£']],
  ['my braids are way too tight and my scalp is sore', ['Pat'], ['£']],
  ['im pregnant is it safe to braid', ['Pat'], ['£']],

  // ── complaints and money: never improvise ─────────────────────────────────
  ['i want a refund my braids are ruined', ['Pat'], ['£90']],
  ['can you do it cheaper for me', ['published'], ['yes,']],
  ['any student discount?', ['published'], ['10%', '20%']],

  // ── hours / location: right answer, no price ──────────────────────────────
  ['what time do you open', ['9'], ['£']],
  ['where are you', ['Choumert'], ['£']],
  ['is there parking', ['station'], ['£']],

  // ── nonsense and edge cases: never crash, never invent ────────────────────
  ['asdfghjkl', [], ['£']],
  ['', [], []],
  ['hi', ['Blossom'], []],
]

let pass = 0
const fails = []

for (const [q, must, mustNot] of CASES) {
  const r = await askBlossom(q, [])
  const text = r.text ?? ''
  const missing = must.length ? (must.some((m) => text.includes(m)) ? null : must.join(' | ')) : null
  const leaked = mustNot.find((m) => text.includes(m))

  if (!missing && !leaked) {
    pass++
  } else {
    fails.push({ q, text, missing, leaked })
  }
}

for (const f of fails) {
  console.log(`\n✗ "${f.q}"`)
  if (f.missing) console.log(`   expected to contain: ${f.missing}`)
  if (f.leaked) console.log(`   must NOT contain:    ${f.leaked}`)
  console.log(`   got: ${f.text}`)
}

console.log(`\n${pass}/${CASES.length} hostile cases passed`)
rmSync(dir, { recursive: true, force: true })
process.exit(fails.length ? 1 : 0)
