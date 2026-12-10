import test from 'node:test'
import assert from 'node:assert/strict'
import { retryDelay, MAX_ATTEMPTS } from '../src/features/webhook-retries.js'

test('backs off exponentially', () => {
  assert.deepEqual([1, 2, 3].map(retryDelay), [30, 60, 120])
})

test('gives up after the last attempt', () => {
  assert.equal(retryDelay(MAX_ATTEMPTS + 1), null)
})
