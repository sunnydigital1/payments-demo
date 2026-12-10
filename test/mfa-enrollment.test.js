import test from 'node:test'
import assert from 'node:assert/strict'
import { enroll, newSecret } from '../src/features/mfa-enrollment.js'

test('secrets use the base32 alphabet', () => {
  assert.match(newSecret(), /^[A-Z2-7]{10}$/)
})

test('enrollment returns an authenticator link', () => {
  assert.match(enroll({ user: 'ada@example.com' }).otpauth, /^otpauth:\/\/totp\//)
})
