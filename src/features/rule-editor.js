// PAY-183: back end for the fraud rule editor: validate and save rules.
const FIELDS = new Set(['amount', 'country', 'card_attempts_1h'])
const OPS = new Set(['>', '<', '==', '!='])
export const rules = []

export function validateRule({ field, op, value, action }) {
  if (!FIELDS.has(field)) return 'unknown_field'
  if (!OPS.has(op)) return 'unknown_operator'
  if (value === undefined || value === '') return 'missing_value'
  if (!['block', 'review'].includes(action)) return 'unknown_action'
  return null
}

export function saveRule(rule) {
  const error = validateRule(rule)
  if (error) return { ok: false, error }
  rules.push({ id: `rule_${rules.length + 1}`, ...rule })
  return { ok: true, rule: rules.at(-1) }
}

export const routes = { 'GET /fraud/rules': () => ({ data: rules }), 'POST /fraud/rules': saveRule }
