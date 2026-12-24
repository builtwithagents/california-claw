// Standing copy rules, checked against source text in app/, components/ and lib/.
// No build needed. Run: node --test tests/copy-rules.test.mjs
//
// A failure prints file:line for each hit. Fix the copy; only add to ALLOWLIST
// when the owner has decided the wording stays.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE_DIRS = ['app', 'components', 'lib']
const EXTENSIONS = ['.ts', '.tsx']

// Legal text only the owner edits.
const EXEMPT_DIRS = ['app/terms/', 'app/privacy/']

// Existing copy that breaks a rule today and has not been changed yet.
// An entry matches on rule + file + a snippet of the offending line, so it
// survives line-number shifts. Remove the entry once the copy is fixed.
const ALLOWLIST = []

// ---------------------------------------------------------------------------
// Source loading
// ---------------------------------------------------------------------------

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (EXTENSIONS.includes(path.extname(entry.name))) out.push(full)
  }
  return out
}

/** Replace a match with spaces, keeping newlines, so offsets and line numbers hold. */
const blank = (s) => s.replace(/[^\n]/g, ' ')

/**
 * Blank out whole-line comments (`// ...`, JSDoc blocks, `{/* ... *\/}`).
 * Comments are where these rules get documented, so they are not copy.
 * Trailing comments after code are left in and still checked.
 */
function blankComments(src) {
  const lines = src.split('\n')
  let inBlock = false
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim()
    if (inBlock) {
      if (trimmed.includes('*/')) inBlock = false
      lines[i] = blank(lines[i])
    } else if (trimmed.startsWith('//')) {
      lines[i] = blank(lines[i])
    } else if (trimmed.startsWith('/*') || trimmed.startsWith('{/*')) {
      if (!trimmed.includes('*/')) inBlock = true
      lines[i] = blank(lines[i])
    }
  }
  return lines.join('\n')
}

function loadSources() {
  const files = []
  for (const dir of SOURCE_DIRS) {
    for (const full of walk(path.join(ROOT, dir))) {
      const rel = path.relative(ROOT, full).split(path.sep).join('/')
      if (EXEMPT_DIRS.some((d) => rel.startsWith(d))) continue
      const raw = readFileSync(full, 'utf8')
      files.push({ file: rel, raw, text: blankComments(raw) })
    }
  }
  return files
}

const lineOf = (text, index) => text.slice(0, index).split('\n').length
const lineText = (text, index) => {
  const start = text.lastIndexOf('\n', index - 1) + 1
  const end = text.indexOf('\n', index)
  return text.slice(start, end === -1 ? text.length : end)
}

// ---------------------------------------------------------------------------
// Rules. Each returns [{ index, match }] for one file's text.
// ---------------------------------------------------------------------------

function findAll(text, regex) {
  return [...text.matchAll(regex)].map((m) => ({ index: m.index, match: m[0] }))
}

/** "Bay Area" must be written "San Francisco Bay Area" (a line wrap between is fine). */
function findBayArea(text) {
  return findAll(text, /(?<!San Francisco(?:\s|&nbsp;|\u00a0)+)Bay Area/gi)
}

/** Promises the business no longer makes. */
function findPromises(text) {
  return [
    ...findAll(text, /\bno[\s-]+(?:long[\s-]+term[\s-]+)?contracts?\b/gi),
    ...findAll(text, /\bcancel\s+(?:at\s+)?any\s*time\b/gi),
    ...findAll(text, /\bno[\s-]+commitments?\b/gi),
    ...findAll(text, /\bno[\s-]+notice\b/gi),
  ].sort((a, b) => a.index - b.index)
}

function find247(text) {
  return findAll(text, /(?<![\d/])24\s?\/\s?7(?![\d/])/g)
}

// Styling that legitimately contains "%". Blanked before the percentage rule runs.
const PARENS = String.raw`\((?:[^()]|\([^()]*\))*\)`
const STYLING = [
  // className="..." / className='...' / className={`...`}
  /className\s*=\s*"[^"]*"/g,
  /className\s*=\s*'[^']*'/g,
  /className\s*=\s*\{\s*`[^`]*`\s*\}/g,
  // Tailwind arbitrary values anywhere: w-[62%], object-[50%_30%], bg-[linear-gradient(...50%...)]
  /[\w:/.-]*\[[^\]\s]*%[^\]\s]*\]/g,
  // CSS functions: linear-gradient(... 0%, ... 100%), calc(100% - 2rem), translateX(-50%)
  new RegExp(
    String.raw`\b(?:(?:repeating-)?(?:linear|radial|conic)-gradient|calc|clamp|min|max|minmax|translate(?:X|Y|3d)?|scale(?:X|Y)?|rgba?|hsla?|color-mix|inset|polygon|circle|ellipse)` +
      PARENS,
    'g',
  ),
  // Style-object declarations: width: '100%', opacity: '50%', backgroundPosition: '50% 30%'
  /\b(?:(?:min|max)?[wW]idth|(?:min|max)?[hH]eight|top|right|bottom|left|inset|opacity|flex(?:Basis)?|fontSize|lineHeight|borderRadius|background(?:Size|Position)?|objectPosition|transform(?:Origin)?|translate|margin\w*|padding\w*|gap|offset|stopOpacity|stroke\w*)\s*:\s*(['"`])[^'"`\n]*\1/g,
  // SVG / HTML size attributes: width="100%", offset="50%"
  /\b(?:width|height|x|y|cx|cy|r|rx|ry|x1|x2|y1|y2|offset|sizes)\s*=\s*"[^"]*"/g,
  // A string that is nothing but a percentage: '100%'
  /(['"`])\s*-?\d+(?:\.\d+)?%\s*\1/g,
]

function blankStyling(text) {
  let out = text
  for (const regex of STYLING) out = out.replace(regex, blank)
  return out
}

// Where a sentence ends in source: sentence punctuation, a blank line, the end
// of a string literal at the end of a line, or a block-level JSX tag. Inline
// tags (<strong>, <span>, <a> ...) do not end a sentence.
const SENTENCE_BREAK =
  /[.!?]["'’”`)]*(?=\s|<|$)|\n[ \t]*\n|['"`][ \t]*[,)\]};]*[ \t]*\n|<\/?(?!(?:span|strong|em|b|i|u|a|Link|small|sup|sub|mark|abbr|code)\b)[A-Za-z]/g
const MAX_SENTENCE = 600 // characters either side, in case nothing above matches

const TERMS_WORD = /\b(?:shar(?:e|es|ed|ing)|commissions?|revenues?)\b/i
const PERCENTAGE = /\d+(?:\.\d+)?\s?(?:%|percent\b)/gi
// "100% free" is a price claim, not a revenue-share figure.
const PRICE_CLAIM = /^100\s?(?:%|percent)\s+free\b/i

/** A percentage in the same sentence as share / commission / revenue. Terms are never published. */
function findTermsPercentages(text) {
  const clean = blankStyling(text)
  const breaks = [...clean.matchAll(SENTENCE_BREAK)].map((m) => [m.index, m.index + m[0].length])
  const hits = []
  for (const m of clean.matchAll(PERCENTAGE)) {
    if (PRICE_CLAIM.test(clean.slice(m.index, m.index + 40))) continue
    let start = Math.max(0, m.index - MAX_SENTENCE)
    let end = Math.min(clean.length, m.index + MAX_SENTENCE)
    for (const [bStart, bEnd] of breaks) {
      if (bEnd <= m.index) start = Math.max(start, bEnd)
      else if (bStart >= m.index + m[0].length) {
        end = Math.min(end, bStart)
        break
      }
    }
    const sentence = clean.slice(start, end)
    const word = sentence.match(TERMS_WORD)
    if (word) hits.push({ index: m.index, match: `${m[0].trim()} near "${word[0]}"` })
  }
  return hits
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------

const sources = loadSources()

function check(t, rule, finder, hint) {
  const violations = []
  for (const { file, raw, text } of sources) {
    for (const { index, match } of finder(text)) {
      const line = lineText(raw, index)
      const allowed = ALLOWLIST.find(
        (a) => a.rule === rule && a.file === file && line.includes(a.includes),
      )
      if (allowed) {
        t.diagnostic(`allowlisted (still to fix): ${file}:${lineOf(raw, index)} "${match}"`)
        continue
      }
      const excerpt = line.trim().replace(/\s+/g, ' ')
      const at = Math.max(0, excerpt.indexOf(match.split(' near ')[0]) - 50)
      violations.push(`  ${file}:${lineOf(raw, index)}  "${match}"  …${excerpt.slice(at, at + 130)}…`)
    }
  }
  assert.equal(
    violations.length,
    0,
    `\n${hint}\n${violations.length} place(s) to fix:\n${violations.join('\n')}\n`,
  )
}

test('source files were found to check', () => {
  assert.ok(sources.length > 10, `only ${sources.length} source files found under ${ROOT}`)
})

test('"Bay Area" is always written "San Francisco Bay Area"', (t) => {
  check(t, 'bay-area', findBayArea, 'Write "San Francisco Bay Area" in full, never just "Bay Area".')
})

test('no "no contract", "cancel anytime", "no commitment" or "no notice" promises', (t) => {
  check(
    t,
    'promise',
    findPromises,
    'The business no longer promises no contract / cancel anytime / no commitment / no notice.',
  )
})

test('no "24/7" claims', (t) => {
  check(t, '24-7', find247, 'Do not claim "24/7".')
})

test('no percentage in the same sentence as share, commission or revenue', (t) => {
  check(
    t,
    'terms-percentage',
    findTermsPercentages,
    'Commercial terms are never published: no percentage next to "share", "commission" or "revenue".',
  )
})

// The rules themselves, so a regex edit that stops catching things fails here.
test('the rules catch what they should and ignore styling', () => {
  const count = (finder, s) => finder(blankComments(s)).length

  assert.equal(count(findBayArea, 'the San Francisco Bay Area'), 0)
  assert.equal(count(findBayArea, 'across the San Francisco\n          Bay Area today'), 0)
  assert.equal(count(findBayArea, 'the Bay Area'), 1)
  assert.equal(count(findBayArea, 'SF Bay Area and East Bay'), 1)
  assert.equal(count(findBayArea, '  // Bay Area counties first'), 0, 'whole-line comments are not copy')

  for (const bad of [
    'No contracts, ever.',
    'a no-contract placement',
    'no long-term contract',
    'Cancel anytime.',
    'cancel any time',
    'cancel at any time',
    'no commitment',
    'with no notice',
  ]) {
    assert.equal(count(findPromises, bad), 1, `should catch: ${bad}`)
  }
  assert.equal(count(findPromises, 'Reach out anytime. We give notice before a visit.'), 0)

  assert.equal(count(find247, 'open 24/7'), 1)
  assert.equal(count(find247, 'on 12/24/2026'), 0)

  for (const bad of [
    'You keep 40% of the revenue.',
    'A 20 % commission on every play',
    'We share\n            <strong>30%</strong> with the location.',
    'revenue share of 12.5 percent',
  ]) {
    assert.equal(count(findTermsPercentages, bad), 1, `should catch: ${bad}`)
  }
  for (const ok of [
    'You earn a commission on every play. It is 100% free to host.',
    'The machine is 100% free and you earn a share of the revenue.',
    `<div className="w-[62%] opacity-50">Earn commission</div>`,
    `<p className={\`w-1/2 object-[50%_30%]\`} style={{ width: '100%', opacity: '80%' }}>We share revenue</p>`,
    `background: 'linear-gradient(135deg, #001833 0%, #003262 100%)', // revenue share banner`,
    `<h2>Up 40% this year</h2>\n<p>Share the fun with customers</p>`,
  ]) {
    assert.equal(count(findTermsPercentages, ok), 0, `should not trip on: ${ok}`)
  }
})
