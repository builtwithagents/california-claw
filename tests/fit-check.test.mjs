// The fit checker's scoring. Node strips the types from lib/fitCheck.ts itself.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { evaluateFit, fitQuestions, isComplete, scoreFit, FIT_MAX_SCORE } from '../lib/fitCheck.ts'

const best = {
  venueType: 'Laundromats', dwell: '15to45', kids: 'most', traffic: 'over400',
  spot: 'entrance', games: 'none', location: 'sanDiego',
}
const worst = {
  venueType: 'Something else', dwell: 'under5', kids: 'rarely', traffic: 'under50',
  spot: 'back', games: 'none', location: 'sfBayArea',
}

test('best answers reach the maximum and read as a strong fit', () => {
  assert.equal(scoreFit(best), FIT_MAX_SCORE)
  assert.equal(evaluateFit(best).band, 'strong')
})
test('weak answers read as unlikely', () => assert.equal(evaluateFit(worst).band, 'unlikely'))
test('outside the service area wins over any score', () => {
  assert.equal(evaluateFit({ ...best, location: 'elsewhereCa' }).band, 'outside')
  assert.equal(evaluateFit({ ...best, location: 'outsideCa' }).band, 'outside')
})
test('an existing game area caps the result', () => {
  assert.equal(evaluateFit({ ...best, games: 'area' }).band, 'maybe')
})
test('an unfinished set of answers is not complete', () => {
  assert.equal(isComplete({ ...best, spot: undefined }), false)
  assert.equal(isComplete(best), true)
  assert.equal(fitQuestions.length, 7)
})
