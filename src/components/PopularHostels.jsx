import { useMemo, useState } from 'react'
import { MapPin, Heart, BadgeCheck, Phone, Mail, User, Search, ImageOff } from 'lucide-react'
import { seedHostels } from '../data/hostels'
import { getSessionListings, cheapestRoom, roomTypes } from '../utils/listings'

// Listings published this session come first, then the hard-coded ones.
export const getAllHostels = () => [
  ...getSessionListings().map((h) => ({ ...h, isNew: true })),
  ...seedHostels,
]

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`

export default function PopularHostels({ searchQuery = '', setSearchQuery }) {
  const all = useMemo(getAllHostels, [])

  const q = searchQuery.trim().toLowerCase()
  const visible = q
    ? all.filter((h) => [h.name, h.address, h.owner].some((f) => f?.toLowerCase().includes(q)))
    : all

  return (
    <section id="hostels" className="bg-surface-light py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="text-h2 font-bold text-navy">Hostels Near Heritage</h2>
          {setSearchQuery && (
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or address"
                className="w-full bg-card pl-9 pr-4 py-2.5 rounded-full border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
              />
            </div>
          )}
        </div>

        {visible.length === 0 ? (
          <p className="text-center text-body py-12">
            {all.length === 0
              ? 'No hostels listed yet. Use "List your Hostel/Flat" to add one.'
              : 'No hostels match your search.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((hostel) => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function HostelCard({ hostel }) {
  const [liked, setLiked] = useState(false)
  const [active, setActive] = useState(0)
  const photos = hostel.photos || []
  const cheapest = cheapestRoom(hostel)

  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-200 flex flex-col">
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
          onClick={() => setLiked(!liked)}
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
              onClick={() => setActive(i)}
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
          <a href={`tel:${hostel.phone}`} className="flex items-center gap-2 hover:text-link"><Phone size={13} className="text-muted" />{hostel.phone}</a>
          <a href={`mailto:${hostel.email}`} className="flex items-center gap-2 hover:text-link break-all"><Mail size={13} className="text-muted" />{hostel.email}</a>
        </div>
      </div>
    </div>
  )
}
