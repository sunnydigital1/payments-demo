// PAY-181: start MFA enrollment and return the authenticator setup link.
import crypto from 'node:crypto'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

export function newSecret(bytes = crypto.randomBytes(10)) {
  return [...bytes].map((b) => ALPHABET[b % 32]).join('')
}

export function enroll({ user }) {
  if (!user) return { ok: false, error: 'missing_user' }
  const secret = newSecret()
  return { ok: true, otpauth: `otpauth://totp/PaymentsDemo:${encodeURIComponent(user)}?secret=${secret}&issuer=PaymentsDemo` }
}

export const routes = { 'POST /mfa/enroll': enroll }
