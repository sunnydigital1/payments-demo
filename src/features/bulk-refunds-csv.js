// PAY-175: refund many payments at once from a CSV of payment_id,amount.
export function parseRefundCsv(text) {
  const rows = text.trim().split(/\r?\n/)
  const header = rows.shift()?.split(',').map((h) => h.trim())
  if (header?.[0] !== 'payment_id' || header?.[1] !== 'amount') return { ok: false, error: 'bad_header' }
  const refunds = []
  const errors = []
  rows.forEach((line, i) => {
    const [paymentId, amount] = line.split(',').map((c) => c.trim())
    const cents = Number(amount)
    if (!paymentId || !Number.isInteger(cents) || cents <= 0) errors.push({ line: i + 2, error: 'invalid_row' })
    else refunds.push({ paymentId, amount: cents })
  })
  return { ok: errors.length === 0, refunds, errors }
}

export const routes = { 'POST /refunds/bulk': ({ csv = '' }) => parseRefundCsv(csv) }
