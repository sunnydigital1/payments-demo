// PAY-188: a searchable log of webhook deliveries.
export const log = [
  { id: 'evt_101', type: 'payment.captured', status: 'delivered', at: '2026-12-01T10:00:00Z' },
  { id: 'evt_102', type: 'refund.created', status: 'failed', at: '2026-12-01T11:30:00Z' },
  { id: 'evt_103', type: 'payment.captured', status: 'delivered', at: '2026-12-02T09:15:00Z' },
]

export function search({ type, status } = {}) {
  return log.filter((e) => (!type || e.type === type) && (!status || e.status === status))
}

export const routes = { 'POST /webhooks/events/search': (q) => ({ data: search(q) }) }
