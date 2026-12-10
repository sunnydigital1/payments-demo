import test from 'node:test'
import assert from 'node:assert/strict'
import { replay } from '../src/features/replay-failed-events.js'

test('replay is off unless the flag is set', () => {
  delete process.env.REPLAY_ENABLED
  assert.equal(replay({ ids: ['evt_901'] }).error, 'replay_disabled')
})

test('queues known failed events when enabled', () => {
  process.env.REPLAY_ENABLED = 'true'
  assert.deepEqual(replay({ ids: ['evt_901', 'evt_x'] }).queued, ['evt_901'])
  delete process.env.REPLAY_ENABLED
})
