// PAY-187: sign webhook payloads so receivers can verify they came from us.
import crypto from 'node:crypto'

const secret = () => process.env.WEBHOOK_SECRET || 'whsec_demo_only'

export function sign(body, timestamp = Math.floor(Date.now() / 1000)) {
  const mac = crypto.createHmac('sha256', secret()).update(`${timestamp}.${body}`).digest('hex')
  return `t=${timestamp},v1=${mac}`
}

export function verify(body, header) {
  const t = Number(/t=(\d+)/.exec(header)?.[1])
  return Number.isFinite(t) && sign(body, t) === header
}

export const routes = {}
