// PAY-193: Apple Pay. Work in progress: merchant validation is stubbed with sample data.
export function paymentRequest({ amount, currency = 'USD' }) {
  return {
    countryCode: 'US',
    currencyCode: currency,
    supportedNetworks: ['visa', 'masterCard', 'amex'],
    merchantCapabilities: ['supports3DS'],
    total: { label: 'Payments Demo', amount: (amount / 100).toFixed(2) },
  }
}

export const routes = { 'POST /wallets/apple-pay/request': paymentRequest }
