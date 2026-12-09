import { useState } from 'react'
import { CheckCircle2, Loader2, X } from 'lucide-react'
import ProductImage from './ProductImage'
import { useOverlay } from '../hooks/useOverlay'
import { formatPrice, shippingFor } from '../utils'

const EMPTY = { name: '', email: '', phone: '', address: '', city: '', pin: '', payment: 'upi' }

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Enter your full name'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address'
  if (!/^\d{10}$/.test(f.phone)) e.phone = 'Enter a 10-digit mobile number'
  if (f.address.trim().length < 6) e.address = 'Enter your full address'
  if (f.city.trim().length < 2) e.city = 'Enter your city'
  if (!/^\d{6}$/.test(f.pin)) e.pin = 'Enter a 6-digit PIN code'
  return e
}

function Field({ id, label, error, className = '', ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-xs font-semibold text-stone-700">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-stone-950 transition focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-600 focus:ring-red-600/20'
            : 'border-neutral-300 focus:border-blue-950 focus:ring-blue-950/10'
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function CheckoutModal({ lines, subtotal, onClose, onOrderPlaced }) {
  useOverlay(true, onClose)

  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)
  const [receipt, setReceipt] = useState(null)

  const shipping = shippingFor(subtotal)
  const total = subtotal + shipping

  const set = (key) => (e) => {
    const value = key === 'phone' || key === 'pin' ? e.target.value.replace(/\D/g, '') : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return

    setPlacing(true)
    setTimeout(() => {
      setReceipt({
        id: `SK-${Date.now().toString().slice(-7)}`,
        total,
        count: lines.reduce((n, l) => n + l.qty, 0),
        email: form.email,
        city: form.city,
      })
      onOrderPlaced()
      setPlacing(false)
    }, 1100)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-stone-950/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="animate-fade-up relative max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close checkout"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full text-stone-700 ring-1 ring-neutral-200 hover:bg-stone-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {receipt ? (
          <div className="px-6 py-14 text-center sm:px-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-blue-950" aria-hidden="true" />
            <h2 id="checkout-title" className="mt-5 text-2xl font-bold text-stone-950">
              Order confirmed
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
              Thank you! We’ve emailed your receipt to <span className="font-semibold">{receipt.email}</span>. Your{' '}
              {receipt.count} {receipt.count === 1 ? 'item is' : 'items are'} on the way to {receipt.city}.
            </p>
            <dl className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-y-2 rounded-lg border border-neutral-200 bg-stone-50 p-4 text-left text-sm">
              <dt className="text-stone-500">Order ID</dt>
              <dd className="text-right font-semibold text-stone-950">{receipt.id}</dd>
              <dt className="text-stone-500">Amount</dt>
              <dd className="text-right font-semibold text-stone-950">{formatPrice(receipt.total)}</dd>
              <dt className="text-stone-500">Delivery</dt>
              <dd className="text-right font-semibold text-stone-950">3–5 business days</dd>
            </dl>
            <p className="mt-4 text-xs text-stone-400">This is a demo store — no payment was taken.</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-5">
            <form onSubmit={submit} noValidate className="p-6 sm:p-8 md:col-span-3">
              <h2 id="checkout-title" className="text-xl font-bold text-stone-950">
                Checkout
              </h2>
              <p className="mt-1 text-sm text-stone-500">Shipping details</p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Full name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" className="sm:col-span-2" />
                <Field id="email" label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
                <Field id="phone" label="Mobile number" inputMode="numeric" maxLength={10} value={form.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel-national" />
                <Field id="address" label="Address" value={form.address} onChange={set('address')} error={errors.address} autoComplete="street-address" className="sm:col-span-2" />
                <Field id="city" label="City" value={form.city} onChange={set('city')} error={errors.city} autoComplete="address-level2" />
                <Field id="pin" label="PIN code" inputMode="numeric" maxLength={6} value={form.pin} onChange={set('pin')} error={errors.pin} autoComplete="postal-code" />
              </div>

              <fieldset className="mt-6">
                <legend className="text-xs font-semibold text-stone-700">Payment method</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {[
                    ['upi', 'UPI'],
                    ['card', 'Card'],
                    ['cod', 'Cash on delivery'],
                  ].map(([value, label]) => (
                    <label
                      key={value}
                      className={`cursor-pointer rounded-md border px-3 py-2.5 text-center text-sm font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red-600 ${
                        form.payment === value
                          ? 'border-blue-950 bg-blue-950 text-white'
                          : 'border-neutral-300 text-stone-800 hover:border-stone-500'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={value}
                        checked={form.payment === value}
                        onChange={set('payment')}
                        className="sr-only"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={placing}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-md bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {placing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Placing order…
                  </>
                ) : (
                  <>Place order · {formatPrice(total)}</>
                )}
              </button>
            </form>

            <aside aria-label="Order summary" className="border-t border-neutral-200 bg-stone-50 p-6 sm:p-8 md:col-span-2 md:rounded-r-2xl md:border-l md:border-t-0">
              <h3 className="text-sm font-bold uppercase tracking-widest text-stone-950">Order summary</h3>
              <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-center gap-3">
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded border border-neutral-200 bg-white">
                      <ProductImage src={l.image} alt={l.title} className="h-full w-full object-cover" />
                      <span className="absolute -right-0 -top-0 rounded-bl bg-blue-950 px-1 text-[10px] font-bold text-white">
                        {l.qty}
                      </span>
                    </div>
                    <p className="line-clamp-2 flex-1 text-sm text-stone-800">{l.title}</p>
                    <p className="text-sm font-semibold">{formatPrice(l.price * l.qty)}</p>
                  </li>
                ))}
              </ul>
              <dl className="mt-5 space-y-1.5 border-t border-neutral-200 pt-4 text-sm">
                <div className="flex justify-between text-stone-600">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-stone-950">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-stone-600">
                  <dt>Delivery</dt>
                  <dd className="font-medium text-stone-950">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
                </div>
                <div className="flex justify-between pt-2 text-base font-bold text-stone-950">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
