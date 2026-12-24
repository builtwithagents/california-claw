// Where a lead came from: AI assistants must never be filed under "referral".
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classify } from '../lib/attribution.ts'

const from = (ref, search = '') => classify(ref, search, '/', 'californiaclaw.com')

test('AI assistants', () => {
  assert.deepEqual([from('https://chatgpt.com/').channel, from('https://chatgpt.com/').ai_source], ['ai', 'ChatGPT'])
  assert.equal(from('', '?utm_source=chatgpt.com').ai_source, 'ChatGPT')
  assert.equal(from('https://www.perplexity.ai/search').ai_source, 'Perplexity')
  assert.equal(from('https://gemini.google.com/').channel, 'ai')
})
test('other channels', () => {
  assert.equal(from('https://www.google.com/').channel, 'search')
  assert.equal(from('https://l.facebook.com/', '?fbclid=x').channel, 'paid')
  assert.equal(from('https://www.instagram.com/').channel, 'social')
  assert.equal(from('https://some-blog.example/').channel, 'referral')
  assert.equal(from('').channel, 'direct')
  assert.equal(from('https://californiaclaw.com/blog').channel, 'direct')
})
test('only the hostname of the referrer is kept', () => {
  assert.equal(from('https://some-blog.example/private?q=1').referrer, 'some-blog.example')
})
