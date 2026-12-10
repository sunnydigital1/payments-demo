import test from 'node:test'
import assert from 'node:assert/strict'
import { luhnValid, validateCard } from '../src/features/android-card-form.js'

test('accepts a test card number', () => {
  assert.equal(luhnValid('4242 4242 4242 4242'), true)
})

test('flags an expired card', () => {
  const r = validateCard({ number: '4242424242424242', expMonth: 1, expYear: 2020 })
  assert.deepEqual(r.errors, ['expiry'])
})
