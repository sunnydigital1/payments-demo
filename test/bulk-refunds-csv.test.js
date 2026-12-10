import test from 'node:test'
import assert from 'node:assert/strict'
import { parseRefundCsv } from '../src/features/bulk-refunds-csv.js'

test('parses valid rows', () => {
  const r = parseRefundCsv('payment_id,amount\npay_001,500\npay_002,1999')
  assert.equal(r.ok, true)
  assert.equal(r.refunds.length, 2)
})

test('reports the line number of a bad row', () => {
  assert.deepEqual(parseRefundCsv('payment_id,amount\npay_001,abc').errors, [{ line: 2, error: 'invalid_row' }])
})
