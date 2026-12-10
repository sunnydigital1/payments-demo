// PAY-178: session timeout settings an admin can change.
const settings = { idleMinutes: 30, absoluteHours: 12 }

export function updateTimeouts({ idleMinutes, absoluteHours }) {
  if (idleMinutes !== undefined) {
    if (idleMinutes < 5 || idleMinutes > 240) return { ok: false, error: 'idle_out_of_range' }
    settings.idleMinutes = idleMinutes
  }
  if (absoluteHours !== undefined) {
    if (absoluteHours < 1 || absoluteHours > 24) return { ok: false, error: 'absolute_out_of_range' }
    settings.absoluteHours = absoluteHours
  }
  return { ok: true, settings: { ...settings } }
}

export const routes = {
  'GET /settings/session': () => ({ ...settings }),
  'POST /settings/session': updateTimeouts,
}
