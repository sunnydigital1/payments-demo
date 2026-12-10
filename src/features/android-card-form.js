// PAY-192: card validation shared with the Android card form component.
export function luhnValid(number) {
  const digits = String(number).replace(/\s+/g, '')
  if (!/^\d{12,19}$/.test(digits)) return false
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i])
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9 }
    sum += d
  }
  return sum % 10 === 0
}

export function validateCard({ number, expMonth, expYear, now = new Date() }) {
  const errors = []
  if (!luhnValid(number)) errors.push('number')
  const end = new Date(Date.UTC(expYear, expMonth, 1))
  if (!(expMonth >= 1 && expMonth <= 12) || end <= now) errors.push('expiry')
  return { ok: errors.length === 0, errors }
}

export const routes = { 'POST /sdk/card/validate': validateCard }
