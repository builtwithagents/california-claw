// The release schedule in lib/releases.ts. No build needed.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { isReleased, releaseDates } from '../lib/releases.ts'

const slugs = (dir, prefix) =>
  readdirSync(new URL(`../lib/${dir}/`, import.meta.url)).flatMap((f) =>
    [...readFileSync(new URL(`../lib/${dir}/${f}`, import.meta.url), 'utf8').matchAll(/^    slug: '([^']+)'/gm)]
      .map((m) => prefix + m[1]))
const written = new Set([...slugs('guides', '/blog/'), ...slugs('venues', '/free-claw-machine/')])

test('every scheduled path is a page that exists', () => {
  assert.deepEqual(Object.keys(releaseDates).filter((p) => !written.has(p)), [])
})

test('never more than one page a day, on valid dates', () => {
  const dates = Object.values(releaseDates)
  assert.equal(new Set(dates).size, dates.length)
  for (const d of dates) assert.equal(new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10), d)
})

test('a page opens at 8am Pacific on its date and not before', () => {
  const [path, date] = Object.entries(releaseDates)[0]
  const open = Date.parse(`${date}T08:00:00-08:00`)
  assert.equal(isReleased(path, open - 1), false)
  assert.equal(isReleased(`${path}/`, open - 1), false)
  assert.equal(isReleased(`${path}?a=1#b`, open - 1), false)
  assert.equal(isReleased(path, open), true)
  assert.equal(isReleased('/get-a-free-machine', 0), true)
})
