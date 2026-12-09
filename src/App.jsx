import { useCallback, useMemo, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog, { PRICE_OPTIONS } from './components/Catalog'
import CartDrawer from './components/CartDrawer'
import QuickViewModal from './components/QuickViewModal'
import CheckoutModal from './components/CheckoutModal'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { products } from './data/products'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
  // Persisted state
  const [cart, setCart] = useLocalStorage('saleskart:cart', []) // [{ id, qty }]
  const [wishlist, setWishlist] = useLocalStorage('saleskart:wishlist', []) // [id]

  // UI state
  const [view, setView] = useState('shop') // 'shop' | 'wishlist'
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [price, setPrice] = useState('all')
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)
  const [toast, setToast] = useState(null)

  const catalogRef = useRef(null)
  const toastTimer = useRef(null)

  const scrollToCatalog = useCallback(() => {
    setTimeout(() => catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30)
  }, [])

  const showToast = useCallback((message, action) => {
    clearTimeout(toastTimer.current)
    setToast({ message, action })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  // ---- Navigation ----
  const handleCategory = (c, { scroll = true } = {}) => {
    setCategory(c)
    setView('shop')
    if (scroll) scrollToCatalog()
  }

  const handleNavigate = (page) => {
    if (page === 'home') {
      setView('shop')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setView('wishlist')
      scrollToCatalog()
    }
  }

  const handleSearch = (value) => {
    if (value && !search) scrollToCatalog() // first keystroke: jump to results
    if (value) setView('shop')
    setSearch(value)
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
    setPrice('all')
    setSort('featured')
  }

  // ---- Cart ----
  const addToCart = (product) => {
    setCart((c) =>
      c.some((i) => i.id === product.id)
        ? c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id: product.id, qty: 1 }],
    )
    showToast(`Added “${product.title}” to cart`, 'View cart')
  }

  const incQty = (id) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + 1, 10) } : i)))
  const decQty = (id) =>
    setCart((c) => c.flatMap((i) => (i.id !== id ? [i] : i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : [])))
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id))

  const toggleWish = (id) => {
    const adding = !wishlist.includes(id)
    setWishlist((w) => (adding ? [...w, id] : w.filter((x) => x !== id)))
    showToast(adding ? 'Saved to wishlist' : 'Removed from wishlist')
  }

  // ---- Derived data ----
  const cartLines = useMemo(
    () =>
      cart
        .map((i) => {
          const p = products.find((x) => x.id === i.id)
          return p ? { ...p, qty: i.qty } : null
        })
        .filter(Boolean),
    [cart],
  )
  const cartCount = cartLines.reduce((n, l) => n + l.qty, 0)
  const subtotal = cartLines.reduce((n, l) => n + l.price * l.qty, 0)
  const wishCount = wishlist.filter((id) => products.some((p) => p.id === id)).length

  const visible = useMemo(() => {
    if (view === 'wishlist') return products.filter((p) => wishlist.includes(p.id))

    const q = search.trim().toLowerCase()
    const inRange = PRICE_OPTIONS.find((o) => o.value === price).test

    const list = products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        inRange(p.price) &&
        (!q ||
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)),
    )

    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [view, wishlist, search, category, price, sort])

  const openCheckout = () => {
    if (!cartLines.length) return
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  const closeQuickView = useCallback(() => setQuickView(null), [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  const closeCheckout = useCallback(() => setCheckoutOpen(false), [])

  return (
    <div className="min-h-screen bg-white font-sans text-stone-950">
      <Navbar
        cartCount={cartCount}
        wishCount={wishCount}
        search={search}
        onSearch={handleSearch}
        category={category}
        onCategory={handleCategory}
        view={view}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero
          featured={[products[1], products[4], products[6]]}
          onShop={() => handleCategory('All')}
          onCategory={handleCategory}
        />

        <Catalog
          catalogRef={catalogRef}
          products={visible}
          view={view}
          category={category}
          onCategory={handleCategory}
          search={search}
          sort={sort}
          onSort={setSort}
          price={price}
          onPrice={setPrice}
          onClearFilters={clearFilters}
          onBrowse={() => handleCategory('All')}
          wishlist={wishlist}
          onToggleWish={toggleWish}
          onAdd={addToCart}
          onQuickView={setQuickView}
        />
      </main>

      <Footer onCategory={handleCategory} />

      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        lines={cartLines}
        subtotal={subtotal}
        onInc={incQty}
        onDec={decQty}
        onRemove={removeFromCart}
        onCheckout={openCheckout}
        onContinue={() => {
          setCartOpen(false)
          scrollToCatalog()
        }}
      />

      {quickView && (
        <QuickViewModal
          product={quickView}
          wished={wishlist.includes(quickView.id)}
          onClose={closeQuickView}
          onToggleWish={toggleWish}
          onAdd={addToCart}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          lines={cartLines}
          subtotal={subtotal}
          onClose={closeCheckout}
          onOrderPlaced={() => setCart([])}
        />
      )}

      <Toast toast={toast} onAction={() => { setToast(null); setCartOpen(true) }} />
    </div>
  )
}
