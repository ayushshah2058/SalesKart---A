import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import ProductImage from './ProductImage'
import { useOverlay } from '../hooks/useOverlay'
import { FREE_SHIPPING_THRESHOLD, formatPrice, shippingFor } from '../utils'

export default function CartDrawer({ open, onClose, lines, subtotal, onInc, onDec, onRemove, onCheckout, onContinue }) {
  useOverlay(open, onClose)

  const shipping = shippingFor(subtotal)
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} inert={!open}>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-stone-950/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 className="text-lg font-bold text-stone-950">
            Your cart{' '}
            <span className="text-sm font-medium text-stone-500">
              ({lines.reduce((n, l) => n + l.qty, 0)})
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-lg text-stone-700 hover:bg-stone-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-stone-100 text-stone-400">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-stone-950">Your cart is empty</h3>
            <p className="mt-1 text-sm text-stone-600">Add a few things you love and they’ll show up here.</p>
            <button
              type="button"
              onClick={onContinue}
              className="mt-6 rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              Start shopping
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-neutral-100 bg-stone-50 px-5 py-3">
              <p className="text-xs text-stone-700">
                {remaining > 0 ? (
                  <>
                    Add <span className="font-semibold">{formatPrice(remaining)}</span> more for free delivery
                  </>
                ) : (
                  <span className="font-semibold text-blue-950">You’ve unlocked free delivery 🎉</span>
                )}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-200">
                <div className="h-full rounded-full bg-red-600 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-neutral-100 overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.id} className="flex gap-4 py-4">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-neutral-200 bg-stone-50">
                    <ProductImage src={l.image} alt={l.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-700">{l.category}</p>
                        <h3 className="line-clamp-2 text-sm font-medium text-stone-950">{l.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(l.id)}
                        aria-label={`Remove ${l.title} from cart`}
                        className="rounded p-1 text-stone-400 transition hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-md border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => onDec(l.id)}
                          aria-label={`Decrease quantity of ${l.title}`}
                          className="grid h-8 w-8 place-items-center text-stone-700 hover:bg-stone-100"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{l.qty}</span>
                        <button
                          type="button"
                          onClick={() => onInc(l.id)}
                          aria-label={`Increase quantity of ${l.title}`}
                          className="grid h-8 w-8 place-items-center text-stone-700 hover:bg-stone-100"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-stone-950">{formatPrice(l.price * l.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-neutral-200 bg-white px-5 py-4">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between text-stone-600">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-stone-950">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-stone-600">
                  <dt>Delivery</dt>
                  <dd className="font-medium text-stone-950">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-neutral-100 pt-2 text-base font-bold text-stone-950">
                  <dt>Total</dt>
                  <dd>{formatPrice(subtotal + shipping)}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={onCheckout}
                className="mt-4 w-full rounded-md bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Proceed to Checkout
              </button>
              <button
                type="button"
                onClick={onContinue}
                className="mt-2 w-full rounded-md py-2.5 text-sm font-medium text-stone-600 hover:text-stone-950"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
