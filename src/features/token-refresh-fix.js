// PAY-179: refresh tokens were checked against the access token's 24 hour lifetime.
// Work in progress: use the refresh token's own expiry.
export const ACCESS_TTL_S = 60 * 60
export const REFRESH_TTL_S = 30 * 24 * 60 * 60

export function canRefresh({ issuedAt, now = Math.floor(Date.now() / 1000) }) {
  return now - issuedAt < REFRESH_TTL_S
}

export const routes = {}
