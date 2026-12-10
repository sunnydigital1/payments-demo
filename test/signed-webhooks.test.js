import test from 'node:test'
import assert from 'node:assert/strict'
import { sign, verify } from '../src/features/signed-webhooks.js'

test('a signed payload verifies', () => {
  const body = JSON.stringify({ id: 'evt_1' })
  assert.equal(verify(body, sign(body)), true)
})

test('a changed payload does not verify', () => {
  assert.equal(verify('{"id":"evt_2"}', sign('{"id":"evt_1"}')), false)
})
