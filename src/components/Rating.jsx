import { Star } from 'lucide-react'

export default function Rating({ value, reviews, className = '' }) {
  return (
    <div className={`flex items-center gap-1.5 text-xs text-stone-600 ${className}`}>
      <span className="inline-flex items-center gap-1 rounded bg-blue-950 px-1.5 py-0.5 font-semibold text-white">
        {value.toFixed(1)}
        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
      </span>
      <span>({reviews.toLocaleString('en-IN')})</span>
      <span className="sr-only">{value} out of 5 stars from {reviews} reviews</span>
    </div>
  )
}
