// Fake but stable ratings for the /review page. No storage, no randomness:
// the same item id always gives the same rating and review count.

// FNV-1a string hash -> unsigned 32-bit integer.
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

// Rating from 3.0 to 5.0 with one decimal, plus a review count from 12 to 200.
export function fakeRating(id) {
  const key = String(id)
  const rating = 3 + (hash(`rating:${key}`) % 21) / 10
  const reviews = 12 + (hash(`reviews:${key}`) % 189)
  return { rating: Math.round(rating * 10) / 10, reviews }
}

// Adds rating + reviews to each item and sorts best first
// (ties: more reviews first, then name, so the order never flickers).
export function withRatings(items) {
  return items
    .map((item) => ({ ...item, ...fakeRating(item.id) }))
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews || String(a.name).localeCompare(String(b.name)))
}
