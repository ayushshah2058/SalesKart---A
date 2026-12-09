import { useState } from 'react'
import { ImageOff } from 'lucide-react'

// Image with a graceful fallback so a dead URL never leaves a broken-image icon.
export default function ProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-stone-100 text-stone-400 ${className}`}
      >
        <ImageOff className="h-8 w-8" aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
