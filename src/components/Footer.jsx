import { Heart } from 'lucide-react'
import { CATEGORIES } from '../data/products'

const HELP = ['Track your order', 'Shipping & delivery', 'Returns & refunds', 'Contact us']
const COMPANY = ['About Saleskart', 'Careers', 'Press', 'Sustainability']

export default function Footer({ onCategory }) {
  return (
    <footer className="bg-blue-950 text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-600">
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">Saleskart</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-blue-200">
            Everything you love, delivered. Thoughtfully curated fashion, footwear, electronics, home and
            beauty at honest prices.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-sm gap-2">
            <label htmlFor="newsletter" className="sr-only">Email address</label>
            <input
              id="newsletter"
              type="email"
              placeholder="Your email for new drops"
              className="min-w-0 flex-1 rounded-md border border-blue-800 bg-blue-900/50 px-3 py-2.5 text-sm text-white placeholder:text-blue-300 focus:border-amber-300 focus:outline-none"
            />
            <button type="submit" className="rounded-md bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
              Join
            </button>
          </form>
        </div>

        <nav aria-label="Shop">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-300">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button type="button" onClick={() => onCategory(c)} className="text-blue-100 transition hover:text-white">
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-300">Help</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {HELP.map((h) => (
              <li key={h} className="text-blue-100">{h}</li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-300">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {COMPANY.map((h) => (
              <li key={h} className="text-blue-100">{h}</li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-blue-900">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-blue-300 sm:px-6">
          © {new Date().getFullYear()} Saleskart. Demo storefront — no real orders are processed.
        </p>
      </div>
    </footer>
  )
}
