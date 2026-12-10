import test from 'node:test'
import assert from 'node:assert/strict'
import { updateTimeouts } from '../src/features/session-timeout.js'

test('accepts timeouts in range', () => {
  assert.equal(updateTimeouts({ idleMinutes: 15 }).settings.idleMinutes, 15)
})

test('rejects an idle timeout under five minutes', () => {
  assert.equal(updateTimeouts({ idleMinutes: 1 }).error, 'idle_out_of_range')
})
