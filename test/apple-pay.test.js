import test from 'node:test'
import assert from 'node:assert/strict'
import { paymentRequest } from '../src/features/apple-pay.js'

test('formats the total in major units', () => {
  assert.equal(paymentRequest({ amount: 4200 }).total.amount, '42.00')
})
