import { useEffect, useState } from 'react'
import { BadgeCheck, Mail, MapPin, Phone, User, X, ZoomIn } from 'lucide-react'
import { roomTypes } from '../utils/listings'
import { combinedRating, getUserRating, setUserRating } from '../utils/ratings'
import { RatingStars } from './RatingStars'

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`

function ModalShell({ children, title, onClose }) {
  useEffect(() => {
    const previous = document.body.style.overflow
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-3 sm:px-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[20px] bg-card shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-card text-navy shadow transition hover:scale-105"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  )
}

function RatingBox({ itemId, onRated }) {
  const [selected, setSelected] = useState(() => getUserRating(itemId))
  const [message, setMessage] = useState('')
  const [alreadyRated, setAlreadyRated] = useState(() => getUserRating(itemId) != null)

  const handleSubmit = () => {
    if (!localStorage.getItem('access_token')) {
      setMessage('Please log in to rate this listing.')
      return
    }
    if (selected == null || selected < 1 || selected > 5) {
      setMessage('Please select a rating from 1 to 5 stars.')
      return
    }

    setUserRating(itemId, selected)
    setMessage(alreadyRated ? 'Your rating was updated.' : 'Your rating is saved for this session.')
    setAlreadyRated(true)
    onRated?.()
  }

  const updated = combinedRating(itemId)

  return (
    <div className="rounded-2xl border border-border-light bg-surface-light p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-navy">Rate this listing</p>
          <p className="mt-1 text-xs text-muted">
            Select 1–5 stars, then press Submit. You can change your rating in this session.
          </p>
        </div>
        <RatingStars
          value={selected}
          interactive
          onChange={(value) => {
            setSelected(value)
            setMessage('')
          }}
          label="Choose your rating"
          size={22}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-hover disabled:opacity-60"
        >
          Submit
        </button>
        <div className="flex items-center gap-2">
          <RatingStars rating={updated.rating} />
          <span className="text-sm font-semibold text-navy">{updated.rating.toFixed(1)}</span>
          <span className="text-sm text-muted">({updated.reviews} reviews)</span>
        </div>
      </div>

      {message && <p className="mt-3 text-xs text-muted">{message}</p>}
      {!localStorage.getItem('access_token') && (
        <p className="mt-2 text-xs text-muted">Log in first to submit a rating.</p>
      )}
    </div>
  )
}

function Contact({ item }) {
  return (
    <div className="grid gap-3 text-sm text-body sm:grid-cols-3">
      <div className="flex items-center gap-2">
        <User size={15} className="shrink-0 text-muted" />
        <span>{item.owner}</span>
      </div>
      <a
        href={`tel:${item.phone}`}
        className="flex items-center gap-2 hover:text-link"
        onClick={(e) => e.stopPropagation()}
      >
        <Phone size={15} className="shrink-0 text-muted" />
        <span>{item.phone}</span>
      </a>
      <a
        href={`mailto:${item.email}`}
        className="flex items-center gap-2 break-all hover:text-link"
        onClick={(e) => e.stopPropagation()}
      >
        <Mail size={15} className="shrink-0 text-muted" />
        <span>{item.email}</span>
      </a>
    </div>
  )
}

export function HostelModal({ hostel, onClose }) {
  const [active, setActive] = useState(0)
  const [, refresh] = useState(0)
  const photos = hostel.photos || []
  const rating = combinedRating(hostel.id)

  return (
    <ModalShell title={hostel.name} onClose={onClose}>
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Photos */}
        <div className="p-5 sm:p-6">
          <div className="relative h-[240px] overflow-hidden rounded-2xl bg-skyfill sm:h-[320px]">
            {photos.length > 0 ? (
              <img
                src={photos[active]?.src}
                alt={`${hostel.name} - ${photos[active]?.label || 'photo'}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted">
                No photos available
              </div>
            )}
          </div>

          {photos.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {photos.map((photo, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                    index === active ? 'border-brand-blue' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={photo.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-5 p-5 pt-0 sm:p-6 lg:pt-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold text-navy">{hostel.name}</h2>
              {hostel.verified && (
                <span className="flex items-center gap-1 rounded-full bg-success-light px-2.5 py-1 text-xs font-semibold text-success-text">
                  <BadgeCheck size={13} /> Verified
                </span>
              )}
            </div>
            <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              <span>{hostel.address}</span>
            </p>
            <div className="mt-3 flex items-center gap-2">
              <RatingStars rating={rating.rating} />
              <span className="font-semibold text-navy">{rating.rating.toFixed(1)}</span>
              <span className="text-sm text-muted">({rating.reviews} reviews)</span>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-navy">Prices</h3>
            <div className="space-y-2 text-sm text-body">
              {roomTypes.map(({ key, label }) => {
                const p = hostel.prices?.[key]
                if (!p || (!p.withFood && !p.withoutFood)) return null
                return (
                  <div key={key} className="flex justify-between gap-3">
                    <span className="font-semibold text-navy">{label}</span>
                    <span className="text-right">
                      {p.withFood && `${fmt(p.withFood)} with food`}
                      {p.withFood && p.withoutFood ? ' · ' : ''}
                      {p.withoutFood && `${fmt(p.withoutFood)} without`}
                    </span>
                  </div>
                )
              })}
              {hostel.guest?.price && (
                <div className="flex justify-between gap-3">
                  <span className="font-semibold text-navy">Guest room</span>
                  <span>
                    {fmt(hostel.guest.price)}/day{' '}
                    {hostel.guest.withFood ? 'with food' : 'without food'}
                  </span>
                </div>
              )}
              {hostel.foodOnly && (
                <div className="flex justify-between gap-3">
                  <span className="font-semibold text-navy">Food only</span>
                  <span>{fmt(hostel.foodOnly)}/day</span>
                </div>
              )}
            </div>
          </div>

          {hostel.rules && (
            <div>
              <h3 className="mb-1 font-semibold text-navy">Rules</h3>
              <p className="text-sm leading-6 text-body">{hostel.rules}</p>
            </div>
          )}

          <Contact item={hostel} />
          <RatingBox itemId={hostel.id} onRated={() => refresh((n) => n + 1)} />
        </div>
      </div>
    </ModalShell>
  )
}

export function MessModal({ item, onClose }) {
  const [, refresh] = useState(0)
  const [zoom, setZoom] = useState(false)
  const rating = combinedRating(item.id)

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => {
      if (e.key === 'Escape') setZoom(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom])

  return (
    <ModalShell title={item.name} onClose={onClose}>
      <div className="space-y-6 p-5 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Menu image */}
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-skyfill">
            {item.menu ? (
              <button
                type="button"
                onClick={() => setZoom(true)}
                className="block h-full w-full cursor-zoom-in"
              >
                <img
                  src={item.menu}
                  alt={`${item.name} - menu`}
                  className="h-full w-full bg-skyfill object-contain"
                />
              </button>
            ) : (
              <div className="flex h-full items-center justify-center text-muted">
                No menu image available
              </div>
            )}
            {item.menu && (
              <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/65 px-3 py-2 text-xs text-white">
                <ZoomIn size={14} /> Zoom menu
              </span>
            )}
          </div>

          {zoom && item.menu && (
            <div
              className="fixed inset-0 z-[140] flex items-center justify-center bg-black/85 p-4"
              onClick={() => setZoom(false)}
              role="dialog"
              aria-label={`${item.name} menu zoom`}
            >
              <button
                type="button"
                onClick={() => setZoom(false)}
                aria-label="Close menu"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card"
              >
                <X size={20} className="text-navy" />
              </button>
              <img
                src={item.menu}
                alt={`${item.name} - menu enlarged`}
                className="max-h-full max-w-full rounded-xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          {/* Info */}
          <div className="space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold text-navy">{item.name}</h2>
                {item.verified && (
                  <span className="flex items-center gap-1 rounded-full bg-success-light px-2.5 py-1 text-xs font-semibold text-success-text">
                    <BadgeCheck size={13} /> Verified
                  </span>
                )}
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
                <MapPin size={15} className="mt-0.5 shrink-0" />
                <span>{item.address}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-sm">
              {item.foodOnly && (
                <span className="rounded-full bg-skyfill px-3 py-1.5 font-medium text-navy">
                  Food only {fmt(item.foodOnly)}/day
                </span>
              )}
              {item.type && (
                <span className="rounded-full bg-success-light px-3 py-1.5 font-medium text-success-text">
                  {item.type}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <RatingStars rating={rating.rating} />
              <span className="font-semibold text-navy">{rating.rating.toFixed(1)}</span>
              <span className="text-sm text-muted">({rating.reviews} reviews)</span>
            </div>

            <Contact item={item} />
          </div>
        </div>

        <RatingBox itemId={item.id} onRated={() => refresh((n) => n + 1)} />
      </div>
    </ModalShell>
  )
}

export function ReviewModal({ item, image, onClose }) {
  const [, refresh] = useState(0)
  const rating = combinedRating(item.id)

  return (
    <ModalShell title={item.name} onClose={onClose}>
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="min-h-[220px] overflow-hidden rounded-2xl bg-skyfill">
          {image ? (
            <img src={image} alt={item.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">
              No image available
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <h2 className="text-2xl font-bold text-navy">{item.name}</h2>
            <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              <span>{item.address}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <RatingStars rating={rating.rating} />
            <span className="font-semibold text-navy">{rating.rating.toFixed(1)}</span>
            <span className="text-sm text-muted">({rating.reviews} reviews)</span>
          </div>

          <RatingBox itemId={item.id} onRated={() => refresh((n) => n + 1)} />
        </div>
      </div>
    </ModalShell>
  )
}
