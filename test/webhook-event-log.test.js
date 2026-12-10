import test from 'node:test'
import assert from 'node:assert/strict'
import { search } from '../src/features/webhook-event-log.js'

test('filters by status', () => {
  assert.deepEqual(search({ status: 'failed' }).map((e) => e.id), ['evt_102'])
})

test('no filters returns everything', () => {
  assert.equal(search().length, 3)
})
