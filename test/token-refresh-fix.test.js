import test from 'node:test'
import assert from 'node:assert/strict'
import { canRefresh } from '../src/features/token-refresh-fix.js'

test('a day-old refresh token still works', () => {
  const now = 1_800_000_000
  assert.equal(canRefresh({ issuedAt: now - 25 * 3600, now }), true)
})
