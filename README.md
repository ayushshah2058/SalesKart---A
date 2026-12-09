# Saleskart

A modern, responsive e-commerce storefront built with **React 19 + Vite + Tailwind CSS v4** and **Lucide** icons.
Editorial-minimal design: gallery-white and off-white surfaces, deep-ink text, heart-red CTAs, varsity-navy and workwear-tan accents.

## Run it

Requires Node.js 18+ (20+ recommended).

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

## Features

- Sticky navbar with live search, category links, wishlist badge, cart badge, and a collapsible mobile menu
- Split-screen hero with a "Shop Now" CTA and a perks band
- Catalog: category tabs, price-range filter, sorting (Featured / Price low-high / Price high-low), real-time search
- Product cards with hover zoom, quick-view modal, wishlist toggle, and Add to Cart
- Slide-over cart drawer: quantity +/-, remove, free-delivery progress, live subtotal/total
- Checkout modal with validated shipping form, payment choice, order summary, and a simulated confirmation
- Cart and wishlist persist in `localStorage`
- Accessible: ARIA dialogs, Escape to close, scroll lock, focus-visible outlines, reduced-motion support

## Structure

```
src/
  App.jsx                  state + wiring
  data/products.js         12 mock products, 5 categories
  hooks/                   useLocalStorage, useOverlay
  utils.js                 INR formatting, shipping rules
  components/
    Navbar, Hero, Catalog, ProductCard, QuickViewModal,
    CartDrawer, CheckoutModal, Footer, Toast, Rating, ProductImage
```

## Customising

- **Products / categories:** edit `src/data/products.js`.
- **Currency / shipping rules:** edit `src/utils.js` (free delivery over ₹999, otherwise ₹79).
- **Images:** product photos load from Unsplash. If one fails, a neutral placeholder is shown automatically.
- **Brand:** the name appears in `Navbar.jsx`, `Footer.jsx` and `index.html`.
# SalesKart---A
