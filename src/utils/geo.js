// Small browser-only location helpers for the /map page (no backend, no API keys).

// Straight-line distance between two lat/lng points, in km (haversine formula).
export function distanceKm(a, b) {
  const rad = (d) => (d * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(h))
}

export const formatDistance = (km) => `~${km.toFixed(1)} km away`

// Turn an address into coordinates with OpenStreetMap's free Nominatim service.
// Results are cached in sessionStorage so each address is only looked up once.
const CACHE_KEY = 'herinest:geocache'

const readCache = () => {
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY)) || {}
  } catch {
    return {}
  }
}

export async function geocodeAddress(address) {
  const cache = readCache()
  if (address in cache) return { point: cache[address], fromCache: true }
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=in&q=${encodeURIComponent(address)}`
    const res = await fetch(url, { headers: { Accept: 'application/json' } })
    if (!res.ok) return { point: null, fromCache: false }
    const [hit] = await res.json()
    const point = hit ? { lat: parseFloat(hit.lat), lng: parseFloat(hit.lon) } : null
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...cache, [address]: point }))
    } catch {
      /* cache is optional */
    }
    return { point, fromCache: false }
  } catch {
    // Offline or blocked: don't cache, so it can be retried later.
    return { point: null, fromCache: false }
  }
}

// Fixed reference point for the home-page map: Heritage Institute of Technology, Kolkata.
export const HERITAGE = { lat: 22.5171, lng: 88.4187 }