// PAY-186: retry failed webhook deliveries with exponential backoff.
export const MAX_ATTEMPTS = 6

/** Seconds to wait before the given retry attempt (1-based), or null when we give up. */
export function retryDelay(attempt) {
  if (attempt > MAX_ATTEMPTS) return null
  return Math.min(30 * 2 ** (attempt - 1), 3600)
}

export const routes = {
  'GET /webhooks/retry-schedule': () => ({
    delays: Array.from({ length: MAX_ATTEMPTS }, (_, i) => retryDelay(i + 1)),
  }),
}
