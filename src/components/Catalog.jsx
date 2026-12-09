import { Heart, PackageSearch } from 'lucide-react'
import { CATEGORIES } from '../data/products'
import ProductCard from './ProductCard'

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export const PRICE_OPTIONS = [
  { value: 'all', label: 'All prices', test: () => true },
  { value: 'under-1000', label: 'Under ₹1,000', test: (p) => p < 1000 },
  { value: '1000-5000', label: '₹1,000 – ₹5,000', test: (p) => p >= 1000 && p <= 5000 },
  { value: 'over-5000', label: 'Over ₹5,000', test: (p) => p > 5000 },
]

function Select({ label, value, onChange, options }) {
  return (
    <label className="flex items-center gap-2 text-sm text-stone-600">
      <span className="hidden sm:inline">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-stone-950 transition hover:border-stone-400 focus:border-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-950/10"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function Catalog({
  catalogRef,
  products,
  view,
  category,
  onCategory,
  search,
  sort,
  onSort,
  price,
  onPrice,
  onClearFilters,
  onBrowse,
  wishlist,
  onToggleWish,
  onAdd,
  onQuickView,
}) {
  const isWishlist = view === 'wishlist'
  const title = isWishlist ? 'Your wishlist' : category === 'All' ? 'All products' : category
  const filtersActive = search || price !== 'all' || category !== 'All'

  return (
    <section
      ref={catalogRef}
      id="catalog"
      aria-labelledby="catalog-title"
      className="mx-auto max-w-7xl scroll-mt-40 px-4 py-12 sm:px-6 lg:scroll-mt-44"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-700">
            {isWishlist ? 'Saved for later' : 'The catalog'}
          </p>
          <h2 id="catalog-title" className="mt-1 text-3xl font-bold tracking-tight text-stone-950">
            {title}
          </h2>
        </div>
        <p className="text-sm text-stone-500" aria-live="polite">
          {products.length} {products.length === 1 ? 'item' : 'items'}
          {search && <> for “{search}”</>}
        </p>
      </div>

      {!isWishlist && (
        <div className="mt-6 flex flex-col gap-4 border-b border-neutral-200 pb-4 md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
            {['All', ...CATEGORIES].map((c) => (
              <button
                key={c}
                role="tab"
                type="button"
                aria-selected={category === c}
                onClick={() => onCategory(c, { scroll: false })}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  category === c
                    ? 'border-blue-950 bg-blue-950 text-white'
                    : 'border-neutral-200 bg-white text-stone-700 hover:border-stone-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Select label="Price" value={price} onChange={onPrice} options={PRICE_OPTIONS} />
            <Select label="Sort by" value={sort} onChange={onSort} options={SORT_OPTIONS} />
          </div>
        </div>
      )}

      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              wished={wishlist.includes(p.id)}
              onToggleWish={onToggleWish}
              onAdd={onAdd}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-neutral-300 bg-stone-50 px-6 py-16 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-stone-400 ring-1 ring-neutral-200">
            {isWishlist ? <Heart className="h-5 w-5" aria-hidden="true" /> : <PackageSearch className="h-5 w-5" aria-hidden="true" />}
          </div>
          <h3 className="mt-4 text-lg font-semibold text-stone-950">
            {isWishlist ? 'Nothing saved yet' : 'No products match'}
          </h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-stone-600">
            {isWishlist
              ? 'Tap the heart on any product to save it here for later.'
              : 'Try a different search term, or loosen your category and price filters.'}
          </p>
          {isWishlist ? (
            <button type="button" onClick={onBrowse} className="mt-5 rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
              Browse products
            </button>
          ) : (
            filtersActive && (
              <button type="button" onClick={onClearFilters} className="mt-5 rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
                Clear all filters
              </button>
            )
          )}
        </div>
      )}
    </section>
  )
}
