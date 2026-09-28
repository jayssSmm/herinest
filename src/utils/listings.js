// Session-only storage for hostels published through the "List your Hostel/Flat" form.
// Data lives in sessionStorage, so it disappears when the browser tab/session ends.
const KEY = 'herinest:listings'

export function getSessionListings() {
  try {
    const raw = sessionStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// Newest first. Throws if the browser refuses to store it (e.g. quota exceeded).
export function addSessionListing(listing) {
  const next = [listing, ...getSessionListings()]
  sessionStorage.setItem(KEY, JSON.stringify(next))
}

// Shrink a photo to max 800px wide JPEG so it fits comfortably in sessionStorage.
export function compressImage(file, maxWidth = 800, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read image'))
    }
    img.src = url
  })
}

export const roomTypes = [
  { key: 'single', label: 'Single' },
  { key: 'double', label: 'Double' },
  { key: 'triple', label: 'Triple' },
]

// Cheapest room price across all room types (with or without food).
// Returns { price, food, room } or null if no prices were entered.
export function cheapestRoom(hostel) {
  let best = null
  for (const { key, label } of roomTypes) {
    const p = hostel.prices?.[key]
    if (!p) continue
    for (const [field, food] of [['withFood', true], ['withoutFood', false]]) {
      const value = Number(p[field])
      if (p[field] !== '' && p[field] != null && value > 0 && (!best || value < best.price)) {
        best = { price: value, food, room: label }
      }
    }
  }
  return best
}
