import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'

test('health check', async () => {
  const app = await createApp()
  assert.deepEqual((await app.handle('GET', '/health')).body, { ok: true })
})

test('lists sample payments', async () => {
  const app = await createApp()
  assert.equal((await app.handle('GET', '/payments')).body.data.length, 3)
})

test('unknown route is a 404', async () => {
  const app = await createApp()
  assert.equal((await app.handle('GET', '/nope')).status, 404)
})
