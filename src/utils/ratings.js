const STORAGE_KEY = 'herinest:ratings'

// Stable fake baseline ratings used by the demo. User ratings are layered on top
// and are kept in sessionStorage so they disappear when the browser tab closes.
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function fakeRating(id) {
  const key = String(id)
  const rating = 3 + (hash(`rating:${key}`) % 21) / 10
  const reviews = 12 + (hash(`reviews:${key}`) % 189)
  return { rating: Math.round(rating * 10) / 10, reviews }
}

export function getUserRatings() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}')
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function getUserRating(id) {
  const entry = getUserRatings()[String(id)]
  if (!entry || typeof entry !== 'object') return null
  const value = entry.rating
  return Number.isInteger(value) && value >= 1 && value <= 5 ? value : null
}

export function setUserRating(id, rating) {
  const ratings = getUserRatings()
  ratings[String(id)] = { rating }
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ratings))
  window.dispatchEvent(new CustomEvent('herinest:ratings-changed'))
}

export function removeUserRating(id) {
  const ratings = getUserRatings()
  delete ratings[String(id)]
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ratings))
  window.dispatchEvent(new CustomEvent('herinest:ratings-changed'))
}

// Effective rating = base fake data + optional session user rating.
// First rate: average in and bump count by 1.
// Edit: replace user's contribution; count stays the same.
export function combinedRating(id) {
  const base = fakeRating(id)
  const userRating = getUserRating(id)
  if (userRating == null) return base

  return {
    rating: Math.round(((base.rating * base.reviews + userRating) / (base.reviews + 1)) * 10) / 10,
    reviews: base.reviews + 1,
  }
}

export function withRatings(items) {
  return items
    .map((item) => ({ ...item, ...combinedRating(item.id), userRating: getUserRating(item.id) }))
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews || String(a.name).localeCompare(String(b.name)))
}
