import { Check, Heart, ShoppingCart, X } from 'lucide-react'
import ProductImage from './ProductImage'
import Rating from './Rating'
import { useOverlay } from '../hooks/useOverlay'
import { discountPercent, formatPrice } from '../utils'

export default function QuickViewModal({ product, wished, onClose, onToggleWish, onAdd }) {
  useOverlay(true, onClose)
  const off = discountPercent(product.price, product.mrp)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-stone-950/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="qv-title"
        className="animate-fade-up relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-stone-800 ring-1 ring-neutral-200 hover:bg-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="aspect-[4/3] bg-stone-50 md:aspect-auto md:min-h-[28rem]">
          <ProductImage src={product.image} alt={product.title} className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-700">
            {product.category}
          </p>
          <h2 id="qv-title" className="mt-1 text-2xl font-bold tracking-tight text-stone-950">
            {product.title}
          </h2>
          <Rating value={product.rating} reviews={product.reviews} className="mt-3" />

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3">
            <span className="text-3xl font-bold text-stone-950">{formatPrice(product.price)}</span>
            {off > 0 && (
              <>
                <span className="text-sm text-stone-500 line-through">{formatPrice(product.mrp)}</span>
                <span className="text-sm font-semibold text-red-600">{off}% off</span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-stone-600">{product.description}</p>

          <ul className="mt-4 space-y-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-stone-800">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex gap-3 pt-8">
            <button
              type="button"
              onClick={() => {
                onAdd(product)
                onClose()
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => onToggleWish(product.id)}
              aria-pressed={wished}
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              className="grid h-12 w-12 place-items-center rounded-md border border-neutral-300 text-stone-800 transition hover:border-red-600 hover:text-red-600"
            >
              <Heart className={`h-5 w-5 ${wished ? 'fill-red-600 text-red-600' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
