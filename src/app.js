import { loadFeatures } from './features.js'

// A tiny in-memory store of sample payments.
export const payments = [
  { id: 'pay_001', amount: 4200, currency: 'USD', status: 'captured' },
  { id: 'pay_002', amount: 1999, currency: 'USD', status: 'captured' },
  { id: 'pay_003', amount: 650, currency: 'EUR', status: 'authorized' },
]

const base = {
  'GET /health': () => ({ ok: true }),
  'GET /payments': () => ({ data: payments }),
}

export async function createApp() {
  const routes = { ...base, ...(await loadFeatures()) }
  return {
    routes,
    async handle(method, url, body) {
      const fn = routes[`${method} ${url}`]
      if (!fn) return { status: 404, body: { error: 'not_found' } }
      return { status: 200, body: await fn(body || {}) }
    },
  }
}
