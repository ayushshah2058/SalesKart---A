import { ArrowRight, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import ProductImage from './ProductImage'

const PERKS = [
  { icon: Truck, title: 'Free delivery', text: 'On orders over ₹999' },
  { icon: RotateCcw, title: '7-day returns', text: 'No questions asked' },
  { icon: ShieldCheck, title: 'Secure payments', text: 'UPI, cards and COD' },
]

export default function Hero({ featured, onShop, onCategory }) {
  const [a, b, c] = featured

  return (
    <section aria-labelledby="hero-title">
      <div className="bg-stone-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
              Winter Drop · Up to 40% off
            </span>
            <h1
              id="hero-title"
              className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl"
            >
              Everything you love,
              <br />
              <span className="text-blue-950">delivered to your door.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-600 sm:text-lg">
              Fashion, footwear, electronics, home and beauty — thoughtfully picked, honestly priced, and
              shipped fast.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onShop}
                className="inline-flex items-center gap-2 rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onCategory('Electronics')}
                className="rounded-md border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Explore Electronics
              </button>
            </div>
          </div>

          {/* Collage */}
          <div className="grid grid-cols-5 grid-rows-2 gap-3 sm:gap-4" aria-hidden="true">
            <div className="col-span-3 row-span-2 overflow-hidden rounded-xl border border-neutral-200 bg-white">
              {a && <ProductImage src={a.image} alt="" className="h-full min-h-[22rem] w-full object-cover" />}
            </div>
            <div className="col-span-2 overflow-hidden rounded-xl border border-neutral-200 bg-white">
              {b && <ProductImage src={b.image} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="col-span-2 overflow-hidden rounded-xl border border-neutral-200 bg-white">
              {c && <ProductImage src={c.image} alt="" className="h-full w-full object-cover" />}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-950">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-3 sm:px-6">
          {PERKS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 text-white">
              <Icon className="h-6 w-6 shrink-0 text-amber-300" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-blue-200">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
