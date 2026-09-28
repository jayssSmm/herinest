import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Heart, BadgeCheck, Phone, Mail, User, ArrowRight, ImageOff, Navigation } from 'lucide-react'
import { seedHostels } from '../data/hostels'
import { formatDistance } from '../utils/geo'
import { getSessionListings, cheapestRoom, roomTypes } from '../utils/listings'
import { useListingPopup } from './ListingPopup'
import { combinedRating } from '../utils/ratings'
import { RatingStars } from './RatingStars'

// Listings published this session come first, then the hard-coded ones.
export const getAllHostels = () => [
  ...getSessionListings().map((h) => ({ ...h, isNew: true })),
  ...seedHostels,
]

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`

// Home page teaser: just the first 3 hostels (newest listings first). Everything lives on /hostels.
export default function PopularHostels() {
  const all = useMemo(getAllHostels, [])
  const featured = all.slice(0, 3)

  return (
    <section id="hostels" className="bg-surface-light py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-h2 font-bold text-navy">Featured Hostels</h2>
          {all.length > 3 && (
            <Link to="/hostels" className="hidden sm:inline-flex items-center gap-1.5 text-link text-sm font-semibold hover:underline">
              View all hostels <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {featured.length === 0 ? (
          <p className="text-center text-body py-12">No hostels listed yet. Use "List your Hostel/Flat" to add one.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((hostel) => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        )}

        <div className={`mt-8 flex justify-center ${all.length > 3 ? 'sm:hidden' : ''}`}>
          <Link
            to="/hostels"
            className="inline-flex items-center gap-2 bg-brand-blue text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-brand-blue-hover transition"
          >
            View all hostels <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// distanceKm and selected are optional (used by the /map page).
export function HostelCard({ hostel, distanceKm, selected = false }) {
  const [liked, setLiked] = useState(false)
  const [active, setActive] = useState(0)
  const [, setRatingsTick] = useState(0)
  const { open } = useListingPopup()
  const rating = combinedRating(hostel.id)
  const openPopup = () => open({ kind: 'hostel', item: hostel })
  const photos = hostel.photos || []
  const cheapest = cheapestRoom(hostel)

  useEffect(() => {
    const refresh = () => setRatingsTick((n) => n + 1)
    window.addEventListener('herinest:ratings-changed', refresh)
    return () => window.removeEventListener('herinest:ratings-changed', refresh)
  }, [])

  return (
    <div onClick={openPopup} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openPopup()} className={`bg-card rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-200 flex flex-col h-full ${selected ? 'ring-2 ring-orange' : ''} cursor-pointer`}>
      <div className="relative h-[200px] bg-skyfill">
        {photos.length > 0 ? (
          <img src={photos[active].src} alt={`${hostel.name} - ${photos[active].label}`} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted">
            <ImageOff size={32} />
          </div>
        )}
        {hostel.isNew && (
          <span className="absolute top-3 left-3 bg-brand-blue text-white text-[11px] font-semibold px-3 py-1 rounded-full">
            Newly listed
          </span>
        )}
        {hostel.verified && (
          <span className="absolute top-3 left-3 bg-success text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <BadgeCheck size={12} /> Student Verified
          </span>
        )}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
          aria-label="Save hostel"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card flex items-center justify-center shadow hover:scale-110 transition"
        >
          <Heart size={16} className={liked ? 'text-red-500 fill-red-500' : 'text-muted'} />
        </button>
      </div>

      {photos.length > 1 && (
        <div className="flex gap-2 px-4 pt-3 overflow-x-auto">
          {photos.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setActive(i)
              }}
              aria-label={p.label}
              className={`shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 ${i === active ? 'border-brand-blue' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={p.src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-semibold text-[17px] text-navy">{hostel.name}</h3>
          <div className="flex items-start gap-1 text-[13px] text-muted mt-1">
            <MapPin size={13} className="mt-0.5 shrink-0" />
            <span>{hostel.address}</span>
          </div>
          <div className="flex items-center gap-2 mt-2"><RatingStars rating={rating.rating} size={14} /><span className="font-semibold text-navy text-xs">{rating.rating.toFixed(1)}</span><span className="text-muted text-xs">({rating.reviews})</span></div>

          {distanceKm != null && (
            <span className="inline-flex items-center gap-1 mt-2 text-[12px] font-semibold text-link bg-skyfill px-2.5 py-1 rounded-full">
              <Navigation size={12} /> {formatDistance(distanceKm)}
            </span>
          )}
        </div>

        {cheapest && (
          <div className="flex items-baseline flex-wrap gap-x-2 gap-y-1">
            <span className="text-[13px] text-muted">From</span>
            <span className="text-[20px] font-bold text-navy">{fmt(cheapest.price)}</span>
            <span className="text-[13px] text-muted">/month</span>
            <span
              className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
                cheapest.food ? 'bg-success-light text-success-text' : 'bg-skyfill text-navy'
              }`}
            >
              {cheapest.food ? 'Food included' : 'Without food'}
            </span>
          </div>
        )}

        <div className="text-[12px] text-body space-y-1 border-t border-border-light pt-3">
          {roomTypes.map(({ key, label }) => {
            const p = hostel.prices?.[key]
            if (!p || (!p.withFood && !p.withoutFood)) return null
            return (
              <div key={key} className="flex justify-between gap-3">
                <span className="font-semibold text-navy">{label}</span>
                <span className="text-right">
                  {[p.withFood && `${fmt(p.withFood)} with food`, p.withoutFood && `${fmt(p.withoutFood)} without`]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </div>
            )
          })}
          {hostel.guest?.price && (
            <div className="flex justify-between gap-3">
              <span className="font-semibold text-navy">Guest room</span>
              <span>{fmt(hostel.guest.price)}/day {hostel.guest.withFood ? 'with food' : 'without food'}</span>
            </div>
          )}
          {hostel.foodOnly && (
            <div className="flex justify-between gap-3">
              <span className="font-semibold text-navy">Food only</span>
              <span>{fmt(hostel.foodOnly)}/day</span>
            </div>
          )}
        </div>

        {hostel.rules && <p className="text-[12px] text-body line-clamp-2" title={hostel.rules}>{hostel.rules}</p>}

        <div className="mt-auto pt-3 border-t border-border-light text-[13px] text-body space-y-1.5">
          <div className="flex items-center gap-2"><User size={13} className="text-muted" />{hostel.owner}</div>
          <a onClick={(e) => e.stopPropagation()} href={`tel:${hostel.phone}`} className="flex items-center gap-2 hover:text-link"><Phone size={13} className="text-muted" />{hostel.phone}</a>
          <a onClick={(e) => e.stopPropagation()} href={`mailto:${hostel.email}`} className="flex items-center gap-2 hover:text-link break-all"><Mail size={13} className="text-muted" />{hostel.email}</a>
        </div>
      </div>
    </div>
  )
}
