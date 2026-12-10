// PAY-177: SAML single sign-on. Accepts a (sample) assertion and opens a session.
const idps = { 'okta-demo': { entityId: 'https://idp.example/okta-demo' } }

export function acceptAssertion({ idp, nameId }) {
  if (!idps[idp]) return { ok: false, error: 'unknown_idp' }
  if (!nameId) return { ok: false, error: 'missing_name_id' }
  return { ok: true, session: { user: nameId, via: 'saml', idp } }
}

export const routes = { 'POST /sso/saml/acs': acceptAssertion }
