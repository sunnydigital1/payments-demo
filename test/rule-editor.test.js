import test from 'node:test'
import assert from 'node:assert/strict'
import { saveRule } from '../src/features/rule-editor.js'

test('saves a valid rule', () => {
  assert.equal(saveRule({ field: 'amount', op: '>', value: 100000, action: 'review' }).ok, true)
})

test('rejects an unknown field', () => {
  assert.equal(saveRule({ field: 'shoe_size', op: '>', value: 1, action: 'block' }).error, 'unknown_field')
})
