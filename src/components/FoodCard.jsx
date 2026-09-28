import { useEffect, useState } from 'react'
import { MapPin, Heart, BadgeCheck, Phone, Mail, User, ImageOff, Maximize2, X } from 'lucide-react'
import { foodSeed } from '../data/food_seed'
import { getSessionListings } from '../utils/listings'
import { useListingPopup } from './ListingPopup'
import { combinedRating } from '../utils/ratings'
import { RatingStars } from './RatingStars'

// Listed hostels that uploaded a menu come first (newest first), then the hard-coded seed entries.
export const getAllFood = () => [
  ...getSessionListings()
    .filter((h) => h.menu)
    .map((h) => ({
      id: h.id,
      name: h.name,
      owner: h.owner,
      phone: h.phone,
      email: h.email,
      address: h.address,
      menu: h.menu,
      foodOnly: h.foodOnly,
      isNew: true,
    })),
  ...foodSeed,
]

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`

export default function FoodCard({ item }) {
  const [liked, setLiked] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [, setRatingsTick] = useState(0)
  const { open } = useListingPopup()
  const rating = combinedRating(item.id)
  const openPopup = () => open({ kind: 'mess', item })

  // Close the full-size menu with Escape.
  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => e.key === 'Escape' && setZoom(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom])

  useEffect(() => {
    const refresh = () => setRatingsTick((n) => n + 1)
    window.addEventListener('herinest:ratings-changed', refresh)
    return () => window.removeEventListener('herinest:ratings-changed', refresh)
  }, [])

  const typeClass = item.type === 'Veg' ? 'bg-success-light text-success-text' : 'bg-orange-light text-orange'

  return (
    <div onClick={openPopup} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openPopup()} className="bg-card rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-200 flex flex-col cursor-pointer">
      <div className="relative h-[200px] bg-skyfill">
        {item.menu ? (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setZoom(true) }}
            aria-label={`View full menu of ${item.name}`}
            className="group block w-full h-full"
          >
            <img src={item.menu} alt={`${item.name} - menu`} className="w-full h-full object-cover" />
            <span className="absolute bottom-3 left-3 bg-black/60 text-white text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
              <Maximize2 size={11} /> View full menu
            </span>
          </button>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted">
            <ImageOff size={32} />
          </div>
        )}
        {item.verified ? (
          <span className="absolute top-3 left-3 bg-success text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <BadgeCheck size={12} /> Student Verified
          </span>
        ) : (
          item.isNew && (
            <span className="absolute top-3 left-3 bg-brand-blue text-white text-[11px] font-semibold px-3 py-1 rounded-full">
              Newly listed
            </span>
          )
        )}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
          aria-label="Save"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card flex items-center justify-center shadow hover:scale-110 transition"
        >
          <Heart size={16} className={liked ? 'text-red-500 fill-red-500' : 'text-muted'} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <div className="flex items-center gap-2 mb-1"><RatingStars rating={rating.rating} size={14} /><span className="font-semibold text-navy text-xs">{rating.rating.toFixed(1)}</span><span className="text-muted text-xs">({rating.reviews})</span></div>
          <h3 className="font-semibold text-[17px] text-navy">{item.name}</h3>
          <div className="flex items-start gap-1 text-[13px] text-muted mt-1">
            <MapPin size={13} className="mt-0.5 shrink-0" />
            <span>{item.address}</span>
          </div>
        </div>

        {(item.foodOnly || item.type) && (
          <div className="flex items-baseline flex-wrap gap-x-2 gap-y-1">
            {item.foodOnly && (
              <>
                <span className="text-[13px] text-muted">Food only</span>
                <span className="text-[20px] font-bold text-navy">{fmt(item.foodOnly)}</span>
                <span className="text-[13px] text-muted">/day</span>
              </>
            )}
            {item.type && (
              <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${typeClass}`}>{item.type}</span>
            )}
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-border-light text-[13px] text-body space-y-1.5">
          <div className="flex items-center gap-2"><User size={13} className="text-muted" />{item.owner}</div>
          <a onClick={(e) => e.stopPropagation()} href={`tel:${item.phone}`} className="flex items-center gap-2 hover:text-link"><Phone size={13} className="text-muted" />{item.phone}</a>
          <a onClick={(e) => e.stopPropagation()} href={`mailto:${item.email}`} className="flex items-center gap-2 hover:text-link break-all"><Mail size={13} className="text-muted" />{item.email}</a>
        </div>
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          onClick={(e) => { e.stopPropagation(); setZoom(false) }}
          role="dialog"
          aria-label={`${item.name} menu`}
        >
          <button
            type="button"
            onClick={() => setZoom(false)}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card flex items-center justify-center shadow"
          >
            <X size={20} className="text-navy" />
          </button>
          <img
            src={item.menu}
            alt={`${item.name} - menu`}
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}
