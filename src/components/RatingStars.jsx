import { Star } from 'lucide-react'

export function RatingStars({ rating = 0, size = 15, interactive = false, value = null, onChange, label = 'Rating' }) {
  const activeValue = value ?? rating

  return (
    <div className="flex items-center gap-0.5" role={interactive ? 'radiogroup' : 'img'} aria-label={interactive ? label : `${Number(rating).toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = interactive ? star <= activeValue : star <= rating
        const button = (
          <Star
            size={size}
            className={active ? 'text-orange fill-orange' : 'text-muted'}
            strokeWidth={1.8}
          />
        )
        if (!interactive) return <span key={star}>{button}</span>
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={star === value}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            onClick={() => onChange?.(star)}
            className="p-0.5 rounded hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
          >
            {button}
          </button>
        )
      })}
    </div>
  )
}

export function RatingSummary({ rating, reviews, className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <RatingStars rating={rating} />
      <span className="font-semibold text-navy text-sm">{Number(rating).toFixed(1)}</span>
      <span className="text-muted text-[13px]">({reviews} reviews)</span>
    </div>
  )
}
