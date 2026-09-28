import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, BadgeCheck, ImageOff, MapPin, ChevronDown, ChevronUp } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { getAllHostels } from './PopularHostels'
import { getAllFood } from './FoodCard'
import { withRatings } from '../utils/ratings'
import { useListingPopup } from './ListingPopup'

const PAGE_SIZE = 3

// Five stars, partially filled to match the rating (e.g. 4.7 fills 94%).
function Stars({ rating }) {
  const percent = (rating / 5) * 100
  const row = (cls) => (
    <div className={`flex gap-0.5 ${cls}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={15} fill="currentColor" strokeWidth={0} className="shrink-0" />
      ))}
    </div>
  )
  return (
    <div className="relative" role="img" aria-label={`${rating} out of 5 stars`}>
      {row('text-muted opacity-30')}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${percent}%` }}>
        {row('text-orange')}
      </div>
    </div>
  )
}

function ReviewCard({ item, image }) {
  const { open } = useListingPopup()
  const openPopup = () => {
    if (item.photos) open({ kind: 'hostel', item })
    else if (item.menu) open({ kind: 'mess', item })
    else open({ kind: 'review', item, image })
  }
  return (
    <div onClick={openPopup} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openPopup()} className="bg-card rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-200 flex flex-col cursor-pointer">
      <div className="relative h-[160px] bg-skyfill">
        {image ? (
          <img src={image} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted">
            <ImageOff size={32} />
          </div>
        )}
        {item.verified && (
          <span className="absolute top-3 left-3 bg-success-light text-success-text text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
            <BadgeCheck size={13} /> Verified
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-navy text-[16px] flex items-center gap-1.5">
          {item.name}
          {item.verified && <BadgeCheck size={16} className="text-brand-blue shrink-0" aria-label="Verified" />}
        </h3>
        <p className="text-muted text-[13px] flex items-start gap-1.5">
          <MapPin size={14} className="shrink-0 mt-0.5" />
          <span>{item.address}</span>
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <Stars rating={item.rating} />
          <span className="font-semibold text-navy text-sm">{item.rating.toFixed(1)}</span>
          <span className="text-muted text-[13px]">({item.reviews} reviews)</span>
        </div>
      </div>
    </div>
  )
}

function RatingSection({ title, items, getImage, query, emptyText }) {
  const [count, setCount] = useState(PAGE_SIZE)

  // A new search starts again from the top 3.
  useEffect(() => {
    setCount(PAGE_SIZE)
  }, [query])

  const shown = items.slice(0, count)
  const allShown = count >= items.length

  return (
    <section className="mb-10 last:mb-0">
      <h2 className="text-h3 font-bold text-navy mb-4">{title}</h2>
      {items.length === 0 ? (
        <p className="text-center text-body py-8">{emptyText}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shown.map((item) => (
              <ReviewCard key={item.id} item={item} image={getImage(item)} />
            ))}
          </div>
          {items.length > PAGE_SIZE && (
            <div className="flex justify-center mt-6">
              {allShown ? (
                <button
                  type="button"
                  onClick={() => setCount(PAGE_SIZE)}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border-[1.5px] border-brand-blue text-link font-medium text-sm hover:bg-skyfill"
                >
                  Show less <ChevronUp size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCount((c) => c + PAGE_SIZE)}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-full border-[1.5px] border-brand-blue text-link font-medium text-sm hover:bg-skyfill"
                >
                  Show more <ChevronDown size={16} />
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default function ReviewPage() {
  const [query, setQuery] = useState('')
  const [ratingsVersion, setRatingsVersion] = useState(0)

  useEffect(() => {
    const refresh = () => setRatingsVersion((v) => v + 1)
    window.addEventListener('herinest:ratings-changed', refresh)
    return () => window.removeEventListener('herinest:ratings-changed', refresh)
  }, [])

  // Seed data + this session's listings, rated and sorted best first.
  const hostels = useMemo(() => withRatings(getAllHostels()), [ratingsVersion])
  // getAllFood() already leaves out session hostels that have no menu image.
  const messes = useMemo(() => withRatings(getAllFood()), [ratingsVersion])

  const q = query.trim().toLowerCase()
  const match = (item) => !q || [item.name, item.address].some((v) => v?.toLowerCase().includes(q))
  const visibleHostels = hostels.filter(match)
  const visibleMesses = messes.filter(match)

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header searchQuery={query} setSearchQuery={setQuery} />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-navy">Reviews</h1>
            <p className="text-body text-sm mt-1">Top rated hostels and mess near Heritage, best first.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or address"
                className="w-full bg-transparent pl-9 pr-4 py-2.5 rounded-full border border-border-light text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue"
              />
            </div>
            <Link
              to="/list-hostel"
              className="text-center bg-brand-blue text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-brand-blue-hover transition"
            >
              List your Hostel/Flat
            </Link>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8">
          <RatingSection
            title="Hostel Ratings"
            items={visibleHostels}
            getImage={(h) => h.photos?.[0]?.src}
            query={q}
            emptyText="No hostel matches your search."
          />
          <RatingSection
            title="Mess Ratings"
            items={visibleMesses}
            getImage={(f) => f.menu}
            query={q}
            emptyText="No mess matches your search."
          />
        </div>
      </main>
      <Footer />
    </div>
  )
}
