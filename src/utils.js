export const FREE_SHIPPING_THRESHOLD = 999
export const SHIPPING_FEE = 80

const nf = new Intl.NumberFormat('en-NP', { maximumFractionDigits: 0 })

export const formatPrice = (n) => `रू ${nf.format(n)}`

export const discountPercent = (price, mrp) =>
  mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0

export const shippingFor = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
