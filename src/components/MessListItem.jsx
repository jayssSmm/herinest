import { useEffect, useState } from 'react'
import { Star, ImageOff } from 'lucide-react'
import { useListingPopup } from './ListingPopup'
import { combinedRating } from '../utils/ratings'

// One row in the home page's "Nearby Mess & Food" list. `mess` is a food_seed entry
// (or a session listing) plus rating/reviews; the image is that entry's own menu photo.
export default function MessListItem({ mess, className = '' }) {
  const { open } = useListingPopup()
  const [, setRatingsTick] = useState(0)
  const rating = combinedRating(mess.id)
  const tagClass = mess.type === 'Veg' ? 'bg-success-light text-success-text' : 'bg-orange-light text-orange'

  useEffect(() => {
    const refresh = () => setRatingsTick((n) => n + 1)
    window.addEventListener('herinest:ratings-changed', refresh)
    return () => window.removeEventListener('herinest:ratings-changed', refresh)
  }, [])

  const openPopup = () => open({ kind: 'mess', item: mess })

  return (
    <div
      onClick={openPopup}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openPopup()}
      className={`flex cursor-pointer items-center gap-3 rounded-xl border border-border-light bg-card p-3 shadow-card transition hover:shadow-card-hover ${className}`}
    >
      {mess.menu ? (
        <img
          src={mess.menu}
          alt={`${mess.name} - menu`}
          className="h-16 w-16 flex-shrink-0 rounded-lg object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-skyfill text-muted">
          <ImageOff size={20} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-[15px] font-semibold text-navy">{mess.name}</h4>
        {mess.foodOnly && (
          <p className="text-[13px] text-muted">
            Food only ₹{Number(mess.foodOnly).toLocaleString('en-IN')}/day
          </p>
        )}
      </div>
      <div className="flex flex-shrink-0 flex-col items-end gap-1 text-right">
        <div className="flex items-center gap-1 text-sm">
          <Star size={14} className="fill-star text-star" />
          <span className="font-semibold text-navy">{rating.rating.toFixed(1)}</span>
          <span className="text-[13px] text-muted">({rating.reviews})</span>
        </div>
        {mess.type && (
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${tagClass}`}>
            {mess.type}
          </span>
        )}
      </div>
    </div>
  )
}
