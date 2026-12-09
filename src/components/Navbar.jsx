import { useState } from 'react'
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react'
import { CATEGORIES } from '../data/products'

function Logo({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Saleskart home"
      className="flex shrink-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-600 text-white">
        <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-stone-950">
        Sales<span className="text-red-600">kart</span>
      </span>
    </button>
  )
}

function SearchBox({ value, onChange, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for products, brands and more"
        aria-label="Search products"
        className="w-full rounded-lg border border-neutral-200 bg-stone-50 py-2.5 pl-10 pr-9 text-sm text-stone-950 placeholder:text-stone-400 transition focus:border-blue-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-950/10 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-900"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

function IconButton({ label, count, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative grid h-10 w-10 place-items-center rounded-lg text-stone-800 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-red-600 ${className}`}
    >
      {children}
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  )
}

export default function Navbar({
  cartCount,
  wishCount,
  search,
  onSearch,
  category,
  onCategory,
  view,
  onNavigate,
  onOpenCart,
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (fn) => () => {
    fn()
    setMenuOpen(false)
  }

  const catClass = (active) =>
    `border-b-2 py-3 text-sm font-medium transition ${
      active
        ? 'border-red-600 text-stone-950'
        : 'border-transparent text-stone-500 hover:text-stone-950'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="bg-blue-950 px-4 py-1.5 text-center text-xs text-white">
        Free delivery on orders over ₹999 · Use code{' '}
        <span className="font-semibold text-amber-300">WINTER20</span> at checkout
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <IconButton
          label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
          className="-ml-2 lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </IconButton>

        <Logo onClick={go(() => onNavigate('home'))} />

        <SearchBox value={search} onChange={onSearch} className="mx-4 hidden max-w-xl flex-1 lg:block" />

        <div className="ml-auto flex items-center gap-1">
          <IconButton label={`Wishlist, ${wishCount} items`} count={wishCount} onClick={() => onNavigate('wishlist')}>
            <Heart className={`h-5 w-5 ${view === 'wishlist' ? 'fill-red-600 text-red-600' : ''}`} />
          </IconButton>
          <IconButton label={`Cart, ${cartCount} items`} count={cartCount} onClick={onOpenCart}>
            <ShoppingCart className="h-5 w-5" />
          </IconButton>
        </div>
      </div>

      <div className="px-4 pb-3 lg:hidden">
        <SearchBox value={search} onChange={onSearch} />
      </div>

      {/* Desktop category + page links */}
      <nav
        aria-label="Primary"
        className="mx-auto hidden max-w-7xl items-center justify-between border-t border-neutral-100 px-6 lg:flex"
      >
        <div className="flex items-center gap-7">
          <button type="button" onClick={() => onCategory('All')} className={catClass(view === 'shop' && category === 'All')}>
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onCategory(c)}
              className={catClass(view === 'shop' && category === c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <button type="button" onClick={() => onNavigate('home')} className={catClass(false)}>
            Home
          </button>
          <button type="button" onClick={() => onNavigate('wishlist')} className={catClass(view === 'wishlist')}>
            Wishlist
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <nav aria-label="Mobile" className="animate-fade-up border-t border-neutral-200 bg-white px-4 pb-4 pt-2 lg:hidden">
          <p className="px-2 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-widest text-amber-700">
            Categories
          </p>
          <ul>
            {['All', ...CATEGORIES].map((c) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={go(() => onCategory(c))}
                  className={`w-full rounded-md px-2 py-3 text-left text-sm font-medium hover:bg-stone-50 ${
                    view === 'shop' && category === c ? 'text-red-600' : 'text-stone-900'
                  }`}
                >
                  {c === 'All' ? 'All products' : c}
                </button>
              </li>
            ))}
          </ul>
          <p className="px-2 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-widest text-amber-700">Pages</p>
          <ul>
            <li>
              <button type="button" onClick={go(() => onNavigate('home'))} className="w-full rounded-md px-2 py-3 text-left text-sm font-medium text-stone-900 hover:bg-stone-50">
                Home
              </button>
            </li>
            <li>
              <button type="button" onClick={go(() => onNavigate('wishlist'))} className="w-full rounded-md px-2 py-3 text-left text-sm font-medium text-stone-900 hover:bg-stone-50">
                Wishlist ({wishCount})
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
