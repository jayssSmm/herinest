import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { LocateFixed, MapPinOff, Loader2 } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { HostelCard, getAllHostels } from './PopularHostels'
import { distanceKm, geocodeAddress } from '../utils/geo'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Seed hostels carry latitude/longitude; hostels from the form don't (yet).
const ownPoint = (h) => {
  const lat = parseFloat(h.latitude)
  const lng = parseFloat(h.longitude)
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null
}

const pin = (selected) => {
  const s = selected ? 30 : 24
  return L.divIcon({
    className: '',
    iconSize: [s, s],
    iconAnchor: [s / 2, s * 1.207],
    html: `<div style="width:${s}px;height:${s}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${selected ? '#F97316' : '#2563EB'};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.4)"></div>`,
  })
}

const youIcon = L.divIcon({
  className: '',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  html: '<div style="width:18px;height:18px;border-radius:50%;background:#16A34A;border:3px solid #fff;box-shadow:0 0 0 4px rgba(22,163,74,.25)"></div>',
})

export default function MapPage() {
  const [status, setStatus] = useState('idle') // idle | loading | ready | unavailable
  const [user, setUser] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [geocoded, setGeocoded] = useState({}) // id -> point, for hostels found by address
  const [geocoding, setGeocoding] = useState(false)
  const [map, setMap] = useState(null)

  const mapEl = useRef(null)
  const markers = useRef(null)
  const all = useMemo(getAllHostels, [])

  // ---- Ask for GPS only after the button is clicked ----
  const locate = () => {
    if (!navigator.geolocation) {
      setStatus('unavailable')
      return
    }
    setStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUser({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setStatus('ready')
      },
      () => setStatus('unavailable'),
      { enableHighAccuracy: true, timeout: 15000 },
    )
  }

  // ---- Find coordinates for hostels that only have an address ----
  useEffect(() => {
    if (status !== 'ready') return
    const pending = all.filter((h) => !ownPoint(h))
    if (!pending.length) return
    let cancelled = false
    setGeocoding(true)
    ;(async () => {
      for (const h of pending) {
        if (cancelled) return
        const { point, fromCache } = await geocodeAddress(h.address)
        if (cancelled) return
        if (point) setGeocoded((g) => ({ ...g, [h.id]: point }))
        if (!fromCache) await sleep(1100) // Nominatim asks for max 1 request/second
      }
      if (!cancelled) setGeocoding(false)
    })()
    return () => {
      cancelled = true
    }
  }, [status, all])

  // ---- Hostels that can be placed on the map, closest first ----
  const located = useMemo(() => {
    if (!user) return []
    return all
      .map((h) => ({ hostel: h, point: ownPoint(h) || geocoded[h.id] }))
      .filter((x) => x.point)
      .map((x) => ({ ...x, km: distanceKm(user, x.point) }))
      .sort((a, b) => a.km - b.km)
  }, [all, geocoded, user])

  const hidden = all.length - located.length

  // ---- Create the Leaflet map once GPS is ready ----
  useEffect(() => {
    if (status !== 'ready' || !mapEl.current) return
    const m = L.map(mapEl.current, { scrollWheelZoom: false }).setView([user.lat, user.lng], 14)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m)
    L.marker([user.lat, user.lng], { icon: youIcon, keyboard: false }).addTo(m).bindTooltip('You are here')
    markers.current = L.layerGroup().addTo(m)
    setMap(m)
    return () => {
      m.remove()
      setMap(null)
    }
  }, [status, user])

  // ---- Draw hostel pins (the selected one is bigger and orange) ----
  useEffect(() => {
    if (!map) return
    markers.current.clearLayers()
    located.forEach(({ hostel, point }) => {
      const selected = hostel.id === selectedId
      L.marker([point.lat, point.lng], { icon: pin(selected), zIndexOffset: selected ? 1000 : 0 })
        .addTo(markers.current)
        .bindTooltip(hostel.name, { direction: 'top', offset: [0, -28], permanent: selected })
        .on('click', () => {
          setSelectedId(hostel.id)
          document.getElementById(`hostel-${hostel.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        })
    })
  }, [map, located, selectedId])

  // ---- Zoom so you and all hostels fit ----
  useEffect(() => {
    if (!map || !user) return
    const pts = [[user.lat, user.lng], ...located.map((x) => [x.point.lat, x.point.lng])]
    map.fitBounds(pts, { padding: [40, 40], maxZoom: 16 })
    // only re-fit when the number of placed hostels changes, not on every click
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, user, located.length])

  const focusHostel = ({ hostel, point }) => {
    setSelectedId(hostel.id)
    map?.flyTo([point.lat, point.lng], 16)
    mapEl.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-navy">Hostels near you</h1>
          <p className="text-body text-sm mt-1">See hostels on the map and find the closest ones to where you are right now.</p>
        </div>

        {status !== 'ready' ? (
          <div className="bg-card border border-border-light rounded-2xl shadow-card px-6 py-14 flex flex-col items-center text-center">
            {status === 'unavailable' ? (
              <>
                <MapPinOff size={40} className="text-muted mb-3" />
                <h2 className="text-xl font-bold text-navy">Maps not available</h2>
                <p className="text-body text-sm mt-2 max-w-md">
                  We couldn't get your location. Allow location access for this site in your browser settings, then try again.
                </p>
              </>
            ) : (
              <>
                <LocateFixed size={40} className="text-brand-blue mb-3" />
                <h2 className="text-xl font-bold text-navy">Find hostels close to you</h2>
                <p className="text-body text-sm mt-2 max-w-md">
                  We only use your location in your browser to work out distances. It isn't sent or stored anywhere.
                </p>
              </>
            )}
            <button
              type="button"
              onClick={locate}
              disabled={status === 'loading'}
              className="mt-6 inline-flex items-center gap-2 bg-brand-blue text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-brand-blue-hover transition disabled:opacity-70"
            >
              {status === 'loading' ? <Loader2 size={18} className="animate-spin" /> : <LocateFixed size={18} />}
              {status === 'loading' ? 'Getting your location...' : status === 'unavailable' ? 'Try again' : 'Use My Location'}
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-5 mb-3 text-sm text-body">
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-success" /> You</span>
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-brand-blue" /> Hostels</span>
            </div>
            {/* isolate keeps Leaflet's high z-index panes below the sticky header */}
            <div ref={mapEl} className="isolate w-full h-[420px] sm:h-[480px] rounded-2xl border border-border-light overflow-hidden" />

            <div className="bg-gray-50 dark:bg-surface-light rounded-2xl p-6 sm:p-8 mt-8">
              <h2 className="text-h3 font-bold text-navy mb-1">Closest to farthest</h2>
              <p className="text-body text-sm mb-6">
                Distances are straight-line estimates from your location.
                {geocoding && ' Finding locations for newly listed hostels...'}
                {!geocoding && hidden > 0 && ` ${hidden} hostel${hidden > 1 ? 's' : ''} not shown because no location could be found.`}
              </p>
              {located.length === 0 ? (
                <p className="text-center text-body py-8">No hostels with a known location yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {located.map((item) => (
                    <div
                      key={item.hostel.id}
                      id={`hostel-${item.hostel.id}`}
                      onClick={() => focusHostel(item)}
                      className="cursor-pointer scroll-mt-24"
                    >
                      <HostelCard hostel={item.hostel} distanceKm={item.km} selected={item.hostel.id === selectedId} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
