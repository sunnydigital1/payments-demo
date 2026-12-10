// PAY-189: replay webhook events that failed every retry. Shipped dark behind REPLAY_ENABLED
// while the admin screen is still being built.
const enabled = () => process.env.REPLAY_ENABLED === 'true'

export const failed = [
  { id: 'evt_901', type: 'payment.captured', attempts: 6 },
  { id: 'evt_902', type: 'refund.created', attempts: 6 },
]

export function replay({ ids = [] }) {
  if (!enabled()) return { ok: false, error: 'replay_disabled' }
  const found = failed.filter((e) => ids.includes(e.id))
  return { ok: true, queued: found.map((e) => e.id) }
}

export const routes = { 'POST /webhooks/replay': replay }
