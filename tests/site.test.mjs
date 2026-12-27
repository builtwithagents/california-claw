// Crawls a production build: every sitemap page, every internal link, and the
// lead API. Pages are discovered, never listed here, so new ones are covered.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { createServer } from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isReleased, releaseDates } from '../lib/releases.ts'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
let base = process.env.BASE_URL
let server
const pages = new Map() // path -> { status, html }

const freePort = () =>
  new Promise((resolve) => {
    const s = createServer().listen(0, () => {
      const { port } = s.address()
      s.close(() => resolve(port))
    })
  })

async function pool(items, fn, size = 8) {
  const queue = [...items]
  await Promise.all(Array.from({ length: size }, async () => {
    while (queue.length) await fn(queue.shift())
  }))
}

async function load(p) {
  if (pages.has(p)) return pages.get(p)
  // Not followed: a link to a held-back page must show up as a redirect.
  const res = await fetch(base + p, { redirect: 'manual' })
  const page = { status: res.status, html: await res.text() }
  pages.set(p, page)
  return page
}

const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"')
let sitemap = []

before(async () => {
  if (!base) {
    assert.ok(existsSync(path.join(ROOT, '.next/BUILD_ID')), 'No production build. Run `npm run build` first.')
    const port = await freePort()
    base = `http://localhost:${port}`
    // Webhooks are blanked so a test can never reach the real CRM.
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
      cwd: ROOT,
      stdio: 'ignore',
      env: { ...process.env, GHL_LEAD_WEBHOOK_URL: '', GHL_SERVICE_WEBHOOK_URL: '' },
    })
    for (let i = 0; ; i++) {
      try {
        if ((await fetch(`${base}/robots.txt`)).ok) break
      } catch {}
      assert.ok(i < 120, 'Server did not start within 60 seconds')
      await new Promise((r) => setTimeout(r, 500))
    }
  }
  const xml = await (await fetch(`${base}/sitemap.xml`)).text()
  sitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  await pool(new Set(sitemap), load)
})

after(() => server?.kill())

/** Run a check on every sitemap page and report all failures at once. */
function each(check) {
  const bad = []
  for (const p of new Set(sitemap)) {
    const msg = check(pages.get(p), p)
    if (msg) bad.push(`${p}: ${msg}`)
  }
  assert.deepEqual(bad, [])
}

test('sitemap lists pages, with no duplicates', () => {
  assert.ok(sitemap.length > 40, `only ${sitemap.length} pages`)
  assert.equal(new Set(sitemap).size, sitemap.length)
})

test('every page answers 200', () => each((p) => p.status !== 200 && `status ${p.status}`))

test('every page has one h1, a title, a description and a canonical', () =>
  each(({ html }) => {
    const h1 = (html.match(/<h1[\s>]/g) ?? []).length
    if (h1 !== 1) return `${h1} h1 tags`
    if (!/<title>[^<]+<\/title>/.test(html)) return 'no title'
    if (!/<meta name="description" content="[^"]+"/.test(html)) return 'no description'
    if (!/<link rel="canonical"/.test(html)) return 'no canonical'
  }))

test('no broken values in visible text', () =>
  each(({ html }) => {
    const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
    const hit = text.match(/\bundefined\b|\[object Object\]|\bNaN\b/)
    return hit && `contains "${hit[0]}"`
  }))

test('titles are unique', () => {
  const seen = {}
  for (const p of new Set(sitemap)) {
    const t = decode(pages.get(p).html.match(/<title>([^<]+)/)?.[1] ?? '')
    ;(seen[t] ??= []).push(p)
  }
  assert.deepEqual(Object.entries(seen).filter(([, v]) => v.length > 1), [])
})

test('structured data parses and FAQs are complete', () =>
  each(({ html }) => {
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      let d
      try {
        d = JSON.parse(m[1])
      } catch {
        return 'invalid JSON-LD'
      }
      if (!d['@context'] || !d['@type']) return 'JSON-LD without @context or @type'
      if (d['@type'] === 'FAQPage') {
        if (!d.mainEntity?.length) return 'empty FAQPage'
        if (d.mainEntity.some((q) => !q.name || !q.acceptedAnswer?.text)) return 'FAQ item without an answer'
      }
    }
  }))

test('every internal link works', async () => {
  const from = new Map()
  for (const p of new Set(sitemap)) {
    for (const m of pages.get(p).html.matchAll(/<a\b[^>]*\shref="(\/[^"#]*)(?:#[^"]*)?"/g)) {
      const href = decode(m[1])
      if (!href.startsWith('/_next/') && !from.has(href)) from.set(href, p)
    }
  }
  const broken = []
  await pool(from.keys(), async (href) => {
    const { status } = await load(href)
    if (status !== 200) broken.push(`${href} (${status}), linked from ${from.get(href)}`)
  })
  assert.deepEqual(broken, [])
})

test('pages waiting for their release date are held back everywhere', async () => {
  const waiting = Object.keys(releaseDates).filter((p) => !isReleased(p))
  const listed = new Set(sitemap)
  const llms = (await load('/llms.txt')).html
  for (const p of waiting) {
    assert.ok(!listed.has(p), `${p} is in the sitemap early`)
    assert.ok(!llms.includes(`${p})`), `${p} is in llms.txt early`)
    assert.equal((await load(p)).status, 307, p)
  }
  for (const p of Object.keys(releaseDates).filter((p) => isReleased(p))) {
    assert.ok(listed.has(p), `${p} is due but missing from the sitemap`)
  }
})

test('the removed region pages redirect to their business type', async () => {
  for (const region of ['san-francisco-bay-area', 'san-diego']) {
    const res = await fetch(`${base}/free-claw-machine/boba-shops/${region}`, { redirect: 'manual' })
    assert.equal(res.status, 308)
    assert.equal(new URL(res.headers.get('location'), base).pathname, '/free-claw-machine/boba-shops')
  }
})

test('robots, llms.txt and 404', async () => {
  assert.match((await load('/robots.txt')).html, /sitemap\.xml/)
  const llms = await load('/llms.txt')
  assert.equal(llms.status, 200)
  assert.equal((await load('/no-such-page-here')).status, 404)
  for (const m of llms.html.matchAll(/\]\(https:\/\/californiaclaw\.com([^)]*)\)/g)) {
    assert.equal((await load(m[1] || '/')).status, 200, `llms.txt links to ${m[1]}`)
  }
})

test('sticker sheet has a QR per machine and stays out of search', async () => {
  const { html } = await load('/machine-stickers')
  assert.equal((html.match(/class="sticker /g) ?? []).length, 24)
  assert.match(html, /<meta name="robots" content="noindex/)
})

test('request pages have a working form in the HTML', async () => {
  for (const p of ['/get-a-free-machine', '/book-an-event']) {
    const { html } = await load(p)
    for (const re of [/<form/, /name="name"/, /name="email"/, /type="submit"/]) assert.match(html, re, p)
  }
  assert.match((await load('/get-a-free-machine')).html, /name="decider"/)
})

const post = (body, headers = {}) =>
  fetch(`${base}/api/lead`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

// Only against our own server: BASE_URL may point somewhere with a real webhook.
test('lead API contract', { skip: process.env.BASE_URL ? 'BASE_URL is set' : false }, async () => {
  const ok = await post({ kind: 'lead', name: 'Test', email: 'test@example.com' })
  assert.equal(ok.status, 200)
  assert.deepEqual(await ok.json(), { ok: true, forwarded: false })
  assert.equal((await post('not json')).status, 400)
  assert.equal((await post({ kind: 'lead', name: 'Test' })).status, 400)
  assert.deepEqual(await (await post({ botcheck: true })).json(), { ok: true, forwarded: false })
  assert.equal((await post({ email: 'a@b.co' }, { Origin: 'https://evil.example' })).status, 403)
  assert.equal((await fetch(`${base}/api/lead`)).status, 405)
})
