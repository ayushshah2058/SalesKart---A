import { Eye, Heart, ShoppingCart } from 'lucide-react'
import ProductImage from './ProductImage'
import Rating from './Rating'
import { discountPercent, formatPrice } from '../utils'

export default function ProductCard({ product, wished, onToggleWish, onAdd, onQuickView }) {
  const off = discountPercent(product.price, product.mrp)

  return (
    <article className="group flex animate-fade-up flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-neutral-200 bg-stone-50">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.title}`}
          className="block h-full w-full cursor-zoom-in"
        >
          <ProductImage
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </button>

        {product.badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white ${
              product.badge === 'Drop' ? 'bg-red-600' : 'bg-blue-950'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWish(product.id)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-neutral-200 bg-white/90 text-stone-700 backdrop-blur transition hover:scale-105 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-600"
        >
          <Heart
            className={`h-4 w-4 transition ${wished ? 'fill-red-600 text-red-600' : ''}`}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-md border border-neutral-200 bg-white/95 py-2 text-xs font-semibold text-stone-900 backdrop-blur transition hover:bg-white focus-visible:outline-2 focus-visible:outline-red-600 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          Quick view
        </button>
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-700">
          {product.category}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-stone-950">
          {product.title}
        </h3>
        <Rating value={product.rating} reviews={product.reviews} className="mt-2" />

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-bold text-stone-950">{formatPrice(product.price)}</span>
          {off > 0 && (
            <>
              <span className="text-xs text-stone-500 line-through">{formatPrice(product.mrp)}</span>
              <span className="text-xs font-semibold text-red-600">{off}% off</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAdd(product)}
          className="mt-3 flex items-center justify-center gap-2 rounded-md bg-red-600 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          Add to Cart
        </button>
      </div>
    </article>
  )
}
