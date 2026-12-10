import test from 'node:test'
import assert from 'node:assert/strict'
import { acceptAssertion } from '../src/features/saml-sso.js'

test('opens a session for a known identity provider', () => {
  assert.equal(acceptAssertion({ idp: 'okta-demo', nameId: 'ada@example.com' }).ok, true)
})

test('rejects an unknown identity provider', () => {
  assert.equal(acceptAssertion({ idp: 'nope', nameId: 'x' }).error, 'unknown_idp')
})
